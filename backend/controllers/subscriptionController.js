const express = require('express');
const router = express.Router();
const usersDB = {}; // здесь можно подключить MongoDB/PostgreSQL
const { safeParse } = require('../services/parserService');

// Подписка через Telegram/Stripe
router.post('/subscribe', (req, res) => {
    const { userId } = req.body;
    const now = new Date();
    const end = new Date(now.setMonth(now.getMonth() + 1));
    usersDB[userId] = { subscriptionEnd: end };
    res.json({ success: true, expires: end });
});

// Парсинг с проверкой подписки
router.post('/parse', async (req, res) => {
    const { userId, url } = req.body;
    const user = usersDB[userId];
    if (!user || user.subscriptionEnd < new Date()) return res.status(403).json({ error: 'No active subscription' });

    try {
        const data = await safeParse(url);
        res.json({ success: true, data });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

module.exports = router;