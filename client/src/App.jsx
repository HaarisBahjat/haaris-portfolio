import React, { useState, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import ScrollReveal from './components/ScrollReveal';
import ImageReveal from './components/ImageReveal';
import { ArrowRight, Linkedin, Github, Mail, Globe } from 'lucide-react';

const ProjectsList = lazy(() => import('./components/ProjectsList'));
const ContactModal = lazy(() => import('./components/ContactModal'));

function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans text-charcoal">
      {/* Dynamic Navbar */}
      <Navbar onInquireClick={() => setIsInquiryOpen(true)} />

      {/* Main Content wrapper */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Bold Typography */}
            <div className="lg:col-span-6">
              <ScrollReveal>
                <div className="space-y-6">
                  <span className="text-coral uppercase tracking-widest text-xs font-semibold">Available for Work & Freelance</span>
                  <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-charcoal max-w-2xl">
                    Creative engineering for the digital avant-garde.
                  </h1>
                  <p className="text-charcoal-light text-base md:text-lg max-w-xl leading-relaxed pt-2">
                    Bridging the gap between robust, high-performance backends and clean, minimalist editorial-grade user experiences. Currently in BTech 2nd Year at Jamia Millia Islamia, crafting future web systems.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Premium Black & White Portrait */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <ImageReveal 
                src="/pic of me.jpg" 
                alt="Haaris Bahjat Black and White Editorial Portrait" 
                fallback="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600"
              />
            </div>

          </div>
        </section>

        {/* MANIFESTO SECTION */}
        <section id="manifesto" className="max-w-7xl mx-auto px-6 md:px-16 py-24 border-t border-charcoal/5">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
              
              {/* Left Red Label */}
              <div className="lg:col-span-3">
                <span className="text-coral uppercase tracking-widest text-xs font-semibold">Manifesto</span>
              </div>

              {/* Right Statement Grid */}
              <div className="lg:col-span-9 space-y-12">
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal leading-tight max-w-3xl">
                  I believe that code should never scream. It should run elegantly and whisper clearly.
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 text-sm text-charcoal/70 leading-relaxed font-light">
                  <p>
                    In an era of bloated frameworks and visual digital noise, the ultimate sophisticated statement is architectural clarity. My practice is rooted in modern web engineering principles, updated for highly-dynamic responsive structures. I prioritize logical hierarchy, modularity, and the extreme purity of database design.
                  </p>
                  <p>
                    Every software build is a dedicated pursuit of performance optimization. By stripping away extraneous packages, reducing initial payload sizing, and configuring clean endpoints, I build web spaces that load in milliseconds and feel incredibly intentional, beautiful, and complete.
                  </p>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </section>

        {/* EXPERTISE SECTION */}
        <section id="expertise" className="max-w-7xl mx-auto px-6 md:px-16 py-24 border-t border-charcoal/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            
            {/* Left Red Label */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <span className="text-coral uppercase tracking-widest text-xs font-semibold">Expertise</span>
              </ScrollReveal>
            </div>

            {/* Right Pillars Grid */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              
              {/* Column 01 */}
              <ScrollReveal delay={50}>
                <div className="space-y-4">
                  <span className="font-serif text-3xl font-light text-charcoal-light/30 block">01</span>
                  <h3 className="font-sans text-xs uppercase tracking-wider font-semibold text-charcoal">
                    Frontend Engineering
                  </h3>
                  <p className="text-sm text-charcoal/60 leading-relaxed">
                    Building high-fidelity web experiences that blend editorial-grade typography with pixel-perfect responsive layouts utilizing React, Tailwind CSS, and lightweight libraries.
                  </p>
                </div>
              </ScrollReveal>

              {/* Column 02 */}
              <ScrollReveal delay={150}>
                <div className="space-y-4">
                  <span className="font-serif text-3xl font-light text-charcoal-light/30 block">02</span>
                  <h3 className="font-sans text-xs uppercase tracking-wider font-semibold text-charcoal">
                    Backend & Architecture
                  </h3>
                  <p className="text-sm text-charcoal/60 leading-relaxed">
                    Designing highly secure, resilient APIs, logical state patterns, and cloud server configurations using Node.js, Express, and structured Mongoose MongoDB workflows.
                  </p>
                </div>
              </ScrollReveal>

              {/* Column 03 */}
              <ScrollReveal delay={250}>
                <div className="space-y-4">
                  <span className="font-serif text-3xl font-light text-charcoal-light/30 block">03</span>
                  <h3 className="font-sans text-xs uppercase tracking-wider font-semibold text-charcoal">
                    Full-Stack Freelance
                  </h3>
                  <p className="text-sm text-charcoal/60 leading-relaxed">
                    Translating complex business requirements into elegant production-ready SaaS solutions, focused on SEO friendliness, accessibility, and high performance scores.
                  </p>
                </div>
              </ScrollReveal>

            </div>

          </div>
        </section>

        {/* PROJECTS SECTION (Dynamic API Component) */}
        <Suspense fallback={
          <section className="w-full bg-cream-dark/30 py-24 px-6 md:px-16 border-t border-b border-charcoal/5">
            <div className="max-w-7xl mx-auto text-center py-12 text-charcoal/40 font-mono text-xs uppercase tracking-widest animate-pulse">
              Loading projects...
            </div>
          </section>
        }>
          <ProjectsList />
        </Suspense>

        {/* EDUCATION TIMELINE SECTION */}
        <section id="education" className="max-w-7xl mx-auto px-6 md:px-16 py-20 border-t border-charcoal/5">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              
              {/* Left Header Column */}
              <div className="lg:col-span-4">
                <span className="text-coral uppercase tracking-widest text-xs font-semibold">Academic path</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal mt-4 leading-none">
                  Education
                </h2>
              </div>

              {/* Right Timeline Table */}
              <div className="lg:col-span-8">
                <div className="border-t border-charcoal/10">
                  
                  {/* Jamia Millia Islamia */}
                  <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                    <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">2023 — Present</span>
                    <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                      Jamia Millia Islamia
                    </span>
                    <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                      B.Tech 2nd Year, Computer Engineering (GPA: 8.1)
                    </span>
                  </div>

                  {/* Loyola High School */}
                  <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                    <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">2021 — 2023</span>
                    <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                      Loyola High School
                    </span>
                    <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                      Class 12th (CBSE)
                    </span>
                  </div>

                  {/* St. Xavier's High School */}
                  <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                    <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">2019 — 2021</span>
                    <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                      St. Xavier's High School, Patna
                    </span>
                    <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                      Class 10th (ICSE)
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </ScrollReveal>
        </section>

        {/* EXPERIENCE TIMELINE SECTION */}
        <section id="experience" className="max-w-7xl mx-auto px-6 md:px-16 py-20 border-t border-charcoal/5">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              
              {/* Left Header Column */}
              <div className="lg:col-span-4">
                <span className="text-coral uppercase tracking-widest text-xs font-semibold">Career path</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal mt-4 leading-none">
                  Experience
                </h2>
              </div>

              {/* Right Timeline Table */}
              <div className="lg:col-span-8">
                <div className="border-t border-charcoal/10">
                  
                  {/* Technix Technology */}
                  <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                    <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">3 Months</span>
                    <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                      Technix Technology
                    </span>
                    <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                      Full Stack Developer Intern
                    </span>
                  </div>

                  {/* Freelance */}
                  <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                    <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">2023 — Present</span>
                    <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                      Freelance Full-Stack Developer
                    </span>
                    <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                      Web Apps & Custom API Integration
                    </span>
                  </div>

                  {/* TRS - The Robotics Society */}
                  <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                    <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">2024 — Present</span>
                    <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                      TRS (The Robotics Society) JMI
                    </span>
                    <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                      PR Head
                    </span>
                  </div>
                  
                    {/* IEEE Society JMI */}
                    <div className="border-b border-charcoal/10 py-5 flex flex-col md:flex-row md:items-center justify-between text-sm">
                      <span className="text-charcoal/50 font-sans tracking-wide mb-1 md:mb-0 w-24">2024 — 2025</span>
                      <span className="font-serif text-base font-bold text-charcoal tracking-tight md:text-left flex-grow md:ml-4">
                        IEEE Society, JMI
                      </span>
                      <span className="font-sans text-charcoal-light/80 uppercase tracking-widest text-[11px] md:text-right mt-1 md:mt-0 font-medium">
                        PR Member
                      </span>
                    </div>

                </div>
              </div>

            </div>
          </ScrollReveal>
        </section>

        {/* RESUME DOWNLOAD SECTION */}
        <section id="resume" className="max-w-7xl mx-auto px-6 md:px-16 py-20 border-t border-charcoal/5">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-8 space-y-4">
                <span className="text-coral uppercase tracking-widest text-xs font-semibold">Credentials</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-charcoal leading-tight">
                  Curriculum Vitae
                </h2>
                <p className="text-charcoal/60 text-sm leading-relaxed max-w-2xl">
                  Review my complete academic milestones, deep technical proficiencies, open source architectural contributions, and comprehensive freelance highlights in a formatted PDF printout.
                </p>
              </div>

              {/* Right Column: Download Card */}
              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <a 
                  href="/Haaris_Bahjat_Resume.pdf" 
                  download="Haaris_Bahjat_Resume.pdf"
                  className="w-full sm:w-auto bg-transparent border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-cream-light hover:border-charcoal px-8 py-5 font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-sm active:scale-95 flex items-center justify-center space-x-3 group cursor-pointer"
                >
                  <svg className="w-4 h-4 text-charcoal group-hover:text-cream-light transition-colors transform group-hover:translate-y-0.5 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  <span>Download Resume (PDF)</span>
                </a>
              </div>

            </div>
          </ScrollReveal>
        </section>

        {/* CALL TO ACTION SECTION */}
        <section className="w-full bg-cream-dark/20 border-t border-charcoal/5 py-28 px-6 md:px-16 text-center">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto space-y-8">
              <span className="text-coral uppercase tracking-widest text-xs font-semibold">Ready to Talk</span>
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal leading-none">
                Let's build something intentional.
              </h2>
              <button 
                onClick={() => setIsInquiryOpen(true)}
                className="bg-charcoal text-cream-light hover:bg-coral hover:text-white px-10 py-4 font-semibold text-sm uppercase tracking-widest transition-all duration-300 shadow-md active:scale-95 inline-flex items-center space-x-3 group cursor-pointer"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
            </div>
          </ScrollReveal>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-cream border-t border-charcoal/5 py-12 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-sm">
          
          <a href="#" className="font-serif text-2xl font-bold tracking-tight text-charcoal">
            HAARIS
          </a>
          
          {/* Socials */}
          <div className="flex items-center space-x-8 text-charcoal/60">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-coral transition-colors flex items-center space-x-1">
              <Linkedin className="w-4 h-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-coral transition-colors flex items-center space-x-1">
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href="https://leetcode.com/u/HAARISMalick/" target="_blank" rel="noopener noreferrer" className="hover:text-coral transition-colors flex items-center space-x-1">
              <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold border border-current rounded-sm leading-none">LC</span>
              <span className="hidden sm:inline">LeetCode</span>
            </a>
            <button onClick={() => setIsInquiryOpen(true)} className="hover:text-coral transition-colors flex items-center space-x-1 cursor-pointer">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Contact</span>
            </button>
          </div>

          <div className="text-charcoal/40 text-xs">
            © {new Date().getFullYear()} HAARIS BAHJAT. ALL RIGHTS RESERVED.
          </div>

        </div>
      </footer>

      {/* Inquiry Form Modal */}
      <Suspense fallback={null}>
        <ContactModal 
          isOpen={isInquiryOpen} 
          onClose={() => setIsInquiryOpen(false)} 
        />
      </Suspense>
    </div>
  );
}

export default App;
