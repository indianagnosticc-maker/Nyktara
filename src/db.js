import { DurableObject } from "cloudflare:workers";
import { allow } from "./rules.js";
import { json } from "./yuki.js";
import { migrate, oldMessages } from "./migrate.js";

const PROJECT = "yuki-820b3";
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const part = s => JSON.parse(new TextDecoder().decode(bytes(s)));
let keys, keysAt = 0;

async function verify(token) {
  const [h, p, s] = token.split(".");
  if (Date.now() - keysAt > 3600e3) {
    keys = (await (await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")).json()).keys;
    keysAt = Date.now();
  }
  const head = part(h), c = part(p);
  const jwk = keys.find(k => k.kid === head.kid);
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
// ek request me same doc ek hi baar padho (group permission check)
const getter = env => {
  const seen = new Map();
  return p => seen.get(p) || seen.set(p, row(env, p).then(r => r.data)).get(p);
};
const parentOf = p => p.slice(0, p.lastIndexOf("/"));
const field = f => {
  if (!/^[A-Za-z0-9_.]+$/.test(f)) throw new Error("bad field");
  return `json_extract(data,'$.${f}${f === "at" ? ".__ts" : ""}')`;
};

async function query(env, user, q) {
  let sql = "SELECT path, data, ver FROM docs WHERE parent=?";
  const args = [q.parent];
  for (const [f, op, v] of q.where || []) {
    if (op === "array-contains") { field(f); sql += ` AND EXISTS(SELECT 1 FROM json_each(data,'$.${f}') WHERE value=?)`; }
    else if (["==", ">=", "<="].includes(op)) sql += ` AND ${field(f)} ${op === "==" ? "=" : op} ?`;
    else throw new Error("bad operator");
    args.push(v?.__ts ?? v);
  }
  if (q.orderBy) sql += ` ORDER BY ${field(q.orderBy[0])} ${q.orderBy[1] === "desc" ? "DESC" : "ASC"}`;
  if (q.after !== undefined && q.orderBy) {
    const cmp = q.orderBy[1] === "desc" ? "<" : ">";
    sql = sql.replace(" ORDER BY", ` AND ${field(q.orderBy[0])} ${cmp} ? ORDER BY`);
    args.push(q.after?.__ts ?? q.after);
  }
  sql += " LIMIT " + Math.min(Math.max(q.limit | 0 || 500, 1), 500);
  const { results } = await env.DB.prepare(sql).bind(...args).all();
  const out = [], get = getter(env);
  for (const r of results) {
    const data = JSON.parse(r.data);
    if (await allow("list", r.path, user, data, null, get)) out.push({ path: r.path, data, ver: r.ver });
  }
  return out;
}

const isMap = v => v && typeof v === "object" && !Array.isArray(v);
function put(o, k, v, merge) {
  if (v?.__t === "del") delete o[k];
  else if (v?.__t === "inc") o[k] = (Number(o[k]) || 0) + v.n;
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

// writes: [{type:set|update|delete, path, data, merge}], reads: [{path, ver}]
async function commit(env, user, writes, reads = []) {
  const get = getter(env), cache = new Map(), stmts = [], mine = new Set();
  const guard = (path, ver) => env.DB.prepare("INSERT INTO guard SELECT 1 WHERE COALESCE((SELECT ver FROM docs WHERE path=?),0) != ?").bind(path, ver);
  for (const r of reads) stmts.push(guard(r.path, r.ver));
  for (const w of writes) {
    if (w.path.split("/").length % 2) throw new Error("bad path");
    if (!cache.has(w.path)) {
      const r = await row(env, w.path);
      cache.set(w.path, r.data);
      stmts.push(guard(w.path, r.ver));
    }
    const old = cache.get(w.path);
    if (w.type === "update" && !old) throw new Error("not found");
    const next = w.type === "delete" ? null : apply(old, w);
    const op = !next ? "delete" : old ? "update" : "create";
    if (!(op === "delete" && !old) && !(await allow(op, w.path, user, old, next, get))) throw new Error("permission-denied");
    cache.set(w.path, next);
    for (const m of [old, next].flatMap(d => [...(d?.users || []), ...(d?.members || [])])) mine.add(parentOf(w.path) + "#" + m);
  }
  for (const [path, data] of cache) {
    stmts.push(data
      ? env.DB.prepare("INSERT INTO docs VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data, ver=excluded.ver").bind(path, parentOf(path), JSON.stringify(data), Date.now() * 1000 + (Math.random() * 1000 | 0))
      : env.DB.prepare("DELETE FROM docs WHERE path=?").bind(path));
  }
  await env.DB.batch(stmts);
  return [...cache.keys(), ...mine];
}

const migrated = new Set();
const hub = env => env.HUB.get(env.HUB.idFromName("main"));

export async function handleDb(request, env, ctx) {
  try {
    const url = new URL(request.url);
    if (url.pathname === "/api/live") {
      if (request.headers.get("Upgrade") !== "websocket") return json(426, { error: "websocket only" });
      return hub(env).fetch(request);
    }
    const t = (request.headers.get("Authorization") || "").slice(7);
    const user = t ? await verify(t) : { uid: null };
    if (user.uid && !migrated.has(user.uid)) { await migrate(env, t); migrated.add(user.uid); }
    const b = await request.json();
    if (b.op === "get") {
      const r = await row(env, b.path);
      if (!(await allow("get", b.path, user, r.data, null, getter(env)))) throw new Error("permission-denied");
      return json(200, r);
    }
    if (b.op === "query" && user.uid) await oldMessages(env, t, b.parent);
    if (b.op === "query") {
      let docs = await query(env, user, b);
      // home screen: purani chats ke last message bhi laao, "No messages yet" na dikhe
      if (b.parent === "chats" && user.uid && docs.some(d => !d.data.lastMsg)) {
        for (const d of docs.filter(d => !d.data.lastMsg).slice(0, 60)) {
          try { await oldMessages(env, t, d.path + "/messages"); } catch (e) { console.error("oldMessages", d.path, e); }
        }
        docs = await query(env, user, b);
      }
      return json(200, { docs });
    }
    if (b.op === "commit") {
      const paths = await commit(env, user, b.writes, b.reads);
      ctx.waitUntil(hub(env).changed(paths));
      return json(200, { ok: true });
    }
    return json(400, { error: "bad op" });
  } catch (e) {
    const m = String(e.message);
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
  // client: {token, targets:[doc ya collection path]}
  async webSocketMessage(ws, msg) {
    try {
      const { token, targets, ping } = JSON.parse(msg);
      if (ping) return;
      const user = await verify(token), get = getter(this.env), ok = [];
      for (const t of targets.slice(0, 100)) {
        const [path, owner] = t.split("#");
        if (owner && owner !== user.uid) continue;
        if (!owner && (path === "chats" || path === "groups")) continue;
        const seg = path.split("/");
        // chat ke andar ki activity sirf members ko dikhe
        const check = seg[0] === "chats" && seg[1] ? seg.slice(0, 2).join("/") : null;
        if (!check || await allow("get", check, user, null, null, get)) ok.push(t);
      }
      // lambi list attachment me fit nahi hoti, isliye storage me
      const id = ws.deserializeAttachment()?.id || crypto.randomUUID();
      await this.ctx.storage.put("t:" + id, ok);
      ws.serializeAttachment({ id });
    } catch { ws.close(4001, "bad request"); }
  }
  async webSocketClose(ws) { await this.drop(ws); }
  async webSocketError(ws) { await this.drop(ws); }
  async drop(ws) {
    const id = ws.deserializeAttachment()?.id;
    if (id) await this.ctx.storage.delete("t:" + id);
  }
  async changed(paths) {
    for (const ws of this.ctx.getWebSockets()) {
      const id = ws.deserializeAttachment()?.id;
      const t = (id && await this.ctx.storage.get("t:" + id)) || [];
      const hit = t.filter(x => paths.some(p => p === x || (!p.includes("#") && parentOf(p) === x)));
      if (hit.length) try { ws.send(JSON.stringify({ changed: hit, paths: paths.filter(p => !p.includes("#") && (hit.includes(p) || hit.includes(parentOf(p)) || hit.some(h => h.startsWith(parentOf(p) + "#")))) })); } catch {}
    }
  }
}
