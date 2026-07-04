/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import BookingSystem from './components/BookingSystem';
import CommandPalette from './components/CommandPalette';
import AIWidget from './components/AIWidget';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, AlertCircle, X, ChevronRight, Compass } from 'lucide-react';

function DashboardOrLanding() {
  const { theme, toasts, removeToast } = useApp();
  const [activeTab, setActiveTab] = useState('home');

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  const isDashboard = activeTab === 'booking';

  return (
    <div className={`relative min-h-screen transition-colors duration-500 overflow-x-hidden ${
      theme === 'dark' ? 'bg-[#030712] text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Floating Spotlight Command Palette */}
      <CommandPalette />

      {/* Floating Responsive Glass Navbar */}
      <Navbar onNavClick={handleNavClick} activeTab={activeTab} />

      {/* Primary Dynamic Content Frame */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {isDashboard ? (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(10px)' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {/* Return breadcrumb header */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 -mb-24 text-left">
                <button
                  onClick={() => handleNavClick('home')}
                  className="inline-flex items-center gap-1 text-xs font-mono font-bold uppercase text-brand-sky hover:underline cursor-pointer"
                >
                  <Compass className="w-4 h-4 animate-spin" />
                  Return to Landing Page
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Secure Dashboard Control Panel */}
              <BookingSystem />
            </motion.div>
          ) : (
            <motion.div
              key="landing-view"
              initial={{ opacity: 0, filter: 'blur(5px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(5px)' }}
              transition={{ duration: 0.5 }}
            >
              <Hero onExploreClick={handleNavClick} />
              <About />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Luxury Footer (visible on both landing and dashboard footer lines) */}
      <Footer />

      {/* Floating AI Assistant Node */}
      <AIWidget />

      {/* Dynamic Toast Notifications center */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 max-w-sm w-full font-sans">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -30, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, filter: 'blur(4px)', scale: 0.95 }}
              transition={{ type: 'spring', damping: 18 }}
              className={`p-4 rounded-xl border shadow-xl flex items-start gap-3 backdrop-blur-md text-left ${
                theme === 'dark'
                  ? 'bg-[#0f172a]/95 border-brand-sky/20 text-white'
                  : 'bg-white border-slate-200 text-slate-800 shadow-[0_10px_30px_rgba(15,23,42,0.08)]'
              }`}
            >
              <div className="p-1 rounded bg-brand-sky/15 text-brand-sky shrink-0 mt-0.5">
                <AlertCircle className="w-4 h-4 animate-bounce" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold leading-relaxed">{t.message}</p>
                <span className="text-[9px] font-mono text-gray-500 mt-1 uppercase tracking-wider block">SkillBridge Alert</span>
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white transition shrink-0"
                aria-label="Close alert"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}

export default function App() {
  const [isSplashDone, setIsSplashDone] = useState(false);

  return (
    <AppProvider>
      <AnimatePresence mode="wait">
        {!isSplashDone ? (
          <SplashScreen key="splash" onComplete={() => setIsSplashDone(true)} />
        ) : (
          <DashboardOrLanding key="app" />
        )}
      </AnimatePresence>
    </AppProvider>
  );
}
