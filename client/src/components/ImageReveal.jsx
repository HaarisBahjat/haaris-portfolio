import React, { useEffect, useRef, useState } from 'react';

const ImageReveal = ({ src, alt, fallback }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className="relative w-full max-w-[460px] aspect-[3/4] bg-cream-dark border border-charcoal/10 overflow-hidden group shadow-xl"
    >
      {/* Grayscale image with focus scale transition */}
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover grayscale transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
        }`}
        onError={(e) => {
          e.target.src = fallback;
        }}
      />

      {/* Premium Swipe Mask Reveal */}
      <div 
        className={`absolute inset-0 bg-coral transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] origin-left ${
          isVisible ? 'scale-x-0' : 'scale-x-100'
        }`}
        style={{ transitionDelay: '200ms' }}
      />

      {/* Hover visual details overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 pointer-events-none">
        <div className="text-white text-xs uppercase tracking-widest font-semibold transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          Haaris Bahjat — JMI Student & Developer
        </div>
      </div>
    </div>
  );
};

export default ImageReveal;
