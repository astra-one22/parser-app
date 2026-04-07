const express = require('express');
const router = express.Router();
const usersDB = {}; // TODO: заменить на MongoDB/PostgreSQL
const { safeParse } = require('../services/parserService');

router.post('/subscribe', (req, res) => {
  const { userId } = req.body || {};

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({ error: 'userId is required' });
  }

  const now = new Date();
  const end = new Date(now);
  end.setMonth(end.getMonth() + 1);

  usersDB[userId] = { subscriptionEnd: end };
  return res.json({ success: true, expires: end.toISOString() });
});

router.post('/parse', async (req, res) => {
  const { userId, url } = req.body || {};

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({ error: 'userId is required' });
  }

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'url is required' });
  }

  const user = usersDB[userId];
  if (!user || user.subscriptionEnd < new Date()) {
    return res.status(403).json({ error: 'No active subscription' });
  }

  try {
    const data = await safeParse(url);
    return res.json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = router;