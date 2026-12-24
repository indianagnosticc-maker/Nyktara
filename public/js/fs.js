// Lightweight Firestore-compatible client backed by Cloudflare D1 + WebSocket Hub, with Firebase Auth.
import { getApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

export class Timestamp {
  constructor(ms) { this.ms = ms; this.seconds = Math.floor(ms / 1000); this.nanoseconds = (ms % 1000) * 1e6; }
  static now() { return new Timestamp(Date.now()); }
  static fromMillis(ms) { return new Timestamp(ms); }
  static fromDate(d) { return new Timestamp(d.getTime()); }
  toMillis() { return this.ms; }
  toDate() { return new Date(this.ms); }
  toJSON() { return { __ts: this.ms }; }
}
const enc = v => v instanceof Date ? { __ts: v.getTime() } : v instanceof Timestamp ? v.toJSON()
  : Array.isArray(v) ? v.map(enc) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(e => e[1] !== undefined).map(([k, x]) => [k, enc(x)])) : v;
const dec = v => v?.__ts !== undefined ? new Timestamp(v.__ts) : Array.isArray(v) ? v.map(dec)
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)])) : v;

async function token(force = false) {
  const auth = getAuth(getApp());
  await auth.authStateReady();
  return auth.currentUser ? auth.currentUser.getIdToken(force) : "";
}
async function api(body) {
  const res = await fetch("/api/db", {
    method: "POST",
    keepalive: body.op === "commit" && JSON.stringify(body).length < 20000,
    headers: { Authorization: "Bearer " + await token() },
    body: JSON.stringify(body)
  });
  const out = await res.json();
  if (!res.ok) throw Object.assign(new Error(out.error), { code: res.status === 403 ? "permission-denied" : res.status === 409 ? "aborted" : "unavailable" });
  return out;
}

export const getFirestore = () => ({ path: "" });
export const initializeFirestore = getFirestore;
export const persistentLocalCache = () => ({});
export const persistentMultipleTabManager = () => ({});
const ref = path => ({ path, id: path.split("/").pop() });
const join = (base, parts) => [base.path, ...parts].filter(Boolean).join("/");
export const collection = (base, ...p) => ref(join(base, p));
export const doc = (base, ...p) => ref(join(base, p.length ? p : [crypto.randomUUID().replace(/-/g, "")]));
export const where = (...w) => ({ where: w });
export const orderBy = (f, d = "asc") => ({ orderBy: [f, d] });
export const limit = n => ({ limit: n });
export const startAfter = v => ({ after: v });
export const query = (base, ...parts) => {
  const q = { path: base.path, where: [...(base.where || [])], orderBy: base.orderBy, limit: base.limit, after: base.after };
  for (const p of parts) p.where ? q.where.push(p.where) : Object.assign(q, p);
  return q;
};
export const serverTimestamp = () => ({ __t: "ts" });
export const increment = n => ({ __t: "inc", n });
export const deleteField = () => ({ __t: "del" });
export const arrayUnion = (...v) => ({ __t: "union", v: v.map(enc) });
export const arrayRemove = (...v) => ({ __t: "remove", v: v.map(enc) });

const isDoc = r => r.path.split("/").length % 2 === 0;
const meta = { fromCache: false, hasPendingWrites: false };
const snap = (path, data, ver) => ({ ...ref(path), ref: ref(path), ver, metadata: meta, exists: () => !!data, data: () => data ? dec(data) : undefined });
const list = docs => {
  const all = docs.map(d => snap(d.path, d.data, d.ver));
  return { docs: all, size: all.length, empty: !all.length, metadata: meta, forEach: f => all.forEach(f) };
};

// Local device cache (IndexedDB) + short in-memory caches and in-flight deduplication.
const uid = () => { try { return getAuth(getApp()).currentUser?.uid || ""; } catch { return ""; } };
const idb = new Promise(res => {
  try {
    const o = indexedDB.open("nyfs2", 1);
    o.onupgradeneeded = () => o.result.createObjectStore("kv");
    o.onsuccess = () => res(o.result);
    o.onerror = () => res(null);
  } catch { res(null); }
});
const store = async (mode, fn) => {
  const db = await idb;
  if (!db) return;
  return new Promise(res => {
    try {
      const q = fn(db.transaction("kv", mode).objectStore("kv"));
      q.onsuccess = () => res(q.result);
      q.onerror = () => res();
    } catch { res(); }
  });
};
const cget = k => uid() ? store("readonly", o => o.get(uid() + ":" + k)) : Promise.resolve();
const cset = (k, v) => uid() && store("readwrite", o => o.put(v, uid() + ":" + k));
const cdel = k => uid() && store("readwrite", o => o.delete(uid() + ":" + k));
try { Object.keys(localStorage).filter(k => k.startsWith("nyfs1:")).forEach(k => localStorage.removeItem(k)); } catch {}

