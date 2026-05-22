const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events - все события
router.get('/', async (req, res) => {
  try {
    const { category, country, search } = req.query;
    const filter = { isActive: true };
    
    if (category && category !== 'Все') filter.category = category;
    if (country) filter.country = country;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    
    const events = await Event.find(filter).sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/events/:id - одно событие
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events - создать событие
router.post('/', async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/events/categories/all - категории
router.get('/categories/all', async (req, res) => {
  try {
    const categories = await Event.distinct('category');
    res.json(['Все', ...categories]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
