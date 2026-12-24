// One-time import from Firestore into D1 (profiles, usernames, groups, user chats, and chat messages).
const BASE = "https://firestore.googleapis.com/v1/projects/yuki-820b3/databases/(default)/documents/";
const MARK = "appSettings/imported";
const MEMBER_FIELDS = ["users", "members"];
let done = false;

const value = v => "mapValue" in v ? fields(v.mapValue.fields)
  : "arrayValue" in v ? (v.arrayValue.values || []).map(value)
  : "timestampValue" in v ? { __ts: Date.parse(v.timestampValue) }
  : "integerValue" in v ? Number(v.integerValue)
  : "nullValue" in v ? null : Object.values(v)[0];
const fields = (f = {}) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, value(v)]));

function memberRows(parent, path, data) {
  if (parent !== "chats" && parent !== "groups") return [];
  const out = [];
  for (const f of MEMBER_FIELDS) {
    if (!Array.isArray(data?.[f])) continue;
    for (const v of data[f]) {
      if (typeof v === "string") out.push([parent, f, v, path]);
    }
  }
  return out;
}

export async function hasMarks(env, paths) {
  const uniq = [...new Set(paths.filter(Boolean))];
  if (!uniq.length) return new Set();
  const found = new Set();
  for (let i = 0; i < uniq.length; i += 80) {
    const chunk = uniq.slice(i, i + 80);
    const ph = chunk.map(() => "?").join(",");
    const { results } = await env.DB.prepare(`SELECT path FROM docs WHERE path IN (${ph})`).bind(...chunk).all();
    for (const r of results || []) found.add(r.path);
  }
  return found;
}

async function readAll(col, token) {
  const out = [];
  let page = "";
  do {
    const res = await fetch(`${BASE}${col}?pageSize=300&pageToken=${page}`, { headers: { Authorization: "Bearer " + token } });
    if (!res.ok) throw new Error(`import failed: ${col} ${res.status}`);
    const body = await res.json();
    for (const d of body.documents || []) out.push({ id: d.name.split("/").pop(), data: fields(d.fields) });
    page = body.nextPageToken || "";
  } while (page);
  return out;
}

const seen = new Set();
async function friends(env, token, uid, skip) {
  if (skip || seen.has(uid)) return true;
  if (await env.DB.prepare("SELECT 1 FROM docs WHERE path=?").bind("_mig/" + uid).first()) {
    seen.add(uid);
    return true;
  }
  const res = await fetch(BASE.slice(0, -1) + ":runQuery", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "chats" }], where: { fieldFilter: { field: { fieldPath: "users" }, op: "ARRAY_CONTAINS", value: { stringValue: uid } } } } })
  });
  if (!res.ok) throw new Error(`import failed: chats ${res.status}`);
  const rows = [], mrows = [];
  for (const r of await res.json()) {
    if (!r.document) continue;
    const { lastMsg, lastMsgBy, unread, typing, ...keep } = fields(r.document.fields);
    const path = "chats/" + r.document.name.split("/").pop();
    rows.push([path, "chats", JSON.stringify(keep)]);
    mrows.push(...memberRows("chats", path, keep));
  }
  const stmts = [];
  if (rows.length) {
    stmts.push(env.DB.prepare("INSERT OR IGNORE INTO docs SELECT json_extract(value,'$[0]'), json_extract(value,'$[1]'), json_extract(value,'$[2]'), ? FROM json_each(?) WHERE true").bind(Date.now() * 1000, JSON.stringify(rows)));
  }
  for (let i = 0; i < mrows.length; i += 200) {
    stmts.push(env.DB.prepare("INSERT OR IGNORE INTO doc_members SELECT json_extract(value,'$[0]'), json_extract(value,'$[1]'), json_extract(value,'$[2]'), json_extract(value,'$[3]') FROM json_each(?) WHERE true").bind(JSON.stringify(mrows.slice(i, i + 200))));
  }
  stmts.push(env.DB.prepare("INSERT OR IGNORE INTO docs VALUES(?,?,?,?)").bind("_mig/" + uid, "_mig", "{}", 1));
  await env.DB.batch(stmts);
  seen.add(uid);
  return true;
}

export async function migrate(env, token, opts = {}) {
  const uid = opts.uid || JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub;
  let profilesDone = !!opts.skipProfiles || done;
  let userDone = !!opts.skipUser || seen.has(uid);
  if (!profilesDone) {
    try { profilesDone = await profiles(env, token); } catch (e) { console.error("migrate profiles", e); }
  }
  if (!userDone) {
    try { userDone = await friends(env, token, uid, false); } catch (e) { console.error("migrate friends", e); }
  }
  return { profilesDone, userDone };
}

