const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Customer name is required'], trim: true, minlength: 2, maxlength: 50 },
  email: { type: String, required: [true, 'Email is required'], lowercase: true, trim: true },
  phone: { type: String, required: [true, 'Phone number is required'], trim: true, maxlength: 20 },
  company: { type: String, trim: true, maxlength: 80, default: '' },
  status: { type: String, enum: ['Active', 'Lead', 'Inactive'], default: 'Lead' },
  notes: { type: String, trim: true, maxlength: 500, default: '' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
