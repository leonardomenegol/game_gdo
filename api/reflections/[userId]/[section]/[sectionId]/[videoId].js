import { getDb, initSchema } from '../../../_db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const db = getDb();
  await initSchema(db);

  const { userId, section, sectionId, videoId } = req.query;
  try {
    const r = await db.execute({
      sql: 'SELECT * FROM reflections WHERE user_id = ? AND section = ? AND section_id = ? AND video_id = ?',
      args: [userId, section, sectionId, videoId],
    });
    if (!r.rows.length) return res.json(null);
    const row = r.rows[0];
    return res.json({
      user_id: row[0] ?? row.user_id,
      section: row[1] ?? row.section,
      section_id: row[2] ?? row.section_id,
      video_id: row[3] ?? row.video_id,
      should_do: row[4] ?? row.should_do ?? '',
      should_not: row[5] ?? row.should_not ?? '',
    });
  } catch (e) {
    console.error('reflections GET error:', e);
    return res.status(500).json({ error: e.message });
  }
}
