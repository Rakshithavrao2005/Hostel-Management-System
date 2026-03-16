const express = require('express');
const router = express.Router();
const MessMenu = require('../models/MessMenu');

// Show menu
router.get('/', async (req, res) => {
  try {
    const menu = await MessMenu.find().sort({ day: 1 });
    res.render('messMenu', { menu });
  } catch (err) {
    console.error(err);
    req.flash('error', '❌ Could not load menu');
    res.redirect('/');
  }
});

// Show add menu form
router.get('/add', (req, res) => res.render('messMenuAdd'));

// Add menu
router.post('/add', async (req, res) => {
  try {
    const { day, breakfast, lunch, dinner } = req.body;
    await MessMenu.create({ day, breakfast, lunch, dinner });
    req.flash('success', 'Menu added');
    res.redirect('/menu');
  } catch (err) {
    console.error(err);
    req.flash('error', '❌ Failed to add menu');
    res.redirect('/menu');
  }
});

// Delete menu
router.get('/delete/:id', async (req, res) => {
  try {
    await MessMenu.findByIdAndDelete(req.params.id);
    req.flash('info', 'Menu deleted');
    res.redirect('/menu');
  } catch (err) {
    console.error(err);
    req.flash('error', '❌ Failed to delete');
    res.redirect('/menu');
  }
});

module.exports = router; // only router

