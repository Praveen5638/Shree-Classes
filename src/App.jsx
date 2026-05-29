import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import WhyChooseUs from './components/WhyChooseUs';
import Faculty from './components/Faculty';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';

import { Lock } from 'lucide-react';

import { 
  defaultNotices, 
  defaultBanners, 
  defaultCourses, 
  defaultFaculty, 
  defaultToppers 
} from './data/defaultData';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Central States backed by localStorage
  const [notices, setNotices] = useState(() => {
    const saved = localStorage.getItem('shree_notices');
    return saved ? JSON.parse(saved) : defaultNotices;
  });

  const [banners, setBanners] = useState(() => {
    const saved = localStorage.getItem('shree_banners');
    return saved ? JSON.parse(saved) : defaultBanners;
  });

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('shree_courses');
    return saved ? JSON.parse(saved) : defaultCourses;
  });

  const [faculty, setFaculty] = useState(() => {
    const saved = localStorage.getItem('shree_faculty');
    return saved ? JSON.parse(saved) : defaultFaculty;
  });

  const [toppers, setToppers] = useState(() => {
    const saved = localStorage.getItem('shree_toppers');
    return saved ? JSON.parse(saved) : defaultToppers;
  });

  // Reset all edited configurations to defaults
  const resetData = () => {
    localStorage.removeItem('shree_notices');
    localStorage.removeItem('shree_banners');
    localStorage.removeItem('shree_courses');
    localStorage.removeItem('shree_faculty');
    localStorage.removeItem('shree_toppers');
    
    setNotices(defaultNotices);
    setBanners(defaultBanners);
    setCourses(defaultCourses);
    setFaculty(defaultFaculty);
    setToppers(defaultToppers);
  };

  return (
    <div className="min-h-screen text-slate-800 bg-[#fcfdfe] selection:bg-brand-gold selection:text-brand-blue-deep pt-8 lg:pt-0">
      
      {/* 1. HEADER (Sticky Navbar with incorporated Scrolling Announcement Ticker) */}
      <Navbar notices={notices} />

      {/* Main Page Sections with dynamically customizable inputs */}
      <main>
        {/* 2. HERO SECTION (Dynamic Auto-sliding Image Carousel) */}
        <Hero banners={banners} />

        {/* 3. ABOUT SECTION */}
        <About />

        {/* 4. COURSES SECTION (Dynamic 5-Card grid) */}
        <Courses courses={courses} />

        {/* 5. WHY CHOOSE SHREE CLASSES */}
        <WhyChooseUs />

        {/* 6. FACULTY SECTION (Dynamic circular profile portraits) */}
        <Faculty faculty={faculty} />

        {/* 7. RESULTS SECTION (Dynamic Toppers profiles showcase) */}
        <Results toppers={toppers} />

        {/* 8. TESTIMONIALS SECTION */}
        <Testimonials />

        {/* 9. CONTACT SECTION */}
        <Contact />
      </main>

      {/* 10. FOOTER */}
      <Footer />

      {/* Floating Secure Admin Portal Entry Trigger (FAB) */}
      <button 
        onClick={() => setIsAdminOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-deep hover:text-white p-4 rounded-full shadow-premium border border-white transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer group"
        title="Access Administrative Dashboard"
      >
        <Lock className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </button>

      {/* Full Screen Secure CMS Admin Dashboard Modal */}
      <AdminDashboard 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        notices={notices}
        setNotices={setNotices}
        banners={banners}
        setBanners={setBanners}
        courses={courses}
        setCourses={setCourses}
        faculty={faculty}
        setFaculty={setFaculty}
        toppers={toppers}
        setToppers={setToppers}
        resetData={resetData}
      />

    </div>
  );
}
