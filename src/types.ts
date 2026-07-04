/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  name: string;
  usn: string;
  track: string;
  progress: number;
  profilePhoto: string;
  badges: string[];
  certificates: string[];
  bookings: Booking[];
}

export interface Booking {
  id: string;
  date: string;
  time: string;
  reason: string;
  kitRequired: boolean;
  status: 'Pending' | 'Approved' | 'Completed' | 'Rejected';
  beforePhoto?: string;
  afterPhoto?: string;
  workStage: WorkStage;
}

export type WorkStage = 
  | 'Booked'
  | 'Approved'
  | 'BeforePhotoUploaded'
  | 'KitCollected'
  | 'WorkInProgress'
  | 'UploadAfterPhoto'
  | 'Completed';

export interface Resource {
  id: string;
  title: string;
  category: 'Full Stack' | 'IoT' | 'Robotics' | 'Common';
  description: string;
  type: 'PDF' | 'Drive' | 'Starter Kit' | 'Guide';
  driveLink: string;
  pdfUrl?: string;
  previewImg: string;
}

export interface Track {
  id: string;
  title: string;
  description: string;
  skills: string[];
  outcomes: string[];
  technologies: string[];
  duration: string;
  mentorCount: number;
  progress: number;
  image: string;
}

export interface MoM {
  id: string;
  date: string;
  agenda: string;
  summary: string;
  decisions: string[];
  driveLink: string;
}

export interface Recording {
  id: string;
  title: string;
  duration: string;
  date: string;
  track: 'Full Stack' | 'IoT' | 'Robotics' | 'General';
  videoUrl: string;
  thumbnail: string;
}

export interface Update {
  id: string;
  title: string;
  content: string;
  badge: string;
  date: string;
  type: 'success' | 'warning' | 'info' | 'critical';
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