async function profiles(env, token) {
  if (done) return true;
  if (await env.DB.prepare("SELECT 1 FROM docs WHERE path=?").bind(MARK).first()) {
    done = true;
    return true;
  }
  const users = await readAll("users", token), groups = await readAll("groups", token);
  const rows = [], names = [], mrows = [];
  const add = (parent, id, data) => {
    const path = parent + "/" + id;
    rows.push([path, parent, JSON.stringify(data)]);
    mrows.push(...memberRows(parent, path, data));
  };
  for (const u of users) {
    add("users", u.id, u.data);
    if (u.data.username) {
      add("usernames", u.data.username, { uid: u.id });
      names.push([u.id, "usernames/" + u.data.username]);
    }
  }
  for (const g of groups) {
    add("groups", g.id, g.data);
    if (g.data.username) add("usernames", g.data.username, { uid: g.data.ownerUid, group: true, gid: g.id });
  }
  const stmts = [];
  for (let i = 0; i < names.length; i += 500) {
    stmts.push(env.DB.prepare("DELETE FROM docs WHERE parent='usernames' AND EXISTS(SELECT 1 FROM json_each(?) n WHERE json_extract(n.value,'$[0]')=json_extract(docs.data,'$.uid') AND json_extract(n.value,'$[1]')!=docs.path) AND json_extract(data,'$.group') IS NULL").bind(JSON.stringify(names.slice(i, i + 500))));
  }
  for (let i = 0; i < rows.length; i += 200) {
    stmts.push(env.DB.prepare("INSERT OR REPLACE INTO docs SELECT json_extract(value,'$[0]'), json_extract(value,'$[1]'), json_extract(value,'$[2]'), ? FROM json_each(?)").bind(Date.now() * 1000, JSON.stringify(rows.slice(i, i + 200))));
  }
  for (let i = 0; i < mrows.length; i += 200) {
    stmts.push(env.DB.prepare("INSERT OR IGNORE INTO doc_members SELECT json_extract(value,'$[0]'), json_extract(value,'$[1]'), json_extract(value,'$[2]'), json_extract(value,'$[3]') FROM json_each(?) WHERE true").bind(JSON.stringify(mrows.slice(i, i + 200))));
  }
  stmts.push(env.DB.prepare("INSERT OR REPLACE INTO docs VALUES(?,?,?,?)").bind(MARK, "appSettings", JSON.stringify({ users: users.length, groups: groups.length }), 1));
  await env.DB.batch(stmts);
  done = true;
  return true;
}

const got = new Set();
// Import a chat's old Firestore messages once. Returns true only when new rows were inserted.
export async function oldMessages(env, token, parent) {
  const m = /^chats\/([^/]+)\/messages$/.exec(parent || "");
  if (!m) return false;
  const mark = "_mig/m_" + m[1];
  if (got.has(mark)) return false;
  if (await env.DB.prepare("SELECT 1 FROM docs WHERE path=?").bind(mark).first()) {
    got.add(mark);
    return false;
  }
  const lock = await env.DB.prepare("INSERT OR IGNORE INTO docs VALUES(?,?,?,?)").bind(mark, "_mig", "{}", 1).run();
  if (!lock.meta.changes) {
    got.add(mark);
    return false;
  }
  try {
    const rows = [];
    let page = "", last;
    for (let i = 0; i < 30; i++) {
      const res = await fetch(`${BASE}${parent}?pageSize=300&pageToken=${page}`, { headers: { Authorization: "Bearer " + token } });
      if (!res.ok) throw new Error(`import failed: messages ${res.status}`);
      const body = await res.json();
      for (const d of body.documents || []) {
        const data = fields(d.fields);
        if ((data.at?.__ts || 0) >= (last?.at?.__ts || 0)) last = data;
        rows.push([parent + "/" + d.name.split("/").pop(), parent, JSON.stringify(data)]);
      }
      page = body.nextPageToken || "";
      if (!page) break;
    }
    const stmts = [];
    for (let i = 0; i < rows.length; i += 500) {
      stmts.push(env.DB.prepare("INSERT OR IGNORE INTO docs SELECT json_extract(value,'$[0]'), json_extract(value,'$[1]'), json_extract(value,'$[2]'), ? FROM json_each(?) WHERE true").bind(Date.now() * 1000, JSON.stringify(rows.slice(i, i + 500))));
    }
    if (last) {
      stmts.push(env.DB.prepare("UPDATE docs SET data=json_set(data,'$.lastMsg',?,'$.lastMsgBy',?), ver=ver+1 WHERE path=? AND json_extract(data,'$.lastMsg') IS NULL").bind(String(last.text || "").slice(0, 80), last.by || "", "chats/" + m[1]));
    }
    if (stmts.length) await env.DB.batch(stmts);
    got.add(mark);
    return rows.length > 0;
  } catch (e) {
    await env.DB.prepare("DELETE FROM docs WHERE path=?").bind(mark).run();
    throw e;
  }
}
