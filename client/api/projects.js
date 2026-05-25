const connectDB = require('./_lib/db');
const Project = require('./_lib/models/Project');

const setCorsHeaders = (res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
};

module.exports = async (req, res) => {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    await connectDB();

    if (req.method === 'GET') {
      const projects = await Project.find({}).sort({ year: -1 });
      return res.status(200).json(projects);
    }

    if (req.method === 'POST') {
      const newProject = new Project(req.body);
      const saved = await newProject.save();
      return res.status(201).json(saved);
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (error) {
    console.error('Projects API error:', error);
    return res.status(500).json({ message: 'Server Error fetching projects' });
  }
};