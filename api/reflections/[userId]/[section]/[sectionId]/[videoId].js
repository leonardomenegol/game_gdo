import { getDb, initSchema } from '../../../_db.js';

function rowToObj(row, columns) {
  const obj = {};
  columns.forEach((col, i) => { obj[col.name ?? col] = row[i]; });
  return obj;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const db = getDb();
  await initSchema(db);

  const { userId, section, sectionId, videoId } = req.query;
  const r = await db.execute({
    sql: 'SELECT * FROM reflections WHERE user_id = ? AND section = ? AND section_id = ? AND video_id = ?',
    args: [userId, section, sectionId, videoId],
  });
  return res.json(r.rows.length ? rowToObj(r.rows[0], r.columns) : null);
}