const qkey = q => JSON.stringify([q.path, enc(q.where), q.orderBy, q.limit, enc(q.after)]);
const once = new Map();
const docMem = new Map();
const inflightDoc = new Map();
const inflightQ = new Map();
const USER_CACHE_TTL = 1800000; // 30m for other users' profiles; evicted instantly on live update.
const QUERY_CACHE_TTL = 120000; // 2m for one-shot getDocs.

const rememberDoc = (path, x) => {
  const entry = { data: x.data, ver: x.ver, time: Date.now() };
  if (x.data) {
    docMem.set(path, entry);
    cset("d:" + path, entry);
  } else {
    docMem.delete(path);
    cdel("d:" + path);
  }
  return x;
};

const get = path => {
  const cur = inflightDoc.get(path);
  if (cur) return cur;
  const p = api({ op: "get", path })
    .then(x => rememberDoc(path, x))
    .finally(() => inflightDoc.delete(path));
  inflightDoc.set(path, p);
  return p;
};

const mget = async paths => {
  const uniq = [...new Set(paths)];
  if (!uniq.length) return new Map();
  if (uniq.length === 1) {
    try {
      const x = await get(uniq[0]);
      return new Map([[uniq[0], x]]);
    } catch (e) {
      if (e.code === "permission-denied") return new Map();
      throw e;
    }
  }
  const out = new Map();
  for (let i = 0; i < uniq.length; i += 50) {
    const chunk = uniq.slice(i, i + 50);
    const { docs } = await api({ op: "mget", paths: chunk });
    for (const d of docs) {
      rememberDoc(d.path, d);
      out.set(d.path, d);
    }
  }
  return out;
};

const ask = q => {
  let after = q.after;
  if (after?.data && q.orderBy) after = after.data()[q.orderBy[0]];
  const payload = { op: "query", parent: q.path, where: enc(q.where), orderBy: q.orderBy, limit: q.limit, after: enc(after) };
  const k = uid() + JSON.stringify(payload);
  const cur = inflightQ.get(k);
  if (cur) return cur;
  const p = api(payload).finally(() => inflightQ.delete(k));
  inflightQ.set(k, p);
  return p;
};

export async function getDoc(r, fresh) {
  const isOtherUser = r.path.startsWith("users/") && r.id !== uid();
  if (!fresh && isOtherUser) {
    const mem = docMem.get(r.path);
    if (mem?.data && Date.now() - mem.time < USER_CACHE_TTL) return snap(r.path, mem.data, mem.ver);
  }
  const c = !fresh ? await cget("d:" + r.path) : null;
  if (!fresh && isOtherUser && c?.data && Date.now() - c.time < USER_CACHE_TTL) {
    docMem.set(r.path, c);
    return snap(r.path, c.data, c.ver);
  }
  try {
    const x = await get(r.path);
    return snap(r.path, x.data, x.ver);
  } catch (e) {
    if (c?.data && !fresh) return snap(r.path, c.data, c.ver);
    throw e;
  }
}

export async function getDocs(q, fresh) {
  const k = uid() + qkey({ ...q, after: q.after?.data ? q.after.id : q.after }), c = once.get(k);
  if (!fresh && c && Date.now() - c.time < QUERY_CACHE_TTL) return list(c.docs);
  try {
    const { docs } = await ask(q);
    if (docs.length) once.set(k, { docs, time: Date.now(), path: q.path });
    return list(docs);
  } catch (e) {
    if (c) return list(c.docs);
    throw e;
  }
}

export async function getCountFromServer(q) {
  const { size } = await getDocs(q);
  return { data: () => ({ count: size }) };
}

