import React from 'react';
import { Crown, Medal, Award, Trophy, Star } from 'lucide-react';

const badgeIcons = {
  crown: <Crown className="w-4 h-4 text-brand-blue-deep" />,
  medal: <Medal className="w-4 h-4 text-brand-blue-deep" />,
  award: <Award className="w-4 h-4 text-brand-blue-deep" />,
  trophy: <Trophy className="w-4 h-4 text-brand-blue-deep" />,
};

export default function Results({ toppers = [] }) {
  return (
    <section id="results" className="py-24 bg-white relative overflow-hidden">
      
      {/* Background soft blurs */}
      <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue-deep tracking-tight">
            Outstanding Results
          </h2>
          <div className="section-subhead mt-3">
            Our toppers and achievement highlights that speak volumes.
          </div>
        </div>

        {/* Highlight Badges */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-6 mb-12">
          <div className="bg-brand-blue-deep text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2.5 shadow-sm">
            <Trophy className="w-5 h-5 text-brand-gold" />
            <span>100+ Selections in JEE/NEET 2024</span>
          </div>
          <div className="bg-brand-blue-deep text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2.5 shadow-sm">
            <Star className="w-5 h-5 text-brand-gold fill-current" />
            <span>95% Above 85% in Boards</span>
          </div>
        </div>

        {/* Symmetrical Toppers Grid (Balanced 4-column structure) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {toppers.map((topper, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-white to-[#FCF9F2] rounded-[32px] p-6 text-center border border-brand-gold/30 shadow-md hover:shadow-premium hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center group"
            >
              {/* Topper Portrait Frame with Floating Badge */}
              <div className="relative mb-6">
                <div className="w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-brand-gold/45 shadow-sm bg-slate-50">
                  <img 
                    src={topper.image} 
                    alt={topper.name} 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      e.target.src = "https://placehold.co/100x100/FCF9F2/0A2540?text=" + topper.name.charAt(0);
                    }}
                  />
                </div>
                {/* Gold floating badge in corner */}
                <div className="absolute bottom-0 right-0 bg-brand-gold p-2 rounded-full border border-white shadow-md flex items-center justify-center">
                  {badgeIcons[topper.type] || <Trophy className="w-4 h-4 text-brand-blue-deep" />}
                </div>
              </div>

              {/* Symmetrical Details */}
              <div className="space-y-1 text-center">
                <h3 className="text-lg font-bold text-brand-blue-deep group-hover:text-brand-gold transition-colors duration-300">
                  {topper.name}
                </h3>
                <p className="text-sm font-semibold text-brand-blue-light animate-fadeIn">
                  {topper.achievement}
                </p>
                <span className="block text-xs font-bold text-brand-text-muted mt-2">
                  {topper.batch}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
