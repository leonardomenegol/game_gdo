import { getDb, initSchema } from '../../_db.js';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function dateDiffDays(dateA, dateB) {
  return Math.round((new Date(dateB) - new Date(dateA)) / (1000 * 60 * 60 * 24));
}

function rowToObj(row, columns) {
  const obj = {};
  columns.forEach((col, i) => { obj[col.name ?? col] = row[i]; });
  return obj;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const db = getDb();
  await initSchema(db);

  const { userId } = req.query;
  const r = await db.execute({ sql: 'SELECT * FROM streaks WHERE user_id = ?', args: [userId] });
  if (!r.rows.length) return res.status(404).json({ error: 'Streak não encontrado' });

  const streak = rowToObj(r.rows[0], r.columns);
  const today = getToday();
  const last = streak.last_activity_date;

  let newStreak = streak.current_streak;

  if (!last) {
    newStreak = 1;
  } else if (last === today) {
    return res.json({
      current_streak: streak.current_streak,
      longest_streak: streak.longest_streak,
      last_activity_date: last,
      changed: false,
    });
  } else {
    const diff = dateDiffDays(last, today);
    newStreak = diff === 1 ? streak.current_streak + 1 : 1;
  }

  const newLongest = Math.max(streak.longest_streak, newStreak);

  await db.execute({
    sql: 'UPDATE streaks SET current_streak = ?, longest_streak = ?, last_activity_date = ? WHERE user_id = ?',
    args: [newStreak, newLongest, today, userId],
  });

  return res.json({ current_streak: newStreak, longest_streak: newLongest, last_activity_date: today, changed: true });
}
