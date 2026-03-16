const mongoose = require("mongoose");

const logbookSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  reason: String,
  outAt: { type: Date, default: Date.now },
  inAt: { type: Date },
  status: { type: String, default: "Out" } // Out / Returned
});

module.exports = mongoose.model("Logbook", logbookSchema);

