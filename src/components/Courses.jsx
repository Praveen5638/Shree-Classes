import React from 'react';
import { GraduationCap, FlaskConical, LineChart, HeartPulse, Library } from 'lucide-react';

const icons = [
  <GraduationCap className="w-8 h-8 text-brand-gold" />,
  <FlaskConical className="w-8 h-8 text-brand-gold" />,
  <LineChart className="w-8 h-8 text-brand-gold" />,
  <HeartPulse className="w-8 h-8 text-brand-gold" />,
  <Library className="w-8 h-8 text-brand-gold" />,
];

export default function Courses({ courses = [] }) {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="py-24 bg-brand-bg-light relative overflow-hidden">
      
      {/* Background radial blurs */}
      <div className="absolute top-[10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue-deep tracking-tight">
            Our Premium Course Offerings
          </h2>
          <div className="section-subhead mt-3">
            Structured curriculum for school & competitive excellence.
          </div>
        </div>

        {/* Symmetrical Courses Grid (Sized to support 5 cards cleanly) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {courses.map((course, idx) => (
            <div
              key={course.id || idx}
              className="bg-white rounded-[28px] p-6 border border-brand-border-light shadow-sm hover:shadow-premium hover:-translate-y-1.5 hover:border-brand-gold transition-all duration-300 flex flex-col justify-between text-left group"
            >
              <div className="space-y-4">
                {/* Icon Wrapper */}
                <div className="mb-2">
                  {icons[idx] || <Library className="w-8 h-8 text-brand-gold" />}
                </div>

                {/* Course Title */}
                <h3 className="text-lg font-bold text-brand-blue-deep group-hover:text-brand-gold transition-colors duration-300 leading-snug">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-brand-text-muted leading-relaxed font-semibold">
                  {course.desc}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-6 border-t border-brand-border-light">
                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="inline-flex items-center gap-1 font-semibold text-brand-blue-deep border-b-2 border-brand-gold pb-0.5 hover:text-brand-gold transition-colors duration-300 text-xs uppercase"
                >
                  Learn More &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
