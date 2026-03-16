const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');

// Show login page
router.get('/login', (req, res) => res.render('login'));

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    req.flash('error', 'Invalid username');
    return res.redirect('/auth/login');
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    req.flash('error', 'Invalid password');
    return res.redirect('/auth/login');
  }

  req.session.user = { id: user._id, username: user.username, role: user.role };
  req.flash('success', 'Welcome!');

  if (user.role === 'admin') return res.redirect('/');
  return res.redirect('/student');
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/auth/login'));
});

// Middleware to protect routes
function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) return next();
  req.flash('error', 'Please login');
  return res.redirect('/auth/login');
}

// Export properly 👇
module.exports = router;
module.exports.isLoggedIn = isLoggedIn;




