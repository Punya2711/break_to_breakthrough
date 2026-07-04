/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, Cpu, BookOpen, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Hero({ onExploreClick }: { onExploreClick: (tab: string) => void }) {
  const { theme } = useApp();
  const [studentsCount, setStudentsCount] = useState(0);
  const [tracksCount, setTracksCount] = useState(0);

  // Animate statistics counters
  useEffect(() => {
    let studentStart = 0;
    const studentTarget = 84;
    const studentDuration = 1500;
    const studentStep = Math.ceil(studentTarget / (studentDuration / 16));

    const studentTimer = setInterval(() => {
      studentStart += studentStep;
      if (studentStart >= studentTarget) {
        setStudentsCount(studentTarget);
        clearInterval(studentTimer);
      } else {
        setStudentsCount(studentStart);
      }
    }, 16);

    let trackStart = 0;
    const trackTarget = 3;
    const trackTimer = setInterval(() => {
      trackStart += 1;
      if (trackStart >= trackTarget) {
        setTracksCount(trackTarget);
        clearInterval(trackTimer);
      } else {
        setTracksCount(trackStart);
      }
    }, 300);

    return () => {
      clearInterval(studentTimer);
      clearInterval(trackTimer);
    };
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden font-sans"
    >
      {/* Mesh Gradients and Glowing Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-sky/20 via-brand-tech-blue/15 to-transparent rounded-full glow-point animate-aurora" />
      <div className="absolute -top-10 left-10 w-80 h-80 bg-blue-500/15 rounded-full glow-point animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-sky/10 rounded-full glow-point animate-float-delayed" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 tech-grid opacity-65 pointer-events-none" />

      {/* Floating Sparkles & Tech Accents */}
      <div className="absolute top-1/3 left-1/4 animate-float">
        <Cpu className="w-5 h-5 text-brand-sky/50" />
      </div>
      <div className="absolute top-1/2 right-1/4 animate-float-delayed">
        <Sparkles className="w-4 h-4 text-brand-sky/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
        
        {/* Top Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-sky/30 bg-brand-sky/10 backdrop-blur-md mb-8 hover:bg-brand-sky/15 transition-all group"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-sky animate-spin" />
          <span className="text-[11px] font-mono font-medium tracking-wide text-brand-sky">
            MCE ALUMNI SUMMIT 2026 INITIATIVE
          </span>
          <ArrowUpRight className="w-3 h-3 text-brand-sky opacity-60 group-hover:opacity-100 transition-opacity" />
        </motion.div>

        {/* Hero Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none mb-6 max-w-5xl text-gradient"
        >
          Break to Breakthrough
        </motion.h2>

        {/* Hero Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl leading-relaxed mb-10"
        >
          From semester break to real-world breakthrough. A purposeful skilling initiative helping MCE students learn future-ready capabilities, build hands-on projects, and solve meaningful societal problems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <button
            onClick={() => onExploreClick('booking')}
            className="px-10 py-5 rounded-2xl text-base font-bold tracking-wide bg-gradient-to-r from-brand-sky via-brand-tech-blue to-brand-ocean text-white shadow-2xl shadow-brand-sky/25 hover:shadow-brand-sky/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3 cursor-pointer group"
          >
            <Layers className="w-5 h-5 text-brand-sky group-hover:rotate-12 transition-transform" />
            Student Portal
            <ArrowUpRight className="w-5 h-5 text-brand-sky group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>

        {/* Statistics Widgets */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="w-full max-w-5xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Stat Item 1 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-brand-sky/30 transition duration-300">
              <span className="text-3xl sm:text-4xl font-display font-bold text-white mb-1 flex items-center gap-1.5">
                {studentsCount}
                <span className="text-brand-sky font-sans text-xl">+</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                Active MCE Students
              </span>
            </div>

            {/* Stat Item 2 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-brand-sky/30 transition duration-300">
              <span className="text-3xl sm:text-4xl font-display font-bold text-white mb-1">
                {tracksCount}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                Specialized Tracks
              </span>
            </div>

            {/* Stat Item 3 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-brand-sky/30 transition duration-300">
              <span className="text-3xl sm:text-4xl font-display font-bold text-white mb-1">
                &infin;
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                Mentoring Possibilities
              </span>
            </div>

            {/* Stat Item 4 */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-brand-sky/30 transition duration-300 bg-brand-sky/5 border-brand-sky/20">
              <span className="text-xs font-mono text-brand-sky mb-1 font-bold tracking-widest uppercase">
                SDG Aligned
              </span>
              <span className="text-xs text-gray-300 leading-normal max-w-[150px]">
                Sustainable Development Focus
              </span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
