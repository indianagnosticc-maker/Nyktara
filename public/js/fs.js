// Firestore jaisa chhota client: data Cloudflare D1 se, login Firebase Auth se.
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

async function token() {
  const auth = getAuth(getApp());
  await auth.authStateReady();
  return auth.currentUser ? auth.currentUser.getIdToken() : "";
}
async function api(body) {
  const res = await fetch("/api/db", { method: "POST", keepalive: body.op === "commit" && JSON.stringify(body).length < 20000, headers: { Authorization: "Bearer " + await token() }, body: JSON.stringify(body) });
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

const isDoc = r => r.path.split("/").length % 2 === 0;
const meta = { fromCache: false, hasPendingWrites: false };
const snap = (path, data, ver) => ({ ...ref(path), ref: ref(path), ver, metadata: meta, exists: () => !!data, data: () => data ? dec(data) : undefined });
const list = docs => {
  const all = docs.map(d => snap(d.path, d.data, d.ver));
  return { docs: all, size: all.length, empty: !all.length, metadata: meta, forEach: f => all.forEach(f) };
};
// device cache: pehle phone me saved wala dikhao, phir server se fresh laao
const uid = () => { try { return getAuth(getApp()).currentUser?.uid || ""; } catch { return ""; } };
const ckey = k => "nyfs1:" + uid() + ":" + k;
const cget = k => { try { const v = uid() && localStorage.getItem(ckey(k)); const o = v ? JSON.parse(v) : null; return o && o.t ? o.v : o; } catch { return null; } };
const cage = k => { try { const v = uid() && localStorage.getItem(ckey(k)); const o = v ? JSON.parse(v) : null; return o?.t ? Date.now() - o.t : Infinity; } catch { return Infinity; } };
const cset = (k, v) => { if (Array.isArray(v) && !v.length) return; try { const t = JSON.stringify({ t: Date.now(), v }); if (!uid()) return; if (t.length < 400000) localStorage.setItem(ckey(k), t); else localStorage.removeItem(ckey(k)); } catch {} };
const qkey = q => JSON.stringify([q.path, enc(q.where), q.orderBy, q.limit, enc(q.after)]);

export async function getDoc(r, fresh) {
    try {
    const x = await api({ op: "get", path: r.path });
    cset("doc:" + r.path, x);
    return snap(r.path, x.data, x.ver);
  } catch (e) {
    const c = cget("doc:" + r.path);
    if (c) return snap(r.path, c.data, c.ver);
    throw e;
  }
}
export async function getDocs(q, fresh) {
  if (!fresh && cage("q:" + qkey(q)) < 120000) { const c = cget("q:" + qkey(q)); if (c?.length) return list(c); }
  let after = q.after;
  if (after?.data && q.orderBy) after = after.data()[q.orderBy[0]];
  try {
    const docs = (await api({ op: "query", parent: q.path, where: enc(q.where), orderBy: q.orderBy, limit: q.limit, after: enc(after) })).docs;
    cset("q:" + qkey(q), docs);
    return list(docs);
  } catch (e) {
    const c = cget("q:" + qkey(q));
    if (c) return list(c);
    throw e;
  }
}
export async function getCountFromServer(q) {
  const { size } = await getDocs(q);
  return { data: () => ({ count: size }) };
}

async function commit(writes, reads) {
  for (let i = 0; ; i++) {
    try { await api({ op: "commit", writes, reads }); break; }
    catch (e) { if (e.code !== "aborted" || reads || i > 4) throw e; }
  }
  // likhne ke baad purana cache hata do (pfp, naam turant badle)
  try { for (const w of writes) { localStorage.removeItem(ckey("doc:" + w.path)); const p = JSON.stringify([w.path.slice(0, w.path.lastIndexOf("/"))]).slice(0, -1); Object.keys(localStorage).filter(k => k.startsWith(ckey("q:" + p))).forEach(k => localStorage.removeItem(k)); } } catch {}
  refresh(writes.flatMap(w => [w.path, w.path.slice(0, w.path.lastIndexOf("/"))]));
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
let ws, timer;
function targetOf(r) {
  const mine = r.where?.find(w => w[1] === "array-contains");
  return mine ? r.path + "#" + mine[2] : r.path;
}
function refresh(paths) {
  for (const l of listeners) {
    if (!paths) l.run(undefined, true);
    else if (paths.includes(l.r.path)) l.run(paths.filter(p => p.slice(0, p.lastIndexOf("/")) === l.r.path), true);
  }
}
// sirf badle hue docs mangao; delete ho to null (poori list dobara)
async function delta(q, docs, paths) {
  const map = new Map(docs.map(d => [d.path, d]));
  const fresh = await Promise.all(paths.map(p => getDoc(ref(p), true)));
  for (const [i, p] of paths.entries()) {
    const d = fresh[i];
    if (!d.exists()) return null;
    map.set(p, d);
  }
  const [f, dir] = q.orderBy, val = d => { const v = d.data()[f]; return v?.ms ?? v; };
  const sorted = [...map.values()].sort((a, b) => (val(a) > val(b) ? 1 : val(a) < val(b) ? -1 : 0) * (dir === "desc" ? -1 : 1));
  const all = sorted.slice(0, q.limit || 500);
  cset("q:" + qkey(q), all.map(d => ({ path: d.path, ver: d.ver, data: enc(d.data()) })));
  return { docs: all, size: all.length, empty: !all.length, metadata: meta, forEach: fn => all.forEach(fn) };
}
async function subscribe() {
  if (ws?.readyState === 1) ws.send(JSON.stringify({ token: await token(), targets: [...new Set([...listeners].map(l => l.target))] }));
}
function connect() {
  if (ws && ws.readyState < 2) return subscribe();
  ws = new WebSocket(location.origin.replace(/^http/, "ws") + "/api/live");
  ws.onopen = async () => { await subscribe(); refresh(); };
  ws.onmessage = e => { const { changed, paths } = JSON.parse(e.data); for (const l of listeners) if (changed.includes(l.target)) l.run(paths?.filter(p => p === l.r.path || p.slice(0, p.lastIndexOf("/")) === l.r.path), true); };
  ws.onclose = () => { clearTimeout(timer); if (listeners.size) timer = setTimeout(connect, 3000); };
}
setInterval(() => { if (document.hidden || !listeners.size) return; if (ws?.readyState === 1) ws.send(JSON.stringify({ ping: 1 })); else connect(); refresh(); }, 3000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { connect(); refresh(); } });
window.addEventListener("online", () => { if (ws) ws.close(); connect(); refresh(); });
export function onSnapshot(r, ...args) {
  const [next, error] = args.filter(a => typeof a === "function");
  let busy = false, last, prev = new Map(), docs, full = false;
  const pending = new Set();
  const incremental = !isDoc(r) && r.orderBy && !r.after;
  const l = { r, target: targetOf(r), async run(paths, force) {
    paths?.length ? paths.forEach(p => pending.add(p)) : (full = true);
    if (busy) return;
    busy = true;
    try {
      do {
        const changed = [...pending], all = full;
        pending.clear();
        full = false;
        const s = isDoc(r) ? await getDoc(r, true) : (incremental && docs && !all && await delta(r, docs, changed)) || await getDocs(r, true);
        docs = s.docs;
        const sig = JSON.stringify(s.docs ? s.docs.map(d => [d.path, d.ver]) : [s.ver]);
        if (sig === last || !listeners.has(l)) continue;
        last = sig;
        if (s.docs) {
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
      } while (full || pending.size);
    } catch (e) { error ? error(e) : console.warn(e); }
    busy = false;
  } };
  listeners.add(l);
  const cKey = isDoc(r) ? "doc:" + r.path : "q:" + qkey(r);
  const cached = cget(cKey);
  if (cached) {
    const s = isDoc(r) ? snap(r.path, cached.data, cached.ver) : list(cached);
    docs = s.docs;
    last = JSON.stringify(s.docs ? s.docs.map(d => [d.path, d.ver]) : [s.ver]);
    if (s.docs) {
      prev = new Map(s.docs.map((d, i) => [d.path, { d, i }]));
      s.docChanges = () => s.docs.map((d, i) => ({ type: "added", doc: d, oldIndex: -1, newIndex: i }));
    }
    try { next(s); } catch (e) { console.error(e); }
  }
  l.run();
  connect();
  return () => { listeners.delete(l); subscribe(); };
}
