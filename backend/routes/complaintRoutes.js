const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

// STUDENT: Show form
router.get('/add', (req, res) => res.render('addComplaint'));

// STUDENT: Submit complaint
router.post('/add', async (req, res) => {
  try {
    const { studentName, roomNumber, issue } = req.body;
    await Complaint.create({ studentName, roomNumber, issue, status: 'Pending', createdAt: new Date() });
    req.flash('success', 'Complaint submitted successfully!');
    res.redirect('/');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to submit complaint');
    res.redirect('/complaints/add');
  }
});

// ADMIN: View all complaints
router.get('/', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.render('complaints', { complaints });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to load complaints');
    res.redirect('/');
  }
});

// ADMIN: Update complaint status
router.post('/:id/status', async (req, res) => {
  try {
    await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status });
    req.flash('success', 'Status updated!');
    res.redirect('/complaints');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Status update failed');
    res.redirect('/complaints');
  }
});

module.exports = router; // only router

