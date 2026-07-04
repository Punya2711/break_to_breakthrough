/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Search, BookOpen, FileText, HelpCircle, ArrowRight, Video, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRACKS, RESOURCES, MOMS, RECORDINGS, FAQS } from '../data/mockData';

export default function CommandPalette() {
  const { isCommandPaletteOpen, setCommandPaletteOpen, theme } = useApp();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl+K event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  // Flattened search index with standardized key structures
  const items = [
    ...TRACKS.map(t => ({ id: t.id, title: t.title, description: t.description, type: 'Track', icon: BookOpen, action: () => scrollToSection('tracks') })),
    ...RESOURCES.map(r => ({ id: r.id, title: r.title, description: r.description, type: 'Resource', icon: FileText, action: () => scrollToSection('resources') })),
    ...MOMS.map(m => ({ id: m.id, title: m.agenda, description: m.summary, type: 'MoM', icon: FileText, action: () => scrollToSection('mom') })),
    ...RECORDINGS.map(v => ({ id: v.id, title: v.title, description: `Lecture video archive, recorded on ${v.date} (${v.duration})`, type: 'Recording', icon: Video, action: () => scrollToSection('recordings') })),
    ...FAQS.map(f => ({ id: f.id, title: f.question, description: f.answer, type: 'FAQ', icon: HelpCircle, action: () => scrollToSection('faq') }))
  ];

  const filteredItems = items.filter(item => {
    const searchTarget = `${item.title} ${item.description || ''} ${item.type}`.toLowerCase();
    return searchTarget.includes(query.toLowerCase());
  }).slice(0, 7);

  const scrollToSection = (id: string) => {
    setCommandPaletteOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleItemClick = (action: () => void) => {
    action();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleItemClick(filteredItems[selectedIndex].action);
      }
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      id="command-palette-overlay"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#030712]/80 backdrop-blur-md"
        onClick={() => setCommandPaletteOpen(false)}
      />

      {/* Palette Container */}
      <div 
        ref={containerRef}
        onKeyDown={handleKeyDown}
        className={`relative w-full max-w-xl rounded-2xl border overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] transition-all ${
          theme === 'dark' 
            ? 'bg-[#0b0f19]/90 border-white/10 text-white' 
            : 'bg-white/95 border-gray-200 text-gray-900 shadow-[0_20px_50px_rgba(15,23,42,0.15)]'
        }`}
      >
        {/* Search Input bar */}
        <div className="flex items-center px-4 border-b border-white/5">
          <Search className={`w-5 h-5 mr-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search learning resources, tracks, FAQs, or recordings..."
            className="w-full py-4 text-sm bg-transparent outline-none border-none placeholder-gray-500 font-sans"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded border border-white/10 text-[10px] font-mono text-gray-400 bg-white/5 gap-1 select-none">
            ESC
          </kbd>
          <button 
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1.5 ml-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Stream */}
        <div className="max-h-96 overflow-y-auto py-2">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={`${item.type}-${item.id}`}
                  onClick={() => handleItemClick(item.action)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-start px-4 py-3 cursor-pointer transition-all ${
                    isSelected 
                      ? theme === 'dark' 
                        ? 'bg-gradient-to-r from-brand-tech-blue/30 to-brand-sky/10 border-l-4 border-brand-sky text-white pl-3' 
                        : 'bg-sky-50 border-l-4 border-brand-tech-blue text-brand-tech-blue pl-3'
                      : theme === 'dark'
                        ? 'hover:bg-white/5 border-l-4 border-transparent text-gray-300'
                        : 'hover:bg-gray-50 border-l-4 border-transparent text-gray-700'
                  }`}
                >
                  <div className={`p-2 rounded-lg mr-3 ${
                    isSelected 
                      ? 'bg-brand-sky/20 text-brand-sky' 
                      : theme === 'dark' ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm truncate">{item.title}</span>
                      <span className={`px-1.5 py-0.5 text-[9px] font-mono rounded tracking-wider uppercase ${
                        item.type === 'Track' 
                          ? 'bg-brand-tech-blue/20 text-brand-sky border border-brand-sky/20' 
                          : item.type === 'Resource'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : item.type === 'MoM'
                              ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {item.type}
                      </span>
                    </div>
                    {item.description && (
                      <p className={`text-xs mt-0.5 truncate ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        {item.description}
                      </p>
                    )}
                  </div>
                  {isSelected && (
                    <ArrowRight className="w-4 h-4 self-center ml-2 text-brand-sky animate-pulse" />
                  )}
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <Sparkles className="w-8 h-8 text-gray-500 mb-2 animate-bounce" />
              <p className="text-sm font-semibold">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-gray-500 mt-1">Try searching for &ldquo;Full Stack&rdquo;, &ldquo;IoT&rdquo;, or &ldquo;Robotics&rdquo;.</p>
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className={`px-4 py-2 text-[10px] font-mono border-t flex justify-between items-center ${
          theme === 'dark' ? 'bg-black/20 border-white/5 text-gray-500' : 'bg-gray-50 border-gray-100 text-gray-400'
        }`}>
          <div className="flex gap-3">
            <span><kbd className="px-1 bg-white/5 border border-white/10 rounded">↓↑</kbd> Navigate</span>
            <span><kbd className="px-1 bg-white/5 border border-white/10 rounded">Enter</kbd> Select</span>
          </div>
          <span>Total {items.length} indexed records</span>
        </div>
      </div>
    </div>
  );
}
