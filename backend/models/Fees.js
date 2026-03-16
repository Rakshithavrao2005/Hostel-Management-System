// models/Fee.js
const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  amountPaid: { type: Number, default: 0 },
  totalAmount: Number,
  dueDate: Date,
  lastPaidDate: Date
});

feeSchema.virtual("remaining").get(function () {
  return this.totalAmount - this.amountPaid;
});

module.exports = mongoose.model("Fee", feeSchema);
