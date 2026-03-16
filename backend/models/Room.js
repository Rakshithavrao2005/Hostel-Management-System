// models/Room.js
const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNo: { type: String, required: true, unique: true },
  capacity: { type: Number, required: true },
  occupants: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }]
});

// Virtual field for remaining slots
roomSchema.virtual("slotsLeft").get(function () {
  return this.capacity - this.occupants.length;
});

module.exports = mongoose.model("Room", roomSchema);
