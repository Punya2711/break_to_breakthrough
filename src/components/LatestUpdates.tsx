/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, ArrowRight, Rss, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LatestUpdates() {
  const { notifications, theme } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />;
      default:
        return <Info className="w-4 h-4 text-brand-sky" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'hover:border-emerald-500/30';
      case 'warning':
        return 'hover:border-amber-500/30';
      case 'critical':
        return 'hover:border-red-500/30';
      default:
        return 'hover:border-brand-sky/30';
    }
  };

  return (
    <section 
      id="updates" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-brand-sky/5 rounded-full glow-point animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-brand-tech-blue/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <Rss className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Cohort Bulletins
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Latest Updates
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Stay tuned to live dashboard operations, resource releases, and upcoming technical alignment workshops.
          </p>
        </div>

        {/* Apple News style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {notifications.slice(0, 4).map((upd, idx) => {
            const isLarge = idx === 0; // Highlight the latest item

            return (
              <motion.div
                key={upd.id}
                whileHover={{ y: -5 }}
                className={`glass-card rounded-2xl p-6 border border-white/5 transition-all duration-300 flex flex-col justify-between ${
                  isLarge ? 'md:col-span-2 bg-[#0f172a]/70 border-brand-sky/25' : 'bg-[#0f172a]/40'
                } ${getBorderColor(upd.type)}`}
              >
                <div>
                  
                  {/* Card Header Labels */}
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white/5 shrink-0">
                        {getIcon(upd.type)}
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-sky">
                        {upd.badge}
                      </span>
                    </div>
                    
                    {/* Live indicator for large element */}
                    {isLarge && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-400">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                        LATEST BULLETIN
                      </span>
                    )}
                  </div>

                  {/* Title and contents */}
                  <h3 className={`font-display font-bold text-white mb-2 leading-tight ${
                    isLarge ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                  }`}>
                    {upd.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                    {upd.content}
                  </p>

                </div>

                {/* Footer and timestamp */}
                <div className="flex justify-between items-center pt-4 border-t border-white/5 text-[10px] font-mono text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {upd.date}
                  </span>
                  
                  <span className="text-brand-sky flex items-center gap-1 hover:underline cursor-pointer">
                    Read Detail
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
