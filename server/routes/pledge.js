const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { readJson, writeJson } = require('../services/db');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// Middleware to verify JWT
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch {
        res.status(401).json({ message: 'Invalid token' });
    }
};

// Update Pledge
router.post('/update', authenticate, async (req, res) => {
    const { amount } = req.body;
    if (!amount || amount < 1000) {
        return res.status(400).json({ message: 'Minimum pledge amount is 1,000 Naira' });
    }

    const users = await readJson('users.json');
    const userIndex = users.findIndex(u => u.id === req.userId);
    if (userIndex === -1) return res.status(404).json({ message: 'User not found' });

    users[userIndex].pledgeAmount = amount;
    await writeJson('users.json', users);

    res.json({ message: 'Pledge updated', pledgeAmount: amount });
});

module.exports = router;
