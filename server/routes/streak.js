const db = require('../db');
const router = require('express').Router();

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function dateDiffDays(dateA, dateB) {
  const a = new Date(dateA);
  const b = new Date(dateB);
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

router.get('/:userId', (req, res) => {
  const streak = db.prepare('SELECT * FROM streaks WHERE user_id = ?').get(req.params.userId);
  if (!streak) return res.status(404).json({ error: 'Streak não encontrado' });
  res.json(streak);
});

router.post('/:userId/activity', (req, res) => {
  const userId = parseInt(req.params.userId);
  const streak = db.prepare('SELECT * FROM streaks WHERE user_id = ?').get(userId);
  if (!streak) return res.status(404).json({ error: 'Streak não encontrado' });

  const today = getToday();
  const last = streak.last_activity_date;

  let newStreak = streak.current_streak;

  if (!last) {
    newStreak = 1;
  } else if (last === today) {
    return res.json({ current_streak: streak.current_streak, longest_streak: streak.longest_streak, last_activity_date: last, changed: false });
  } else {
    const diff = dateDiffDays(last, today);
    if (diff === 1) {
      newStreak = streak.current_streak + 1;
    } else {
      newStreak = 1;
    }
  }

  const newLongest = Math.max(streak.longest_streak, newStreak);

  db.prepare(`
    UPDATE streaks
    SET current_streak = ?, longest_streak = ?, last_activity_date = ?
    WHERE user_id = ?
  `).run(newStreak, newLongest, today, userId);

  res.json({ current_streak: newStreak, longest_streak: newLongest, last_activity_date: today, changed: true });
});

module.exports = router;
