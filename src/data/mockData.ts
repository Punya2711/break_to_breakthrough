/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track, Resource, MoM, Recording, Update, FAQ } from '../types';

export const TRACKS: Track[] = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'Master modern full stack architecture. From cloud databases to dynamic user interfaces, learn the patterns used by teams at Vercel, Stripe, and Linear.',
    skills: [
      'React & Next.js Architecture',
      'API Design & Serverless Functions',
      'PostgreSQL, Prisma, & Database Design',
      'Tailwind CSS & Design Systems'
    ],
    outcomes: [
      'Build and deploy three enterprise-level full-stack applications.',
      'Understand CI/CD, caching strategies, and performance optimization.',
      'Design robust security protocols and standard OAuth flows.'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind', 'Vercel', 'Prisma'],
    duration: '12 Weeks',
    mentorCount: 4,
    progress: 75,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'iot',
    title: 'IoT & Electronics',
    description: 'Bridge the gap between physical hardware and cloud computation. Interface sensors, program microcontrollers, and stream real-time data to interactive dashboards.',
    skills: [
      'Firmware Development (C++)',
      'Sensor & Actuator Calibration',
      'MQTT, HTTP & IoT Protocols',
      'Real-time Data Streaming'
    ],
    outcomes: [
      'Construct a complete Smart Home environmental telemetry system.',
      'Deploy real-time dashboards to visual monitoring platforms.',
      'Implement power-saving modes on edge microcontrollers.'
    ],
    technologies: ['ESP32', 'Arduino', 'Raspberry Pi', 'C++', 'MQTT', 'InfluxDB', 'Grafana'],
    duration: '10 Weeks',
    mentorCount: 3,
    progress: 40,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description: 'Design, program, and build intelligent mechanical systems. Delve into autonomous navigation, kinematics, motor control, and robotic middleware.',
    skills: [
      'Robot Kinematics & Mechanics',
      'ROS2 (Robot Operating System)',
      'Computer Vision & Object Tracking',
      'PID Feedback Loops'
    ],
    outcomes: [
      'Program an autonomous mobile robot for obstacle avoidance.',
      'Design custom chassis layouts using advanced CAD principles.',
      'Implement 2D LiDAR mapping and localization algorithms.'
    ],
    technologies: ['ROS2', 'Python', 'LiDAR', 'OpenCV', 'CAD', 'Micro-ROS', 'STM32'],
    duration: '14 Weeks',
    mentorCount: 5,
    progress: 15,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800'
  }
];

export const RESOURCES: Resource[] = [
  {
    id: 'res-1',
    title: 'MEAN Stack Foundation',
    category: 'Full Stack',
    description: 'Deep dive into MongoDB, Express, Angular, and Node.js with scalable boilerplate and database models.',
    type: 'Guide',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-mean',
    previewImg: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-2',
    title: 'Project Starter Kit',
    category: 'Full Stack',
    description: 'Pre-configured Vite + React template complete with Tailwind, ESLint, routing, and responsive layouts.',
    type: 'Starter Kit',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-starter',
    previewImg: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-3',
    title: 'IoT Fundamentals Handbook',
    category: 'IoT',
    description: 'Comprehensive guide covering ESP32 architecture, analog-to-digital conversions, and serial protocols.',
    type: 'PDF',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-iot',
    previewImg: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-4',
    title: 'Smart Farming Pack',
    category: 'IoT',
    description: 'Schematics, code, and bills of materials for setting up automated moisture sensors and drip irrigation.',
    type: 'Starter Kit',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-farming',
    previewImg: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-5',
    title: 'Robotics Build Log',
    category: 'Robotics',
    description: 'Detailed logs and CAD file references for building a differential-drive robot with ROS2 controls.',
    type: 'PDF',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-robotics',
    previewImg: 'https://images.unsplash.com/photo-1531746790731-6c087fecd793?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-6',
    title: 'Design Thinking Notes',
    category: 'Common',
    description: 'A structural workbook detailing how to identify local challenges, map users, and brainstorm innovative solutions.',
    type: 'Guide',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-design',
    previewImg: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'res-7',
    title: 'Submission Rubric',
    category: 'Common',
    description: 'Evaluation criteria covering code quality, hardware stability, social impact, and presentation delivery.',
    type: 'PDF',
    driveLink: 'https://drive.google.com/drive/folders/mce-skillbridge-rubric',
    previewImg: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=400'
  }
];

