import React from 'react';
import { MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-blue-deep text-slate-300 py-16 border-t border-brand-border-light/10 relative overflow-hidden">
      
      {/* Background blurs */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-700/35">
          
          {/* Column 1: Branding (span 3.5) */}
          <div className="lg:col-span-3.5 space-y-4">
            <h4 className="text-xl font-bold text-white tracking-tight">
              Shree <span className="text-brand-gold">Classes</span>
            </h4>
            <p className="text-sm text-slate-400 font-semibold leading-relaxed">
              Excellence in Education since 2012. Shaping foundational skills and competitive ranks.
            </p>
          </div>

          {/* Column 2: Quick Links (span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5 text-sm font-semibold">
              <a href="#about" onClick={(e) => handleScrollToSection(e, '#about')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                About Us
              </a>
              <a href="#courses" onClick={(e) => handleScrollToSection(e, '#courses')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                Courses
              </a>
              <a href="#results" onClick={(e) => handleScrollToSection(e, '#results')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                Results
              </a>
              <a href="#contact" onClick={(e) => handleScrollToSection(e, '#contact')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>

          {/* Column 3: Courses (span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Courses
            </h4>
            <div className="flex flex-col gap-2.5 text-sm font-semibold">
              <a href="#courses" onClick={(e) => handleScrollToSection(e, '#courses')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                Foundation
              </a>
              <a href="#courses" onClick={(e) => handleScrollToSection(e, '#courses')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                Class 11-12
              </a>
              <a href="#courses" onClick={(e) => handleScrollToSection(e, '#courses')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                JEE Prep
              </a>
              <a href="#courses" onClick={(e) => handleScrollToSection(e, '#courses')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                NEET Prep
              </a>
              <a href="#courses" onClick={(e) => handleScrollToSection(e, '#courses')} className="text-slate-400 hover:text-brand-gold transition-colors duration-200">
                CUET Prep
              </a>
            </div>
          </div>

          {/* Column 4: Location (span 2.5) */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Campus Location
            </h4>
            <div className="space-y-3.5 text-sm font-semibold text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-slate-400 font-semibold">
                  21, Scholar’s Avenue, Civil Lines, Delhi - 110054
                </p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-gold hover:underline"
              >
                Open Google Maps &rarr;
              </a>
            </div>
          </div>

          {/* Column 5: Connect (span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Connect With Us
            </h4>
            <div className="flex gap-3 pt-1">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-gold/40 hover:bg-brand-gold hover:text-brand-blue-deep flex items-center justify-center text-slate-400 hover:shadow-lg transition-all duration-300"
              >
                <svg className="w-4.5 h-4.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-gold/40 hover:bg-brand-gold hover:text-brand-blue-deep flex items-center justify-center text-slate-400 hover:shadow-lg transition-all duration-300"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="h-9 w-9 rounded-full bg-white/5 border border-white/10 hover:border-brand-gold/40 hover:bg-brand-gold hover:text-brand-blue-deep flex items-center justify-center text-slate-400 hover:shadow-lg transition-all duration-300"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 text-center text-xs text-slate-500 font-semibold">
          © {currentYear} Shree Classes — All rights reserved.
        </div>
      </div>
    </footer>
  );
}
