const db = require('../db');
const router = require('express').Router();

router.get('/:userId', (req, res) => {
  const rows = db.prepare('SELECT * FROM progress WHERE user_id = ?').all(req.params.userId);
  res.json(rows);
});

router.post('/', (req, res) => {
  const { userId, section, sectionId, videoId } = req.body;
  if (!userId || !section || !sectionId || !videoId)
    return res.status(400).json({ error: 'userId, section, sectionId e videoId são obrigatórios' });

  try {
    db.prepare(`
      INSERT OR IGNORE INTO progress (user_id, section, section_id, video_id)
      VALUES (?, ?, ?, ?)
    `).run(userId, section, sectionId, videoId);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
