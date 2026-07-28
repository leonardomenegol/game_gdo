import { getDb } from '../_db.js';

export default async function handler(req, res) {
  const db = getDb();

  // POST — salvar reflexão
  if (req.method === 'POST') {
    const { userId, section, sectionId, videoId, shouldDo, shouldNot } = req.body;
    if (!userId || !section || !sectionId || !videoId)
      return res.status(400).json({ error: 'Campos obrigatórios faltando' });
    try {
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
    } catch (e) {
      console.error('reflections POST error:', e);
      return res.status(500).json({ error: e.message });
    }
  }

  // GET — buscar reflexão via query params: ?userId=&section=&sectionId=&videoId=
  if (req.method === 'GET') {
    const { params, userId, section, sectionId, videoId } = req.query;

    // path-based: /api/reflections/[userId]/[section]/[sectionId]/[videoId]
    const uid   = (params && params[0]) || userId;
    const sec   = (params && params[1]) || section;
    const secId = (params && params[2]) || sectionId;
    const vidId = (params && params[3]) || videoId;

    if (!uid || !sec || !secId || !vidId)
      return res.status(400).json({ error: 'Parâmetros insuficientes' });

    try {
      const r = await db.execute({
        sql: 'SELECT should_do, should_not FROM reflections WHERE user_id = ? AND section = ? AND section_id = ? AND video_id = ?',
        args: [uid, sec, secId, vidId],
      });
      if (!r.rows.length) return res.json(null);
      const row = r.rows[0];
      return res.json({
        should_do: row.should_do ?? row[0] ?? '',
        should_not: row.should_not ?? row[1] ?? '',
      });
    } catch (e) {
      console.error('reflections GET error:', e);
      return res.status(500).json({ error: e.message });
    }
  }

  res.status(405).json({ error: 'Method not allowed' });
}
