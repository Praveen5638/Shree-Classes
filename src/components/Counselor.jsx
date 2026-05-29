import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2, Award, ArrowRight, Clock, BookOpen, Sparkles } from 'lucide-react';

const paths = [
  { id: 'foundation', label: 'Class 9-10', icon: '🎒', desc: 'Build basics early' },
  { id: 'boards', label: 'Class 11-12', icon: '📝', desc: 'Focus on Board score' },
  { id: 'jee', label: 'JEE Aspirant', icon: '🚀', desc: 'IIT/NIT Engineering' },
  { id: 'neet', label: 'NEET Aspirant', icon: '🩺', desc: 'AIIMS/Medical Seats' },
];

const learningFocusOptions = [
  { id: 'basics', label: 'Deep Conceptual Clarity', desc: 'Start from absolute scratch' },
  { id: 'ranks', label: 'High-Level Problem Solving', desc: 'Cracking complex competitive patterns' },
  { id: 'boards-pro', label: 'Descriptive Exam Formats', desc: 'Master answers writing and board theory' },
];

const recommendationData = {
  'foundation-basics': {
    course: 'Foundation Zenith (Class 9-10)',
    fit: 'Perfect for building unbreakable Math & Science basics early to prepare for high-school challenges.',
    subjects: ['Advanced Mathematics', 'Physics Foundations', 'Chemistry Basics', 'Logical Reasoning'],
    timeline: '4 hours/day (3 days/week classes + self-study)',
    features: ['Activity-based learning models', 'Regular descriptive school mocks', 'Olympiad aptitude orientation'],
  },
  'foundation-ranks': {
    course: 'Foundation Zenith (Early JEE/NEET Base)',
    fit: 'Optimized for analytical minds. Bypasses generic lessons to introduce advanced engineering/medical frameworks.',
    subjects: ['Olympiad Mathematics', 'Mathematical Physics', 'Introductory Organic Chemistry', 'Aptitude Reasoning'],
    timeline: '5 hours/day (4 days/week classes + intensive drills)',
    features: ['Advanced analytical question banks', 'NTSE preparation checkpoints', 'Fast calculation shortcuts'],
  },
  'foundation-boards-pro': {
    course: 'Foundation Zenith (Board Prep focus)',
    fit: 'Designed to secure a perfect 100% in school exams through structured textbook revisions and blueprint tests.',
    subjects: ['School Syllabus Maths', 'Physics & Chemistry Theory', 'Biology Boards Syllabus', 'Language & Social guidance'],
    timeline: '3.5 hours/day (3 days/week school alignment sessions)',
    features: ['Line-by-line textbook revisions', 'Interactive doubt clinics', 'Full board format test series'],
  },
  'boards-basics': {
    course: 'Class 11-12 Board-Pro (Concepts Core)',
    fit: 'Clarity-driven science prep ensuring a comfortable, stress-free transition from Class 10 to Class 11 boards.',
    subjects: ['Core Physics (Theory)', 'Basic Organic & Inorganic', 'Standard Mathematics', 'Core Biology Concepts'],
    timeline: '4.5 hours/day (4 days/week interactive board lectures)',
    features: ['Conceptual animations for hard topics', 'Detailed lab manual tracking', 'Step-by-step derivation sheets'],
  },
  'boards-ranks': {
    course: 'Class 11-12 Board-Pro (CUET/Competitive Edge)',
    fit: 'Bridges elite board score requirements with strong conceptual patterns for CUET and state-level entries.',
    subjects: ['Board Physics & MCQs', 'Comprehensive Chemistry', 'Advanced Board Mathematics', 'Detailed Biology'],
    timeline: '5.5 hours/day (4 days/week theory + MCQ assignments)',
    features: ['Dual board + MCQ mock tests', 'Conceptual logic map archives', 'CUET syllabus-aligned test banks'],
  },
  'boards-boards-pro': {
    course: 'Class 11-12 Board-Pro (Pure Board Mastery)',
    fit: 'Exhaustive syllabus completion focused strictly on high high-school board scores and written speed.',
    subjects: ['CBSE/State Board Physics', 'Board Chemistry (Theory + Practicals)', 'Board Mathematics & Calculus', 'Board Biology'],
    timeline: '4 hours/day (3 days/week boards blueprint syllabus)',
    features: ['Board examiner blueprint reviews', 'Weekly full descriptive tests', 'NCERT textbook question banks solved'],
  },
  'jee-basics': {
    course: 'JEE Prime (Foundation-to-Advanced)',
    fit: 'Step-by-step bridging program to comfortably scale from baseline board science to high JEE difficulty.',
    subjects: ['JEE Physics Core', 'JEE Physical & Inorganic Chem', 'JEE Algebra & Calculus basics'],
    timeline: '6.5 hours/day (5 days/week lectures + doubt sessions)',
    features: ['Fundamental bridging classes', 'Daily micro DPP sheets', 'Personalized mentor tracking sheets'],
  },
  'jee-ranks': {
    course: 'JEE Prime (Rank Booster Pack)',
    fit: 'High-intensity coaching featuring senior IITian mentors and advanced engineering problem archives.',
    subjects: ['Advanced Mathematical Physics', 'IIT JEE Organic Reaction Mechanisms', 'High-level Calculus & Coordinate geometry'],
    timeline: '8 hours/day (6 days/week intensive testing & lectures)',
    features: ['Irodov & HC Verma conceptual archives', 'Computer Based Testing (CBT) mock simulations', 'IITian mentor rank-building strategies'],
  },
  'jee-boards-pro': {
    course: 'JEE Prime (Integrated Boards + JEE)',
    fit: 'Dual-action syllabus designed to score 95%+ in boards while securing excellent percentiles in JEE Mains.',
    subjects: ['Boards Syllabus Science', 'JEE Mains Specific Modules', 'JEE Mains Speed Maths'],
    timeline: '6 hours/day (5 days/week dual-pattern coaching)',
    features: ['Board derivation sessions', 'JEE Main MCQ speed calculation drills', 'Integrated custom mock tests'],
  },
  'neet-basics': {
    course: 'NEET Target Prep (Concept Medical)',
    fit: 'Ensures strong diagrammatic memory and deep numerical basics in medical physics and general chemistry.',
    subjects: ['High-Yield Biology (Botany/Zoology)', 'NEET Physics basics', 'NEET General Chemistry'],
    timeline: '6.5 hours/day (5 days/week NCERT-focused lectures)',
    features: ['NCERT diagram flashcards', 'Basic math for physics drills', '1-to-1 chemistry doubt desk priority'],
  },
  'neet-ranks': {
    course: 'NEET Target Prep (Elite Seat Booster)',
    fit: 'Rigorous preparation focused on government seats (AIIMS/KEM) with comprehensive daily OMR mockup tracking.',
    subjects: ['Complex Biology Diagrams & Genetics', 'NEET Physics speed applications', 'Advanced NEET Chemistry'],
    timeline: '8 hours/day (6 days/week full-syllabus OMR testing)',
    features: ['OMR speed test mock drills', 'Topper biology secret summary maps', 'High-level physical chemistry worksheets'],
  },
  'neet-boards-pro': {
    course: 'NEET Target Prep (Boards Integrated Medical)',
    fit: 'Perfect balance to ensure high marks in high-school biology and chemistry boards while preparing for NEET-UG.',
    subjects: ['Board Biology Diagrams & Writing', 'NEET Biological theory', 'Boards-standard Science numericals'],
    timeline: '6 hours/day (5 days/week dual-focused medical coaching)',
    features: ['Detailed botanical sketch guides', 'High-school chemistry boards solving', 'Integrated NEET conceptual questions'],
  },
};

