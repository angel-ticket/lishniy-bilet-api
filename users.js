const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/users/register - регистрация
router.post('/register', async (req, res) => {
  try {
    const { phone, name, country } = req.body;
    
    let user = await User.findOne({ phone });
    if (user) {
      return res.json({ user, exists: true });
    }
    
    const referralCode = 'LB' + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    user = new User({ phone, name, country, referralCode });
    await user.save();
    res.status(201).json({ user, exists: false });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/users/:id - получить пользователя
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/users/:id - обновить пользователя
router.patch('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/users/:id/favorites - добавить в избранное
router.post('/:id/favorites', async (req, res) => {
  try {
    const { eventId } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    if (!user.favorites.includes(eventId)) {
      user.favorites.push(eventId);
      await user.save();
    }
    res.json(user.favorites);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
