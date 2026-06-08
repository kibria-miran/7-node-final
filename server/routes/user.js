const express = require('express');
const router = express.Router();
const dm = require('../utils/dataManager');

router.post('/', async (req, res) => {
  try {
    const { name, heroClass, classColor } = req.body;
    if (!name || !heroClass) return res.status(400).json({ error: 'Name and class required' });

    const user = await dm.runExclusive(dm.USERS_FILE, async () => {
      const users = await dm.loadUsers();

      // Fix #4: whitelist heroClass against known classes
      const VALID_CLASSES = ['Architect', 'Sage', 'Rogue', 'Guardian'];
      if (!VALID_CLASSES.includes(heroClass)) return res.status(400).json({ error: 'Invalid hero class' });

      // Fix #3: use crypto.randomUUID instead of Date.now()
      const newUser = {
        _id: require('crypto').randomUUID(),
        name, heroClass,
        classColor: classColor || '#d44a4a',
        totalXP: 0, level: 1, streak: 0,
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      await dm.saveUsersRaw(users);
      return newUser;
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await dm.runExclusive(dm.USERS_FILE, async () => {
      const users = await dm.loadUsers();
      const idx = users.findIndex(u => u._id === req.params.id);
      if (idx === -1) return null;
      users[idx].lastLogin = new Date().toISOString();
      await dm.saveUsersRaw(users);
      return users[idx];
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
