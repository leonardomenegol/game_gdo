import { getDb, initSchema } from '../_db.js';

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  const { method } = req;
  const id = req.query.id;

  // DELETE /api/users/[id]
  if (method === 'DELETE' && id) {
    await db.execute({ sql: 'DELETE FROM reflections WHERE user_id = ?', args: [id] });
    await db.execute({ sql: 'DELETE FROM progress WHERE user_id = ?', args: [id] });
    await db.execute({ sql: 'DELETE FROM streaks WHERE user_id = ?', args: [id] });
    await db.execute({ sql: 'DELETE FROM users WHERE id = ?', args: [id] });
    return res.json({ ok: true });
  }

  // GET /api/users/[id]
  if (method === 'GET' && id) {
    const result = await db.execute({ sql: 'SELECT * FROM users WHERE id = ?', args: [id] });
    if (!result.rows.length) return res.status(404).json({ error: 'Usuário não encontrado' });
    return res.json(rowToObj(result.rows[0], result.columns));
  }

  // POST /api/users
  if (method === 'POST') {
    const { name, animal } = req.body;
    if (!name || !animal) return res.status(400).json({ error: 'name e animal são obrigatórios' });
    const valid = ['dragão', 'leão', 'lobo', 'águia'];
    if (!valid.includes(animal)) return res.status(400).json({ error: 'Animal inválido' });

    const r = await db.execute({ sql: 'INSERT INTO users (name, animal) VALUES (?, ?)', args: [name, animal] });
    const userId = Number(r.lastInsertRowid);
    await db.execute({ sql: 'INSERT INTO streaks (user_id) VALUES (?)', args: [userId] });
    return res.json({ id: userId, name, animal });
  }

  res.status(405).json({ error: 'Method not allowed' });
}

function rowToObj(row, columns) {
  const obj = {};
  columns.forEach((col, i) => { obj[col.name ?? col] = row[i]; });
  return obj;
}
