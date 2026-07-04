/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, Github, Linkedin, Globe, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { theme } = useApp();

  const handleLinkClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-brand-navy border-t border-white/5 py-12 relative overflow-hidden font-sans">
      
      {/* Separation gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-sky/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          
          {/* Logo Brand information */}
          <div className="md:col-span-5 space-y-4">
            <button 
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-brand-sky to-brand-tech-blue text-white shadow-md">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display font-bold text-sm tracking-tight leading-none text-white">
                  MCE SKILLBRIDGE
                </h1>
                <p className="text-[10px] text-brand-sky font-mono font-semibold tracking-wider">ALUMNI CO-WORKING SANDBOX</p>
              </div>
            </button>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
              An ultra-premium, futuristic educational platform helping Malnad College of Engineering students learn future-ready capabilities, build hands-on projects, and solve local societal problems.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => handleLinkClick('home')} className="text-gray-500 hover:text-brand-sky text-left transition">Home</button>
              <button onClick={() => handleLinkClick('about')} className="text-gray-500 hover:text-brand-sky text-left transition">About</button>
              <button onClick={() => handleLinkClick('tracks')} className="text-gray-500 hover:text-brand-sky text-left transition">Tracks</button>
              <button onClick={() => handleLinkClick('resources')} className="text-gray-500 hover:text-brand-sky text-left transition">Resources</button>
              <button onClick={() => handleLinkClick('mom')} className="text-gray-500 hover:text-brand-sky text-left transition">MoMs</button>
              <button onClick={() => handleLinkClick('recordings')} className="text-gray-500 hover:text-brand-sky text-left transition">Recordings</button>
              <button onClick={() => handleLinkClick('faq')} className="text-gray-500 hover:text-brand-sky text-left transition">FAQs</button>
              <button onClick={() => handleLinkClick('contact')} className="text-gray-500 hover:text-brand-sky text-left transition">Contact</button>
            </div>
          </div>

          {/* Initiative details column */}
          <div className="md:col-span-4 space-y-3 text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">United Nations Alignment</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              We officially support the United Nations Sustainable Development Goals (SDGs), with student groups actively addressing targets in clean water, climate action, and sustainable cities.
            </p>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-brand-sky uppercase tracking-wider">
                SDG Target 6, 7, 11
              </span>
            </div>
          </div>

        </div>

        {/* Bottom footer credit panel */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600 font-mono">
          <div>
            &copy; {new Date().getFullYear()} MCE Alumni Association. Sourced for student development.
          </div>
          
          <div className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-brand-sky animate-spin" />
            <span>Premium Design by Alumni Council</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
