import { createClient } from '@libsql/client/web';

let _db = null;
let _schemaInit = null;

export function getDb() {
  if (_db) return _db;
  _db = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  return _db;
}

export async function initSchema(db) {
  if (_schemaInit) return _schemaInit;
  _schemaInit = (async () => {
    try {
      await Promise.all([
        db.execute(`CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          animal TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`),
        db.execute(`CREATE TABLE IF NOT EXISTS streaks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL UNIQUE,
          current_streak INTEGER NOT NULL DEFAULT 0,
          longest_streak INTEGER NOT NULL DEFAULT 0,
          last_activity_date TEXT
        )`),
        db.execute(`CREATE TABLE IF NOT EXISTS progress (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          section TEXT NOT NULL,
          section_id TEXT NOT NULL,
          video_id TEXT NOT NULL,
          completed_at TEXT NOT NULL DEFAULT (datetime('now')),
          UNIQUE(user_id, section, section_id, video_id)
        )`),
        db.execute(`CREATE TABLE IF NOT EXISTS reflections (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          section TEXT NOT NULL,
          section_id TEXT NOT NULL,
          video_id TEXT NOT NULL,
          should_do TEXT NOT NULL DEFAULT '',
          should_not TEXT NOT NULL DEFAULT '',
          saved_at TEXT NOT NULL DEFAULT (datetime('now')),
          UNIQUE(user_id, section, section_id, video_id)
        )`),
      ]);
    } catch (e) {
      // Tables likely already exist — safe to ignore
      console.warn('initSchema warning:', e.message);
    }
  })();
  return _schemaInit;
}
