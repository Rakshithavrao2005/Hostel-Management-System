const express = require('express');
const router = express.Router();
const Student = require('../models/student');
const ROOM_LIMIT = parseInt(process.env.ROOM_LIMIT || '3');

router.post('/students', async (req, res) => {
  const { name, age, email, roomNumber, hostelFee = 0, messFee = 0 } = req.body;

  const count = await Student.countDocuments({ roomNumber });
  if (count >= ROOM_LIMIT) {
    req.flash('error', `Room ${roomNumber} is full`);
    return res.redirect('/admin');
  }

  await Student.create({ name, age, email, roomNumber, hostelFee, messFee });
  req.flash('success', 'Student added');
  res.redirect('/admin');
});

module.exports = router; // only router