async function commit(writes, reads) {
  let out;
  for (let i = 0; ; i++) {
    try { out = await api({ op: "commit", writes, reads }); break; }
    catch (e) { if (e.code !== "aborted" || reads || i > 4) throw e; }
  }
  const paths = writes.flatMap(w => [w.path, w.path.slice(0, w.path.lastIndexOf("/"))]);
  for (const [k, c] of once) if (paths.includes(c.path)) once.delete(k);
  if (out?.saved) {
    for (const s of out.saved) rememberDoc(s.path, s);
    applySaved(out.saved, out.seq || 0);
  } else {
    for (const w of writes) { docMem.delete(w.path); await cdel("d:" + w.path); }
    refresh(writes.map(w => w.path));
  }
  if (writes.some(w => w.path.startsWith("groups/"))) subscribe();
}

const W = {
  set: (r, data, o) => ({ type: "set", path: r.path, data: enc(data), merge: !!(o?.merge || o?.mergeFields) }),
  update: (r, data) => ({ type: "update", path: r.path, data: enc(data) }),
  delete: r => ({ type: "delete", path: r.path })
};
export const setDoc = (r, d, o) => commit([W.set(r, d, o)]);
export const updateDoc = (r, d) => commit([W.update(r, d)]);
export const deleteDoc = r => commit([W.delete(r)]);
export async function addDoc(c, d) { const r = doc(c); await setDoc(r, d); return r; }
const collector = writes => {
  const t = {};
  for (const k in W) t[k] = (...a) => (writes.push(W[k](...a)), t);
  return t;
};
export function writeBatch() {
  const writes = [];
  return Object.assign(collector(writes), { commit: () => commit(writes) });
}
export async function runTransaction(_, fn) {
  for (let i = 0; ; i++) {
    const writes = [], reads = [], t = collector(writes);
    t.get = async r => { const s = await getDoc(r, true); reads.push({ path: r.path, ver: s.ver }); return s; };
    const result = await fn(t);
    try { await commit(writes, reads); return result; }
    catch (e) { if (e.code !== "aborted" || i > 4) throw e; }
  }
}

const listeners = new Set();
let ws, timer, soon, heard = 0, retryMs = 1000, syncDelay = 10000, nextSyncAt = 0, forceAuth = false;
const WS_PING_MS = 25000;
const WS_STALE_MS = 35000;
const parentOf = p => p.slice(0, p.lastIndexOf("/"));
const targetOf = r => { const mine = r.where?.find(w => w[1] === "array-contains"); return mine ? r.path + "#" + mine[2] : r.path; };

function matches(q, d) {
  return (q.where || []).every(([f, op, v]) => {
    const x = f.split(".").reduce((o, k) => o?.[k], d), y = v?.ms ?? v;
    const a = x?.__ts ?? x;
    return op === "array-contains" ? !!x?.includes(y) : op === "==" ? a === y : op === ">=" ? a >= y : a <= y;
  });
}

function sortAndSlice(q, map, max) {
  const all = [...map.values()];
  if (q.orderBy) {
    const [f, dir] = q.orderBy;
    const getVal = d => {
      const raw = f.split(".").reduce((o, k) => o?.[k], d.data);
      return raw?.__ts ?? raw;
    };
    all.sort((a, b) => (getVal(a) > getVal(b) ? 1 : getVal(a) < getVal(b) ? -1 : 0) * (dir === "desc" ? -1 : 1));
  }
  return all.slice(0, max);
}

function refresh(paths) {
  for (const l of listeners) {
    const hit = paths.filter(p => p === l.r.path || parentOf(p) === l.r.path);
    if (hit.length) l.run(hit);
  }
}

// Apply server-returned committed docs immediately so the sender never reads its own writes back.
function applySaved(saved, seq) {
  if (!saved.length) return;
  for (const l of listeners) {
    const hit = saved.filter(s => s.path === l.r.path || parentOf(s.path) === l.r.path);
    if (!hit.length) continue;
    if (seq) for (const s of hit) l.seen.set(s.path, Math.max(l.seen.get(s.path) || 0, seq));
    if (!l.raw || l.r.after) { l.run(hit.map(s => s.path)); continue; }
    if (isDoc(l.r)) {
      const s = hit[hit.length - 1];
      if (l.raw[0]?.ver > s.ver) continue;
      l.raw = [{ path: s.path, data: s.data, ver: s.ver }];
      l.emit(l.raw);
      save(l);
      continue;
    }
    const map = new Map(l.raw.map(d => [d.path, d]));
    const max = l.r.limit || 500;
    let removed = false;
    for (const s of hit) {
      const cur = map.get(s.path);
      if (cur && cur.ver > s.ver) continue;
      if (s.data && matches(l.r, s.data)) map.set(s.path, { path: s.path, data: s.data, ver: s.ver });
      else if (map.delete(s.path)) removed = true;
    }
    if (removed && l.raw.length >= max) {
      l.run();
      continue;
    }
    l.raw = sortAndSlice(l.r, map, max);
    l.emit(l.raw);
    save(l);
  }
}

