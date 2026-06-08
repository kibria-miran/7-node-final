const express = require('express');
const router = express.Router();
const dm = require('../utils/dataManager');

const XP_MAP = { read_section: 10, run_code: 15, tryit_pass: 25, boss_complete: 100 };

router.post('/', async (req, res) => {
  try {
    const { userId, chapterId, action, sectionIndex } = req.body;
    if (!userId || !chapterId || !XP_MAP[action]) {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const result = await dm.runExclusive(dm.PROGRESS_FILE, async () => {
      const progress = await dm.loadProgress();
      let prog = progress.find(p => p.userId === userId && p.chapterId === chapterId);
      if (!prog) {
        prog = { userId, chapterId, sectionsCompleted: [], codeRan: false, bossCompleted: false, xpEarned: 0 };
        progress.push(prog);
      }

      if (action === 'boss_complete' && prog.bossCompleted) {
        return { alreadyCompleted: true };
      }

      const xp = XP_MAP[action];
      if (action === 'read_section' && sectionIndex !== undefined && !prog.sectionsCompleted.includes(sectionIndex))
        prog.sectionsCompleted.push(sectionIndex);
      if (action === 'run_code') prog.codeRan = true;
      if (action === 'boss_complete') { prog.bossCompleted = true; prog.completedAt = new Date().toISOString(); }
      prog.xpEarned += xp;
      prog.updatedAt = new Date().toISOString();
      await dm.saveProgressRaw(progress);

      return dm.runExclusive(dm.USERS_FILE, async () => {
        const users = await dm.loadUsers();
        const user = users.find(u => u._id === userId);
        if (!user) throw new Error('User not found');

        user.totalXP += xp;
        user.level = Math.floor(user.totalXP / 500) + 1;

        const today = new Date().toDateString();
        const lastLogin = user.lastLogin ? new Date(user.lastLogin).toDateString() : null;
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (lastLogin === yesterday) user.streak += 1;
        else if (lastLogin !== today) user.streak = 1;
        user.lastLogin = new Date().toISOString();

        await dm.saveUsersRaw(users);
        return { xpGained: xp, user: { totalXP: user.totalXP, level: user.level, streak: user.streak } };
      });
    });

    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.message === 'User not found' ? 404 : 500).json({ error: err.message });
  }
});

module.exports = router;
