require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/user');

(async ()=>{
  await mongoose.connect(process.env.MONGODB_URI);
  const u = new User({ username:'admin', password:'admin123', email:'admin@example.com', role:'admin' });
  await u.save();
  console.log('admin created');
  process.exit();
})();
