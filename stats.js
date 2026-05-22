const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const Order = require('../models/Order');
const User = require('../models/User');
const Ticket = require('../models/Ticket');

// GET /api/stats - общая статистика (для админа)
router.get('/', async (req, res) => {
  try {
    const [leadsCount, ordersCount, usersCount, ticketsCount, totalRevenue] = await Promise.all([
      Lead.countDocuments(),
      Order.countDocuments(),
      User.countDocuments(),
      Ticket.countDocuments(),
      Order.aggregate([
        { $match: { status: { $in: ['paid', 'completed'] } } },
        { $group: { _id: null, total: { $sum: '$commission' } } }
      ])
    ]);
    
    const recentLeads = await Lead.find().sort({ createdAt: -1 }).limit(20);
    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(10);
    
    res.json({
      leads: leadsCount,
      sales: ordersCount,
      users: usersCount,
      tickets: ticketsCount,
      revenue: totalRevenue[0]?.total || 0,
      recentLeads,
      recentOrders
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
