import { getDb, initSchema } from '../_db.js';

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  const { userId } = req.query;

  if (req.method === 'GET') {
    try {
      const r = await db.execute({ sql: 'SELECT section, section_id, video_id FROM progress WHERE user_id = ?', args: [userId] });
      return res.json(r.rows.map(row => ({
        section: row.section ?? row[1],
        section_id: row.section_id ?? row[2],
        video_id: row.video_id ?? row[3],
      })));
    } catch (e) {
      console.error('progress GET error:', e);
      return res.status(500).json({ error: e.message });
    }
  }

  if (req.method === 'POST') {
    const { userId: uid, section, sectionId, videoId } = req.body;
    if (!uid || !section || !sectionId || !videoId)
      return res.status(400).json({ error: 'Campos obrigatórios faltando' });
    try {
      await db.execute({
        sql: 'INSERT OR IGNORE INTO progress (user_id, section, section_id, video_id) VALUES (?, ?, ?, ?)',
        args: [uid, section, sectionId, videoId],
      });
      return res.json({ ok: true });
    } catch (e) {
      console.error('progress POST error:', e);
      return res.status(500).json({ error: e.message });
    }
  }

  res.status(405).json({ error: 'Method not allowed' });
}
