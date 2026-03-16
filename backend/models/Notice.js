const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  startDate: Date,
  endDate: Date
}, { timestamps: true });

module.exports = mongoose.model("Notice", noticeSchema);
