const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  buyerName: { type: String, required: true },
  buyerPhone: { type: String, required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  commission: { type: Number, required: true },
  commissionRate: { type: Number, default: 5 },
  status: { 
    type: String, 
    enum: ['pending', 'paid', 'confirmed', 'completed', 'cancelled', 'disputed'], 
    default: 'pending' 
  },
  paymentId: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  paidAt: { type: Date },
  completedAt: { type: Date }
});

module.exports = mongoose.model('Order', orderSchema);
