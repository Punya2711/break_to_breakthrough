/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Users, GraduationCap, ClipboardCheck, ArrowUpRight, MessageSquareCode } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Participate() {
  const { theme, showToast } = useApp();

  const cards = [
    {
      title: 'Student Registration',
      description: 'Unlock exclusive industry cohorts, claim premium equipment logs, and collaborate directly with MCE alumni engineers.',
      icon: GraduationCap,
      actionText: 'Register as Student',
      color: 'from-brand-sky/20 to-brand-tech-blue/10',
      borderColor: 'group-hover:border-brand-sky/35',
      accentColor: 'text-brand-sky',
      link: 'https://docs.google.com/forms/mce-student-register'
    },
    {
      title: 'Become Alumni Mentor',
      description: 'Sponsor hardware tools, guide innovative team prototypes, and give back to active cohorts directly during breaks.',
      icon: Users,
      actionText: 'Apply as Mentor',
      color: 'from-brand-tech-blue/20 to-brand-ocean/10',
      borderColor: 'group-hover:border-brand-tech-blue/35',
      accentColor: 'text-brand-tech-blue',
      link: 'https://docs.google.com/forms/mce-mentor-register'
    },
    {
      title: 'Faculty Coordinators',
      description: 'Administer physical laboratory calendars, verify project checkpoint outputs, and authorize resource collections.',
      icon: ClipboardCheck,
      actionText: 'Coordinate Lab Sync',
      color: 'from-brand-ocean/20 to-brand-navy/10',
      borderColor: 'group-hover:border-white/15',
      accentColor: 'text-white/80',
      link: 'https://docs.google.com/forms/mce-faculty-register'
    }
  ];

  const handleRegisterClick = (title: string) => {
    showToast(`Redirecting to official ${title} portal...`, 'info');
  };

  return (
    <section 
      id="participate" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5 bg-gradient-to-b from-brand-navy to-black"
    >
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-brand-sky/5 rounded-full glow-point animate-float" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <Users className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Join the Ecosystem
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Get Involved
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Whether you are an aspiring student inventor, a distinguished global alumni, or a coordinating college administrator, help us build future capabilities.
          </p>
        </div>

        {/* CTA Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                whileHover={{ y: -8 }}
                className={`glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between group border border-white/5 transition-all duration-300 ${card.borderColor}`}
              >
                <div>
                  {/* Floating Icon accent */}
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${card.color} ${card.accentColor} mb-6 inline-block shadow-inner`}>
                    <Icon className="w-6 h-6 animate-pulse" />
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-3 group-hover:text-brand-sky transition">
                    {card.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-relaxed mb-8">
                    {card.description}
                  </p>
                </div>

                {/* Submit action */}
                <a
                  href={card.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => handleRegisterClick(card.title)}
                  className="w-full py-3.5 rounded-xl border border-white/10 group-hover:border-brand-sky/35 bg-white/5 text-xs text-center font-bold text-white group-hover:bg-brand-sky group-hover:text-brand-navy transition-all flex items-center justify-center gap-2"
                >
                  {card.actionText}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Secondary Community Links (WhatsApp / Discord) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          
          <a
            href="https://chat.whatsapp.com/mce-skillbridge-init"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-green-500/10 border border-green-500/20 text-xs font-semibold text-green-400 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all flex items-center justify-center gap-2"
          >
            <MessageSquareCode className="w-4 h-4" />
            Join WhatsApp Lounge
          </a>

          <button
            onClick={() => showToast('Redirecting to LinkedIn Alumni Council page...', 'info')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 hover:text-white hover:border-brand-sky/40 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            Become Alumni Partner
          </button>

        </div>

      </div>
    </section>
  );
}
