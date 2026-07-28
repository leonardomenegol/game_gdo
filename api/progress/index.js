import { getDb, initSchema } from '../_db.js';

function rowToObj(row, columns) {
  const obj = {};
  columns.forEach((col, i) => { obj[col.name ?? col] = row[i]; });
  return obj;
}

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  // POST /api/progress
  if (req.method === 'POST') {
    const { userId, section, sectionId, videoId } = req.body;
    if (!userId || !section || !sectionId || !videoId)
      return res.status(400).json({ error: 'Campos obrigatórios faltando' });
    await db.execute({
      sql: 'INSERT OR IGNORE INTO progress (user_id, section, section_id, video_id) VALUES (?, ?, ?, ?)',
      args: [userId, section, sectionId, videoId],
    });
    return res.json({ ok: true });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
