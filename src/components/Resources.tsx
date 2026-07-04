/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, FileText, Download, ExternalLink, Filter, Sparkles, FolderOpen 
} from 'lucide-react';
import { RESOURCES } from '../data/mockData';
import { Resource } from '../types';
import { useApp } from '../context/AppContext';

export default function Resources() {
  const { theme, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Full Stack' | 'IoT' | 'Robotics' | 'Common'>('All');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  // Filter and search logic
  const filteredResources = RESOURCES.filter((res) => {
    const matchesFilter = activeFilter === 'All' || res.category === activeFilter;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleDownload = (title: string) => {
    showToast(`Downloading ${title} secure PDF copy...`, 'success');
  };

  return (
    <section 
      id="resources" 
      className="relative py-28 overflow-hidden font-sans border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-20 right-10 w-80 h-80 bg-brand-sky/5 rounded-full glow-point animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-tech-blue/5 rounded-full glow-point animate-float-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-sky/10 border border-brand-sky/20 mb-4">
            <FolderOpen className="w-3.5 h-3.5 text-brand-sky" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-brand-sky uppercase">
              Curated Asset Vault
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white dark:text-white light:text-gray-900 tracking-tight leading-none">
            Resource Center
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Instant access to verified boilerplate guides, detailed hardware logs, agricultural sensor blueprints, and rubrics.
          </p>
        </div>

        {/* Dynamic Controls Bar */}
        <div className="glass-card rounded-2xl p-4 sm:p-6 mb-12 border border-white/5 flex flex-col md:flex-row items-center gap-6 justify-between">
          
          {/* Animated Search input */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query templates, starter kits, or rubric specifications..."
              className="w-full pl-12 pr-4 py-3 text-xs sm:text-sm rounded-xl outline-none border transition bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-brand-sky"
            />
          </div>

          {/* Filter Chips list */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mr-2 flex items-center gap-1">
              <Filter className="w-3 h-3 text-brand-sky" />
              Filter Category:
            </span>
            {(['All', 'Full Stack', 'IoT', 'Robotics', 'Common'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy shadow-lg shadow-brand-sky/20'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Grid Stream of Resources */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => (
              <motion.div
                key={res.id}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-card rounded-2xl p-5 sm:p-6 hover:border-brand-sky/35 group transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  
                  {/* Category and Type Label */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="px-2 py-0.5 rounded bg-brand-sky/15 border border-brand-sky/20 text-[9px] font-mono font-bold tracking-wider uppercase text-brand-sky">
                      {res.category}
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      {res.type} Resource
                    </span>
                  </div>

                  {/* Title and description */}
                  <h3 className="font-display font-bold text-base sm:text-lg text-white mb-2 leading-tight group-hover:text-brand-sky transition">
                    {res.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-normal mb-6">
                    {res.description}
                  </p>

                </div>

                {/* Open/Explore button */}
                <button
                  onClick={() => setSelectedResource(res)}
                  className="w-full py-3.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-brand-sky" />
                  View Preview Assets
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 glass-card rounded-3xl p-8 border border-dashed border-white/10 max-w-lg mx-auto">
            <Sparkles className="w-12 h-12 text-brand-sky mb-4 mx-auto animate-bounce" />
            <h3 className="font-display font-semibold text-lg text-white">No assets matched your search</h3>
            <p className="text-xs text-gray-500 mt-2 leading-normal">
              Ensure you have typed the exact search parameters or toggle the filters above.
            </p>
          </div>
        )}

        {/* PDF PREVIEW MODAL - Looks like Google Drive */}
        <AnimatePresence>
          {selectedResource && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backing blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedResource(null)}
                className="absolute inset-0 bg-brand-navy/90 backdrop-blur-md"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-3xl w-full rounded-2xl border border-white/10 bg-[#0f172a]/95 text-white shadow-2xl p-6 sm:p-8 overflow-hidden z-10"
              >
                
                {/* Header info */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded bg-brand-sky/15 text-[9px] font-mono font-bold tracking-wider uppercase text-brand-sky">
                        {selectedResource.category}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">
                        Document Sandbox
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-gradient">
                      {selectedResource.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedResource(null)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
                    aria-label="Close Preview"
                  >
                    ✕
                  </button>
                </div>

                {/* Asset Preview Body (simulates Google Drive viewer layout) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left: Dummy Image viewer with glass overlay */}
                  <div className="md:col-span-7 relative h-56 md:h-72 rounded-xl overflow-hidden border border-white/10 bg-black/40 flex items-center justify-center">
                    <img 
                      src={selectedResource.previewImg} 
                      alt="Drive PDF Preview" 
                      className="w-full h-full object-cover opacity-85"
                    />
                    
                    {/* Hover glass simulation watermarks */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 flex flex-col justify-end p-4">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-brand-sky">
                        <span className="w-2 h-2 bg-brand-sky rounded-full animate-ping" />
                        SECURE SANDBOX COHORT VIEW
                      </div>
                    </div>
                  </div>

                  {/* Right: Asset Meta Information */}
                  <div className="md:col-span-5 flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2">Resource Details</h4>
                      <p className="text-xs text-gray-300 leading-relaxed mb-4">
                        {selectedResource.description}
                      </p>
                      
                      <div className="space-y-2 text-xs text-gray-400">
                        <div className="flex justify-between py-1 border-b border-white/5">
                          <span>File Format</span>
                          <span className="font-mono text-brand-sky">SECURE PDF</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/5">
                          <span>Verified Status</span>
                          <span className="font-mono text-emerald-400">ALUMNI APPROVED</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Licensing</span>
                          <span className="font-mono text-gray-500">MCE SKILLBRIDGE</span>
                        </div>
                      </div>
                    </div>

                    {/* CTA operations */}
                    <div className="space-y-2 mt-6">
                      <button
                        onClick={() => handleDownload(selectedResource.title)}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition"
                      >
                        <Download className="w-4 h-4" />
                        Download Document
                      </button>
                      
                      <a
                        href={selectedResource.driveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 text-xs text-center font-semibold text-gray-300 hover:text-white transition flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open in Google Drive
                      </a>
                    </div>

                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
