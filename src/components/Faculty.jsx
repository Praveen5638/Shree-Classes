import React from 'react';

export default function Faculty({ faculty = [] }) {
  return (
    <section id="faculty" className="py-24 bg-brand-bg-light relative overflow-hidden">
      
      {/* Background blurs */}
      <div className="absolute top-[15%] right-[-10%] w-[35%] h-[35%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue-deep tracking-tight">
            Meet Our Expert Faculty
          </h2>
          <div className="section-subhead mt-3">
            Guiding young minds with passion & precision
          </div>
        </div>

        {/* Symmetrical Faculty Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculty.map((mentor, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] p-8 border border-brand-border-light shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Faculty Avatar Circle */}
              <div className="w-[110px] h-[110px] rounded-full mb-6 flex items-center justify-center border border-brand-border-light overflow-hidden group-hover:scale-105 transition-transform duration-300 shadow-inner bg-slate-50">
                <img 
                  src={mentor.image} 
                  alt={mentor.name} 
                  className="w-full h-full object-cover" 
                  onError={(e) => {
                    e.target.src = "https://placehold.co/110x110/EFF3F8/0A2540?text=" + mentor.name.charAt(0);
                  }}
                />
              </div>

              {/* Symmetrical Typography */}
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-brand-blue-deep group-hover:text-brand-gold transition-colors duration-300">
                  {mentor.name}
                </h4>
                <p className="text-sm font-semibold text-brand-text-muted">
                  {mentor.subject}
                </p>
                <span className="inline-block px-4 py-1.5 bg-brand-bg-light border border-brand-border-light rounded-full text-xs font-bold text-brand-blue-deep">
                  {mentor.exp}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