export const MOMS: MoM[] = [
  {
    id: 'mom-1',
    date: '26 May 2026',
    agenda: 'SkillBridge Launch & Platform Architecture Review',
    summary: 'The inaugural board alignment for the Summer Skilling block. Defined the core operational pipeline, identified program pillars, and locked in the student onboarding guidelines.',
    decisions: [
      'Approved full curriculum plans for Full Stack, IoT, and Robotics tracks.',
      'Allocated budget for physical kits (ESP32, sensors, mechanical chassis).',
      'Scheduled weekly reviews for student checkpoint logs.'
    ],
    driveLink: 'https://drive.google.com/file/d/mce-mom-26may'
  },
  {
    id: 'mom-2',
    date: '10 June 2026',
    agenda: 'Mentor Allocation & Lab Synchronization',
    summary: 'Focused on student mentorship mapping and lab operational setups. Discussed equipment procurement and local lab accessibility schedules.',
    decisions: [
      'Assigned 12 distinct industry alumni mentors across all active tracks.',
      'Established the booking calendar rules with local lab leads.',
      'Approved "Before Photo" and "After Photo" project verification logs.'
    ],
    driveLink: 'https://drive.google.com/file/d/mce-mom-10june'
  },
  {
    id: 'mom-3',
    date: '24 June 2026',
    agenda: 'Mid-Cohort Progress Audit & SDG Integration',
    summary: 'Evaluated early dashboard data showing 84 onboarded students. Reviewed early prototypes and aligned team efforts to specific United Nations Sustainable Development Goals.',
    decisions: [
      'Mandated that all final project entries align with at least one SDG target.',
      'Established an early dashboard alert for lagging students.',
      'Agreed to award premium completion certificates signed by the Alumni Council.'
    ],
    driveLink: 'https://drive.google.com/file/d/mce-mom-24june'
  }
];

export const RECORDINGS: Recording[] = [
  {
    id: 'rec-1',
    title: 'Modern API Design & Serverless Next.js Functions',
    duration: '1h 14m',
    date: 'June 18, 2026',
    track: 'Full Stack',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder embed
    thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rec-2',
    title: 'ESP32 Interfacing: ADC, DAC, & MQTT Communication Protocols',
    duration: '1h 05m',
    date: 'June 21, 2026',
    track: 'IoT',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rec-3',
    title: 'ROS2 Node Development: Publishers, Subscribers, & Services',
    duration: '1h 32m',
    date: 'June 25, 2026',
    track: 'Robotics',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1546776310-eef45dd6d63c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rec-4',
    title: 'Design Thinking & Scoping Meaningful Societal Solutions',
    duration: '52m',
    date: 'June 12, 2026',
    track: 'General',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=600'
  }
];

export const UPDATES: Update[] = [
  {
    id: 'upd-1',
    title: '84 students onboarded',
    content: 'All shortlisted candidates are mapped to active workspace credentials and local mentor logs.',
    badge: 'Live Onboarding',
    date: 'Just now',
    type: 'success'
  },
  {
    id: 'upd-2',
    title: 'Mentor Checkpoint Alpha Scheduled',
    content: 'Review meetings for progress checks set for this Saturday. Prepare your physical kit logs.',
    badge: 'Academics',
    date: '2 hours ago',
    type: 'info'
  },
  {
    id: 'upd-3',
    title: 'New IoT Smart Agriculture Kit Uploaded',
    content: 'Schematics and basic MQTT firmware codes are now live under Resources.',
    badge: 'Resources',
    date: '1 day ago',
    type: 'success'
  },
  {
    id: 'upd-4',
    title: 'Upcoming Pitch Workshop',
    content: 'Special lecture on "Formulating social enterprise plans for SDG metrics" next Wednesday.',
    badge: 'Workshop',
    date: '3 days ago',
    type: 'warning'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'What is the MCE Alumni SkillBridge Initiative?',
    answer: 'It is a collaborative initiative where distinguished alumni of Malnad College of Engineering (MCE) mentor active students during semester breaks, teaching them practical technologies and guiding them to deploy real projects solving critical social issues.'
  },
  {
    id: 'faq-2',
    question: 'Who can register for this program?',
    answer: 'Any active student from any branch of Malnad College of Engineering who is motivated to build hands-on skills in Full Stack, IoT, or Robotics can apply.'
  },
  {
    id: 'faq-3',
    question: 'How does the hardware kit booking calendar work?',
    answer: 'Registered students can book specialized hardware kit slots directly via our Booking Dashboard. Once authorized by the Admin, students can collect the kits from the lab, upload "Before Photos" of their workspace, build their projects, and upload "After Photos" to earn verified SkillBridge micro-credentials and certificates.'
  },
  {
    id: 'faq-4',
    question: 'Is there an evaluation or certificate of completion?',
    answer: 'Yes! Projects are graded against our official Evaluation Rubric. Upon completion, verified certificates are issued by the MCE Alumni Council, along with unique achievement badges displayed directly on student profiles.'
  },
  {
    id: 'faq-5',
    question: 'How are the project ideas connected to sustainable development?',
    answer: 'In alignment with modern corporate ESG targets, all student teams are mentored to align their hardware or software solutions to one of the 17 UN Sustainable Development Goals (SDGs), ensuring local relevance and global impact.'
  }
];
