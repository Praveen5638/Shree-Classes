import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Map } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', email: '', course: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.contact || !form.email || !form.course) {
      alert('Please fill in all fields.');
      return;
    }
    alert('Thank you for your interest! Our counselor will reach out soon.');
    setForm({ name: '', contact: '', email: '', course: '' });
    setSubmitted(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden border-t border-brand-border-light">
      
      {/* Background radial blurs */}
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Symmetrical Two-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Admission Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-brand-border-light rounded-[32px] p-8 sm:p-10 shadow-premium flex flex-col justify-center text-left">
            <div className="space-y-2 mb-8">
              <h3 className="text-2xl font-bold text-brand-blue-deep uppercase tracking-wide">
                Admission Inquiry
              </h3>
              <p className="text-sm text-brand-text-muted font-semibold">
                Fill the form to get a callback
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Student Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  placeholder="Student Name"
                  required
                  className="w-full px-5 py-3.5 rounded-full border border-brand-border-light text-sm font-semibold text-brand-blue-deep placeholder-brand-text-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold bg-brand-bg-light transition-all"
                />
              </div>

              {/* Parent Contact */}
              <div>
                <input
                  type="text"
                  name="contact"
                  value={form.contact}
                  onChange={handleInputChange}
                  placeholder="Parent Contact"
                  required
                  className="w-full px-5 py-3.5 rounded-full border border-brand-border-light text-sm font-semibold text-brand-blue-deep placeholder-brand-text-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold bg-brand-bg-light transition-all"
                />
              </div>

              {/* Email Address */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="Email Address"
                  required
                  className="w-full px-5 py-3.5 rounded-full border border-brand-border-light text-sm font-semibold text-brand-blue-deep placeholder-brand-text-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold bg-brand-bg-light transition-all"
                />
              </div>

              {/* Select Course Dropdown */}
              <div>
                <select
                  name="course"
                  value={form.course}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3.5 rounded-full border border-brand-border-light text-sm font-bold text-brand-blue-deep/80 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold bg-brand-bg-light transition-all"
                >
                  <option value="">Select Course</option>
                  <option value="foundation">Foundation (6-10)</option>
                  <option value="boards">Class 11-12</option>
                  <option value="jee-neet">JEE / NEET</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-brand-gold text-brand-blue-deep hover:bg-brand-gold-dark hover:text-white font-bold text-sm uppercase tracking-wider transition-colors duration-300 shadow-sm flex items-center justify-center gap-2"
                >
                  Submit Enquiry <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Contact Details & Visual Map */}
          <div className="lg:col-span-5 bg-brand-bg-light rounded-[32px] p-8 sm:p-10 border border-brand-border-light flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-brand-blue-deep uppercase tracking-wide pb-2 border-b border-brand-border-light/80">
                Get in Touch
              </h3>

              {/* Detail Rows */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold text-brand-text-muted leading-relaxed">
                    21, Scholar’s Avenue, Civil Lines, Delhi - 110054
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <a href="tel:+919876543210" className="text-sm font-bold text-brand-blue-deep hover:underline">
                    +91 98765 43210
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <a href="mailto:admissions@shreeclasses.edu" className="text-sm font-bold text-brand-blue-deep hover:underline">
                    admissions@shreeclasses.edu
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <p className="text-sm font-semibold text-brand-text-muted">
                    Mon - Sat: 9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Google Map Mockup */}
            <div className="bg-[#E2E8F0] h-[160px] rounded-[28px] flex flex-col items-center justify-center text-brand-text-muted border border-brand-border-light relative overflow-hidden group shadow-sm">
              <div className="absolute inset-0 bg-education-grid opacity-15 pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center gap-1.5 p-4 text-center">
                <Map className="w-8 h-8 text-brand-gold animate-bounce" />
                <span className="font-bold text-xs text-brand-blue-deep uppercase tracking-wide">
                  Google Map Preview
                </span>
                <span className="text-[10px] font-semibold text-brand-text-muted">
                  Civil Lines Corporate Campus, Delhi
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
