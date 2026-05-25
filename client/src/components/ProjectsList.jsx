import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';
import { apiUrl } from '../lib/api';

const ProjectsList = () => {
  const [projects, setProjects] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fallback local projects if backend is disconnected
  const fallbackProjects = [
    {
      _id: "fb1",
      title: "AI-Powered Voice Financial Assistant",
      category: "Full Stack AI Application",
      year: "2026",
      role: "Backend & AI Developer",
      description: "Developed a real-time AI-powered financial assistant enabling users to manage dues and payments using natural voice conversations. Built an end-to-end conversational pipeline integrating Speech-to-Text, Gemini Flash LLM intent detection, and Text-to-Speech for seamless duplex voice interactions. Implemented intelligent multi-turn dialogue handling to dynamically collect missing information such as amount, due date, and title before executing actions. Engineered scalable backend architecture with WebSockets for low-latency communication, MongoDB for conversation and dues management, and integrated Razorpay payment workflows for financial transactions. Added support for AI-driven intents including CREATE_DUE, UPDATE_DUE, DELETE_DUE, LIST_DUES, and general conversational assistance.",
      techStack: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Socket.IO",
        "WebSockets",
        "React.js",
        "Gemini Flash API",
        "Google Generative AI",
        "Speech-to-Text (STT)",
        "Text-to-Speech (TTS)",
        "ElevenLabs",
        "JWT Authentication",
        "REST APIs",
        "Razorpay",
        "Multer",
        "Real-time Streaming",
        "AI Intent Detection",
        "Multi-turn Conversations",
        "Voice AI",
        "Cron Jobs"
      ],
      liveUrl: "",
      githubUrl: "https://github.com/HaarisBahjat/AI-DASHBOARD.git",
      image: ""
    }
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(apiUrl('/api/projects'));
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            setProjects(data);
          } else {
            setProjects(fallbackProjects);
          }
        } else {
          setProjects(fallbackProjects);
        }
      } catch (err) {
        console.warn("Backend not accessible, using fallback projects.");
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProjects();
  }, []);

  const toggleExpand = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section id="work" className="w-full bg-cream-dark/30 py-24 px-6 md:px-16 border-t border-b border-charcoal/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Side: Header */}
        <div className="lg:col-span-4">
          <span className="text-coral uppercase tracking-widest text-xs font-semibold">Portfoliowork</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal mt-4 leading-none">
            Selected Projects & Code
          </h2>
          <p className="text-charcoal/60 text-sm mt-6 leading-relaxed max-w-sm">
            A curated selection of engineering endeavors. Click any row to unfold details, technical architectural stacks, and production URLs.
          </p>
        </div>

        {/* Right Side: Expandable Editorial List */}
        <div className="lg:col-span-8 flex flex-col">
          {loading ? (
            <div className="py-12 text-center text-charcoal/60 text-sm uppercase tracking-widest">
              Fetching database records...
            </div>
          ) : (
            <div className="border-t border-charcoal/10">
              {projects.map((proj) => {
                const isExpanded = expandedId === proj._id;
                return (
                  <div key={proj._id} className="border-b border-charcoal/10 transition-colors">
                    {/* Row Header */}
                    <button
                      onClick={() => toggleExpand(proj._id)}
                      className="w-full text-left py-6 flex items-center justify-between group cursor-pointer hover:bg-cream-dark/10 px-4 -mx-4 transition-colors"
                    >
                      <div className="flex items-center space-x-6 md:space-x-12">
                        <span className="font-sans text-sm text-charcoal/60 tracking-wider w-16">
                          {proj.year}
                        </span>
                        <span className="font-serif text-lg md:text-xl font-bold text-charcoal tracking-tight group-hover:text-coral transition-colors">
                          {proj.title}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <span className="hidden md:inline font-sans text-sm text-charcoal/60 uppercase tracking-wider text-right">
                          {proj.category}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-charcoal/40 group-hover:text-coral transition-colors" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-charcoal/40 group-hover:text-coral transition-colors" />
                        )}
                      </div>
                    </button>

                    {/* Expandable Panel */}
                    <div 
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isExpanded ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-0 md:px-16 space-y-5 animate-fade-in">
                        <p className="text-charcoal/80 text-sm leading-relaxed max-w-2xl">
                          {proj.description}
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs uppercase tracking-wider font-semibold text-charcoal/60 mr-2">Built with:</span>
                          {proj.techStack.map((tech, idx) => (
                            <span 
                              key={idx} 
                              className="bg-charcoal/5 border border-charcoal/10 text-charcoal/80 text-xs px-2.5 py-1 uppercase font-medium tracking-wide"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center space-x-6 pt-2">
                          {proj.liveUrl && (
                            <a 
                              href={proj.liveUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-coral flex items-center space-x-2"
                            >
                              <ExternalLink className="w-4 h-4" />
                              <span>Live Preview</span>
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a 
                              href={proj.githubUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-coral flex items-center space-x-2"
                            >
                              <Github className="w-4 h-4" />
                              <span>View Source</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default ProjectsList;
