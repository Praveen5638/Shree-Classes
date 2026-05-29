import React, { useState } from 'react';
import { X, Lock, Save, RotateCcw, AlertTriangle, Plus, Trash2, Edit } from 'lucide-react';

export default function AdminDashboard({ 
  isOpen, 
  onClose, 
  notices, 
  setNotices, 
  banners, 
  setBanners, 
  courses, 
  setCourses, 
  faculty, 
  setFaculty, 
  toppers, 
  setToppers,
  resetData 
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('notices');

  // Input states for new items
  const [newNotice, setNewNotice] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'shree') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Use admin/shree.');
    }
  };

  const handleSave = () => {
    localStorage.setItem('shree_notices', JSON.stringify(notices));
    localStorage.setItem('shree_banners', JSON.stringify(banners));
    localStorage.setItem('shree_courses', JSON.stringify(courses));
    localStorage.setItem('shree_faculty', JSON.stringify(faculty));
    localStorage.setItem('shree_toppers', JSON.stringify(toppers));
    alert('All changes saved successfully! Any edits are permanently stored in your browser.');
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data to original defaults? All customized edits will be overwritten.')) {
      resetData();
      alert('Website restored to original default data.');
    }
  };

  // Helper functions to update arrays
  const updateFacultyField = (idx, field, val) => {
    const updated = [...faculty];
    updated[idx][field] = val;
    setFaculty(updated);
  };

  const updateTopperField = (idx, field, val) => {
    const updated = [...toppers];
    updated[idx][field] = val;
    setToppers(updated);
  };

  const updateCourseField = (idx, field, val) => {
    const updated = [...courses];
    updated[idx][field] = val;
    setCourses(updated);
  };

  const updateBannerField = (idx, val) => {
    const updated = [...banners];
    updated[idx] = val;
    setBanners(updated);
  };

  const addNotice = () => {
    if (!newNotice.trim()) return;
    setNotices([...notices, newNotice.trim()]);
    setNewNotice('');
  };

  const removeNotice = (idx) => {
    const updated = notices.filter((_, i) => i !== idx);
    setNotices(updated);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-blue-deep/60 backdrop-blur-md p-4 overflow-y-auto animate-fadeIn">
      
      <div className="bg-white rounded-[32px] w-full max-w-4xl shadow-premium border border-brand-border-light overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Dashboard Header */}
        <div className="bg-brand-blue-deep text-white p-6 flex justify-between items-center border-b border-white/10 flex-shrink-0">
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-brand-gold" />
            <div>
              <h2 className="text-xl font-bold tracking-tight">Shree Classes Admin Portal</h2>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">CMS Control Desk</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Secure Login Panel */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 max-w-md mx-auto my-auto text-center space-y-6 flex-grow flex flex-col justify-center">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-brand-blue-deep uppercase tracking-wide">Administrator Gate</h3>
              <p className="text-xs text-brand-text-muted font-semibold">Enter your secure credentials to modify live page content</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Username</label>
                <input 
                  type="text"
                  placeholder="e.g. admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-full border border-brand-border-light text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-brand-gold bg-brand-bg-light"
                  required
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Password</label>
                <input 
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-full border border-brand-border-light text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-brand-gold bg-brand-bg-light"
                  required
                />
              </div>

              {authError && (
                <p className="text-xs text-red-500 font-bold text-center mt-2 flex items-center gap-1.5 justify-center">
                  <AlertTriangle className="w-4 h-4" /> {authError}
                </p>
              )}

              <button 
                type="submit"
                className="w-full py-3.5 rounded-full bg-brand-gold text-brand-blue-deep font-bold text-xs uppercase tracking-widest hover:bg-brand-gold-dark hover:text-white transition-colors duration-300 shadow-sm"
              >
                Unlock Dashboard
              </button>
            </form>
            <p className="text-[9px] font-bold text-brand-gold-dark uppercase tracking-widest">Demo Hint: admin / shree</p>
          </div>
        ) : (
          /* Main Interactive Dashboard Panel */
          <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-[220px] bg-brand-bg-light border-r border-brand-border-light p-4 flex flex-col justify-between gap-6 flex-shrink-0">
              <div className="flex flex-col gap-1.5">
                {[
                  { id: 'notices', label: '📢 Notices & Alerts' },
                  { id: 'banners', label: '🖼️ Hero Slider' },
                  { id: 'courses', label: '📚 Study Programs' },
                  { id: 'faculty', label: '👩‍🏫 Faculty Members' },
                  { id: 'toppers', label: '🏆 Toppers (8 Students)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                      activeTab === tab.id 
                        ? 'bg-brand-blue-deep text-white shadow-sm' 
                        : 'text-brand-blue-deep hover:bg-slate-200/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-4 border-t border-brand-border-light">
                <button
                  onClick={handleSave}
                  className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
                <button
                  onClick={handleReset}
                  className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors border border-slate-350 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Reset Defaults
                </button>
              </div>
            </div>

            {/* Content Panel Area */}
            <div className="flex-grow p-6 overflow-y-auto space-y-6 text-left">
              
              {/* TAB 1: NOTICES & ALERTS */}
              {activeTab === 'notices' && (
                <div className="space-y-4">
                  <div className="border-b border-brand-border-light pb-2">
                    <h3 className="text-lg font-bold text-brand-blue-deep uppercase tracking-wide">Notice Board Announcement Ticker</h3>
                    <p className="text-xs text-brand-text-muted font-semibold">Add scrolling announcements and offer updates to appear at the very top of the website.</p>
                  </div>

                  {/* Add Notice Input */}
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Type a new notice announcement here..."
                      value={newNotice}
                      onChange={(e) => setNewNotice(e.target.value)}
                      className="flex-grow px-5 py-3 rounded-full border border-brand-border-light text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-gold bg-brand-bg-light"
                    />
                    <button
                      onClick={addNotice}
                      className="px-5 rounded-full bg-brand-gold text-brand-blue-deep font-bold text-xs uppercase tracking-wider hover:bg-brand-gold-dark hover:text-white transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add
                    </button>
                  </div>

                  {/* Notice List */}
                  <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
                    {notices.map((notice, idx) => (
                      <div key={idx} className="flex justify-between items-center gap-3 p-3 bg-brand-bg-light border border-brand-border-light rounded-2xl">
                        <span className="text-xs font-semibold text-brand-blue-deep leading-relaxed">
                          📢 {notice}
                        </span>
                        <button
                          onClick={() => removeNotice(idx)}
                          className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-full transition-colors flex-shrink-0 cursor-pointer"
                          aria-label="Remove Notice"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    {notices.length === 0 && (
                      <p className="text-xs text-brand-text-muted italic text-center py-6 font-semibold">No notices added. Add an alert notice above.</p>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: HERO SLIDER BANNERS */}
              {activeTab === 'banners' && (
                <div className="space-y-4">
                  <div className="border-b border-brand-border-light pb-2">
                    <h3 className="text-lg font-bold text-brand-blue-deep uppercase tracking-wide">Hero Banners & Slider Banners</h3>
                    <p className="text-xs text-brand-text-muted font-semibold">Edit the image paths or URLs of the 4 sliders rotating in the top Hero section.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {banners.map((banner, idx) => (
                      <div key={idx} className="space-y-1 bg-brand-bg-light p-4 rounded-2xl border border-brand-border-light">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-bold text-brand-blue-deep uppercase tracking-wider">Slider Banner Image #{idx + 1}</label>
                          <span className="text-[9px] text-brand-gold-dark font-extrabold uppercase bg-brand-gold/10 px-2 py-0.5 rounded">Active URL</span>
                        </div>
                        <input 
                          type="text"
                          value={banner}
                          onChange={(e) => updateBannerField(idx, e.target.value)}
                          className="w-full px-4 py-2.5 rounded-full border border-brand-border-light text-xs font-semibold text-brand-blue-deep bg-white focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: STUDY PROGRAMS (COURSES) */}
              {activeTab === 'courses' && (
                <div className="space-y-4">
                  <div className="border-b border-brand-border-light pb-2">
                    <h3 className="text-lg font-bold text-brand-blue-deep uppercase tracking-wide">Courses & Study Programs</h3>
                    <p className="text-xs text-brand-text-muted font-semibold">Modify the title and descriptions of the 5 key courses displayed on the website.</p>
                  </div>

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                    {courses.map((course, idx) => (
                      <div key={course.id} className="space-y-3 bg-brand-bg-light p-4 rounded-2xl border border-brand-border-light text-left">
                        <div className="flex justify-between items-center border-b border-brand-border-light/65 pb-1">
                          <span className="text-xs font-bold text-brand-gold-dark uppercase tracking-wider">Program ID: {course.id}</span>
                        </div>

                        <div className="grid grid-cols-1 gap-2">
                          <div>
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Course Title</label>
                            <input 
                              type="text"
                              value={course.title}
                              onChange={(e) => updateCourseField(idx, 'title', e.target.value)}
                              className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-bold text-brand-blue-deep bg-white focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Description</label>
                            <textarea 
                              value={course.desc}
                              onChange={(e) => updateCourseField(idx, 'desc', e.target.value)}
                              rows="2"
                              className="w-full px-4 py-2 rounded-2xl border border-brand-border-light text-xs font-semibold text-brand-text-muted bg-white focus:outline-none resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: FACULTY MEMBERS */}
              {activeTab === 'faculty' && (
                <div className="space-y-4">
                  <div className="border-b border-brand-border-light pb-2">
                    <h3 className="text-lg font-bold text-brand-blue-deep uppercase tracking-wide">Elite Faculty Members</h3>
                    <p className="text-xs text-brand-text-muted font-semibold">Edit credentials, subjects, experience tags, and profile photo directories for your teachers.</p>
                  </div>

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                    {faculty.map((mentor, idx) => (
                      <div key={idx} className="bg-brand-bg-light p-4 rounded-2xl border border-brand-border-light grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Teacher Name</label>
                          <input 
                            type="text"
                            value={mentor.name}
                            onChange={(e) => updateFacultyField(idx, 'name', e.target.value)}
                            className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-bold text-brand-blue-deep bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Subject / Qualifications</label>
                          <input 
                            type="text"
                            value={mentor.subject}
                            onChange={(e) => updateFacultyField(idx, 'subject', e.target.value)}
                            className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-semibold text-brand-blue-deep bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Experience Tag</label>
                          <input 
                            type="text"
                            value={mentor.exp}
                            onChange={(e) => updateFacultyField(idx, 'exp', e.target.value)}
                            className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-bold text-brand-blue-deep bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Image URL / Path</label>
                          <input 
                            type="text"
                            value={mentor.image}
                            onChange={(e) => updateFacultyField(idx, 'image', e.target.value)}
                            className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-semibold text-brand-blue-deep bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: RESULTS TOPPERS */}
              {activeTab === 'toppers' && (
                <div className="space-y-4">
                  <div className="border-b border-brand-border-light pb-2">
                    <h3 className="text-lg font-bold text-brand-blue-deep uppercase tracking-wide">Topper Hall of Fame (8 Students)</h3>
                    <p className="text-xs text-brand-text-muted font-semibold">Edit the names, ranks/achievement scores, batches, and photo paths of your 8 toppers.</p>
                  </div>

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                    {toppers.map((topper, idx) => (
                      <div key={idx} className="bg-brand-bg-light p-4 rounded-2xl border border-brand-border-light space-y-3 text-left">
                        <div className="flex justify-between items-center border-b border-brand-border-light pb-1">
                          <span className="text-xs font-bold text-brand-gold-dark uppercase tracking-wider">Topper #{idx + 1} Profile</span>
                          <span className="text-[9px] text-slate-400 font-semibold uppercase">{topper.type} Badge Active</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Student Name</label>
                            <input 
                              type="text"
                              value={topper.name}
                              onChange={(e) => updateTopperField(idx, 'name', e.target.value)}
                              className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-bold text-brand-blue-deep bg-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Achievement / Score</label>
                            <input 
                              type="text"
                              value={topper.achievement}
                              onChange={(e) => updateTopperField(idx, 'achievement', e.target.value)}
                              className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-semibold text-brand-blue-deep bg-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Batch / Class Tag</label>
                            <input 
                              type="text"
                              value={topper.batch}
                              onChange={(e) => updateTopperField(idx, 'batch', e.target.value)}
                              className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-bold text-brand-blue-deep bg-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Image URL / Path</label>
                            <input 
                              type="text"
                              value={topper.image}
                              onChange={(e) => updateTopperField(idx, 'image', e.target.value)}
                              className="w-full px-4 py-2 rounded-full border border-brand-border-light text-xs font-semibold text-brand-blue-deep bg-white focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
