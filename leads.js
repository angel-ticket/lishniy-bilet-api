const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');

// POST /api/leads - создать заявку (waitlist)
router.post('/', async (req, res) => {
  try {
    const { name, phone } = req.body;
    
    const lead = new Lead({ name, phone, source: 'website' });
    await lead.save();
    
    res.status(201).json({ success: true, lead });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/leads - все заявки (для админа)
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/leads/count - количество заявок
router.get('/count', async (req, res) => {
  try {
    const count = await Lead.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
