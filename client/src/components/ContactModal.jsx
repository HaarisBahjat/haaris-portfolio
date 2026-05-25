import React, { useState } from 'react';
import { X, Check, Loader2 } from 'lucide-react';
import { apiUrl } from '../lib/api';

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Web Application',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        setSuccess(true);
        setFormData({ name: '', email: '', projectType: 'Web Application', message: '' });
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      setError('Failed to connect to the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative bg-cream-light w-full max-w-lg border border-charcoal/10 shadow-2xl p-8 md:p-10 z-10 animate-fade-in">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-charcoal/60 hover:text-charcoal transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {!success ? (
          <>
            <div className="mb-8">
              <span className="text-coral uppercase tracking-widest text-xs font-semibold">Ready to collaborate</span>
              <h3 className="font-serif text-3xl font-bold tracking-tight text-charcoal mt-2">Let's build something intentional.</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-coral/10 border-l-2 border-coral p-3 text-sm text-coral-dark">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal/60 mb-2">My name is</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-2 text-sm text-charcoal outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal/60 mb-2">My email is</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com" 
                  className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-2 text-sm text-charcoal outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal/60 mb-2">I am looking for</label>
                <select 
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-2 text-sm text-charcoal outline-none transition-colors cursor-pointer appearance-none"
                >
                  <option value="Web Application">Web Application Development</option>
                  <option value="Freelance Integration">Freelance Software Project</option>
                  <option value="UI/UX Engineering">UI/UX & Frontend Crafting</option>
                  <option value="Other Design/Code Collaboration">Other Code Collaboration</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal/60 mb-2">Project description</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tell me a bit about your timeline and what you want to achieve..." 
                  className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-2 text-sm text-charcoal outline-none transition-colors resize-none"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-charcoal text-cream-light font-medium text-sm py-3.5 px-6 uppercase tracking-wider hover:bg-coral hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Inquiry...</span>
                  </>
                ) : (
                  <span>Send Inquiry</span>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="py-12 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-coral/10 rounded-full flex items-center justify-center mb-6 text-coral">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-3xl font-bold tracking-tight text-charcoal mb-3">Inquiry Sent.</h3>
            <p className="text-sm text-charcoal/60 max-w-sm leading-relaxed mb-8">
              Thank you for reaching out. Haaris will review your project details and get back to you within 24 hours.
            </p>
            <button 
              onClick={() => { setSuccess(false); onClose(); }}
              className="bg-charcoal text-cream-light font-medium text-sm py-2.5 px-8 uppercase tracking-wider hover:bg-coral hover:text-white transition-all duration-300"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
