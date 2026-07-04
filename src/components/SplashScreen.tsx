/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
  key?: string;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage-based content updates for futuristic loading sequence
    const stageTimer = setTimeout(() => setStage(1), 800);
    const stageTimer2 = setTimeout(() => setStage(2), 1800);
    const stageTimer3 = setTimeout(() => setStage(3), 2800);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500); // Small pause at 100
          return 100;
        }
        return prev + 1.5;
      });
    }, 40);

    return () => {
      clearTimeout(stageTimer);
      clearTimeout(stageTimer2);
      clearTimeout(stageTimer3);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  const stagesText = [
    'Initializing SkillBridge Core...',
    'Calibrating Hardware Labs...',
    'Establishing Mentor Node Links...',
    'Unlocking Future Capabilities...'
  ];

  return (
    <motion.div
      id="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] tech-grid text-[#F3F4F6] overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0284C7] rounded-full glow-point animate-aurora"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#38BDF8] rounded-full glow-point animate-aurora" style={{ animationDelay: '-12s' }}></div>

      <div className="relative flex flex-col items-center max-w-md w-full px-6 text-center z-10">
        
        {/* Animated Brand Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative flex items-center justify-center w-24 h-24 mb-8 rounded-2xl bg-gradient-to-br from-brand-sky via-brand-tech-blue to-brand-ocean border border-white/20 shadow-[0_0_50px_rgba(56,189,248,0.3)]"
        >
          <Cpu className="w-12 h-12 text-white animate-pulse" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
            className="absolute -inset-1 rounded-2xl border-2 border-brand-sky/30 border-dashed"
          />
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-brand-sky animate-bounce" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-2 text-white"
        >
          MCE SKILLBRIDGE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.6 }}
          className="text-xs tracking-[0.2em] uppercase font-mono text-brand-sky mb-12"
        >
          Alumni SkillBridge Initiative
        </motion.p>

        {/* Progress Bar Container */}
        <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden mb-4 relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-sky via-brand-tech-blue to-white shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* Progress Metrics */}
        <div className="flex justify-between items-center w-full text-xs font-mono text-gray-400">
          <AnimatePresence mode="wait">
            <motion.span
              key={stage}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="text-brand-sky/90"
            >
              {stagesText[stage]}
            </motion.span>
          </AnimatePresence>
          <span className="text-white font-medium">{Math.min(Math.round(progress), 100)}%</span>
        </div>

        {/* Mini disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 font-mono text-[10px] text-gray-500 tracking-wider"
        >
          PREMIUM DESIGN DEMONSTRATION v1.0
        </motion.div>
      </div>
    </motion.div>
  );
}
