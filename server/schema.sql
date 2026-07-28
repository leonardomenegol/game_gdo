CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  animal     TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS streaks (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id            INTEGER NOT NULL UNIQUE REFERENCES users(id),
  current_streak     INTEGER NOT NULL DEFAULT 0,
  longest_streak     INTEGER NOT NULL DEFAULT 0,
  last_activity_date TEXT
);

CREATE TABLE IF NOT EXISTS progress (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id),
  section      TEXT NOT NULL,
  section_id   TEXT NOT NULL,
  video_id     TEXT NOT NULL,
  completed_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, section, section_id, video_id)
);

CREATE TABLE IF NOT EXISTS reflections (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id),
  section    TEXT NOT NULL,
  section_id TEXT NOT NULL,
  video_id   TEXT NOT NULL,
  should_do  TEXT NOT NULL DEFAULT '',
  should_not TEXT NOT NULL DEFAULT '',
  saved_at   TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, section, section_id, video_id)
);
