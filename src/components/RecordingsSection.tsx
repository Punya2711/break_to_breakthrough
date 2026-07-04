/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Play, Clock, Calendar, ArrowLeft, ArrowRight, MonitorPlay } from 'lucide-react';
import { RECORDINGS } from '../data/mockData';
import { Recording } from '../types';
import { useApp } from '../context/AppContext';

export default function RecordingsSection() {
  const { theme, showToast } = useApp();
  const [selectedVideo, setSelectedVideo] = useState<Recording | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="recordings" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-sky/5 rounded-full glow-point animate-float" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-tech-blue/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
              <Video className="w-3.5 h-3.5 text-brand-sky" />
              <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
                Lectures Archive
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
              Workshop Recordings
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-xl leading-relaxed">
              Explore our lecture database of virtual skilling check-ins, platform tutorials, and alumni advice workshops.
            </p>
          </div>

          {/* Scrolling Arrow controls */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-xl border border-white/10 hover:border-brand-sky/30 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition"
              aria-label="Scroll Left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-xl border border-white/10 hover:border-brand-sky/30 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition"
              aria-label="Scroll Right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Netflix style Carousel Track */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {RECORDINGS.map((rec) => (
            <motion.div
              key={rec.id}
              whileHover={{ 
                scale: 1.03,
                y: -5,
                transition: { duration: 0.3 }
              }}
              onClick={() => setSelectedVideo(rec)}
              className="min-w-[280px] sm:min-w-[360px] max-w-[360px] snap-start glass-card rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-brand-sky/35 shadow-xl transition-all"
            >
              {/* Card Header Thumbnail */}
              <div className="relative h-44 sm:h-52 overflow-hidden bg-black/40">
                <img 
                  src={rec.thumbnail} 
                  alt={rec.title} 
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Visual Glass Overlay Play trigger */}
                <div className="absolute inset-0 bg-brand-navy/30 group-hover:bg-brand-navy/50 transition-colors duration-300 flex items-center justify-center">
                  <div className="p-4 rounded-full bg-brand-sky/20 group-hover:bg-brand-sky/90 border border-brand-sky/30 text-white group-hover:text-brand-navy shadow-lg transform scale-90 group-hover:scale-110 transition duration-300">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                </div>

                {/* Floating duration label */}
                <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/80 backdrop-blur-sm text-[10px] font-mono font-medium text-white">
                  {rec.duration}
                </div>
              </div>

              {/* Card Footer Text */}
              <div className="p-5 text-left">
                <div className="flex justify-between items-center text-[9px] font-mono text-brand-sky uppercase tracking-wider mb-2.5">
                  <span>{rec.track} COHORT</span>
                  <span className="text-gray-500">{rec.date}</span>
                </div>
                
                <h3 className="font-display font-semibold text-sm sm:text-base text-white leading-snug group-hover:text-brand-sky transition truncate">
                  {rec.title}
                </h3>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Video Player Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backing shading blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedVideo(null)}
                className="absolute inset-0 bg-brand-navy/90 backdrop-blur-md"
              />

              {/* Player content frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="relative max-w-4xl w-full rounded-2xl border border-white/10 bg-[#0f172a]/95 text-white shadow-2xl overflow-hidden z-10"
              >
                
                {/* Header title */}
                <div className="p-4 sm:p-5 bg-gradient-to-r from-brand-tech-blue to-brand-ocean border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-left">
                    <div className="p-2 rounded-lg bg-white/10 text-brand-sky">
                      <MonitorPlay className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base leading-tight">
                        {selectedVideo.title}
                      </h3>
                      <p className="text-[10px] text-brand-sky font-mono mt-0.5">{selectedVideo.track} Cohort Lecture</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition"
                    aria-label="Close video player"
                  >
                    ✕
                  </button>
                </div>

                {/* Aspect-ratio Embedded Video Player */}
                <div className="aspect-video bg-black relative">
                  <iframe
                    src={selectedVideo.videoUrl}
                    title={selectedVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Bottom details panel */}
                <div className="p-5 text-left flex flex-col sm:flex-row justify-between gap-4 bg-[#090d16]/60">
                  <div className="flex gap-6 text-xs text-gray-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-sky" />
                      Duration: {selectedVideo.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-sky" />
                      Archived: {selectedVideo.date}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedVideo(null);
                      showToast('Video added to bookmarks', 'success');
                    }}
                    className="py-2 px-4 rounded-xl border border-white/10 hover:bg-white/5 text-xs font-semibold text-gray-300 hover:text-white transition"
                  >
                    Add to Bookmarks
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
