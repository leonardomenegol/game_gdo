import { getDb } from '../_db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const db = getDb();
  const { name, animal } = req.body;
  if (!name || !animal) return res.status(400).json({ error: 'name e animal são obrigatórios' });
  const valid = ['dragão', 'leão', 'lobo', 'águia', 'pig'];
  if (!valid.includes(animal)) return res.status(400).json({ error: 'Animal inválido' });

  try {
    const r = await db.execute({ sql: 'INSERT INTO users (name, animal) VALUES (?, ?)', args: [name, animal] });
    const userId = Number(r.lastInsertRowid);
    await db.execute({ sql: 'INSERT INTO streaks (user_id) VALUES (?)', args: [userId] });
    return res.json({ id: userId, name, animal });
  } catch (e) {
    console.error('users POST error:', e);
    return res.status(500).json({ error: e.message });
  }
}
