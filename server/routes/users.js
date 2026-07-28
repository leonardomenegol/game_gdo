const db = require('../db');
const router = require('express').Router();

router.post('/', (req, res) => {
  const { name, animal } = req.body;
  if (!name || !animal) return res.status(400).json({ error: 'name e animal são obrigatórios' });

  const validAnimals = ['dragão', 'leão', 'lobo', 'águia'];
  if (!validAnimals.includes(animal)) return res.status(400).json({ error: 'Animal inválido' });

  try {
    const stmt = db.prepare('INSERT INTO users (name, animal) VALUES (?, ?)');
    const result = stmt.run(name, animal);
    const userId = result.lastInsertRowid;

    db.prepare('INSERT INTO streaks (user_id) VALUES (?)').run(userId);

    res.json({ id: userId, name, animal });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(user);
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;
  try {
    db.prepare('DELETE FROM reflections WHERE user_id = ?').run(id);
    db.prepare('DELETE FROM progress WHERE user_id = ?').run(id);
    db.prepare('DELETE FROM streaks WHERE user_id = ?').run(id);
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
