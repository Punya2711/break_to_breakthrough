/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, FileText, CheckSquare, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { MOMS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function MoMSection() {
  const { theme } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>('mom-3'); // Expand the latest by default

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section 
      id="mom" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-sky/5 rounded-full glow-point animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-tech-blue/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <FileText className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Operational Logs
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Minutes of Meeting (MoM)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Stay aligned with operational audits, budget allocations, and mentor board checkpoints. Completely logged for program transparency.
          </p>
        </div>

        {/* Timelines Flow container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-6 top-10 bottom-10 w-[1px] bg-gradient-to-b from-brand-sky via-brand-tech-blue/30 to-transparent" />

          {/* MoM Entry Loops */}
          <div className="space-y-6">
            {MOMS.map((mom) => {
              const isExpanded = expandedId === mom.id;

              return (
                <div key={mom.id} className="relative pl-14">
                  
                  {/* Timeline Center Point Icon */}
                  <div className={`absolute left-2.5 top-5 w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                    isExpanded 
                      ? 'bg-gradient-to-br from-brand-sky to-brand-tech-blue border-brand-sky text-brand-navy shadow-lg shadow-brand-sky/20' 
                      : 'bg-brand-navy border-white/10 text-gray-400 hover:text-white'
                  }`}>
                    <Calendar className="w-3.5 h-3.5" />
                  </div>

                  {/* Glass MoM Card */}
                  <div 
                    onClick={() => toggleExpand(mom.id)}
                    className={`glass-card rounded-2xl border transition-all duration-300 cursor-pointer text-left p-5 sm:p-6 ${
                      isExpanded 
                        ? 'border-brand-sky/35 shadow-xl bg-[#0f172a]/65' 
                        : 'border-white/5 hover:border-brand-sky/15 hover:bg-white/5'
                    }`}
                  >
                    {/* Header bar */}
                    <div className="flex justify-between items-center gap-4">
                      <div>
                        <span className="text-[10px] font-mono font-semibold tracking-widest text-brand-sky uppercase">
                          {mom.date}
                        </span>
                        <h3 className="font-display font-bold text-base sm:text-lg text-white mt-1 group-hover:text-brand-sky transition">
                          {mom.agenda}
                        </h3>
                      </div>
                      <div className="text-gray-400 p-1.5 rounded-lg bg-white/5 hover:text-white shrink-0">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>

                    {/* Expandable Syllabus section with Smooth transition */}
                    {isExpanded && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                        className="mt-6 pt-6 border-t border-white/5 space-y-5"
                      >
                        {/* Summary of MOM */}
                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2">Executive Summary</h4>
                          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                            {mom.summary}
                          </p>
                        </div>

                        {/* Core Strategic Decisions */}
                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2.5">Key Board Decisions</h4>
                          <div className="space-y-2">
                            {mom.decisions.map((decision, idx) => (
                              <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                                <CheckSquare className="w-4 h-4 text-brand-sky mt-0.5 shrink-0 animate-pulse" />
                                <span>{decision}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Attachment redirect link */}
                        <div className="pt-4 flex justify-end">
                          <a
                            href={mom.driveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-brand-sky border border-white/5 hover:border-brand-sky/20 transition-all"
                            onClick={(e) => e.stopPropagation()} // Prevent card collapsing
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Official Drive File
                          </a>
                        </div>
                      </motion.div>
                    )}

                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
