import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, ShieldAlert } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Courses', href: '#courses' },
  { name: 'Results', href: '#results' },
  { name: 'Faculty', href: '#faculty' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ notices = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b bg-white ${
        scrolled 
          ? 'shadow-sm' 
          : 'border-transparent'
      }`}
    >
      {/* 📢 Dynamic Notice Announcement Ticker */}
      {notices.length > 0 && (
        <div className="bg-brand-gold text-brand-blue-deep py-2 px-6 overflow-hidden relative border-b border-brand-gold-dark/15 h-8 flex items-center z-50">
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
            .animate-marquee {
              display: inline-block;
              animation: marquee 35s linear infinite;
              white-space: nowrap;
              padding-left: 20px;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="animate-marquee text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-6">
            <span>{notices.join("   •   📢   •   ")}</span>
          </div>
        </div>
      )}

      {/* Main Nav Container */}
      <div className={`max-w-7xl mx-auto px-6 sm:px-8 transition-all duration-300 ${scrolled ? 'py-2.5' : 'py-4'}`}>
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <a href="#home" onClick={(e) => handleScrollToSection(e, '#home')} className="group flex items-center gap-2">
            <h1 className="text-2xl font-bold text-brand-blue-deep tracking-tight">
              Shree <span className="text-brand-gold font-semibold transition-colors duration-300 group-hover:text-brand-gold-dark">Classes</span>
            </h1>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="text-sm font-medium text-brand-blue-deep/90 hover:text-brand-gold transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, '#contact')}
              className="admission-btn bg-brand-gold text-brand-blue-deep hover:bg-brand-gold-dark hover:text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Admissions Open
            </a>
          </nav>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-brand-blue-deep hover:text-brand-gold transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isOpen && (
        <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white border-b border-brand-border-light shadow-lg py-6 px-8 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollToSection(e, link.href)}
              className="text-base font-semibold text-brand-blue-deep/90 hover:text-brand-gold transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScrollToSection(e, '#contact')}
            className="w-full text-center bg-brand-gold text-brand-blue-deep hover:bg-brand-gold-dark hover:text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-colors shadow-sm mt-2"
          >
            Admissions Open
          </a>
        </div>
      )}
    </header>
  );
}
