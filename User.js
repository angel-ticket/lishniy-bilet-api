const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true },
  name: { type: String, default: '' },
  email: { type: String, default: '' },
  isSeller: { type: Boolean, default: false },
  sellerStatus: { type: String, enum: ['none', 'pending', 'verified'], default: 'none' },
  country: { type: String, default: 'ru' },
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }],
  referralCode: { type: String, unique: true, sparse: true },
  referralBalance: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
