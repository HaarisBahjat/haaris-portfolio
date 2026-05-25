const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const Project = require('./models/Project');
const Contact = require('./models/Contact');
const nodemailer = require('nodemailer');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Email transporter (used to forward inquiries)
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

if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
  console.warn('SMTP_USER or SMTP_PASS not set. Inquiry emails will not be sent.');
}

// Routes
// 1. Welcome route
app.get('/', (req, res) => {
  res.send('Haaris Bahjat Portfolio API is running...');
});

// 2. GET all projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find({}).sort({ year: -1 });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ message: 'Server Error fetching projects' });
  }
});

// 3. POST new project (optional, for admin or just API usage)
app.post('/api/projects', async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const saved = await newProject.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(400).json({ message: 'Bad request creating project' });
  }
});

// 4. POST contact inquiry
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, projectType, message } = req.body;
    
    if (!name || !email || !projectType || !message) {
      return res.status(400).json({ message: 'Please provide name, email, projectType, and message' });
    }

    const contact = new Contact({
      name,
      email,
      projectType,
      message
    });

    const saved = await contact.save();

    // Attempt to forward the inquiry via email (non-blocking for client success)
    let emailSent = false;
    let emailError = null;
    try {
      const mailOptions = {
        from: process.env.SMTP_FROM || (process.env.SMTP_USER || 'no-reply@example.com'),
        to: EMAIL_TO,
        subject: `New inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Project Type:</strong> ${projectType}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`
      };

      await transporter.sendMail(mailOptions);
      emailSent = true;
    } catch (err) {
      console.error('Error sending inquiry email:', err);
      emailError = err.message || String(err);
    }

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully!',
      data: saved,
      emailSent,
      emailError
    });
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    res.status(500).json({ message: 'Server error saving contact inquiry' });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
