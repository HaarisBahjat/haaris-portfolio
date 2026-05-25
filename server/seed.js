const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

const projects = [
  {
    title: "DevFlow",
    category: "Full-Stack Web App",
    year: "2024",
    role: "Lead Developer",
    description: "An AI-powered Q&A platform for developers. Includes semantic search, AI-generated answers using LLM integration, and comprehensive reputation/voting systems.",
    techStack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "OpenAI API"],
    liveUrl: "https://devflow-haaris.vercel.app",
    githubUrl: "https://github.com/haaris/devflow",
    image: "devflow"
  },
  {
    title: "Promptopia",
    category: "SaaS Platform",
    year: "2023",
    role: "Full-Stack Developer",
    description: "A collaborative platform for discovering, sharing, and optimizing AI prompts. Features responsive layout, Google Auth, and tagging with live searches.",
    techStack: ["Next.js", "React", "MongoDB", "Tailwind CSS", "NextAuth"],
    liveUrl: "https://promptopia-haaris.vercel.app",
    githubUrl: "https://github.com/haaris/promptopia",
    image: "promptopia"
  },
  {
    title: "Taskify",
    category: "Real-time Collaboration",
    year: "2023",
    role: "Freelance Developer",
    description: "A gorgeous, visual Kanban board app supporting real-time multiplayer board synchronization, activity logs, checklist items, and deep drag-and-drop mechanics.",
    techStack: ["React", "Node.js", "Express", "Socket.io", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://taskify-haaris.vercel.app",
    githubUrl: "https://github.com/haaris/taskify",
    image: "taskify"
  }
];

const seedDB = async () => {
  try {
    const connString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/haaris_portfolio';
    console.log(`Connecting to MongoDB at: ${connString} for seeding...`);
    await mongoose.connect(connString);
    
    // Clear existing projects
    await Project.deleteMany({});
    console.log('Cleared existing projects.');

    // Insert new projects
    await Project.insertMany(projects);
    console.log('Seeded projects successfully!');
    
    mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
