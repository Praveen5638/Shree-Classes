import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero({ banners = [] }) {
  const [current, setCurrent] = useState(0);

  const stats = [
    { value: '500+', label: 'Students' },
    { value: '95%', label: 'Success Rate' },
    { value: '10+', label: 'Faculty' },
    { value: '100+', label: 'Selections' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-brand-bg-light via-white to-white pt-32 pb-16 overflow-hidden">
      
      {/* Dynamic Background Blurs */}
      <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-brand-blue-deep/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Symmetrical Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20">
              <span className="text-[10px] font-bold text-brand-gold-dark uppercase tracking-widest">
                🏆 Premier Academic Coachings
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-blue-deep tracking-tight leading-[1.15]">
              Building Strong Foundations for <span className="text-brand-gold">Academic Success</span>
            </h1>
            
            <p className="text-base sm:text-lg text-brand-text-muted max-w-xl font-medium leading-relaxed">
              Personalized coaching, expert faculty, and proven strategies to help your child excel in board exams & competitive entrances.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={handleScrollToContact}
                className="bg-brand-blue-deep text-white hover:bg-brand-blue-light px-8 py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-md hover:-translate-y-0.5 hover:shadow-premium"
              >
                Enroll Now <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={handleScrollToContact}
                className="border-2 border-brand-blue-deep text-brand-blue-deep hover:bg-brand-blue-deep hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Auto-Sliding Banner Carousel */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center w-full">
            <div className="relative w-full aspect-[4/3] rounded-3xl shadow-premium border border-brand-border-light overflow-hidden bg-brand-blue-deep group">
              {/* Auto-sliding Images with Smooth Framer Motion transitions */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={current}
                  src={banners[current]}
                  alt={`Shree Classes Poster ${current + 1}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </AnimatePresence>

              {/* Hover Left Arrow */}
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-brand-blue-deep p-2 rounded-full shadow-md transition-opacity duration-300 opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Hover Right Arrow */}
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-brand-blue-deep p-2 rounded-full shadow-md transition-opacity duration-300 opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Slider Nav Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      current === idx 
                        ? 'w-6 bg-brand-gold shadow-sm' 
                        : 'w-2 bg-white/60 hover:bg-white'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Stats Pill Row */}
        <div className="mt-16 bg-white px-8 py-7 rounded-[40px] sm:rounded-[80px] shadow-premium border border-brand-gold/20 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-4">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="text-center flex-1 w-full sm:w-auto relative after:hidden sm:after:block after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-8 after:w-[1px] after:bg-brand-border-light last:after:hidden"
            >
              <div className="text-3xl font-extrabold text-brand-blue-deep tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-brand-text-muted mt-1 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
