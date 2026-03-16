const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  email: {
    type: String,
    required: true
  },
  roomNumber: {
    type: String,
    required: true
  },

  // --- Fee fields ---
  hostelFee: { type: Number, default: 0 },   // total hostel fee
  messFee: { type: Number, default: 0 },     // total mess fee
  hostelFeePaid: { type: Number, default: 0 }, // amount paid
  messFeePaid: { type: Number, default: 0 },   // amount paid

  // If remaining > 0 → due students (cron reminders)
  dueDate: {
    type: Date,
    required: false // admin can set anytime
  },

  // To prevent multiple reminder emails in 24hrs
  lastReminderSent: {
    type: Date,
    required: false
  },

  status: {
    type: String,
    enum: ['Paid', 'Partially Paid', 'Not Paid'],
    default: 'Not Paid'
  },

  dateAdded: {
    type: Date,
    default: Date.now
  }
});

// Helper to compute remaining fees (optional but useful)
studentSchema.virtual('hostelDue').get(function () {
  return this.hostelFee - this.hostelFeePaid;
});

studentSchema.virtual('messDue').get(function () {
  return this.messFee - this.messFeePaid;
});

studentSchema.virtual('totalDue').get(function () {
  return this.hostelDue + this.messDue;
});

module.exports = mongoose.model('Student', studentSchema);

