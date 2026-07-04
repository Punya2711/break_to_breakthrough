/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, User, Clock, ChevronRight, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TRACKS } from '../data/mockData';
import { Track } from '../types';

export default function Tracks() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  return (
    <section 
      id="tracks" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-brand-sky/5 rounded-full glow-point animate-float" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-tech-blue/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <Layers className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Capabilities Hub
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Active Learning Tracks
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Choose from our three premium cohorts fully funded and run by MCE alumni. Learn hands-on technologies and deploy production-ready projects.
          </p>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TRACKS.map((track) => (
            <motion.div
              key={track.id}
              whileHover={{ 
                y: -10,
                scale: 1.015,
                transition: { duration: 0.3, ease: 'easeOut' }
              }}
              onMouseEnter={() => setActiveCard(track.id)}
              onMouseLeave={() => setActiveCard(null)}
              className="glass-card rounded-3xl overflow-hidden group border border-white/5 hover:border-brand-sky/35 shadow-2xl relative transition-all duration-300 flex flex-col h-full"
            >
              {/* Background ambient radial glow when active */}
              {activeCard === track.id && (
                <div className="absolute -inset-1 bg-gradient-to-tr from-brand-sky/10 to-brand-tech-blue/10 rounded-3xl blur-xl opacity-75 pointer-events-none -z-10" />
              )}

              {/* Large Image container with zooming effect */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={track.image} 
                  alt={track.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-transparent" />
                
                {/* Floating Category Icon */}
                <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-brand-navy/80 border border-white/10 text-brand-sky flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  
                  {/* Track Meta Information */}
                  <div className="flex items-center gap-4 text-[10px] font-mono text-gray-400 mb-4 uppercase tracking-widest">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-sky" />
                      {track.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-brand-sky" />
                      {track.mentorCount} Alumni Mentors
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-brand-sky transition duration-300 mb-3">
                    {track.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">
                    {track.description}
                  </p>

                  {/* Technologies tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {track.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-brand-sky hover:bg-brand-sky/15 transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Program Progress line */}
                  <div className="space-y-2 mb-8">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-gray-400">COHORT PROGRESS</span>
                      <span className="text-brand-sky font-semibold">{track.progress}% Complete</span>
                    </div>
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-sky to-brand-tech-blue shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-all duration-1000" 
                        style={{ width: `${track.progress}%` }}
                      />
                    </div>
                  </div>

                </div>

                {/* Primary Button */}
                <button
                  onClick={() => setSelectedTrack(track)}
                  className="w-full py-3.5 rounded-xl border border-white/10 group-hover:border-brand-sky/40 text-xs font-semibold text-white bg-white/5 hover:bg-gradient-to-r hover:from-brand-sky hover:to-brand-tech-blue hover:text-brand-navy transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Explore Track Details
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Breathtaking Sliding Detailed Panel / Modal */}
        <AnimatePresence>
          {selectedTrack && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedTrack(null)}
                className="absolute inset-0 bg-brand-navy/85 backdrop-blur-md"
              />

              {/* Modal Body */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-2xl w-full rounded-3xl border border-white/10 bg-[#0f172a]/95 text-white shadow-2xl p-6 sm:p-8 overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Visual Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
                      Curriculum overview
                    </span>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-gradient">
                      {selectedTrack.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedTrack(null)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
                    aria-label="Close details"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  
                  {/* Section: Overview */}
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-gray-400 mb-2">Detailed Syllabus Overview</h4>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      This skilling track is built in active collaboration with industry leaders and MCE engineering alumni. It addresses full project pipelines, robust structural algorithms, and cloud deployments.
                    </p>
                  </div>

                  {/* Section: Core Skills */}
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-gray-400 mb-2.5">Capabilities Earned</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedTrack.skills.map((skill) => (
                        <div key={skill} className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5 text-xs text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-brand-sky shrink-0 animate-pulse" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section: Outcomes */}
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-gray-400 mb-2">Graduation Milestones</h4>
                    <ul className="space-y-2 text-xs text-gray-400 leading-relaxed list-disc list-inside">
                      {selectedTrack.outcomes.map((outcome, idx) => (
                        <li key={idx} className="marker:text-brand-sky pl-1">
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Footer buttons */}
                <div className="flex gap-3 mt-8 pt-6 border-t border-white/5">
                  <button
                    onClick={() => setSelectedTrack(null)}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-bold text-xs hover:opacity-90 active:scale-95 transition"
                  >
                    Accept Track Path
                  </button>
                  <button
                    onClick={() => setSelectedTrack(null)}
                    className="px-5 py-3.5 rounded-xl border border-white/10 hover:bg-white/5 text-xs font-semibold text-gray-300 hover:text-white transition"
                  >
                    Close Curriculum
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
