// Ek hi baar: Firestore se profiles, usernames aur groups D1 me laao. Messages nahi.
const BASE = "https://firestore.googleapis.com/v1/projects/yuki-820b3/databases/(default)/documents/";
const MARK = "appSettings/imported";
let done = false;

const value = v => "mapValue" in v ? fields(v.mapValue.fields)
  : "arrayValue" in v ? (v.arrayValue.values || []).map(value)
  : "timestampValue" in v ? { __ts: Date.parse(v.timestampValue) }
  : "integerValue" in v ? Number(v.integerValue)
  : "nullValue" in v ? null : Object.values(v)[0];
const fields = (f = {}) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, value(v)]));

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

export async function migrate(env, token) {
  if (done) return;
  if (await env.DB.prepare("SELECT 1 FROM docs WHERE path=?").bind(MARK).first()) return void (done = true);
  const users = await readAll("users", token), groups = await readAll("groups", token);
  const rows = [], names = [];
  const add = (parent, id, data) => rows.push([parent + "/" + id, parent, JSON.stringify(data)]);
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
  // naye system me galti se bane "_UNIT" wale usernames hatao
  for (let i = 0; i < names.length; i += 500) {
    stmts.push(env.DB.prepare("DELETE FROM docs WHERE parent='usernames' AND EXISTS(SELECT 1 FROM json_each(?) n WHERE json_extract(n.value,'$[0]')=json_extract(docs.data,'$.uid') AND json_extract(n.value,'$[1]')!=docs.path) AND json_extract(data,'$.group') IS NULL").bind(JSON.stringify(names.slice(i, i + 500))));
  }
  for (let i = 0; i < rows.length; i += 200) {
    stmts.push(env.DB.prepare("INSERT OR REPLACE INTO docs SELECT json_extract(value,'$[0]'), json_extract(value,'$[1]'), json_extract(value,'$[2]'), ? FROM json_each(?)").bind(Date.now() * 1000, JSON.stringify(rows.slice(i, i + 200))));
  }
  stmts.push(env.DB.prepare("INSERT OR REPLACE INTO docs VALUES(?,?,?,?)").bind(MARK, "appSettings", JSON.stringify({ users: users.length, groups: groups.length }), 1));
  await env.DB.batch(stmts);
  done = true;
}
