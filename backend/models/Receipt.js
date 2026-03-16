const mongoose = require('mongoose');

const receiptSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Receipt', receiptSchema);
