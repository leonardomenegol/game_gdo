import { getDb, initSchema } from '../_db.js';

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  const { userId } = req.query;

  if (req.method === 'GET') {
    try {
      const r = await db.execute({ sql: 'SELECT * FROM streaks WHERE user_id = ?', args: [userId] });
      if (!r.rows.length) return res.status(404).json({ error: 'Streak não encontrado' });
      const row = r.rows[0];
      return res.json({
        current_streak: row.current_streak ?? row[2] ?? 0,
        longest_streak: row.longest_streak ?? row[3] ?? 0,
        last_activity_date: row.last_activity_date ?? row[4] ?? null,
      });
    } catch (e) {
      console.error('streak GET error:', e);
      return res.status(500).json({ error: e.message });
    }
  }

  res.status(405).json({ error: 'Method not allowed' });
}
