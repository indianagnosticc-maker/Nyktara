import { DurableObject } from "cloudflare:workers";
import { allow } from "./rules.js";
import { json } from "./yuki.js";
import { migrate, oldMessages, hasMarks } from "./migrate.js";

const PROJECT = "yuki-820b3";
const MEMBER_PARENTS = new Set(["chats", "groups"]);
const MEMBER_FIELDS = new Set(["users", "members"]);
const ALLOW_TTL = 10 * 60 * 1000;
const DENY_TTL = 60 * 1000;
const SYS_MEMBERS_IDX = "_sys/members_idx";

const bytes = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const part = s => JSON.parse(new TextDecoder().decode(bytes(s)));
let keys, keysAt = 0;

async function loadKeys() {
  keys = (await (await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")).json()).keys;
  keysAt = Date.now();
}

async function verify(token) {
  const [h, p, s] = token.split(".");
  if (!keys || Date.now() - keysAt > 3600e3) await loadKeys();
  const head = part(h), c = part(p);
  let jwk = keys.find(k => k.kid === head.kid);
  if (!jwk && Date.now() - keysAt > 60e3) {
    await loadKeys();
    jwk = keys.find(k => k.kid === head.kid);
  }
  if (head.alg !== "RS256" || !jwk) throw new Error("bad token");
  const alg = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
  const key = await crypto.subtle.importKey("jwk", jwk, alg, false, ["verify"]);
  const ok = await crypto.subtle.verify(alg, key, bytes(s), new TextEncoder().encode(h + "." + p));
  if (!ok || c.aud !== PROJECT || c.iss !== "https://securetoken.google.com/" + PROJECT || c.exp * 1000 < Date.now() || !c.sub) throw new Error("bad token");
  return { uid: c.sub, provider: c.firebase?.sign_in_provider };
}

async function row(env, path) {
  const r = await env.DB.prepare("SELECT data, ver FROM docs WHERE path=?").bind(path).first();
  return r ? { data: JSON.parse(r.data), ver: r.ver } : { data: null, ver: 0 };
}

const getter = env => {
  const seen = new Map();
  return p => seen.get(p) || seen.set(p, row(env, p).then(r => r.data)).get(p);
};
const parentOf = p => p.slice(0, p.lastIndexOf("/"));
const field = (f, alias = "") => {
  if (!/^[A-Za-z0-9_.]+$/.test(f)) throw new Error("bad field");
  const col = alias ? alias + ".data" : "data";
  return `json_extract(${col},'$.${f}${f === "at" ? ".__ts" : ""}')`;
};
const memberList = d => {
  if (!d) return [];
  const out = new Set();
  for (const m of d.users || []) if (typeof m === "string") out.add(m);
  for (const m of d.members || []) if (typeof m === "string") out.add(m);
  return [...out];
};
const sameSet = (a, b) => {
  if (a.length !== b.length) return false;
  const s = new Set(a);
  return b.every(x => s.has(x));
};

let schemaReady = false;
let schemaRun = null;
const migrated = new Set();
const hub = env => env.HUB.get(env.HUB.idFromName("main"));

async function setupSchema(env) {
  await env.DB.batch([
    env.DB.prepare("CREATE INDEX IF NOT EXISTS docs_at ON docs(parent, json_extract(data,'$.at.__ts'))"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS docs_username ON docs(parent, json_extract(data,'$.username'))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS doc_members (parent TEXT NOT NULL, field TEXT NOT NULL, val TEXT NOT NULL, path TEXT NOT NULL, PRIMARY KEY (parent, field, val, path))"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS doc_members_path ON doc_members(path)")
  ]);
  const done = await env.DB.prepare("SELECT 1 FROM docs WHERE path=?").bind(SYS_MEMBERS_IDX).first();
  if (!done) {
    await env.DB.batch([
      env.DB.prepare("INSERT OR IGNORE INTO doc_members SELECT d.parent, 'users', j.value, d.path FROM docs d, json_each(d.data,'$.users') j WHERE d.parent IN ('chats','groups') AND json_type(j.value)='text'"),
      env.DB.prepare("INSERT OR IGNORE INTO doc_members SELECT d.parent, 'members', j.value, d.path FROM docs d, json_each(d.data,'$.members') j WHERE d.parent IN ('chats','groups') AND json_type(j.value)='text'"),
      env.DB.prepare("INSERT OR REPLACE INTO docs VALUES(?,?,?,?)").bind(SYS_MEMBERS_IDX, "_sys", "{}", 1)
    ]);
  }
}

async function ensureSchema(env) {
  if (schemaReady) return;
  if (!schemaRun) {
    schemaRun = (async () => {
      const boot = await hub(env).getMeta();
      if (!boot.schema) {
        await setupSchema(env);
        await hub(env).setMeta({ schema: true });
      }
      schemaReady = true;
    })().finally(() => { schemaRun = null; });
  }
  await schemaRun;
}

async function ensureMigrated(env, token, uid) {
  if (!uid || migrated.has(uid)) return;
  const st = await hub(env).migState(uid);
  if (st.profiles && st.user) {
    migrated.add(uid);
    return;
  }
  const res = await migrate(env, token, { uid, skipProfiles: st.profiles, skipUser: st.user });
  const doneMarks = [];
  if (res.userDone) doneMarks.push("_mig/" + uid);
  if (res.profilesDone || doneMarks.length) {
    await hub(env).markMig({ profiles: res.profilesDone, keys: doneMarks });
  }
  if (res.profilesDone && res.userDone) migrated.add(uid);
}

async function ensureOldMessages(env, token, parent) {
  const m = /^chats\/([^/]+)\/messages$/.exec(parent || "");
  if (!m) return false;
  const mark = "_mig/m_" + m[1];
  const missing = await hub(env).migMissing([mark]);
  if (!missing.length) return false;
  const imported = await oldMessages(env, token, parent);
  await hub(env).markMig({ keys: [mark] });
  return imported;
}

function buildQuery(q) {
  const wheres = q.where || [];
  let joinIdx = -1;
  if (MEMBER_PARENTS.has(q.parent)) {
    joinIdx = wheres.findIndex(([f, op, v]) => op === "array-contains" && MEMBER_FIELDS.has(f) && typeof v === "string");
  }
  const alias = joinIdx >= 0 ? "d" : "";
  let sql = joinIdx >= 0
    ? "SELECT d.path, d.data, d.ver FROM doc_members m JOIN docs d ON d.path=m.path WHERE m.parent=? AND m.field=? AND m.val=?"
    : "SELECT path, data, ver FROM docs WHERE parent=?";
  const args = joinIdx >= 0
    ? [q.parent, wheres[joinIdx][0], wheres[joinIdx][2]]
    : [q.parent];

  for (let i = 0; i < wheres.length; i++) {
    if (i === joinIdx) continue;
    const [f, op, v] = wheres[i];
    if (op === "array-contains") {
      field(f);
      sql += ` AND EXISTS(SELECT 1 FROM json_each(${alias ? alias + "." : ""}data,'$.${f}') WHERE value=?)`;
    } else if (["==", ">=", "<="].includes(op)) {
      sql += ` AND ${field(f, alias)} ${op === "==" ? "=" : op} ?`;
    } else {
      throw new Error("bad operator");
    }
    args.push(v?.__ts ?? v);
  }
  if (q.after !== undefined && q.orderBy) {
    const cmp = q.orderBy[1] === "desc" ? "<" : ">";
    sql += ` AND ${field(q.orderBy[0], alias)} ${cmp} ?`;
    args.push(q.after?.__ts ?? q.after);
  }
  if (q.orderBy) sql += ` ORDER BY ${field(q.orderBy[0], alias)} ${q.orderBy[1] === "desc" ? "DESC" : "ASC"}`;
  sql += " LIMIT " + Math.min(Math.max(q.limit | 0 || 500, 1), 500);
  return { sql, args };
}

async function query(env, user, q) {
  const { sql, args } = buildQuery(q);
  const { results } = await env.DB.prepare(sql).bind(...args).all();
  const out = [], get = getter(env);
  for (const r of results) {
    const data = JSON.parse(r.data);
    if (await allow("list", r.path, user, data, null, get)) out.push({ path: r.path, data, ver: r.ver });
  }
  return out;
}

async function mget(env, user, rawPaths) {
  const paths = [...new Set((rawPaths || []).filter(p => typeof p === "string" && p.split("/").length % 2 === 0))].slice(0, 50);
  if (!paths.length) return [];
  const ph = paths.map(() => "?").join(",");
  const { results } = await env.DB.prepare(`SELECT path, data, ver FROM docs WHERE path IN (${ph})`).bind(...paths).all();
  const byPath = new Map(results.map(r => [r.path, { data: JSON.parse(r.data), ver: r.ver }]));
  const get = getter(env), docs = [];
  for (const p of paths) {
    const r = byPath.get(p) || { data: null, ver: 0 };
    if (await allow("get", p, user, r.data, null, get)) docs.push({ path: p, data: r.data, ver: r.ver });
  }
  return docs;
}

const isMap = v => v && typeof v === "object" && !Array.isArray(v);
function put(o, k, v, merge) {
  if (v?.__t === "del") delete o[k];
  else if (v?.__t === "inc") o[k] = (Number(o[k]) || 0) + v.n;
  else if (v?.__t === "union") o[k] = [...new Set([...(o[k] || []), ...v.v])];
  else if (v?.__t === "remove") o[k] = (o[k] || []).filter(x => !v.v.includes(x));
  else if (v?.__t === "ts") o[k] = { __ts: Date.now() };
  else if (isMap(v) && v.__ts === undefined) {
    const into = merge && isMap(o[k]) ? o[k] : {};
    for (const [x, y] of Object.entries(v)) put(into, x, y, merge);
    o[k] = into;
  } else o[k] = v;
}
function apply(old, w) {
  const out = w.type === "update" || w.merge ? structuredClone(old || {}) : {};
  for (let [k, v] of Object.entries(w.data)) {
    let o = out;
    if (w.type === "update") {
      const ks = k.split(".");
      k = ks.pop();
      for (const s of ks) o = o[s] ??= {};
    }
    put(o, k, v, !!w.merge);
  }
  return out;
}

function memberStatements(env, path, data) {
  const parent = parentOf(path);
  if (!MEMBER_PARENTS.has(parent)) return [];
  const out = [env.DB.prepare("DELETE FROM doc_members WHERE path=?").bind(path)];
  if (data) {
    for (const f of MEMBER_FIELDS) {
      if (!Array.isArray(data[f])) continue;
      for (const v of data[f]) {
        if (typeof v === "string") {
          out.push(env.DB.prepare("INSERT OR IGNORE INTO doc_members VALUES(?,?,?,?)").bind(parent, f, v, path));
        }
      }
    }
  }
  return out;
}

// writes: [{type:set|update|delete, path, data, merge}], reads: [{path, ver}]
async function commit(env, user, writes, reads = []) {
  const get = getter(env), cache = new Map(), stmts = [], before = new Map(), beforeMembers = new Map(), touched = new Map();
  const guard = (path, ver) => env.DB.prepare("INSERT INTO guard SELECT 1 WHERE COALESCE((SELECT ver FROM docs WHERE path=?),0) != ?").bind(path, ver);
  for (const r of reads) stmts.push(guard(r.path, r.ver));
  for (const w of writes) {
    if (w.path.split("/").length % 2) throw new Error("bad path");
    if (!cache.has(w.path)) {
      const r = await row(env, w.path);
      cache.set(w.path, r.data);
      before.set(w.path, JSON.stringify(r.data));
      beforeMembers.set(w.path, memberList(r.data));
      stmts.push(guard(w.path, r.ver));
    }
    const old = cache.get(w.path);
    if (w.type === "update" && !old) throw new Error("not found");
    const next = w.type === "delete" ? null : apply(old, w);
    const op = !next ? "delete" : old ? "update" : "create";
    if (!(op === "delete" && !old) && !(await allow(op, w.path, user, old, next, get))) throw new Error("permission-denied");
    cache.set(w.path, next);
    const who = touched.get(w.path) || new Set();
    for (const m of [...memberList(old), ...memberList(next)]) who.add(m);
    touched.set(w.path, who);
  }
  const saved = [];
  const baseVer = Date.now() * 1000;
  let seqIdx = 0;
  let changed = false;
  for (const [path, data] of cache) {
    if (JSON.stringify(data) === before.get(path)) {
      touched.delete(path);
      continue;
    }
    changed = true;
    const ver = data ? baseVer + (Math.random() * 900 | 0) + seqIdx++ : 0;
    stmts.push(data
      ? env.DB.prepare("INSERT INTO docs VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data, ver=excluded.ver").bind(path, parentOf(path), JSON.stringify(data), ver)
      : env.DB.prepare("DELETE FROM docs WHERE path=?").bind(path));
    const oldM = beforeMembers.get(path) || [];
    const newM = memberList(data);
    const memChanged = !sameSet(oldM, newM) || (!data && oldM.length > 0);
    if (memChanged || !data) stmts.push(...memberStatements(env, path, data));
    saved.push({ path, data, ver });
  }
  if (!changed) return { paths: [], saved: [] };
  await env.DB.batch(stmts);
  const paths = [...touched].map(([path, who]) => {
    const oldM = beforeMembers.get(path) || [];
    const newM = memberList(cache.get(path));
    return [path, [...who], !sameSet(oldM, newM) ? newM : null];
  });
  return { paths, saved };
}

function chatScope(target) {
  const path = target.split("#")[0];
  const seg = path.split("/");
  return seg[0] === "chats" && seg[1] ? seg.slice(0, 2).join("/") : null;
}

async function permitted(env, user, targets) {
  const get = getter(env), ok = [], checks = {};
  for (const t of (targets || []).slice(0, 300)) {
    const [path, owner] = t.split("#");
    if (owner && owner !== user.uid) continue;
    if (!owner && (path === "chats" || path === "groups")) continue;
    const check = chatScope(t);
    if (!check) { ok.push(t); continue; }
    if (!(check in checks)) checks[check] = !!(await allow("get", check, user, null, null, get));
    if (checks[check]) ok.push(t);
  }
  return { ok, checks };
}

async function checkHomeOldMessages(env, token, docs) {
  const missing = docs.filter(d => !d.data.lastMsg).slice(0, 60);
  if (!missing.length) return false;
  const pairs = missing.map(d => [d.path, "_mig/m_" + d.path.split("/")[1]]);
  const needHubCheck = await hub(env).migMissing(pairs.map(x => x[1]));
  if (!needHubCheck.length) return false;
  const foundInDb = await hasMarks(env, needHubCheck);
  if (foundInDb.size) await hub(env).markMig({ keys: [...foundInDb] });
  const needSet = new Set(needHubCheck.filter(k => !foundInDb.has(k)));
  if (!needSet.size) return false;
  let imported = false;
  const doneKeys = [];
  for (const [chatPath, mark] of pairs) {
    if (!needSet.has(mark)) continue;
    try {
      imported = (await oldMessages(env, token, chatPath + "/messages")) || imported;
      doneKeys.push(mark);
    } catch (e) {
      console.error("oldMessages", chatPath, e);
    }
  }
  if (doneKeys.length) await hub(env).markMig({ keys: doneKeys });
  return imported;
}

export async function handleDb(request, env, ctx) {
  try {
    const url = new URL(request.url);
    if (url.pathname === "/api/live") {
      if (request.headers.get("Upgrade") !== "websocket") return json(426, { error: "websocket only" });
      return hub(env).fetch(request);
    }
    const t = (request.headers.get("Authorization") || "").slice(7);
    const user = t ? await verify(t) : { uid: null };
    const b = await request.json();
    const at = Date.now();
    // Lightweight sync checks Hub only (no migration, no schema check, zero D1 reads when cached).
    if (b.op === "sync") {
      return json(200, await hub(env).sync(user, b.targets, b.want));
    }
    await ensureSchema(env);
    if (user.uid) await ensureMigrated(env, t, user.uid);
    if (b.op === "get") {
      const r = await row(env, b.path);
      if (!(await allow("get", b.path, user, r.data, null, getter(env)))) throw new Error("permission-denied");
      return json(200, { ...r, at });
    }
    if (b.op === "mget") {
      const docs = await mget(env, user, b.paths);
      return json(200, { docs, at });
    }
    if (b.op === "query") {
      if (user.uid) await ensureOldMessages(env, t, b.parent);
      let docs = await query(env, user, b);
      if (b.parent === "chats" && user.uid && docs.some(d => !d.data.lastMsg)) {
        const imported = await checkHomeOldMessages(env, t, docs);
        if (imported) docs = await query(env, user, b);
      }
      return json(200, { docs, at });
    }
    if (b.op === "commit") {
      const { paths, saved } = await commit(env, user, b.writes, b.reads);
      let seq = 0;
      if (paths.length) {
        try { seq = await hub(env).changed(paths); }
        catch { ctx.waitUntil(hub(env).changed(paths)); }
      }
      return json(200, { ok: true, saved, seq });
    }
    return json(400, { error: "bad op" });
  } catch (e) {
    const m = String(e.message);
    if (m.includes("no such table: doc_members")) {
      schemaReady = false;
      hub(env).setMeta({ schema: false }).catch(() => {});
    }
    const status = m === "bad token" ? 401 : m === "permission-denied" ? 403 : m.includes("CHECK constraint") ? 409 : 400;
    return json(status, { error: m });
  }
}

export class Hub extends DurableObject {
  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
  async log() {
    return this.l ||= await this.ctx.storage.get("log") || { floor: Date.now(), last: Date.now(), paths: {} };
  }
  async meta() {
    return this.m ||= await this.ctx.storage.get("meta") || { schema: false, profiles: false };
  }
  async getMeta() {
    return { ...(await this.meta()) };
  }
  async setMeta(patch) {
    const m = await this.meta();
    Object.assign(m, patch);
    await this.ctx.storage.put("meta", m);
    return m;
  }
  async hasMigKey(key) {
    this.mig ||= new Set();
    if (this.mig.has(key)) return true;
    const v = await this.ctx.storage.get("k:" + key);
    if (v) { this.mig.add(key); return true; }
    return false;
  }
  async migState(uid) {
    const m = await this.meta();
    const user = await this.hasMigKey("_mig/" + uid);
    return { profiles: !!m.profiles, user };
  }
  async migMissing(keys) {
    const missing = [];
    for (const k of keys || []) if (!(await this.hasMigKey(k))) missing.push(k);
    return missing;
  }
  async markMig({ profiles, keys } = {}) {
    if (profiles) await this.setMeta({ profiles: true });
    if (keys?.length) {
      this.mig ||= new Set();
      const batch = {};
      for (const k of keys) {
        this.mig.add(k);
        batch["k:" + k] = 1;
      }
      await this.ctx.storage.put(batch);
    }
  }
  // Cache chat access per user inside Hub so reconnects and sync checks avoid D1 reads.
  async resolveAllowed(user, targets) {
    const list = (targets || []).slice(0, 300);
    if (!user?.uid) return [];
    this.perm ||= new Map();
    let uMap = this.perm.get(user.uid);
    if (!uMap) {
      if (this.perm.size > 2000) this.perm.clear();
      uMap = new Map();
      this.perm.set(user.uid, uMap);
    }
    const now = Date.now();
    const ok = [], unknown = [];
    for (const t of list) {
      const [path, owner] = t.split("#");
      if (owner && owner !== user.uid) continue;
      if (!owner && (path === "chats" || path === "groups")) continue;
      const scope = chatScope(t);
      if (!scope) { ok.push(t); continue; }
      const c = uMap.get(scope);
      if (c && now - c.at < (c.ok ? ALLOW_TTL : DENY_TTL)) {
        if (c.ok) ok.push(t);
      } else {
        unknown.push(t);
      }
    }
    if (unknown.length) {
      const res = await permitted(this.env, user, unknown);
      for (const [scope, allowed] of Object.entries(res.checks)) {
        uMap.set(scope, { ok: allowed, at: now });
      }
      for (const t of res.ok) ok.push(t);
    }
    return ok;
  }
  invalidateChat(chatPath, keepUids) {
    const keep = Array.isArray(keepUids) ? new Set(keepUids) : null;
    if (this.perm) {
      for (const [uid, uMap] of this.perm) {
        if (!keep || !keep.has(uid)) uMap.delete(chatPath);
      }
    }
    if (this.ok) {
      const wsById = new Map();
      for (const ws of this.ctx.getWebSockets()) {
        const att = ws.deserializeAttachment();
        if (att?.id) wsById.set(att.id, att.uid || null);
      }
      for (const [id, list] of this.ok) {
        const wsUid = wsById.get(id);
        if (keep && wsUid && keep.has(wsUid)) continue;
        const next = list.filter(t => chatScope(t) !== chatPath);
        if (next.length !== list.length) {
          this.ok.set(id, next);
          this.ctx.storage.put("t:" + id, next).catch(() => {});
        }
      }
    }
  }
  answer(log, ok, want = []) {
    const hits = {}, deny = [], done = {};
    for (const [target, since] of want) {
      if (!ok.includes(target)) { deny.push(target); continue; }
      done[target] = since;
      if (since >= log.last) continue;
      if (since < log.floor) { hits[target] = null; continue; }
      const [base, uid] = target.split("#");
      const found = Object.entries(log.paths)
        .filter(([p, [t, who]]) => t > since && (uid ? parentOf(p) === base && who.includes(uid) : p === base || parentOf(p) === base))
        .map(([p, [t]]) => [p, t]);
      if (found.length) hits[target] = found;
    }
    return { seq: log.last, hits, deny, done };
  }
  async sync(user, targets, want) {
    const ok = await this.resolveAllowed(user, targets);
    return this.answer(await this.log(), ok, want);
  }
  async allowed(ws) {
    const id = ws.deserializeAttachment()?.id;
    if (!id) return [];
    this.ok ||= new Map();
    if (!this.ok.has(id)) this.ok.set(id, await this.ctx.storage.get("t:" + id) || []);
    return this.ok.get(id);
  }
  async webSocketMessage(ws, msg) {
    try {
      const { token, targets, want } = JSON.parse(msg);
      if (token) {
        const user = await verify(token);
        const id = ws.deserializeAttachment()?.id || crypto.randomUUID();
        ws.serializeAttachment({ id, uid: user.uid });
        const old = await this.allowed(ws);
        const req = (targets || []).slice(0, 300);
        const kept = req.filter(x => old.includes(x));
        const extra = req.filter(x => !old.includes(x));
        const ok = [...kept, ...(extra.length ? await this.resolveAllowed(user, extra) : [])];
        this.ok.set(id, ok);
        if (JSON.stringify(old) !== JSON.stringify(ok)) await this.ctx.storage.put("t:" + id, ok);
      }
      (this.want ||= new Map()).set(ws, want || []);
      ws.send(JSON.stringify(this.answer(await this.log(), await this.allowed(ws), want)));
    } catch { ws.close(4001, "bad request"); }
  }
  async webSocketClose(ws) { await this.drop(ws); }
  async webSocketError(ws) { await this.drop(ws); }
  async drop(ws) {
    this.want?.delete(ws);
    const id = ws.deserializeAttachment()?.id;
    if (id) { this.ok?.delete(id); await this.ctx.storage.delete("t:" + id); }
  }
  async changed(items) {
    const log = await this.log(), t = Math.max(Date.now(), log.last + 1);
    log.last = t;
    for (const [p, who, nextMembers] of items) {
      log.paths[p] = [t, who];
      if (nextMembers && p.startsWith("chats/") && p.split("/").length === 2) {
        this.invalidateChat(p, nextMembers);
      }
    }
    const keys = Object.keys(log.paths);
    if (keys.length > 2000) {
      keys.sort((a, b) => log.paths[a][0] - log.paths[b][0]);
      for (const k of keys.slice(0, 500)) { log.floor = Math.max(log.floor, log.paths[k][0]); delete log.paths[k]; }
    }
    await this.ctx.storage.put("log", log);
    for (const ws of this.ctx.getWebSockets()) {
      const ok = await this.allowed(ws), seen = new Map(this.want?.get(ws) || []);
      const out = this.answer(log, ok, ok.map(x => [x, seen.get(x) ?? t - 1]));
      if (Object.keys(out.hits).length) try { ws.send(JSON.stringify(out)); } catch {}
    }
    return t;
  }
}
