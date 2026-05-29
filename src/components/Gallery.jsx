import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Image as ImageIcon, CheckCircle, Trophy, Users, MonitorPlay, Award } from 'lucide-react';

const categories = ['ALL', 'CLASSROOMS', 'EVENTS', 'ACHIEVEMENTS', 'ACTIVITIES'];

const galleryItems = [
  {
    id: 1,
    title: 'Smart Classrooms',
    category: 'CLASSROOMS',
    desc: 'Fully equipped interactive smart boards, optimized acoustic seating, and ergonomic lecture layouts designed to amplify student engagement.',
    icon: <MonitorPlay className="h-7 w-7 text-brand-cyan-light" />,
    gradient: 'from-blue-600/20 via-brand-blue-deep/85 to-brand-bg',
  },
  {
    id: 2,
    title: 'JEE/NEET Celebration 2025',
    category: 'ACHIEVEMENTS',
    desc: 'Celebrating top ranks under AIR 500. Toppers awarded by distinguished academicians alongside proud parents.',
    icon: <Trophy className="h-7 w-7 text-brand-gold-light" />,
    gradient: 'from-amber-600/20 via-slate-900/85 to-brand-bg',
  },
  {
    id: 3,
    title: 'Annual Science Exhibition',
    category: 'EVENTS',
    desc: 'Students presenting working physics prototypes, chemical kinetics models, and ecological project grids to industry leaders.',
    icon: <Sparkles className="h-7 w-7 text-brand-cyan-light" />,
    gradient: 'from-purple-600/20 via-slate-900/85 to-brand-bg',
  },
  {
    id: 4,
    title: 'IIT-Bombay Academic Visit',
    category: 'EVENTS',
    desc: 'Shree Classes study excursion to IIT Bombay campus labs, nurturing early engineering aspirations and faculty seminars.',
    icon: <Users className="h-7 w-7 text-brand-gold-light" />,
    gradient: 'from-teal-600/20 via-emerald-950/85 to-brand-bg',
  },
  {
    id: 5,
    title: 'Integrated Doubt Resolution Labs',
    category: 'CLASSROOMS',
    desc: 'Specially structured quiet rooms with round-the-clock senior mentor availability to guarantee zero pending homework bottlenecks.',
    icon: <Award className="h-7 w-7 text-brand-cyan-light" />,
    gradient: 'from-rose-600/20 via-pink-950/85 to-brand-bg',
  },
  {
    id: 6,
    title: 'Stress & Time Management Seminar',
    category: 'ACTIVITIES',
    desc: 'Interactive parenting sessions and student counseling webinars hosted by eminent psychiatrists to build emotional strength during exams.',
    icon: <CheckCircle className="h-7 w-7 text-brand-gold-light" />,
    gradient: 'from-cyan-600/20 via-sky-950/85 to-brand-bg',
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState('ALL');

  const filteredItems = filter === 'ALL'
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-20 bg-brand-bg relative overflow-hidden bg-cyber-grid">
      <div className="absolute top-[20%] right-[-15%] w-[45%] h-[45%] rounded-full bg-brand-gold-soft/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[45%] h-[45%] rounded-full bg-brand-blue-sky/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="visual-chip-cyan">
            Visual Highlights
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Life & Achievements at Shree Classes
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-brand-cyan-medium to-brand-cyan-light mx-auto rounded-full mt-3" />
        </div>

        {/* Categories Tab Buttons */}
        <div className="flex justify-center items-center space-x-2 sm:space-x-3 mb-12 flex-wrap gap-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full font-display font-bold text-xs tracking-wider transition-all duration-300 shadow-sm border uppercase ${
                filter === cat
                  ? 'bg-brand-cyan-medium text-brand-bg border-brand-cyan-light/20 shadow-[0_0_15px_rgba(14,165,233,0.25)]'
                  : 'bg-white/5 text-slate-400 hover:text-white border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-video sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/5 group text-left"
              >
                {/* Background decorative styling */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} z-0`} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent z-0 pointer-events-none" />

                {/* Always-visible category label */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="visual-chip-cyan backdrop-blur-md">
                    {item.category}
                  </span>
                </div>

                {/* Center visual representation */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white space-y-3 z-10 transition-transform duration-300 group-hover:scale-95">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg text-brand-cyan-light group-hover:shadow-[0_0_15px_rgba(14,165,233,0.2)]">
                    {item.icon}
                  </div>
                  <h3 className="font-display font-black text-lg text-center px-4 tracking-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Slide-up detailed overlay description */}
                <div className="absolute inset-0 bg-brand-bg-card p-6 flex flex-col justify-between transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20 border-t border-white/5">
                  <div className="space-y-3">
                    <span className="text-[9px] font-display font-bold text-brand-cyan-light uppercase tracking-widest">
                      {item.category} Details
                    </span>
                    <h4 className="font-display font-black text-base sm:text-lg text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed font-semibold">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[9px] text-slate-500 font-bold tracking-widest">
                    <span>SHREE ACADEMICS</span>
                    <span className="flex items-center text-brand-gold-light">
                      <ImageIcon className="h-3.5 w-3.5 mr-1" />
                      VIEW ARCHIVE
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
