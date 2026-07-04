/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function FAQSection() {
  const { theme } = useApp();
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section 
      id="faq" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-brand-sky/5 rounded-full glow-point animate-float" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Operational Queries
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-xl mx-auto leading-relaxed">
            Quick, detailed operational answers to make your onboarding as frictionless as possible.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = activeId === faq.id;

            return (
              <div
                key={faq.id}
                onClick={() => toggleFAQ(faq.id)}
                className={`glass-card rounded-2xl border transition-all duration-300 cursor-pointer p-5 ${
                  isOpen 
                    ? 'border-brand-sky/35 shadow-lg bg-[#0f172a]/65' 
                    : 'border-white/5 hover:border-brand-sky/15 hover:bg-white/5'
                }`}
              >
                {/* Accordion header */}
                <div className="flex justify-between items-center gap-4">
                  <h3 className="font-display font-bold text-sm sm:text-base text-white">
                    {faq.question}
                  </h3>
                  <div className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-brand-sky" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {/* Collapsible Answer block */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pt-4 border-t border-white/5"
                  >
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed text-left">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
