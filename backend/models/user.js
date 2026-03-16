const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  role: { type: String, enum: ['admin','student'], default: 'student' },
  email: { type: String, required: true },
  password: { type: String, required: true },
  studentRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' } // for student accounts
});

// hash password
userSchema.pre('save', async function(next){
  if(!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
module.exports = mongoose.model('User', userSchema);