function wanted() {
  const m = new Map();
  for (const l of listeners) if (l.at != null) m.set(l.target, Math.min(l.at, m.get(l.target) ?? Infinity));
  return [...m];
}
const targets = () => [...new Set([...listeners].map(l => l.target))];

function receive({ seq, hits = {}, deny = [], done = {} }) {
  let again = false;
  for (const l of listeners) {
    if (deny.includes(l.target)) { if (!l.denied) l.denied = again = true; continue; }
    const covered = seq && l.at != null && l.at >= done[l.target];
    const h = hits[l.target];
    if (covered) l.at = Math.max(l.at, seq);
    if (!(l.target in hits)) continue;
    if (!h) { l.run(); continue; }
    const news = h.filter(([p, t]) => !(l.seen.get(p) >= t));
    for (const [p, t] of news) {
      l.seen.set(p, t);
      docMem.delete(p);
    }
    if (news.length) l.run(news.map(x => x[0]));
  }
  if (again) subscribe();
}

function subscribe() {
  clearTimeout(soon);
  soon = setTimeout(async () => {
    if (ws?.readyState !== 1) return;
    const t = await token(forceAuth);
    forceAuth = false;
    if (ws?.readyState === 1) ws.send(JSON.stringify({ token: t, targets: targets(), want: wanted() }));
  }, 30);
}

function connect() {
  if (!listeners.size) return;
  if (ws && ws.readyState < 2) return subscribe();
  const s = ws = new WebSocket(location.origin.replace(/^http/, "ws") + "/api/live");
  heard = Date.now();
  s.onopen = () => {
    if (s !== ws) return;
    retryMs = 1000;
    syncDelay = 10000;
    nextSyncAt = 0;
    heard = Date.now();
    subscribe();
  };
  s.onmessage = e => {
    if (s !== ws) return;
    heard = Date.now();
    retryMs = 1000;
    syncDelay = 10000;
    receive(JSON.parse(e.data));
  };
  s.onclose = e => {
    if (s !== ws) return;
    ws = null;
    if (e?.code === 4001) forceAuth = true;
    clearTimeout(timer);
    if (listeners.size && !document.hidden) {
      const wait = retryMs;
      retryMs = Math.min(retryMs * 2, 30000);
      timer = setTimeout(connect, wait);
    }
  };
}

function reconnect() {
  const old = ws;
  ws = null;
  try { old?.close(); } catch {}
  if (listeners.size && !document.hidden) connect();
}

// 25s lightweight heartbeat over WebSocket (zero D1 reads).
// HTTP sync fallback runs only when WS is down or stale, with backoff.
setInterval(async () => {
  if (document.hidden || !listeners.size) return;
  const now = Date.now();
  if (ws?.readyState === 1 && now - heard < WS_STALE_MS) {
    if (now - heard >= WS_PING_MS) ws.send(JSON.stringify({ want: wanted() }));
    return;
  }
  if (ws?.readyState === 0 && now - heard < WS_STALE_MS) return;
  reconnect();
  if (now < nextSyncAt) return;
  nextSyncAt = now + syncDelay;
  syncDelay = Math.min(syncDelay * 2, 60000);
  try { receive(await api({ op: "sync", targets: targets(), want: wanted() })); } catch {}
}, 5000);

