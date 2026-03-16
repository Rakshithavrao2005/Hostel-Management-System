// backend/utils/mailer.js
require('dotenv').config();
const nodemailer = require('nodemailer');

// SMTP Transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER, // Your Email
    pass: process.env.EMAIL_PASS  // App Password
  }
});

/**
 * Send payment receipt email
 * @param {string} to - Receiver email
 * @param {string} studentName
 * @param {number} amount
 * @param {string} receiptId
 */
async function sendReceiptEmail(to, studentName, amount, receiptId) {
  const htmlContent = `
    <div style="font-family:Arial;padding:10px;">
      <h2>🏨 Hostel Payment Receipt</h2>
      <p>Hi <strong>${studentName}</strong>,</p>
      <p>Thank you for the payment!</p>
      
      <p><strong>Amount Paid:</strong> ₹${amount}</p>
      <p><strong>Receipt ID:</strong> ${receiptId}</p>

      <p style="margin-top:10px;">Regards,<br><strong>Hostel Management System</strong></p>
    </div>
  `;

  return transporter.sendMail({
    from: process.env.FROM_EMAIL || process.env.EMAIL_USER,
    to,
    subject: "💰 Payment Receipt - Hostel Management",
    html: htmlContent
  });
}

module.exports = { sendReceiptEmail };

