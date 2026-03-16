const PDFDocument = require('pdfkit');
const fs = require('fs');

function generateReceipt(student, paidAmount, type) {
  const doc = new PDFDocument();
  const filename = `receipt-${student._id}-${Date.now()}.pdf`;
  const path = `/tmp/${filename}`; // or ./tmp
  doc.pipe(fs.createWriteStream(path));
  doc.fontSize(20).text('Hostel Payment Receipt', { align:'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Student: ${student.name}`);
  doc.text(`Room: ${student.roomNumber}`);
  doc.text(`Type: ${type}`);
  doc.text(`Amount Paid: ₹${paidAmount}`);
  doc.text(`Date: ${new Date().toLocaleString()}`);
  doc.end();
  return path;
}
module.exports = { generateReceipt };
