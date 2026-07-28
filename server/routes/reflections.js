const db = require('../db');
const router = require('express').Router();

router.get('/:userId/:section/:sectionId/:videoId', (req, res) => {
  const { userId, section, sectionId, videoId } = req.params;
  const row = db.prepare(`
    SELECT * FROM reflections
    WHERE user_id = ? AND section = ? AND section_id = ? AND video_id = ?
  `).get(userId, section, sectionId, videoId);
  res.json(row || null);
});

router.post('/', (req, res) => {
  const { userId, section, sectionId, videoId, shouldDo, shouldNot } = req.body;
  if (!userId || !section || !sectionId || !videoId)
    return res.status(400).json({ error: 'Campos obrigatórios faltando' });

  try {
    db.prepare(`
      INSERT INTO reflections (user_id, section, section_id, video_id, should_do, should_not)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, section, section_id, video_id) DO UPDATE SET
        should_do = excluded.should_do,
        should_not = excluded.should_not,
        saved_at = datetime('now')
    `).run(userId, section, sectionId, videoId, shouldDo || '', shouldNot || '');
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
