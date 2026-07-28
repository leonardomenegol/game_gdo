import { getDb, initSchema } from '../_db.js';

export default async function handler(req, res) {
  const db = getDb();
  await initSchema(db);

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, animal } = req.body;
  if (!name || !animal) return res.status(400).json({ error: 'name e animal são obrigatórios' });
  const valid = ['dragão', 'leão', 'lobo', 'águia', 'pig'];
  if (!valid.includes(animal)) return res.status(400).json({ error: 'Animal inválido' });

  const r = await db.execute({ sql: 'INSERT INTO users (name, animal) VALUES (?, ?)', args: [name, animal] });
  const userId = Number(r.lastInsertRowid);
  await db.execute({ sql: 'INSERT INTO streaks (user_id) VALUES (?)', args: [userId] });
  return res.json({ id: userId, name, animal });
}
