import { createClient } from '@libsql/client';

let _db = null;

export function getDb() {
  if (_db) return _db;
  _db = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  return _db;
}

export async function initSchema(db) {
  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS users (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT NOT NULL,
      animal     TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS streaks (
      id                 INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id            INTEGER NOT NULL UNIQUE,
      current_streak     INTEGER NOT NULL DEFAULT 0,
      longest_streak     INTEGER NOT NULL DEFAULT 0,
      last_activity_date TEXT
    );
    CREATE TABLE IF NOT EXISTS progress (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id      INTEGER NOT NULL,
      section      TEXT NOT NULL,
      section_id   TEXT NOT NULL,
      video_id     TEXT NOT NULL,
      completed_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, section, section_id, video_id)
    );
    CREATE TABLE IF NOT EXISTS reflections (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL,
      section    TEXT NOT NULL,
      section_id TEXT NOT NULL,
      video_id   TEXT NOT NULL,
      should_do  TEXT NOT NULL DEFAULT '',
      should_not TEXT NOT NULL DEFAULT '',
      saved_at   TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, section, section_id, video_id)
    );
  `);
}
