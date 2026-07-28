import { getDb } from '../_db.js';

export default async function handler(req, res) {
  const db = getDb();
  const { method } = req;
  const id = req.query.id;

  if (method === 'DELETE' && id) {
    try {
      await db.execute({ sql: 'DELETE FROM reflections WHERE user_id = ?', args: [id] });
      await db.execute({ sql: 'DELETE FROM progress WHERE user_id = ?', args: [id] });
      await db.execute({ sql: 'DELETE FROM streaks WHERE user_id = ?', args: [id] });
      await db.execute({ sql: 'DELETE FROM users WHERE id = ?', args: [id] });
      return res.json({ ok: true });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  if (method === 'GET' && id) {
    try {
      const r = await db.execute({ sql: 'SELECT id, name, animal, created_at FROM users WHERE id = ?', args: [id] });
      if (!r.rows.length) return res.status(404).json({ error: 'Usuário não encontrado' });
      const row = r.rows[0];
      return res.json({
        id: row.id ?? row[0],
        name: row.name ?? row[1],
        animal: row.animal ?? row[2],
        created_at: row.created_at ?? row[3],
      });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  res.status(405).json({ error: 'Method not allowed' });
}
