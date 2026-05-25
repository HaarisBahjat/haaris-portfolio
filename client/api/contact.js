const nodemailer = require('nodemailer');
const connectDB = require('./_lib/db');
const Contact = require('./_lib/models/Contact');

const setCorsHeaders = (res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
};

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 465,
  secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const EMAIL_TO = process.env.EMAIL_TO || 'mallickhaaris@gmail.com';

module.exports = async (req, res) => {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await connectDB();

    const { name, email, projectType, message } = req.body || {};

    if (!name || !email || !projectType || !message) {
      return res.status(400).json({ message: 'Please provide name, email, projectType, and message' });
    }

    const contact = new Contact({
      name,
      email,
      projectType,
      message,
    });

    const saved = await contact.save();

    let emailSent = false;
    let emailError = null;

    try {
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        const mailOptions = {
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: EMAIL_TO,
          subject: `New inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
          html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Project Type:</strong> ${projectType}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      }
    } catch (err) {
      console.error('Error sending inquiry email:', err);
      emailError = err.message || String(err);
    }

    return res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully!',
      data: saved,
      emailSent,
      emailError,
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return res.status(500).json({ message: 'Server error saving contact inquiry' });
  }
};