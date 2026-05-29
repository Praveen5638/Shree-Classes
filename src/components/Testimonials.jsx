import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "“Shree Classes transformed my son's approach towards studies. Faculty is incredibly supportive!”",
    author: '— Mr. Gupta',
    role: 'Parent',
  },
  {
    text: "“The doubt-solving sessions and test series helped me crack JEE Main. Best decision ever.”",
    author: '— Aryan N.',
    role: 'JEE Aspirant',
  },
  {
    text: "“Personal attention and structured learning. My daughter’s grades improved drastically.”",
    author: '— Mrs. Desai',
    role: 'Parent',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-bg-light relative overflow-hidden">
      
      {/* Background soft blur */}
      <div className="absolute top-[10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue-deep tracking-tight">
            What Parents & Students Say
          </h2>
          <div className="section-subhead mt-3">
            Trust built over a decade of excellence
          </div>
        </div>

        {/* Symmetrical Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] p-8 border border-brand-border-light shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left group"
            >
              <div className="space-y-4">
                {/* Gold Quote Icon */}
                <Quote className="w-8 h-8 text-brand-gold fill-current" />
                
                {/* Review Text */}
                <p className="text-base font-medium text-brand-text-muted leading-relaxed italic">
                  {test.text}
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-6 mt-6 border-t border-brand-border-light space-y-0.5">
                <h4 className="text-base font-bold text-brand-blue-deep group-hover:text-brand-gold transition-colors duration-300">
                  {test.author}
                </h4>
                <span className="text-xs font-bold text-brand-gold-dark uppercase tracking-wider">
                  {test.role}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
