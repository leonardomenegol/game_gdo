import { getDb, initSchema } from '../_db.js';

// Handles GET /api/reflections/[userId]/[section]/[sectionId]/[videoId]
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { params } = req.query;
  if (!params || params.length < 4) {
    return res.status(400).json({ error: 'Parâmetros insuficientes' });
  }

  const [userId, section, sectionId, videoId] = params;

  const db = getDb();
  await initSchema(db);

  try {
    const r = await db.execute({
      sql: 'SELECT * FROM reflections WHERE user_id = ? AND section = ? AND section_id = ? AND video_id = ?',
      args: [userId, section, sectionId, videoId],
    });
    if (!r.rows.length) return res.json(null);
    const row = r.rows[0];
    return res.json({
      should_do: row.should_do ?? row[5] ?? '',
      should_not: row.should_not ?? row[6] ?? '',
    });
  } catch (e) {
    console.error('reflections GET error:', e);
    return res.status(500).json({ error: e.message });
  }
}
