/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sun, Moon, Search, Bell, Menu, X, Cpu, LogOut, User, CheckCircle, Calendar 
} from 'lucide-react';

interface NavbarProps {
  onNavClick: (tab: string) => void;
  activeTab: string;
}

export default function Navbar({ onNavClick, activeTab }: NavbarProps) {
  const { 
    theme, toggleTheme, currentUser, logout, setCommandPaletteOpen, notifications 
  } = useApp();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Monitor Scroll depth to trigger shrink layout
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Student Portal', id: 'booking', highlight: true }
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to element unless it is booking (handled dynamically via view switching in App)
    if (id !== 'booking') {
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans ${
        isScrolled 
          ? theme === 'dark'
            ? 'py-3.5 bg-brand-navy/90 border-b border-white/5 shadow-lg backdrop-blur-md'
            : 'py-3.5 bg-white/90 border-b border-gray-100 shadow-md backdrop-blur-md'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-2.5 group text-left cursor-pointer"
        >
          <div className="p-2 rounded-xl bg-gradient-to-br from-brand-sky to-brand-tech-blue text-white shadow-md shadow-brand-sky/20 group-hover:scale-105 transition-transform">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-bold text-sm md:text-base tracking-tight leading-none text-white dark:text-white light:text-gray-900">
              MCE SKILLBRIDGE
            </h1>
            <p className="text-[10px] text-brand-sky font-mono font-semibold tracking-wider">ALUMNI INITIATIVE</p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {menuItems.map((item) => {
            const isTabActive = activeTab === item.id;
            
            if (item.highlight) {
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`ml-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide shadow-lg cursor-pointer transition-all ${
                    isTabActive
                      ? 'bg-brand-sky text-brand-navy shadow-brand-sky/25'
                      : 'bg-gradient-to-r from-brand-sky to-brand-tech-blue text-white shadow-brand-sky/15 hover:shadow-brand-sky/25 hover:opacity-95'
                  }`}
                >
                  Dashboard Tab
                </button>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  isTabActive
                    ? 'text-brand-sky bg-brand-sky/10'
                    : 'text-gray-400 hover:text-white dark:hover:text-white light:hover:text-gray-900 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          
          {/* Spotlight Search Shortcut */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="p-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition flex items-center gap-1"
            title="Search (Ctrl+K)"
          >
            <Search className="w-4 h-4" />
            <kbd className="hidden md:inline-flex px-1.5 py-0.5 rounded border border-white/10 text-[9px] font-mono bg-white/5">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition"
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notification Center Trigger */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition relative"
              aria-label="Notification Center"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-sky rounded-full" />
            </button>

            {/* Notification Dropdown Pane */}
            {isNotificationsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                <div className={`absolute right-0 mt-3 w-80 rounded-2xl border p-4 shadow-xl z-50 animate-float-delayed ${
                  theme === 'dark' 
                    ? 'bg-[#0f172a]/95 border-white/10 text-white' 
                    : 'bg-white border-gray-200 text-gray-900'
                }`}>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-brand-sky">Recent Activities</h4>
                    <span className="text-[10px] text-gray-500">{notifications.length} Unread</span>
                  </div>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {notifications.slice(0, 4).map((notif) => (
                      <div key={notif.id} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-left flex gap-2">
                        <span className="w-1.5 h-1.5 bg-brand-sky rounded-full mt-1.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold leading-tight">{notif.title}</p>
                          <p className="text-[10px] text-gray-400 mt-1">{notif.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Profile Quick Panel */}
          {currentUser && (
            <div className="hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-white/10">
              <img 
                src={currentUser.profilePhoto} 
                alt={currentUser.name} 
                className="w-7 h-7 rounded-full object-cover ring-2 ring-brand-sky/40"
              />
              <div className="text-left hidden xl:block">
                <p className="text-xs font-semibold text-white leading-none">{currentUser.name}</p>
                <p className="text-[10px] text-brand-sky font-mono mt-0.5 leading-none">{currentUser.usn}</p>
              </div>
              <button 
                onClick={logout}
                className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition"
                title="Log Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition lg:hidden"
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slider Menu */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden border-t mt-4 px-4 py-6 space-y-3 ${
          theme === 'dark' ? 'bg-[#030712] border-white/5' : 'bg-white border-gray-100 shadow-inner'
        }`}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`block w-full text-left p-3 rounded-xl text-sm font-medium transition ${
                activeTab === item.id
                  ? 'bg-brand-sky/15 text-brand-sky font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label} {item.highlight && '⚡'}
            </button>
          ))}
          {currentUser && (
            <div className="p-3 border-t border-white/5 flex items-center justify-between pt-4">
              <div className="flex items-center gap-2.5">
                <img 
                  src={currentUser.profilePhoto} 
                  alt={currentUser.name} 
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-bold">{currentUser.name}</p>
                  <p className="text-[10px] text-brand-sky font-mono">{currentUser.usn}</p>
                </div>
              </div>
              <button 
                onClick={logout}
                className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
