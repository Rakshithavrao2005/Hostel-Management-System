const mongoose = require("mongoose");

const messMenuSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    required: true,
    unique: true // Only one menu per day
  },
  breakfast: { type: String, trim: true },
  lunch: { type: String, trim: true },
  dinner: { type: String, trim: true },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("MessMenu", messMenuSchema);

