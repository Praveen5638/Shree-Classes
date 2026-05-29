import React from 'react';
import { GraduationCap, Users, ClipboardCheck, HelpCircle, BookOpen, MessageSquare } from 'lucide-react';

const reasons = [
  {
    icon: <GraduationCap className="w-8 h-8 text-brand-gold flex-shrink-0" />,
    title: 'Experienced Faculty',
    desc: '10+ years avg teaching experience, IIT/NIT alumni.',
  },
  {
    icon: <Users className="w-8 h-8 text-brand-gold flex-shrink-0" />,
    title: 'Small Batch Size',
    desc: 'Limited seats per batch for individual attention.',
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-brand-gold flex-shrink-0" />,
    title: 'Regular Tests',
    desc: 'Weekly assessments & performance analysis.',
  },
  {
    icon: <HelpCircle className="w-8 h-8 text-brand-gold flex-shrink-0" />,
    title: 'Doubt Solving',
    desc: 'Extra doubt classes & one-on-one mentoring.',
  },
  {
    icon: <BookOpen className="w-8 h-8 text-brand-gold flex-shrink-0" />,
    title: 'Study Material',
    desc: 'Customized notes & practice modules.',
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-brand-gold flex-shrink-0" />,
    title: 'Parent Updates',
    desc: 'Regular progress reports & parent-teacher meets.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* Background soft blur */}
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue-deep tracking-tight">
            Why Choose Shree Classes?
          </h2>
          <div className="section-subhead mt-3">
            The hallmark of trust and academic brilliance
          </div>
        </div>

        {/* Reasons Flex-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="flex items-start gap-5 bg-white p-7 rounded-3xl border border-brand-border-light shadow-sm hover:shadow-premium hover:-translate-y-1 hover:border-brand-gold transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="p-1 rounded-xl bg-brand-gold/5 border border-brand-gold/10 group-hover:scale-105 transition-transform duration-300">
                {reason.icon}
              </div>
              
              {/* Text Description */}
              <div className="space-y-1.5 text-left">
                <h4 className="text-lg font-bold text-brand-blue-deep group-hover:text-brand-gold transition-colors duration-300">
                  {reason.title}
                </h4>
                <p className="text-sm text-brand-text-muted leading-relaxed font-semibold">
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
