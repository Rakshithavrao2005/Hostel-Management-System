const express = require("express");
const router = express.Router();
const Student = require("../models/student");
const Receipt = require("../models/Receipt");

// Fees home page → show list of students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.render("fees", { students });
  } catch (err) {
    console.error("Fees page error:", err);
    req.flash("error", "❌ Failed to load fees data");
    res.redirect("/");
  }
});

// Update student fees + generate receipt (used by your server.js code)
router.post("/pay", async (req, res) => {
  try {
    const { studentName, amount, email } = req.body;

    await Receipt.create({
      studentName,
      amount,
      email,
      generatedAt: new Date()
    });

    req.flash("success", "Payment recorded successfully!");
    res.redirect("/fees");

  } catch (err) {
    console.error("Pay fees error:", err);
    req.flash("error", "❌ Payment failed");
    res.redirect("/fees");
  }
});

// Show all receipts
router.get("/receipts", async (req, res) => {
  try {
    const receipts = await Receipt.find().sort({ generatedAt: -1 });
    res.render("receipts", { receipts });
  } catch (err) {
    console.error("Receipts error:", err);
    req.flash("error", "❌ Couldn't load receipts");
    res.redirect("/fees");
  }
});

module.exports = router;
