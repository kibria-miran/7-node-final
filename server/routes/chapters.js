const express = require('express');
const router = express.Router();
const dm = require('../utils/dataManager');

router.get('/', async (req, res) => {
  try {
    const { userId, module: mod = 'nodejs' } = req.query;
    const chapters = await dm.getChapters(mod);
    const allProgress = await dm.loadProgress();
    const bossCompletedIds = new Set(
      allProgress.filter(p => p.userId === userId && p.bossCompleted).map(p => p.chapterId)
    );
    res.json(chapters.map(ch => ({ ...ch, isLocked: false, isCompleted: bossCompletedIds.has(ch.id) })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const chapter = await dm.getChapterById(req.params.id);
    if (!chapter) return res.status(404).json({ error: 'Chapter not found' });
    res.json(chapter);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
