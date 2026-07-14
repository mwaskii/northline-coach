/**
 * Small async key-value store backed by localStorage.
 *
 * This mirrors a get/set/delete/list API so the rest of the app can treat
 * it like a lightweight database. It is client-side only: data lives in
 * the visiting browser's localStorage, so it is great for a demo/prototype
 * but is NOT a real multi-user backend. Swap this module out for real API
 * calls (Node/Express, Supabase, etc.) when you're ready to go to production.
 */

const DB_KEY = "northline_db_v1";

function readDb() {
  try {
    const raw = window.localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeDb(db) {
  window.localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export async function get(key) {
  const db = readDb();
  return key in db ? db[key] : null;
}

export async function set(key, value) {
  const db = readDb();
  db[key] = value;
  writeDb(db);
  return { key, value };
}

export async function del(key) {
  const db = readDb();
  const existed = key in db;
  delete db[key];
  writeDb(db);
  return { key, deleted: existed };
}

export async function list(prefix = "") {
  const db = readDb();
  const keys = Object.keys(db).filter((k) => k.startsWith(prefix));
  return { keys };
}
