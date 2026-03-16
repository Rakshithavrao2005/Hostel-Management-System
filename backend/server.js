require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');
const nodemailer = require('nodemailer');

// MODELS
const Student = require('./models/student');
const Receipt = require('./models/Receipt');

// ROUTES
const authRoutes = require('./routes/authRoutes');
const isLoggedIn = require('./routes/authRoutes').isLoggedIn;
const menuRoutes = require('./routes/menuRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const feesRoutes = require('./routes/feesRoutes');
const logbookRoutes = require('./routes/logRoutes');
const noticeRoutes = require('./routes/noticeRoutes');

const app = express();

// Mailer
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// View engine + static
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../frontend/views'));
app.use(express.static(path.join(__dirname, '../frontend/public')));

// Body parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session + flash
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'hostel-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
  })
);
app.use(flash());

// Flash + currentUser available in views
app.use((req, res, next) => {
  res.locals.successMessages = req.flash('success') || [];
  res.locals.errorMessages = req.flash('error') || [];
  res.locals.infoMessages = req.flash('info') || [];
  res.locals.currentUser = req.session.user || null;
  next();
});

// MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hostelDB';
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Mount auth routes
app.use('/auth', authRoutes);

// Dashboard
app.get('/', isLoggedIn, async (req, res) => {
  try {
    const sortOrder = req.query.sort === 'oldest' ? 1 : -1;
    const students = await Student.find().sort({ dateAdded: sortOrder });
    const total = await Student.countDocuments();
    res.render('index', { students, total, query: '', sort: req.query.sort || 'newest' });
  } catch (err) {
    console.error('Error loading dashboard:', err);
    req.flash('error', '❌ Error loading data');
    return res.redirect('/auth/login');
  }
});

// Student CRUD
app.post('/add', isLoggedIn, async (req, res) => {
  try {
    const ROOM_LIMIT = Number(process.env.ROOM_LIMIT || 2);
    const { roomNumber } = req.body;

    const existing = await Student.countDocuments({ roomNumber });
    if (existing >= ROOM_LIMIT) {
      req.flash('error', `Room ${roomNumber} is full`);
      return res.redirect('/');
    }

    await Student.create(req.body);
    req.flash('success', 'Student added successfully');
    res.redirect('/');
  } catch (err) {
    console.error('Add student error:', err);
    req.flash('error', '❌ Error adding student');
    res.redirect('/');
  }
});

// Edit / update / delete
app.get('/edit/:id', isLoggedIn, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      req.flash('error', 'Student not found');
      return res.redirect('/');
    }
    res.render('edit', { student });
  } catch (err) {
    console.error('Fetch edit error:', err);
    req.flash('error', '❌ Error fetching student');
    res.redirect('/');
  }
});

app.post('/update/:id', isLoggedIn, async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    req.flash('success', 'Student updated');
    res.redirect('/');
  } catch (err) {
    console.error('Update error:', err);
    req.flash('error', '❌ Error updating student');
    res.redirect('/');
  }
});

app.get('/delete/:id', isLoggedIn, async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    req.flash('success', 'Student deleted');
    res.redirect('/');
  } catch (err) {
    console.error('Delete error:', err);
    req.flash('error', '❌ Error deleting student');
    res.redirect('/');
  }
});

// Room details
app.get('/room/:roomNumber', isLoggedIn, async (req, res) => {
  try {
    const roomNumber = req.params.roomNumber;
    const students = await Student.find({ roomNumber });
    const ROOM_LIMIT = Number(process.env.ROOM_LIMIT || 2);
    const remaining = Math.max(0, ROOM_LIMIT - students.length);
    res.render('room', { roomNumber, students, roomCount: students.length, remaining });
  } catch (err) {
    console.error('Room page error:', err);
    req.flash('error', '❌ Error loading room');
    res.redirect('/');
  }
});

// Feature routers
if (menuRoutes) app.use('/menu', isLoggedIn, menuRoutes);
if (complaintRoutes) app.use('/complaints', isLoggedIn, complaintRoutes);
if (feesRoutes) app.use('/fees', isLoggedIn, feesRoutes);
if (logbookRoutes) app.use('/logbook', isLoggedIn, logbookRoutes);
if (noticeRoutes) app.use('/notices', noticeRoutes); // public

// Fees payment + receipt email
app.post('/fees/pay', isLoggedIn, async (req, res) => {
  try {
    const { studentName, amount, email } = req.body;
    if (!Receipt) {
      req.flash('error', 'Receipt model not available');
      return res.redirect('/fees');
    }

    const receipt = await Receipt.create({ studentName, amount, email, generatedAt: new Date() });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Payment Receipt',
      html: `<h3>Receipt ID: ${receipt._id}</h3><p>Paid ₹${amount}</p>`
    });

    req.flash('success', 'Payment done & receipt emailed');
    res.redirect('/fees');
  } catch (err) {
    console.error('Payment error:', err);
    req.flash('error', '❌ Payment failed');
    res.redirect('/fees');
  }
});

// 404
app.use((req, res) => res.status(404).render('404'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running → http://localhost:${PORT}`));





