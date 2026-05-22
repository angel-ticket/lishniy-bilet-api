const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, default: '' },
  venue: { type: String, default: '' },
  image: { type: String, default: '' },
  category: { type: String, required: true },
  description: { type: String, default: '' },
  country: { type: String, default: 'ru' },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
