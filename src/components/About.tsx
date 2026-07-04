/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Compass, Heart, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function About() {
  const { theme } = useApp();

  const milestones = [
    {
      title: 'Our Mission',
      subtitle: 'NURTURING APPLIED INNOVATION',
      description: 'Bridging classroom theory and practical, production-level engineering. By supplying premium physical components, advanced web stacks, and rigorous mentorship, we empower MCE students to build with confidence.',
      icon: Target,
      color: 'from-brand-sky to-brand-tech-blue',
      badge: 'Immediate Action'
    },
    {
      title: 'Our Vision',
      subtitle: 'AN EVERGREEN ALUMNI SANDBOX',
      description: 'Formulating a robust, lifelong network of global MCE Alumni mentors. We aim to establish Hassan as a thriving hub of technological capability, where graduates transition seamlessly into elite tech ecosystems.',
      icon: Eye,
      color: 'from-brand-tech-blue to-brand-ocean',
      badge: 'Long-Term Horizon'
    },
    {
      title: 'Our Purpose',
      subtitle: 'SOCIETAL PROBLEM SOLVING',
      description: 'Directing creative energy towards real-world impact. Every project and skilling milestone is anchored directly to United Nations Sustainable Development Goals (SDGs) to address local environmental and community needs.',
      icon: Compass,
      color: 'from-brand-sky via-brand-ocean to-brand-navy',
      badge: 'Core Ideology'
    }
  ];

  return (
    <section 
      id="about" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background elements */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-[#0284C7]/5 rounded-full glow-point animate-float" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#38BDF8]/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <Heart className="w-3.5 h-3.5 text-brand-sky animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              The Initiative Core
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Built by Alumni, Sourced for Students
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            The MCE Alumni SkillBridge is a collaborative sandbox created to elevate engineering proficiency, foster team innovation, and solve local development challenges.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-12 bottom-12 w-[1px] bg-gradient-to-b from-brand-sky via-brand-tech-blue/40 to-transparent hidden lg:block" />

          {/* Timeline Cards */}
          <div className="space-y-16 lg:space-y-24">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={milestone.title}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 relative z-10 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Left/Right Card Panel */}
                  <div className="w-full lg:w-1/2 flex justify-center">
                    <motion.div
                      whileHover={{ y: -8, transition: { duration: 0.3 } }}
                      className="glass-card w-full max-w-lg rounded-2xl p-6 sm:p-8 hover:border-brand-sky/35 group transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Luminous Shimmer overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      
                      {/* Card Content Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className={`p-3 rounded-2xl bg-gradient-to-br ${milestone.color} text-white shadow-lg`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-[9px] font-mono text-gray-400 uppercase tracking-widest">
                          {milestone.badge}
                        </span>
                      </div>

                      <p className="text-[10px] font-mono text-brand-sky uppercase tracking-widest font-semibold mb-1.5">
                        {milestone.subtitle}
                      </p>
                      
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-4 group-hover:text-brand-sky transition">
                        {milestone.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Timeline Center Node */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-navy border border-brand-sky/40 items-center justify-center z-20">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-brand-sky to-brand-tech-blue animate-pulse" />
                  </div>

                  {/* Empty matching slot for balanced grid layout */}
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
