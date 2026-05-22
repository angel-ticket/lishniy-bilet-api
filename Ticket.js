const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  eventTitle: { type: String, required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sellerName: { type: String, required: true },
  sellerPhone: { type: String, required: true },
  section: { type: String, default: '' },
  row: { type: String, default: '' },
  seat: { type: String, default: '' },
  price: { type: Number, required: true },
  originalPrice: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  status: { type: String, enum: ['available', 'reserved', 'sold', 'cancelled'], default: 'available' },
  country: { type: String, default: 'ru' },
  createdAt: { type: Date, default: Date.now },
  soldAt: { type: Date }
});

module.exports = mongoose.model('Ticket', ticketSchema);
