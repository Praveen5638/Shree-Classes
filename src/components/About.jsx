import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden border-t border-brand-border-light">
      
      {/* Background radial glow */}
      <div className="absolute top-[25%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-deep/5 border border-brand-blue-deep/10">
              <span className="text-[10px] font-bold text-brand-blue-deep uppercase tracking-widest">
                📖 Estd. 2012
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue-deep tracking-tight">
              Building Excellence Since 2012
            </h2>
            
            <p className="text-base text-brand-text-muted leading-relaxed font-medium">
              Shree Classes is a premier coaching institute committed to nurturing young minds with conceptual clarity, discipline, and personalized mentorship. Our mission is to shape future leaders and professionals through academic rigor and character building.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mt-6">
              {/* Vision Card */}
              <div className="flex-1 bg-brand-bg-light p-6 rounded-3xl border border-brand-border-light shadow-sm">
                <h3 className="text-sm font-bold text-brand-blue-deep uppercase tracking-wider mb-2 flex items-center gap-2">
                  🏆 Vision
                </h3>
                <p className="text-xs font-semibold text-brand-text-muted leading-relaxed">
                  To become India’s most trusted name in foundational & competitive exam coaching.
                </p>
              </div>

              {/* Mission Card */}
              <div className="flex-1 bg-brand-bg-light p-6 rounded-3xl border border-brand-border-light shadow-sm">
                <h3 className="text-sm font-bold text-brand-blue-deep uppercase tracking-wider mb-2 flex items-center gap-2">
                  📖 Mission
                </h3>
                <p className="text-xs font-semibold text-brand-text-muted leading-relaxed">
                  Empower students with quality education, small batch sizes, and result-driven strategies.
                </p>
              </div>
            </div>
          </div>

          {/* Right Symmetrical Vector Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[440px] aspect-[4/3] sm:aspect-square bg-white rounded-3xl shadow-premium border border-brand-border-light p-6 sm:p-8 flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full max-h-[280px]" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background rings */}
                <circle cx="100" cy="100" r="75" fill="#fcf9f2" opacity="0.8" />
                <circle cx="100" cy="100" r="55" fill="#F9FAFE" />
                
                {/* Campus Building Graphic */}
                <rect x="55" y="85" width="90" height="55" rx="4" fill="#0A2540" />
                <rect x="60" y="90" width="80" height="50" fill="#FFFFFF" />
                
                {/* Library Pillars */}
                <rect x="65" y="95" width="6" height="40" fill="#0A2540" />
                <rect x="80" y="95" width="6" height="40" fill="#0A2540" />
                <rect x="95" y="95" width="6" height="40" fill="#0A2540" />
                <rect x="110" y="95" width="6" height="40" fill="#0A2540" />
                <rect x="125" y="95" width="6" height="40" fill="#0A2540" />
                
                {/* Front Roof */}
                <path d="M50 85L100 60L150 85H50Z" fill="#C9A03D" />
                
                {/* Small details */}
                <circle cx="100" cy="74" r="5" fill="#FFFFFF" />
                
                {/* Ground Line */}
                <line x1="30" y1="140" x2="170" y2="140" stroke="#0A2540" strokeWidth="3" strokeLinecap="round" />
                
                {/* Dynamic circular widgets */}
                <circle cx="35" cy="65" r="7" fill="#E2E8F0" />
                <circle cx="165" cy="115" r="7" fill="#fcf9f2" />
              </svg>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
