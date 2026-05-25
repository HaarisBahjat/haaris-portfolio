import React from 'react';

const Navbar = ({ onInquireClick }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-cream/80 backdrop-blur-md border-b border-charcoal/5 px-6 md:px-16 py-6 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-serif text-2xl font-bold tracking-tight text-charcoal hover:opacity-85 transition-opacity">
          HAARIS
        </a>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide uppercase">
          <a href="#work" className="text-charcoal/60 hover:text-charcoal transition-colors editorial-underline">Work</a>
          <a href="#manifesto" className="text-charcoal/60 hover:text-charcoal transition-colors editorial-underline">Manifesto</a>
          <a href="#expertise" className="text-charcoal/60 hover:text-charcoal transition-colors editorial-underline">Expertise</a>
          <a href="#education" className="text-charcoal/60 hover:text-charcoal transition-colors editorial-underline">Education</a>
          <a href="#experience" className="text-charcoal/60 hover:text-charcoal transition-colors editorial-underline">Experience</a>
          <a href="#resume" className="text-charcoal/60 hover:text-charcoal transition-colors editorial-underline">Resume</a>
        </nav>

        {/* Action Button */}
        <button 
          onClick={onInquireClick}
          className="bg-charcoal text-cream-light font-medium text-sm py-2.5 px-6 uppercase tracking-wider hover:bg-coral hover:text-white transition-all duration-300 shadow-sm active:scale-95"
        >
          Inquire
        </button>
      </div>
    </header>
  );
};

export default Navbar;
