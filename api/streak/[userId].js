import { getDb, initSchema } from '../_db.js';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function rowToObj(row, columns) {
  const obj = {};
  columns.forEach((col, i) => { obj[col.name ?? col] = row[i]; });
  return obj;
}

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  const { userId } = req.query;

  // GET /api/streak/[userId]
  if (req.method === 'GET') {
    const r = await db.execute({ sql: 'SELECT * FROM streaks WHERE user_id = ?', args: [userId] });
    if (!r.rows.length) return res.status(404).json({ error: 'Streak não encontrado' });
    return res.json(rowToObj(r.rows[0], r.columns));
  }

  res.status(405).json({ error: 'Method not allowed' });
}
