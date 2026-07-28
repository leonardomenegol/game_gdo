import { getDb, initSchema } from '../_db.js';

function rowToObj(row, columns) {
  const obj = {};
  columns.forEach((col, i) => { obj[col.name ?? col] = row[i]; });
  return obj;
}

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  // POST /api/reflections
  if (req.method === 'POST') {
    const { userId, section, sectionId, videoId, shouldDo, shouldNot } = req.body;
    if (!userId || !section || !sectionId || !videoId)
      return res.status(400).json({ error: 'Campos obrigatórios faltando' });
    await db.execute({
      sql: `INSERT INTO reflections (user_id, section, section_id, video_id, should_do, should_not)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(user_id, section, section_id, video_id) DO UPDATE SET
              should_do = excluded.should_do,
              should_not = excluded.should_not,
              saved_at = datetime('now')`,
      args: [userId, section, sectionId, videoId, shouldDo || '', shouldNot || ''],
    });
    return res.json({ ok: true });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
