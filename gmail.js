const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ==========================================
// CONFIGURATION
// ==========================================
// 1. Enter your Gmail address
// 2. Enter your App Password (NOT your regular password)
//    Get it here: https://myaccount.google.com/apppasswords
const MY_EMAIL = 'YOUR_EMAIL@gmail.com'; 
const MY_APP_PASS = 'YOUR_APP_PASSWORD'; 

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: MY_EMAIL,
    pass: MY_APP_PASS
  }
});

app.post('/send', (req, res) => {
  const { name, email, phone, program, message } = req.body;

  const mailOptions = {
    from: email,
    to: MY_EMAIL, // Send the mail to yourself
    subject: `Geez Squad: New Lead from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee;">
        <h2 style="color: #000;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Program:</strong> ${program}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #000;">
          ${message}
        </div>
      </div>
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error:', error);
      res.status(500).json({ status: 'error', message: error.message });
    } else {
      console.log('Email sent: ' + info.response);
      res.status(200).json({ status: 'success', message: 'Message sent successfully!' });
    }
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`
=========================================
  Mail Server Running on port ${PORT}
  Endpoint: http://localhost:${PORT}/send
=========================================
  `);
});
