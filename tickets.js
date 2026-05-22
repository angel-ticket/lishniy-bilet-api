const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');

// GET /api/tickets - все билеты
router.get('/', async (req, res) => {
  try {
    const { eventId, status, country, sellerId } = req.query;
    const filter = {};
    
    if (eventId) filter.eventId = eventId;
    if (status) filter.status = status;
    if (country) filter.country = country;
    if (sellerId) filter.sellerId = sellerId;
    
    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tickets - создать билет
router.post('/', async (req, res) => {
  try {
    const ticket = new Ticket(req.body);
    await ticket.save();
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /api/tickets/:id - обновить статус билета
router.patch('/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
