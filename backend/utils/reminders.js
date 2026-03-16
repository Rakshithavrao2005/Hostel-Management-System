const cron = require('node-cron');
const Student = require('../models/student');
const { sendPaymentEmail } = require('./mailer');

cron.schedule('0 9 * * *', async ()=>{ // every day 9:00
  const dueStudents = await Student.find({ /* filter students with dues */ });
  for(const s of dueStudents) {
    await sendPaymentEmail(s.email, 'Fee Reminder', `Your dues: ...`);
  }
});
