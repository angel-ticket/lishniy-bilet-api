const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Ticket = require('../models/Ticket');

// POST /api/orders - создать заказ
router.post('/', async (req, res) => {
  try {
    const { ticketId, buyerId, buyerName, buyerPhone, sellerId, amount, commission } = req.body;
    
    const order = new Order({
      ticketId,
      buyerId,
      buyerName,
      buyerPhone,
      sellerId,
      amount,
      commission,
      status: 'pending'
    });
    
    await order.save();
    
    // Зарезервировать билет
    await Ticket.findByIdAndUpdate(ticketId, { status: 'reserved' });
    
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/orders - все заказы
router.get('/', async (req, res) => {
  try {
    const { buyerId, sellerId, status } = req.query;
    const filter = {};
    
    if (buyerId) filter.buyerId = buyerId;
    if (sellerId) filter.sellerId = sellerId;
    if (status) filter.status = status;
    
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/orders/:id/status - обновить статус
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, paymentId } = req.body;
    const update = { status };
    
    if (status === 'paid') update.paidAt = new Date();
    if (status === 'completed') update.completedAt = new Date();
    if (paymentId) update.paymentId = paymentId;
    
    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    
    // Обновить статус билета
    if (status === 'completed') {
      await Ticket.findByIdAndUpdate(order.ticketId, { status: 'sold', soldAt: new Date() });
    } else if (status === 'cancelled') {
      await Ticket.findByIdAndUpdate(order.ticketId, { status: 'available' });
    }
    
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
