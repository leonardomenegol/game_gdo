import { getDb } from '../_db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const db = getDb();
  const { userId, section, sectionId, videoId } = req.body;
  if (!userId || !section || !sectionId || !videoId)
    return res.status(400).json({ error: 'Campos obrigatórios faltando' });
  try {
    await db.execute({
      sql: 'INSERT OR IGNORE INTO progress (user_id, section, section_id, video_id) VALUES (?, ?, ?, ?)',
      args: [userId, section, sectionId, videoId],
    });
    return res.json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