export default function Counselor() {
  const [selectedPath, setSelectedPath] = useState(null);
  const [selectedFocus, setSelectedFocus] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const handleCalculate = () => {
    if (!selectedPath || !selectedFocus) return;
    
    setIsAnalyzing(true);
    setRecommendation(null);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      const key = `${selectedPath}-${selectedFocus}`;
      const result = recommendationData[key] || recommendationData['jee-basics'];
      setRecommendation(result);
    }, 1500);
  };

  const handleReset = () => {
    setSelectedPath(null);
    setSelectedFocus(null);
    setRecommendation(null);
  };

  return (
    <section id="counselor" className="py-24 bg-slate-950 border-t border-b border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-30" />
      <div className="absolute top-[20%] left-[-15%] w-[45%] h-[45%] rounded-full bg-brand-gold-medium/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[45%] h-[45%] rounded-full bg-brand-blue-sky/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <span className="visual-chip-gold">
            Smart Guided Admission
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            AI Academic Admission Counselor
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-gold-medium to-brand-gold-light mx-auto rounded-full mt-3" />
        </div>

        {/* Dynamic Counselor Console */}
        <div className="glass-panel rounded-3xl border border-white/5 shadow-2xl overflow-hidden max-w-4xl mx-auto bg-brand-bg-card">
          <div className="grid grid-cols-1 md:grid-cols-12">
            
            {/* Left Console Panel (Questionnaire) - 7 cols */}
            <div className="md:col-span-7 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-white/5 text-left bg-brand-bg-card">
              <h3 className="font-display font-black text-lg sm:text-xl text-white flex items-center mb-6">
                <Brain className="h-5.5 w-5.5 text-brand-cyan-light mr-2 shadow-[0_0_10px_rgba(14,165,233,0.2)]" />
                Admission Assessment Desk
              </h3>

              {/* Step 1: Select Path */}
              <div className="space-y-3 mb-8">
                <label className="text-[9px] font-display font-black text-slate-500 uppercase tracking-wider block">
                  Step 1: Choose Academic Level
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {paths.map((path) => (
                    <button
                      key={path.id}
                      onClick={() => setSelectedPath(path.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all duration-300 relative group flex items-start space-x-2.5 ${
                        selectedPath === path.id
                          ? 'bg-brand-cyan-medium/10 text-white border-brand-cyan-medium/35 shadow-inner'
                          : 'bg-white/5 text-slate-350 hover:bg-white/10 border-white/5'
                      }`}
                    >
                      <span className="text-xl mt-0.5">{path.icon}</span>
                      <div>
                        <div className="text-xs sm:text-sm font-display font-black leading-tight">{path.label}</div>
                        <div className={`text-[9px] mt-0.5 font-semibold leading-none ${selectedPath === path.id ? 'text-slate-300' : 'text-slate-500'}`}>
                          {path.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Learning Focus */}
              <AnimatePresence>
                {selectedPath && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 mb-8 overflow-hidden"
                  >
                    <label className="text-[9px] font-display font-black text-slate-500 uppercase tracking-wider block">
                      Step 2: Choose Study Priority
                    </label>
                    <div className="space-y-2">
                      {learningFocusOptions.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedFocus(opt.id)}
                          className={`w-full p-3.5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between ${
                            selectedFocus === opt.id
                              ? 'bg-brand-gold-medium/10 text-brand-gold-bright border-brand-gold-medium/35 shadow-inner'
                              : 'bg-white/5 text-slate-350 hover:bg-white/10 border-white/5'
                          }`}
                        >
                          <div>
                            <div className="text-[11px] font-display font-black leading-none uppercase tracking-wide">
                              {opt.label}
                            </div>
                            <div className="text-[9px] text-slate-500 mt-1 font-sans font-bold leading-none">
                              {opt.desc}
                            </div>
                          </div>
                          <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                            selectedFocus === opt.id
                              ? 'bg-brand-gold-medium border-brand-gold-medium text-brand-bg'
                              : 'border-white/10'
                          }`}>
                            {selectedFocus === opt.id && <CheckCircle2 className="h-3 w-3 text-white" />}
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/5 flex items-center space-x-3">
                <button
                  disabled={!selectedPath || !selectedFocus || isAnalyzing}
                  onClick={handleCalculate}
                  className="flex-1 px-6 py-3.5 rounded-xl font-display font-bold text-xs text-brand-bg bg-gradient-to-r from-brand-gold-light via-brand-gold-bright to-brand-gold-medium hover:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none text-center flex items-center justify-center space-x-2 border border-brand-gold-medium/20 uppercase tracking-wider"
                >
                  <span>Generate Recommended Plan</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                {(selectedPath || selectedFocus) && (
                  <button
                    onClick={handleReset}
                    className="px-4 py-3.5 rounded-xl bg-white/5 text-slate-400 hover:bg-white/10 text-xs font-bold transition-all border border-white/5"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Right Display Panel */}
            <div className="md:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-brand-bg-card p-6 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-cyan-medium/10 via-transparent to-transparent pointer-events-none" />

              <AnimatePresence mode="wait">
                {isAnalyzing ? (
                  /* Loading State */
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4 my-auto relative z-10 py-12"
                  >
                    <div className="relative">
                      <div className="h-12 w-12 rounded-full border-4 border-white/5 border-t-brand-cyan-light animate-spin" />
                      <Brain className="h-5.5 w-5.5 text-brand-cyan-light absolute top-3 left-3 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm text-brand-cyan-light">AI Admission Counsel</h4>
                      <p className="text-[9px] text-slate-500 font-sans mt-1">Analyzing learning parameters...</p>
                    </div>
                  </motion.div>
                ) : recommendation ? (
                  /* Recommendation Output */
                  <motion.div
                    key="recommendation"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="h-full flex flex-col justify-between space-y-6 relative z-10 text-left"
                  >
                    <div className="space-y-4">
                      {/* Badge */}
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[9px] font-display font-extrabold uppercase tracking-widest text-brand-gold-bright">
                        <Award className="h-3 w-3 text-brand-gold-medium" />
                        <span>Best Academic Fit</span>
                      </span>

                      {/* Course Title */}
                      <div className="space-y-1">
                        <h4 className="font-display font-black text-xl text-gradient-white-silver leading-tight">
                          {recommendation.course}
                        </h4>
                        <div className="text-[9px] text-brand-gold-medium font-bold uppercase tracking-widest">
                          Syllabus Core Pathway
                        </div>
                      </div>

                      {/* Fit narrative */}
                      <p className="text-xs text-slate-300 font-sans leading-relaxed font-semibold">
                        {recommendation.fit}
                      </p>

                      {/* Subjects Cover Grid */}
                      <div className="space-y-2">
                        <div className="text-[9px] font-display font-bold text-slate-500 uppercase tracking-widest flex items-center">
                          <BookOpen className="h-3.5 w-3.5 mr-1 text-brand-cyan-light" />
                          Recommended Syllabus
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {recommendation.subjects.map((sub, idx) => (
                            <div key={idx} className="bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg text-[9px] font-bold truncate text-slate-300">
                              {sub}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Timeline suggestion */}
                      <div className="flex items-center space-x-2 text-xs font-semibold bg-white/5 border border-white/5 rounded-xl p-3">
                        <Clock className="h-4.5 w-4.5 text-brand-gold-light flex-shrink-0" />
                        <div>
                          <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block">Suggested study timeline</span>
                          <span className="text-slate-200 text-[11px] font-bold">{recommendation.timeline}</span>
                        </div>
                      </div>
                    </div>

                    {/* Instant Book Session CTA */}
                    <div className="pt-4 border-t border-white/5 flex flex-col space-y-2">
                      <a
                        href="#contact"
                        className="w-full text-center py-2.5 rounded-xl font-display font-bold text-xs text-brand-bg bg-gradient-to-r from-brand-gold-light via-brand-gold-bright to-brand-gold-medium hover:shadow-lg transition-all uppercase tracking-wider"
                      >
                        Book Free Trial Class
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  /* Initial State */
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 my-auto relative z-10 py-12">
                    <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold-bright mx-auto shadow-inner">
                      <Sparkles className="h-6 w-6 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-base text-gradient-white-silver uppercase tracking-wide">Personalized Advice</h4>
                      <p className="text-xs text-slate-400 font-sans mt-2 max-w-[200px] mx-auto leading-relaxed font-semibold">
                        Select your current class and study priority on the left to generate your custom recommended plan.
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
