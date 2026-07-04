/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, Clock, CheckCircle, AlertCircle, Upload, Image, Sparkles, 
  Check, Loader2, ArrowRight, Lock, User, UserCheck, RotateCcw, ChevronLeft, 
  Wrench, Play, BookOpen, Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Slot {
  id: string;
  time: string;
  status: 'Available' | 'Booked' | 'Past';
}

export default function BookingSystem() {
  const { 
    currentUser, login, logout, bookings, addBooking, simulateAdminApproval, 
    uploadPhoto, updateWorkStage, showToast, theme 
  } = useApp();

  // Auth local states
  const [authName, setAuthName] = useState('Punya S');
  const [authUsn, setAuthUsn] = useState('4MC23CS001');
  const [authPassword, setAuthPassword] = useState('••••••••');
  const [authError, setAuthError] = useState('');

  // Local navigation view: 'dashboard' | 'booking-slots'
  const [currentView, setCurrentView] = useState<'dashboard' | 'booking-slots'>('dashboard');

  // Slot selection and modal
  const [selectedSlot, setSelectedSlot] = useState<{ day: string; time: string } | null>(null);
  const [bookingReason, setBookingReason] = useState('Reservation for IoT Lab ESP32 Development & Circuit Kit.');
  const [kitRequired, setKitRequired] = useState(true);

  // Photo uploads
  const [beforeFilePreview, setBeforeFilePreview] = useState<string | null>(null);
  const [afterFilePreview, setAfterFilePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Simulated Work In Progress percentage
  const [progressVal, setProgressVal] = useState(0);
  const [isWorking, setIsWorking] = useState(false);

  // Calendar demo slots definition
  const mondaySlots: Slot[] = [
    { id: 'm1', time: '08:00 AM', status: 'Past' },
    { id: 'm2', time: '09:00 AM', status: 'Booked' },
    { id: 'm3', time: '10:00 AM', status: 'Available' },
    { id: 'm4', time: '11:00 AM', status: 'Booked' },
    { id: 'm5', time: '12:00 PM', status: 'Available' }
  ];

  const tuesdaySlots: Slot[] = [
    { id: 't1', time: '08:00 AM', status: 'Past' },
    { id: 't2', time: '09:00 AM', status: 'Available' },
    { id: 't3', time: '10:00 AM', status: 'Booked' },
    { id: 't4', time: '11:00 AM', status: 'Booked' },
    { id: 't5', time: '12:00 PM', status: 'Available' }
  ];

  // Active booking helper
  const activeBooking = bookings[0] || null;

  // Simulate progress bar increase
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isWorking && progressVal < 100) {
      interval = setInterval(() => {
        setProgressVal((prev) => {
          if (prev >= 100) {
            setIsWorking(false);
            if (activeBooking) {
              updateWorkStage(activeBooking.id, 'UploadAfterPhoto');
            }
            return 100;
          }
          return prev + 5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isWorking, progressVal, activeBooking]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authName.trim() || !authUsn.trim()) {
      setAuthError('Please fill in both Name and USN parameters.');
      return;
    }
    setAuthError('');
    login(authName, authUsn);
  };

  const handleSlotClick = (day: string, slot: Slot) => {
    if (slot.status === 'Booked') {
      showToast('This time slot is already reserved by another team.', 'warning');
      return;
    }
    if (slot.status === 'Past') {
      showToast('This slot is in the past and cannot be booked.', 'info');
      return;
    }
    setSelectedSlot({ day, time: slot.time });
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    addBooking(selectedSlot.day, selectedSlot.time, bookingReason, kitRequired);
    setSelectedSlot(null);
    setCurrentView('dashboard');
    showToast('Slot reserved successfully!', 'success');
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#38BDF8', '#0284C7', '#FFFFFF']
    });
  };

  const handleSimulateApproval = () => {
    if (!activeBooking) return;
    simulateAdminApproval(activeBooking.id);
    triggerConfetti();
  };

  // Simulate Before photo file select
  const handleBeforeFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBeforeFilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Simulate After photo file select
  const handleAfterFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAfterFilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Quick Mock Image loader
  const loadMockBeforeImage = () => {
    setBeforeFilePreview('https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=600');
  };

  const loadMockAfterImage = () => {
    setAfterFilePreview('https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=600');
  };

  const handleBeforeSubmit = () => {
    if (!activeBooking || !beforeFilePreview) return;
    setIsUploading(true);
    setTimeout(() => {
      uploadPhoto(activeBooking.id, 'before', beforeFilePreview);
      setIsUploading(false);
      showToast('Before photo verified!', 'success');
    }, 1000);
  };

  const handleStartWork = () => {
    if (!activeBooking) return;
    setIsWorking(true);
    updateWorkStage(activeBooking.id, 'WorkInProgress');
  };

  const handleAfterSubmit = () => {
    if (!activeBooking || !afterFilePreview) return;
    setIsUploading(true);
    setTimeout(() => {
      uploadPhoto(activeBooking.id, 'after', afterFilePreview);
      setIsUploading(false);
      triggerConfetti();
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 }
      });
    }, 1200);
  };

  const handleResetDemo = () => {
    // Clear all bookings to let the user demo again
    localStorage.removeItem('skillbridge_bookings');
    // Refresh page state
    setBeforeFilePreview(null);
    setAfterFilePreview(null);
    setProgressVal(0);
    setIsWorking(false);
    // Directly update the context user & bookings through logout/login to reset state
    logout();
    setTimeout(() => {
      login('Punya S', '4MC23CS001');
    }, 100);
    showToast('Demo reset! Ready for a fresh presentation.', 'info');
  };

  // Render Login screen if no currentUser
  if (!currentUser) {
    return (
      <section className="relative py-28 min-h-screen flex items-center justify-center font-sans px-4">
        <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-brand-sky/10 to-transparent rounded-full glow-point animate-aurora" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-md w-full z-10"
        >
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-brand-sky to-brand-tech-blue text-white flex items-center justify-center mb-6 shadow-xl shadow-brand-sky/20">
              <Lock className="w-7 h-7" />
            </div>

            <h2 className="font-display font-extrabold text-2xl text-white mb-2">
              Student Portal Access
            </h2>
            <p className="text-xs text-gray-400 mb-8 max-w-xs mx-auto leading-relaxed">
              Authenticate your session using the Innovation Lab credentials to claim available equipment kits.
            </p>

            {authError && (
              <div className="p-3 mb-5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 text-left flex gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Student Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g. Punya"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-brand-sky text-xs sm:text-sm outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">USN / ID</label>
                <div className="relative">
                  <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={authUsn}
                    onChange={(e) => setAuthUsn(e.target.value)}
                    placeholder="e.g. 4MC23CS001"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-brand-sky text-xs sm:text-sm outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Passcode</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-brand-sky text-xs sm:text-sm outline-none transition"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 active:scale-95 transition cursor-pointer"
                >
                  Enter Student Portal
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </section>
    );
  }

  // Active dashboard view
  return (
    <section className="relative py-32 min-h-screen overflow-hidden font-sans">
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-sky/5 rounded-full glow-point animate-float pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Navigation / Header */}
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/15">
          <div className="text-left">
            <span className="text-[10px] font-mono uppercase tracking-wider text-brand-sky">Student Workspace</span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
              Welcome, {currentUser.name.split(' ')[0]}
            </h1>
            <p className="text-[11px] font-mono text-gray-400 mt-0.5">ID: {currentUser.usn}</p>
          </div>
          
          <button 
            onClick={handleResetDemo}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 hover:border-brand-sky/40 hover:bg-white/5 transition text-xs font-semibold text-gray-400 hover:text-white cursor-pointer"
            title="Reset Demo to Initial State"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
        </div>

        <AnimatePresence mode="wait">
          {currentView === 'dashboard' ? (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 text-left"
            >
              {/* BOOK A SLOT (Apple Vibe, Large focus card) */}
              {!activeBooking ? (
                <div className="glass-card rounded-3xl p-8 sm:p-12 border border-brand-sky/20 bg-gradient-to-b from-brand-sky/5 via-transparent to-transparent text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-sky/10 rounded-full glow-point pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-brand-sky/10 border border-brand-sky/30 text-brand-sky flex items-center justify-center mb-6 animate-pulse">
                      <Calendar className="w-8 h-8" />
                    </div>

                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-2 tracking-tight">
                      BOOK A SLOT
                    </h2>
                    <p className="text-sm text-gray-300 mb-8 max-w-md">
                      Reserve your Innovation Lab Kit and book a slot to start skilling. Choose from available times on Monday or Tuesday.
                    </p>

                    <button
                      onClick={() => setCurrentView('booking-slots')}
                      className="px-8 py-4 sm:px-10 sm:py-5 rounded-2xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-extrabold text-sm sm:text-base shadow-2xl shadow-brand-sky/35 hover:shadow-brand-sky/50 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer flex items-center gap-2 group"
                    >
                      <Layers className="w-4 h-4 text-brand-navy" />
                      Book Slot
                      <ArrowRight className="w-4 h-4 text-brand-navy group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Booking status pipeline wrapper */}
              {activeBooking ? (
                <div className="space-y-8">
                  {/* Status header alert */}
                  <div className={`p-6 sm:p-8 rounded-3xl border ${
                    activeBooking.status === 'Completed'
                      ? 'border-emerald-500/25 bg-emerald-500/5'
                      : 'border-brand-sky/25 bg-brand-sky/5'
                  }`}>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <span className="text-[10px] font-mono text-gray-400">ACTIVE RESERVATION</span>
                        <h3 className="font-display font-extrabold text-lg text-white mt-1 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-brand-sky" />
                          {activeBooking.date} at {activeBooking.time}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1">
                          Equipment: <span className="text-brand-sky font-semibold">Electronics Lab Kit</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Status:</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase ${
                          activeBooking.status === 'Approved'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                            : activeBooking.status === 'Completed'
                              ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25'
                              : 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/25 animate-pulse'
                        }`}>
                          {activeBooking.status}
                        </span>
                      </div>
                    </div>

                    {/* Step Timeline Indicator */}
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 mb-2">
                        <span>WORKFLOW PROGRESS</span>
                        <span>{
                          activeBooking.status === 'Pending' ? 'Step 1/4' :
                          activeBooking.workStage === 'Approved' ? 'Step 2/4' :
                          activeBooking.workStage === 'BeforePhotoUploaded' || activeBooking.workStage === 'WorkInProgress' ? 'Step 3/4' :
                          'Step 4/4'
                        }</span>
                      </div>
                      
                      {/* Stepper bar */}
                      <div className="grid grid-cols-4 gap-2">
                        <div className={`h-1.5 rounded-full ${activeBooking.status ? 'bg-brand-sky' : 'bg-white/10'}`} />
                        <div className={`h-1.5 rounded-full ${activeBooking.status !== 'Pending' ? 'bg-brand-sky animate-pulse' : 'bg-white/10'}`} />
                        <div className={`h-1.5 rounded-full ${activeBooking.workStage === 'BeforePhotoUploaded' || activeBooking.workStage === 'WorkInProgress' || activeBooking.workStage === 'UploadAfterPhoto' || activeBooking.status === 'Completed' ? 'bg-brand-sky' : 'bg-white/10'}`} />
                        <div className={`h-1.5 rounded-full ${activeBooking.status === 'Completed' ? 'bg-brand-sky' : 'bg-white/10'}`} />
                      </div>

                      <div className="grid grid-cols-4 text-center text-[9px] font-mono text-gray-400 mt-2">
                        <span className={activeBooking.status === 'Pending' ? 'text-brand-sky font-bold' : 'text-gray-500'}>Submitted</span>
                        <span className={activeBooking.status === 'Approved' && activeBooking.workStage === 'Approved' ? 'text-brand-sky font-bold' : 'text-gray-500'}>Approved</span>
                        <span className={activeBooking.workStage === 'BeforePhotoUploaded' || activeBooking.workStage === 'WorkInProgress' ? 'text-brand-sky font-bold' : 'text-gray-500'}>Workspace Lab Check</span>
                        <span className={activeBooking.status === 'Completed' ? 'text-brand-sky font-bold' : 'text-gray-500'}>Completed</span>
                      </div>
                    </div>
                  </div>

                  {/* 1. STATE: Pending Approval */}
                  {activeBooking.status === 'Pending' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="glass-card rounded-3xl p-6 sm:p-8 border border-yellow-500/20 bg-yellow-500/5"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-yellow-500/15 rounded-xl text-yellow-400 shrink-0">
                          <Loader2 className="w-5 h-5 animate-spin" />
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-base text-white">✓ Booking Submitted</h4>
                          <p className="text-xs text-gray-400">Waiting for Alumni Coordinator authorization.</p>
                        </div>
                      </div>

                      <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                        To keep this demonstration fast and fluid, you can trigger a simulated admin review. This instantly grants access to the physically sponsored lab kit equipment.
                      </p>

                      <button
                        onClick={handleSimulateApproval}
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 active:scale-95 transition-all shadow-lg shadow-brand-sky/15 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 animate-spin" />
                        Simulate Approval
                      </button>
                    </motion.div>
                  )}

                  {/* 2. STATE: Approved - Upload Before Photo */}
                  {activeBooking.status === 'Approved' && activeBooking.workStage === 'Approved' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card rounded-3xl p-6 sm:p-8 border border-brand-sky/20"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-brand-sky/10 rounded-xl text-brand-sky shrink-0">
                          <Wrench className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-base text-white">Upload Before Photo</h4>
                          <p className="text-xs text-gray-400">Take a quick photo of your lab bench/workspace kit setup before starting work.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div className="border-2 border-dashed border-white/10 hover:border-brand-sky/30 rounded-2xl p-6 text-center transition bg-white/5 relative group">
                          {beforeFilePreview ? (
                            <div className="space-y-3">
                              <img 
                                src={beforeFilePreview} 
                                alt="Before Preview" 
                                className="max-h-40 mx-auto rounded-xl object-cover border border-white/15"
                              />
                              <button
                                onClick={() => setBeforeFilePreview(null)}
                                className="text-[10px] text-red-400 hover:underline"
                              >
                                Remove &amp; re-upload
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <Upload className="w-8 h-8 text-brand-sky/70 mb-1 mx-auto animate-bounce" />
                              <p className="text-xs text-white font-medium">Select photo or drag here</p>
                              <p className="text-[10px] text-gray-500">Supports PNG, JPG up to 5MB</p>
                              
                              <label className="inline-block mt-2 px-3 py-1.5 rounded-lg border border-white/15 hover:bg-white/5 text-[10px] text-white font-semibold cursor-pointer">
                                Choose File
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  onChange={handleBeforeFileChange}
                                  className="hidden" 
                                />
                              </label>
                            </div>
                          )}
                        </div>

                        <div className="space-y-4">
                          <p className="text-xs text-gray-400 leading-relaxed">
                            No camera or real file handy? Use our preset mock lab bench photo to proceed instantly with the presentation flow:
                          </p>
                          <button
                            onClick={loadMockBeforeImage}
                            className="w-full py-2.5 rounded-xl border border-brand-sky/20 hover:border-brand-sky text-brand-sky text-xs font-semibold hover:bg-brand-sky/5 transition cursor-pointer"
                          >
                            Use Preset Before Photo
                          </button>

                          <button
                            onClick={handleBeforeSubmit}
                            disabled={!beforeFilePreview || isUploading}
                            className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
                              beforeFilePreview 
                                ? 'bg-brand-sky text-brand-navy hover:opacity-95' 
                                : 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
                            }`}
                          >
                            {isUploading ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Submitting Checkpoint...
                              </>
                            ) : (
                              <>
                                <Check className="w-4 h-4" />
                                Submit Before Photo
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 3. STATE: Work Progress with Simple Progress bar */}
                  {activeBooking.status === 'Approved' && (activeBooking.workStage === 'BeforePhotoUploaded' || activeBooking.workStage === 'WorkInProgress') && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card rounded-3xl p-6 sm:p-8 border border-brand-sky/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-500/15 rounded-xl text-emerald-400 shrink-0">
                          <Check className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-base text-white">✓ Before Photo Uploaded</h4>
                          <p className="text-xs text-gray-400">Bench setup verified. Lab kit unlocked.</p>
                        </div>
                      </div>

                      <div className="border-t border-white/10 my-6 pt-6 text-left">
                        <div className="flex justify-between items-center mb-2">
                          <h5 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                            <Wrench className={`w-4 h-4 text-brand-sky ${isWorking ? 'animate-spin' : ''}`} />
                            Work In Progress
                          </h5>
                          <span className="text-xs font-mono font-bold text-brand-sky">{progressVal}%</span>
                        </div>

                        {/* Animated slider loader */}
                        <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden border border-white/5">
                          <div 
                            className="bg-gradient-to-r from-brand-sky to-brand-tech-blue h-full rounded-full transition-all duration-300"
                            style={{ width: `${progressVal}%` }}
                          />
                        </div>

                        <p className="text-xs text-gray-400 mt-4 leading-relaxed">
                          Assemble your circuit nodes, deploy the firmware, and align your sensor readings. Let the system log your simulated workspace hours.
                        </p>

                        <div className="mt-6">
                          {!isWorking && progressVal === 0 ? (
                            <button
                              onClick={handleStartWork}
                              className="px-6 py-3.5 rounded-xl bg-brand-sky text-brand-navy font-extrabold text-xs flex items-center gap-2 hover:opacity-95 cursor-pointer shadow-lg shadow-brand-sky/15"
                            >
                              <Play className="w-4 h-4 fill-brand-navy" />
                              Start Skilling Project Work
                            </button>
                          ) : isWorking ? (
                            <div className="text-xs text-brand-sky font-semibold font-mono flex items-center gap-1.5 animate-pulse">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Assembling components and checking logs...
                            </div>
                          ) : (
                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4" />
                              Hardware skilling milestone complete! Proceed to upload final photo.
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 4. STATE: Upload After Photo */}
                  {activeBooking.status === 'Approved' && activeBooking.workStage === 'UploadAfterPhoto' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card rounded-3xl p-6 sm:p-8 border border-brand-sky/20"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-brand-sky/10 rounded-xl text-brand-sky shrink-0">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-base text-white">Upload Final Photo</h4>
                          <p className="text-xs text-gray-400">Take a photo of your working prototype/circuit output to log project completion.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div className="border-2 border-dashed border-white/10 hover:border-brand-sky/30 rounded-2xl p-6 text-center transition bg-white/5 relative group">
                          {afterFilePreview ? (
                            <div className="space-y-3">
                              <img 
                                src={afterFilePreview} 
                                alt="After Preview" 
                                className="max-h-40 mx-auto rounded-xl object-cover border border-white/15"
                              />
                              <button
                                onClick={() => setAfterFilePreview(null)}
                                className="text-[10px] text-red-400 hover:underline"
                              >
                                Remove &amp; re-upload
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <Upload className="w-8 h-8 text-brand-sky/70 mb-1 mx-auto animate-bounce" />
                              <p className="text-xs text-white font-medium">Select photo or drag here</p>
                              <p className="text-[10px] text-gray-500">Supports PNG, JPG up to 5MB</p>
                              
                              <label className="inline-block mt-2 px-3 py-1.5 rounded-lg border border-white/15 hover:bg-white/5 text-[10px] text-white font-semibold cursor-pointer">
                                Choose File
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  onChange={handleAfterFileChange}
                                  className="hidden" 
                                />
                              </label>
                            </div>
                          )}
                        </div>

                        <div className="space-y-4">
                          <p className="text-xs text-gray-400 leading-relaxed">
                            No camera or physical kit finished? Use our preset completed lab prototype photo to wrap up your demonstration:
                          </p>
                          <button
                            onClick={loadMockAfterImage}
                            className="w-full py-2.5 rounded-xl border border-brand-sky/20 hover:border-brand-sky text-brand-sky text-xs font-semibold hover:bg-brand-sky/5 transition cursor-pointer"
                          >
                            Use Preset Completed Photo
                          </button>

                          <button
                            onClick={handleAfterSubmit}
                            disabled={!afterFilePreview || isUploading}
                            className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
                              afterFilePreview 
                                ? 'bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy hover:opacity-95 shadow-xl shadow-brand-sky/15' 
                                : 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
                            }`}
                          >
                            {isUploading ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Submitting Checkpoint...
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-4 h-4" />
                                Submit Finished Project
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 5. STATE: Completed / Graduation Success */}
                  {activeBooking.status === 'Completed' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="glass-card rounded-3xl p-8 sm:p-10 border border-emerald-500/30 bg-gradient-to-b from-emerald-500/5 to-transparent text-center relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-500/10 rounded-full glow-point pointer-events-none" />
                      
                      <div className="relative z-10">
                        <span className="text-5xl block animate-bounce mb-4">🎉</span>
                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-2">
                          Booking Completed
                        </h3>
                        <p className="text-xs text-gray-300 max-w-md mx-auto mb-8 leading-relaxed">
                          Thank you for utilizing the MCE Alumni Innovation Lab. Your physical workspace checkpoint uploads have been verified, and the graduation micro-credential is officially logged in your wallet.
                        </p>

                        {/* Split checkpoint photo verified thumbnails */}
                        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8 text-left">
                          <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center">
                            <span className="text-[9px] font-mono text-gray-400 block mb-2 uppercase">Before Photo ✓</span>
                            <img 
                              src={activeBooking.beforePhoto || "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=200"} 
                              className="w-full h-24 object-cover rounded-lg border border-white/10" 
                              alt="Before Checkpoint"
                            />
                          </div>
                          <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center">
                            <span className="text-[9px] font-mono text-gray-400 block mb-2 uppercase">After Photo ✓</span>
                            <img 
                              src={activeBooking.afterPhoto || "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=200"} 
                              className="w-full h-24 object-cover rounded-lg border border-white/10" 
                              alt="After Checkpoint"
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-xs text-emerald-400 font-bold font-mono">
                          <CheckCircle className="w-5 h-5 text-emerald-400" />
                          STATUS: COMPLETED &amp; ARCHIVED
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Recent Activity history list */}
                  <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5">
                    <h4 className="font-display font-bold text-sm text-white mb-4">Recent Activity</h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 text-xs">
                        <div className="p-1 rounded bg-brand-sky/10 text-brand-sky mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">Slot request registered</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Assigned to Electronics Lab Kit</p>
                        </div>
                      </div>
                      
                      {activeBooking.status !== 'Pending' && (
                        <div className="flex items-start gap-3 text-xs">
                          <div className="p-1 rounded bg-brand-sky/10 text-brand-sky mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="font-semibold text-white">Booking Approved</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">Alumni coordination review completed</p>
                          </div>
                        </div>
                      )}

                      {activeBooking.beforePhoto && (
                        <div className="flex items-start gap-3 text-xs">
                          <div className="p-1 rounded bg-brand-sky/10 text-brand-sky mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="font-semibold text-white">Workspace Check-In upload verified</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">Before photo check passed</p>
                          </div>
                        </div>
                      )}

                      {activeBooking.status === 'Completed' && (
                        <div className="flex items-start gap-3 text-xs">
                          <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="font-semibold text-white">Graduation micro-credential unlocked</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">Portfolio officially archived</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* No active booking placeholder */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-card rounded-2xl p-6 border border-white/5 text-left">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">RESERVATIONS</span>
                    <h3 className="font-display font-bold text-sm text-white mb-2">Booking Status</h3>
                    <p className="text-xs text-gray-400">No Active Booking</p>
                  </div>
                  <div className="glass-card rounded-2xl p-6 border border-white/5 text-left">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">RECORDS</span>
                    <h3 className="font-display font-bold text-sm text-white mb-2">Recent Activity</h3>
                    <p className="text-xs text-gray-400">No uploads yet.</p>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            /* BOOKING TIME SLOTS CALENDAR PAGE */
            <motion.div
              key="booking-slots-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 text-left"
            >
              <div>
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/25 text-xs text-gray-400 hover:text-white transition mb-6 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Dashboard
                </button>

                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Choose Available Slot
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Select an available blue slot on Monday or Tuesday to request equipment allocation.
                </p>
              </div>

              {/* Status color code key legends */}
              <div className="flex gap-4 text-[10px] font-mono border-y border-white/10 py-3">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-brand-sky/15 border border-brand-sky/40 rounded-full" /> 
                  Available (Blue)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-red-500/15 border border-red-500/40 rounded-full" /> 
                  Booked (Red)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-slate-800/40 border border-slate-700 rounded-full" /> 
                  Past (Grey)
                </span>
              </div>

              {/* Slots columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Monday Slots */}
                <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
                  <h3 className="font-display font-bold text-base text-white border-b border-white/10 pb-2">
                    Monday
                  </h3>
                  <div className="space-y-2.5">
                    {mondaySlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => handleSlotClick('Monday', slot)}
                        className={`w-full p-4 rounded-xl border text-xs font-mono font-medium flex justify-between items-center transition cursor-pointer ${
                          slot.status === 'Available'
                            ? 'bg-brand-sky/10 border-brand-sky/30 text-brand-sky hover:bg-brand-sky/20 hover:scale-[1.01]'
                            : slot.status === 'Booked'
                              ? 'bg-red-500/10 border-red-500/35 text-red-400 cursor-not-allowed opacity-80'
                              : 'bg-slate-800/10 border-white/5 text-slate-500 cursor-not-allowed opacity-60'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 opacity-60" />
                          {slot.time}
                        </span>
                        <span>
                          {slot.status === 'Available' ? '✅ Available' : slot.status === 'Booked' ? '❌ Booked' : 'Past'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tuesday Slots */}
                <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
                  <h3 className="font-display font-bold text-base text-white border-b border-white/10 pb-2">
                    Tuesday
                  </h3>
                  <div className="space-y-2.5">
                    {tuesdaySlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => handleSlotClick('Tuesday', slot)}
                        className={`w-full p-4 rounded-xl border text-xs font-mono font-medium flex justify-between items-center transition cursor-pointer ${
                          slot.status === 'Available'
                            ? 'bg-brand-sky/10 border-brand-sky/30 text-brand-sky hover:bg-brand-sky/20 hover:scale-[1.01]'
                            : slot.status === 'Booked'
                              ? 'bg-red-500/10 border-red-500/35 text-red-400 cursor-not-allowed opacity-80'
                              : 'bg-slate-800/10 border-white/5 text-slate-500 cursor-not-allowed opacity-60'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 opacity-60" />
                          {slot.time}
                        </span>
                        <span>
                          {slot.status === 'Available' ? '✅ Available' : slot.status === 'Booked' ? '❌ Booked' : 'Past'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Confirm Booking Modal */}
              <AnimatePresence>
                {selectedSlot && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-brand-navy/80 backdrop-blur-md" onClick={() => setSelectedSlot(null)} />
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="relative max-w-sm w-full rounded-3xl border border-white/10 bg-[#0f172a] text-white shadow-2xl p-6 sm:p-8 z-10"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <span className="text-[10px] font-mono text-brand-sky uppercase tracking-widest font-bold">Lock Slot Reservation</span>
                          <h4 className="font-display font-extrabold text-xl text-white mt-1">Confirm Booking</h4>
                        </div>
                        <button onClick={() => setSelectedSlot(null)} className="text-gray-400 hover:text-white font-semibold cursor-pointer">✕</button>
                      </div>

                      <form onSubmit={handleConfirmBooking} className="space-y-4">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 space-y-2">
                          <div className="flex justify-between">
                            <span>Date:</span>
                            <span className="font-mono text-white font-bold">{selectedSlot.day}</span>
                          </div>
                          <div className="flex justify-between border-t border-white/5 pt-2">
                            <span>Time:</span>
                            <span className="font-mono text-white font-bold">{selectedSlot.time}</span>
                          </div>
                          <div className="flex justify-between border-t border-white/5 pt-2">
                            <span>Kit:</span>
                            <span className="font-mono text-brand-sky font-bold">Electronics Lab Kit</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Describe Project Scope</label>
                          <textarea
                            required
                            rows={3}
                            value={bookingReason}
                            onChange={(e) => setBookingReason(e.target.value)}
                            placeholder="Briefly state your hardware circuit goals..."
                            className="w-full px-3 py-2.5 rounded-xl outline-none border bg-white/5 border-white/10 focus:border-brand-sky text-xs text-white resize-none"
                          />
                        </div>

                        <div className="pt-4 flex gap-3">
                          <button
                            type="submit"
                            className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-brand-sky to-brand-tech-blue text-brand-navy font-bold text-xs hover:opacity-95 cursor-pointer shadow-lg shadow-brand-sky/15"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedSlot(null)}
                            className="px-4 py-3.5 rounded-xl border border-white/10 text-xs font-semibold text-gray-400 hover:text-white cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
