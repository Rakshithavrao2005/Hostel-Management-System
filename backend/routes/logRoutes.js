const express = require('express');
const router = express.Router();
const Logbook = require('../models/LogBook');

// Student logs out
router.get('/out', (req, res) => res.render('logOutForm'));

router.post('/out', async (req, res) => {
  await Logbook.create({ studentId: req.session.student._id, reason: req.body.reason });
  req.flash('success', 'Successfully logged out!');
  res.redirect('/logbook');
});

// Student logs in back
router.get('/in/:id', async (req, res) => {
  await Logbook.findByIdAndUpdate(req.params.id, { inAt: new Date(), status: 'Returned' });
  req.flash('success', 'Welcome back to the hostel!');
  res.redirect('/logbook');
});

// Student view logbook
router.get('/', async (req, res) => {
  const logs = await Logbook.find({ studentId: req.session.student._id }).sort({ outAt: -1 });
  res.render('logbook', { logs });
});

module.exports = router; // only router
