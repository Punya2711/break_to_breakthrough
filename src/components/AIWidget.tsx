/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, Sparkles, User, Minimize2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ChatMessage } from '../types';

export default function AIWidget() {
  const { theme, showToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I am your AI SkillBridge Mentor. Ask me anything about our Full Stack, IoT, or Robotics tracks, or how to book hardware kits! How can I help you accelerate your learning today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: inputValue.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate smart, specific responses based on user keywords
    setTimeout(() => {
      let responseText = "That's an interesting question! All our final project submissions are mapped directly to United Nations Sustainable Development Goals (SDGs). Is there a specific active track you are interested in (Full Stack, IoT, or Robotics)?";
      const q = userMsg.text.toLowerCase();

      if (q.includes('iot') || q.includes('hardware') || q.includes('esp32')) {
        responseText = "Our IoT track is mentored by senior engineering alumni and centers around ESP32 edge programming, MQTT data protocols, and Grafana reporting. You can book an IoT hardware kit from the Booking Dashboard right now!";
      } else if (q.includes('full stack') || q.includes('web') || q.includes('next') || q.includes('react')) {
        responseText = "The Full Stack Development track covers enterprise Next.js, API design, Tailwind CSS, and Vercel cloud deployment. It currently has a 75% cohort-wide engagement rate! Let me know if you would like me to guide you to the Resource Center.";
      } else if (q.includes('robotics') || q.includes('ros') || q.includes('lidar') || q.includes('robot')) {
        responseText = "Robotics students build differential-drive models controlled by ROS2 (Robot Operating System) and LiDAR mapping logs. Check out the Robotics Build Log under our Resources page for step-by-step schematics!";
      } else if (q.includes('book') || q.includes('kit') || q.includes('calendar') || q.includes('slot')) {
        responseText = "To book a kit, sign in using the dashboard in the 'Booking' tab. Choose any available green slot, specify your project details, and submit! You can even approve your own booking instantly in this demo environment using the 'Simulate Admin Approval' button.";
      } else if (q.includes('certificate') || q.includes('badge') || q.includes('completed')) {
        responseText = "Upon uploading your 'After Photo' demonstrating working hardware or a live web URL, you will be automatically awarded the Alumni Council Graduation Certificate and advanced digital badges to attach to your LinkedIn!";
      } else if (q.includes('alumni') || q.includes('who') || q.includes('mce')) {
        responseText = "MCE Alumni SkillBridge is a marquee mentoring program by the Alumni Council of Malnad College of Engineering. Alumni globally donate time and source kits to bridge the gap between classroom theory and real-world impact.";
      }

      const aiMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      showToast('New message from AI Mentor', 'info');
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
            className={`w-[360px] h-[500px] rounded-2xl border flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${
              theme === 'dark' 
                ? 'bg-[#0f172a]/95 border-white/10 text-white' 
                : 'bg-white/95 border-gray-200 text-gray-900 shadow-[0_20px_40px_rgba(15,23,42,0.15)]'
            }`}
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-brand-tech-blue via-brand-ocean to-brand-navy border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="p-1.5 rounded-lg bg-white/15 text-white shadow-inner">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-brand-navy rounded-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white flex items-center gap-1.5">
                    AI Mentor Widget
                    <Sparkles className="w-3.5 h-3.5 text-brand-sky animate-pulse" />
                  </h3>
                  <p className="text-[10px] text-brand-sky font-mono tracking-wider uppercase">Active Session</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition"
                  aria-label="Minimize Chat"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition"
                  aria-label="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Pane */}
            <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${
              theme === 'dark' ? 'bg-[#090d16]/40' : 'bg-gray-50/50'
            }`}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender !== 'user' && (
                    <div className="w-7 h-7 rounded-full bg-brand-sky/15 text-brand-sky border border-brand-sky/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div className="max-w-[75%]">
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-brand-tech-blue text-white rounded-tr-none'
                        : theme === 'dark'
                          ? 'bg-white/5 border border-white/5 text-gray-200 rounded-tl-none'
                          : 'bg-white border border-gray-200 text-gray-800 shadow-sm rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="block text-[9px] text-gray-500 font-mono mt-1 text-right">
                      {msg.timestamp}
                    </span>
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0 border border-white/10">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-2.5 justify-start">
                  <div className="w-7 h-7 rounded-full bg-brand-sky/15 text-brand-sky flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className={`p-3 rounded-2xl text-xs rounded-tl-none flex items-center gap-1 ${
                    theme === 'dark' ? 'bg-white/5' : 'bg-white border border-gray-200'
                  }`}>
                    <span className="w-1.5 h-1.5 bg-brand-sky rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-brand-sky rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-brand-sky rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Footer */}
            <div className={`p-3 border-t flex gap-2 ${
              theme === 'dark' ? 'bg-[#0f172a]/95 border-white/5' : 'bg-white border-gray-200'
            }`}>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask AI Mentor..."
                className={`flex-1 px-3 py-2 rounded-xl text-xs outline-none border transition ${
                  theme === 'dark' 
                    ? 'bg-white/5 border-white/10 focus:border-brand-sky text-white placeholder-gray-500' 
                    : 'bg-gray-100 border-gray-200 focus:border-brand-tech-blue text-gray-800'
                }`}
              />
              <button
                onClick={handleSend}
                className="p-2.5 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-white hover:opacity-90 active:scale-95 shadow-md shadow-brand-sky/20 transition flex items-center justify-center"
                aria-label="Send Message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 p-4 rounded-full bg-gradient-to-r from-brand-sky to-brand-tech-blue text-white shadow-[0_10px_30px_rgba(56,189,248,0.4)] hover:shadow-[0_15px_35px_rgba(56,189,248,0.5)] transition group font-semibold"
          >
            <MessageSquare className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="text-sm tracking-wide">AI Mentor</span>
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
