const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');

// Admin - add notice form
router.get('/add', (req, res) => res.render('addNotice'));

// Admin - create notice
router.post('/add', async (req, res) => {
  const { title, body, startDate, endDate } = req.body;
  await Notice.create({ title, body, startDate, endDate });
  req.flash('success', 'Notice added!');
  res.redirect('/notices/manage');
});

// Admin - list all notices
router.get('/manage', async (req, res) => {
  const notices = await Notice.find().sort({ createdAt: -1 });
  res.render('manageNotices', { notices });
});

// Student - view active notices
router.get('/', async (req, res) => {
  const today = new Date();
  const activeNotices = await Notice.find({ startDate: { $lte: today }, endDate: { $gte: today } });
  res.render('notices', { notices: activeNotices });
});

module.exports = router; // only router

