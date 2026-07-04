/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Globe, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ContactSection() {
  const { theme, showToast } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill in all details before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      showToast('Message sent! Our Alumni Council will respond within 24 hours.', 'success');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-brand-sky/5 rounded-full glow-point animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-brand-tech-blue/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Get in Touch
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Alumni Council Contact
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Have questions about equipment logs, cohort timelines, or corporate sponsorship packages? Send us a direct line!
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Left Panel: Contact card and mock map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Meta Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 space-y-6 text-left flex-1 flex flex-col justify-between">
              
              <div className="space-y-6">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  Corporate Directory
                </h3>
                
                {/* Meta details */}
                <div className="space-y-4 text-xs sm:text-sm text-gray-300">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-brand-sky shrink-0" />
                    <span>alumni.skillbridge@mce.ac.in</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-sky shrink-0" />
                    <span>+91 8172 245083</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-sky shrink-0 mt-0.5" />
                    <span>Malnad College of Engineering, Hassan, Karnataka, India - 573202</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-white/5 flex gap-3">
                <a
                  href="https://linkedin.com/company/mce-alumni"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white/5 hover:bg-brand-sky/15 text-gray-400 hover:text-brand-sky border border-white/5 transition"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://mce.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white/5 hover:bg-brand-sky/15 text-gray-400 hover:text-brand-sky border border-white/5 transition"
                  aria-label="Website"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>

            </div>

            {/* Geographical Vector Map placeholder */}
            <div className="glass-card rounded-2xl p-4 border border-white/5 relative h-48 overflow-hidden flex items-center justify-center">
              
              {/* Background technical layout */}
              <div className="absolute inset-0 tech-grid opacity-35" />
              
              {/* Pulsing target node */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <div className="relative mb-3">
                  <div className="absolute -inset-2 bg-brand-sky/25 rounded-full animate-ping" />
                  <MapPin className="w-6 h-6 text-brand-sky relative z-10" />
                </div>
                <h4 className="font-display font-semibold text-xs text-white">MCE IoT & Robotics Labs</h4>
                <p className="text-[9px] font-mono text-gray-500 mt-1">LAT: 13.0118&deg; N | LON: 76.1027&deg; E</p>
              </div>

              {/* Overlay glass glare */}
              <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none transform skew-x-12" />
            </div>

          </div>

          {/* Right Panel: Send direct inquiry form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 h-full text-left">
              <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-6">
                Send a Direct Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Field: Name */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name..."
                    className="w-full px-4 py-3 rounded-xl outline-none border transition bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-brand-sky text-xs sm:text-sm"
                  />
                </div>

                {/* Field: Email */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="student@mce.ac.in or partner@alumni.com"
                    className="w-full px-4 py-3 rounded-xl outline-none border transition bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-brand-sky text-xs sm:text-sm"
                  />
                </div>

                {/* Field: Message */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Message / Inquiry</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we assist you? Describe your kit specs or project idea..."
                    className="w-full px-4 py-3 rounded-xl outline-none border transition bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-brand-sky text-xs sm:text-sm resize-none"
                  />
                </div>

                {/* Form submit bar */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-brand-navy border-t-transparent rounded-full animate-spin" />
                        Transmitting Message Node...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Inquire Instantly
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
