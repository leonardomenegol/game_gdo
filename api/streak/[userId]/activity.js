import { getDb } from '../../_db.js';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function dateDiffDays(dateA, dateB) {
  return Math.round((new Date(dateB) - new Date(dateA)) / (1000 * 60 * 60 * 24));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const db = getDb();
  const { userId } = req.query;

  try {
    const r = await db.execute({ sql: 'SELECT current_streak, longest_streak, last_activity_date FROM streaks WHERE user_id = ?', args: [userId] });
    if (!r.rows.length) return res.status(404).json({ error: 'Streak não encontrado' });

    const row = r.rows[0];
    const current_streak = row.current_streak ?? row[0] ?? 0;
    const longest_streak = row.longest_streak ?? row[1] ?? 0;
    const last_activity_date = row.last_activity_date ?? row[2] ?? null;
    const today = getToday();

    if (last_activity_date === today) {
      return res.json({ current_streak, longest_streak, last_activity_date, changed: false });
    }

    const newStreak = !last_activity_date ? 1 : dateDiffDays(last_activity_date, today) === 1 ? current_streak + 1 : 1;
    const newLongest = Math.max(longest_streak, newStreak);

    await db.execute({
      sql: 'UPDATE streaks SET current_streak = ?, longest_streak = ?, last_activity_date = ? WHERE user_id = ?',
      args: [newStreak, newLongest, today, userId],
    });

    return res.json({ current_streak: newStreak, longest_streak: newLongest, last_activity_date: today, changed: true });
  } catch (e) {
    console.error('streak activity error:', e);
    return res.status(500).json({ error: e.message });
  }
}