const save = l => {
  if (!l.raw || l.at == null || l.pending.size) return;
  if (isDoc(l.r) ? !l.raw[0]?.data : !l.raw.length) return;
  cset(l.key, { docs: l.raw, at: l.at, full: l.full });
};

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    listeners.forEach(save);
    return;
  }
  retryMs = 1000;
  syncDelay = 10000;
  nextSyncAt = 0;
  if (!listeners.size) return;
  if (ws?.readyState === 1 && Date.now() - heard < WS_STALE_MS) {
    ws.send(JSON.stringify({ want: wanted() }));
  } else {
    reconnect();
  }
});
window.addEventListener("online", () => {
  retryMs = 1000;
  syncDelay = 10000;
  nextSyncAt = 0;
  reconnect();
});

async function delta(q, rows, paths) {
  if (!paths.length) return rows;
  if (paths.length > 20) return null;
  const map = new Map(rows.map(d => [d.path, d])), max = q.limit || 500;
  let removed = false;
  const fetched = await mget(paths);
  for (const p of paths) {
    const x = fetched.get(p);
    if (x?.data && matches(q, x.data)) map.set(p, { path: p, data: x.data, ver: x.ver });
    else if (map.delete(p)) removed = true;
  }
  if (removed && rows.length >= max) return null;
  return sortAndSlice(q, map, max);
}

export function onSnapshot(r, ...args) {
  const [next, error] = args.filter(a => typeof a === "function");
  const one = isDoc(r);
  let busy = true, all = false, last, prev = new Map();
  const emit = rows => {
    const s = one ? snap(r.path, rows[0].data, rows[0].ver) : list(rows);
    const sig = JSON.stringify(rows.map(d => [d.path, d.ver]));
    if (sig === last || !listeners.has(l)) return false;
    last = sig;
    if (!one) {
      const now = new Map(s.docs.map((d, i) => [d.path, { d, i }])), changes = [];
      for (const [p, { d, i }] of prev) if (!now.has(p)) changes.push({ type: "removed", doc: d, oldIndex: i, newIndex: -1 });
      for (const [p, { d, i }] of now) {
        const o = prev.get(p);
        if (!o || o.d.ver !== d.ver) changes.push({ type: o ? "modified" : "added", doc: d, oldIndex: o ? o.i : -1, newIndex: i });
      }
      prev = now;
      s.docChanges = () => changes;
    }
    try { next(s); } catch (e) { console.error(e); }
    return true;
  };
  const l = {
    r,
    target: targetOf(r),
    at: null,
    seen: new Map(),
    pending: new Set(),
    raw: null,
    full: 0,
    emit,
    async run(paths) {
      paths ? paths.forEach(p => l.pending.add(p)) : (all = true);
      if (busy) return;
      busy = true;
      let changed = [], whole = false;
      try {
        while (listeners.has(l) && (all || l.pending.size)) {
          changed = [...l.pending];
          whole = all || !l.raw || !!r.after;
          l.pending.clear();
          all = false;
          let rows = null;
          if (!whole && !one) rows = await delta(r, l.raw, changed);
          if (!rows) {
            const x = one ? await get(r.path) : await ask(r);
            rows = one ? [{ path: r.path, data: x.data, ver: x.ver }] : x.docs;
            l.at ??= x.at - 2000;
            l.full = Date.now();
            subscribe();
          }
          l.raw = rows;
          if (emit(rows) || whole) save(l);
        }
      } catch (e) {
        if (e.code !== "permission-denied") {
          changed.forEach(p => l.pending.add(p));
          all ||= whole;
          setTimeout(() => listeners.has(l) && l.run([]), 3000);
        }
        if (!l.raw || e.code === "permission-denied") error ? error(e) : console.warn(e);
      }
      busy = false;
    }
  };
  listeners.add(l);
  token().then(async () => {
    l.key = "l:" + (one ? r.path : qkey(r));
    const c = await cget(l.key);
    if (!listeners.has(l)) return;
    busy = false;
    if (c && !r.after && (one ? c.docs?.[0]?.data : c.docs?.length)) {
      l.raw = c.docs;
      l.full = c.full;
      emit(c.docs);
      if (Date.now() - c.full < 3 * 864e5) l.at = c.at;
      else all = true;
    } else all = true;
    if (all || l.pending.size) l.run([]);
    connect();
  }).catch(e => error?.(e));
  connect();
  return () => {
    save(l);
    listeners.delete(l);
    if (!listeners.size && ws) {
      const old = ws;
      ws = null;
      try { old.close(); } catch {}
      clearTimeout(timer);
    } else {
      subscribe();
    }
  };
}
