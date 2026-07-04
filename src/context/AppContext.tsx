/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student, Booking, WorkStage, Update } from '../types';
import { UPDATES } from '../data/mockData';
import confetti from 'canvas-confetti';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  currentUser: Student | null;
  login: (name: string, usn: string) => void;
  logout: () => void;
  bookings: Booking[];
  addBooking: (date: string, time: string, reason: string, kitRequired: boolean) => void;
  simulateAdminApproval: (id: string) => void;
  uploadPhoto: (bookingId: string, type: 'before' | 'after', photoUrl: string) => void;
  updateWorkStage: (bookingId: string, stage: WorkStage) => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  notifications: Update[];
  addNotification: (title: string, content: string, type: Update['type']) => void;
  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isCommandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notifications, setNotifications] = useState<Update[]>(UPDATES);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Synchronize CSS class for theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.style.backgroundColor = '#030712';
      document.body.style.color = '#F3F4F6';
    } else {
      root.classList.remove('dark');
      document.body.style.backgroundColor = '#F8FAFC';
      document.body.style.color = '#0F172A';
    }
  }, [theme]);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('skillbridge_user');
    const savedBookings = localStorage.getItem('skillbridge_bookings');
    
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      // Pre-load default student as requested in "DUMMY DATA":
      // Student: Punya S, USN: 4MC23CS001, Track: Full Stack Development, Booking: 12 July 2 PM, Status: Approved
      const defaultUser: Student = {
        name: 'Punya S',
        usn: '4MC23CS001',
        track: 'Full Stack Development',
        progress: 75,
        profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        badges: ['SDG Champ', 'Full Stack Scout', 'Design Prodigy'],
        certificates: ['MEAN Stack Foundation Certificate'],
        bookings: []
      };
      
      const defaultBooking: Booking = {
        id: 'book-default',
        date: '2026-07-12',
        time: '14:00',
        reason: 'Building serverless Next.js prototype with hardware synchronization logs.',
        kitRequired: true,
        status: 'Approved',
        workStage: 'Approved'
      };

      setCurrentUser(defaultUser);
      setBookings([defaultBooking]);
      localStorage.setItem('skillbridge_user', JSON.stringify(defaultUser));
      localStorage.setItem('skillbridge_bookings', JSON.stringify([defaultBooking]));
    }

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // Save updates to localStorage
  const saveUserData = (user: Student | null, currentBookings: Booking[]) => {
    if (user) {
      localStorage.setItem('skillbridge_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('skillbridge_user');
    }
    localStorage.setItem('skillbridge_bookings', JSON.stringify(currentBookings));
  };

  // Toast System
  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth Operations
  const login = (name: string, usn: string) => {
    const freshUser: Student = {
      name,
      usn,
      track: 'Full Stack Development',
      progress: 0,
      profilePhoto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      badges: ['New Joiner'],
      certificates: [],
      bookings: []
    };
    setCurrentUser(freshUser);
    setBookings([]);
    saveUserData(freshUser, []);
    showToast(`Welcome back, ${name}! Dashboard initialized.`, 'success');
    addNotification('Profile Initialized', `${name} joined the skilling workspace successfully.`, 'info');
  };

  const logout = () => {
    setCurrentUser(null);
    setBookings([]);
    localStorage.removeItem('skillbridge_user');
    localStorage.removeItem('skillbridge_bookings');
    showToast('Logged out of SkillBridge session.', 'info');
  };

  // Bookings Operations
  const addBooking = (date: string, time: string, reason: string, kitRequired: boolean) => {
    const newBooking: Booking = {
      id: `book-${Math.random().toString(36).substring(2, 9)}`,
      date,
      time,
      reason,
      kitRequired,
      status: 'Pending',
      workStage: 'Booked'
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    saveUserData(currentUser, updated);
    showToast('Booking request sent to Alumni Admins.', 'info');
    addNotification('New Booking Request', `Slot request for ${date} at ${time} is pending approval.`, 'info');
  };

  const simulateAdminApproval = (id: string) => {
    const updated = bookings.map((b) => {
      if (b.id === id) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#38BDF8', '#0284C7', '#FFFFFF']
        });
        showToast('Booking Approved by Alumni Admin!', 'success');
        addNotification('Booking Approved', `Your request for ${b.date} has been approved.`, 'success');
        return { ...b, status: 'Approved' as const, workStage: 'Approved' as WorkStage };
      }
      return b;
    });
    setBookings(updated);
    saveUserData(currentUser, updated);
  };

  const uploadPhoto = (bookingId: string, type: 'before' | 'after', photoUrl: string) => {
    const updated = bookings.map((b) => {
      if (b.id === bookingId) {
        if (type === 'before') {
          showToast('Before-photo uploaded successfully!', 'success');
          addNotification('Before Photo Added', 'Verification checkpoint updated. Kit collection unlocked.', 'success');
          return { 
            ...b, 
            beforePhoto: photoUrl, 
            workStage: 'BeforePhotoUploaded' as WorkStage 
          };
        } else {
          // Trigger confetti upon completion
          confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.5 },
            colors: ['#38BDF8', '#E0F2FE', '#0284C7']
          });
          
          showToast('Project completed! Certificate ready.', 'success');
          addNotification('Workspace Milestone Reached', 'After photo verified. Project officially archived.', 'success');
          
          // Add completion certificate and badges if not already present
          if (currentUser && !currentUser.certificates.includes('Alumni SkillBridge Mastery Badge')) {
            const updatedUser = {
              ...currentUser,
              progress: 100,
              badges: [...currentUser.badges, 'Alumni Champion', 'Lab Master'],
              certificates: [...currentUser.certificates, `${currentUser.track} Graduation Certificate`]
            };
            setCurrentUser(updatedUser);
            localStorage.setItem('skillbridge_user', JSON.stringify(updatedUser));
          }

          return { 
            ...b, 
            afterPhoto: photoUrl, 
            status: 'Completed' as const,
            workStage: 'Completed' as WorkStage 
          };
        }
      }
      return b;
    });
    setBookings(updated);
    saveUserData(currentUser, updated);
  };

  const updateWorkStage = (bookingId: string, stage: WorkStage) => {
    const updated = bookings.map((b) => {
      if (b.id === bookingId) {
        let msg = '';
        if (stage === 'KitCollected') msg = 'Kit collected. Workspace is active!';
        if (stage === 'WorkInProgress') msg = 'Work is in progress. Keep building!';
        if (stage === 'UploadAfterPhoto') msg = 'Ready for post-work snapshot!';
        showToast(msg, 'info');
        return { ...b, workStage: stage };
      }
      return b;
    });
    setBookings(updated);
    saveUserData(currentUser, updated);
  };

  // Notification Operations
  const addNotification = (title: string, content: string, type: Update['type']) => {
    const newNotif: Update = {
      id: `upd-${Date.now()}`,
      title,
      content,
      badge: 'System Alert',
      date: 'Just now',
      type
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentUser,
        login,
        logout,
        bookings,
        addBooking,
        simulateAdminApproval,
        uploadPhoto,
        updateWorkStage,
        isCommandPaletteOpen,
        setCommandPaletteOpen,
        notifications,
        addNotification,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
