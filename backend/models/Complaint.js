const mongoose = require('mongoose');
const complaintSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  title: String,
  description: String,
  status: { type: String, enum: ['pending','in-process','resolved'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Complaint', complaintSchema);
