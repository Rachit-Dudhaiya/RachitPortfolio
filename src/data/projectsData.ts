import { Project } from '../types';

export interface ProjectSpreadData extends Project {
  spreadNumber: string; // e.g. "01 / 05"
  stampedDate: string;  // e.g. "14 APR 2024"
  category: string;
  processNotes: {
    text: string;
    arrowDirection?: 'up-right' | 'down-right' | 'left';
    target: string;
  }[];
  technicalNote?: string;
  highlightPhrase: string;
}

export const projectsData: ProjectSpreadData[] = [
  {
    slug: 'a2z-properties',
    year: '2024',
    spreadNumber: '01 / 05',
    stampedDate: '14 APR 2024',
    title: 'A2Z Properties',
    category: 'Real Estate Website',
    oneLiner: 'Real estate discovery website designed to showcase residential and commercial properties with property information and booking functionality.',
    role: 'Full-Stack Developer',
    team: 'Independent Project',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Cloudinary', 'Vercel'],
    highlightPhrase: 'Instant property filtering & direct site visit scheduling',
    problem: [
      'Property seekers faced cluttered classifieds, slow search interfaces, and missing verified photos when trying to find residential and commercial spaces in Gujarat.',
      'Property buyers needed a frictionless way to explore listings, view floor plans, and directly book site visits without agency sign-up barriers.'
    ],
    decisions: [
      {
        decision: 'Engineered fast client-side filtering for budget, property type, and bedrooms.',
        reason: 'Allows buyers to narrow down hundreds of listings in under 50ms with zero layout shifts.'
      },
      {
        decision: 'Connected Firebase real-time database with Cloudinary media optimization.',
        reason: 'Delivers high-resolution property photography efficiently across low-bandwidth mobile connections.'
      },
      {
        decision: 'Implemented direct site-visit booking and inquiry dispatch.',
        reason: 'Connects verified buyers directly to property owners with instantaneous notification.'
      }
    ],
    processNotes: [
      { text: 'instant filter narrows listings <50ms', arrowDirection: 'down-right', target: 'filter' },
      { text: 'cloudinary image pipeline cuts load 60%', arrowDirection: 'up-right', target: 'media' },
      { text: 'direct site visit booking dispatch', arrowDirection: 'left', target: 'booking' }
    ],
    technicalNote: 'Firestore indices configured for compound location + pricing filters',
    outcome: 'Live in production at atozproperties.co.in, providing a fast, ad-free real estate discovery platform.',
    retrospective: [
      'I should implement automated image compression pipelines on upload to minimize mobile data usage for high-res property photos.',
      'Adding localized Gujarati audio or text translation would make the platform even more accessible for elderly property owners.'
    ],
    liveUrl: 'https://www.atozproperties.co.in/',
    githubUrl: 'https://github.com/Rachit-Dudhaiya/A2Zproperties',
    image: '/assets/projects/a2z-properties.png',
    imageCaption: 'A to z Properties live portal showing real residential & commercial listings with instant search & filter.',
    completion: 100,
    performance: {
      badge: '< 50ms Filtering · 60% Smaller Media',
      summary: 'Engineered for fast property discovery over mobile networks with zero layout shift.',
      highlights: [
        'Client-side price, location, and BHK filtering executes in under 50ms.',
        'Cloudinary auto-format and responsive image delivery cuts media payload by ~60%.',
        'Compound Firestore indexes eliminate full-collection scans on multi-filter queries.'
      ]
    },
    security: {
      badge: 'Firestore Rules · HTTPS/TLS',
      summary: 'Strict database access boundaries and sanitized inquiry pipelines protect user submissions.',
      highlights: [
        'Firebase Security Rules restrict write operations and validate inquiry payloads.',
        'Environment-scoped API configuration with HTTPS/TLS transport across Vercel edge.',
        'Input validation on site-visit booking forms prevents malformed or spam submissions.'
      ]
    }
  },
  {
    slug: 'attendx',
    year: '2024',
    spreadNumber: '02 / 05',
    stampedDate: '18 MAY 2024',
    title: 'AttendX',
    category: 'Flutter Application',
    oneLiner: 'College attendance application with role-based access, attendance tracking, dashboards, and automated PDF attendance reports.',
    role: 'Mobile Developer',
    team: 'Lead Developer',
    stack: ['Flutter', 'Firebase', 'Dart'],
    highlightPhrase: 'Role-based access & automated PDF attendance report generation',
    problem: [
      'Traditional roll-call paper registers were cumbersome, easy to lose, and caused administrative delays in compiling monthly student attendance percentages.',
      'College faculty and students needed a dedicated mobile tool with role-based permissions to log attendance during lectures and export verified reports.'
    ],
    decisions: [
      {
        decision: 'Engineered cross-platform mobile architecture with Flutter and Dart.',
        reason: 'Ensures 60fps smooth touch interaction and identical UI performance across Android and iOS.'
      },
      {
        decision: 'Integrated Firebase Authentication and Cloud Firestore for real-time roll sync.',
        reason: 'Faculty can record attendance in seconds with automatic cloud backup.'
      },
      {
        decision: 'Built an in-app PDF reporting engine using Flutter pdf & printing packages.',
        reason: 'Generates institutional-grade printable attendance sheets directly from the mobile app.'
      }
    ],
    processNotes: [
      { text: 'role-based views for faculty & students', arrowDirection: 'down-right', target: 'roles' },
      { text: 'firebase cloud sync under 200ms', arrowDirection: 'up-right', target: 'cloud' },
      { text: 'instant printable PDF attendance export', arrowDirection: 'left', target: 'pdf' }
    ],
    technicalNote: 'Dart state management with Provider maintaining reactive lecture rosters',
    outcome: 'Streamlined classroom attendance logging and eliminated manual paper record tabulation.',
    retrospective: [
      'I plan to add offline local caching for campus zones with intermittent cellular coverage.',
      'Adding biometric fingerprint check-in could further prevent proxy attendance.'
    ],
    liveUrl: 'https://attendx.ripaldesign.studio/#/landing',
    githubUrl: 'https://github.com/YashVinchhi/attendence_flutter',
    image: '/assets/projects/attendx-hero.png',
    imageCaption: 'AttendX modern attendance tracking platform with real-time insights and automated institutional reporting.',
    completion: 95,
    performance: {
      badge: '60fps Native · < 200ms Sync',
      summary: 'Smooth Flutter rendering and fast cloud synchronization tailored for classroom roll-calls.',
      highlights: [
        'Native ARM-compiled Dart UI maintains 60fps list scrolling across large student rosters.',
        'Realtime Cloud Firestore listeners sync lecture attendance in under 200ms.',
        'On-device PDF report builder exports monthly summaries without server round-trips.'
      ]
    },
    security: {
      badge: 'Firebase Auth · Role-Based Access',
      summary: 'Role-gated views separate administrative, faculty, and student permissions cleanly.',
      highlights: [
        'Firebase Authentication secures session tokens across Android and iOS clients.',
        'Role-based Firestore rules ensure only authorized faculty can mark or edit attendance.',
        'Audit timestamps record every attendance modification for institutional integrity.'
      ]
    }
  },
  {
    slug: 'panarait',
    year: '2024',
    spreadNumber: '03 / 05',
    stampedDate: '22 JUN 2024',
    title: 'Panarait',
    category: 'Web Application',
    oneLiner: 'Modern web application built with React and Firebase delivering smooth navigation and interactive e-commerce components.',
    role: 'Frontend Developer',
    team: 'Frontend Lead',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    highlightPhrase: 'Seamless shopping flow with zero layout shift',
    problem: [
      'Digital storefronts frequently suffer from sluggish catalog rendering, jittery transitions, and layout shifts when switching categories.',
      'The client required an ultra-clean web interface with responsive product grids, intuitive filtering, and rapid page transitions.'
    ],
    decisions: [
      {
        decision: 'Engineered reusable modular components with optimistic cart updates.',
        reason: 'Gives shoppers immediate feedback when items are selected or quantities are adjusted.'
      },
      {
        decision: 'Deployed edge-cached static builds with Vercel global CDN.',
        reason: 'Delivers sub-second initial content loads across all major cities with 99+ Lighthouse scores.'
      },
      {
        decision: 'Implemented tactile hover states and fluid responsive navigation.',
        reason: 'Ensures touch targets and product grids adapt seamlessly between mobile phones and widescreen monitors.'
      }
    ],
    processNotes: [
      { text: 'optimistic cart state updates', arrowDirection: 'down-right', target: 'cart' },
      { text: 'sub-second edge delivery on vercel', arrowDirection: 'up-right', target: 'vercel' },
      { text: 'accessible high-contrast buttons', arrowDirection: 'left', target: 'buttons' }
    ],
    technicalNote: 'Vercel edge network routing with zero third-party tracking bloat',
    outcome: 'Deployed live on Vercel at panarait.vercel.app, delivering a fast, responsive e-commerce experience.',
    retrospective: [
      'I should integrate automated visual regression testing in GitHub Actions to catch CSS layout edge cases early.',
      'Adding keyboard quick-search shortcuts would make navigating the product catalog even faster for desktop shoppers.'
    ],
    liveUrl: 'https://panarait.vercel.app',
    githubUrl: 'https://github.com/Rachit-Dudhaiya/panarait',
    image: '/assets/projects/panarait.png',
    imageCaption: 'Panara live storefront client interface featuring responsive product cards and fluid shopping navigation.',
    completion: 100,
    performance: {
      badge: '99+ Lighthouse · Edge CDN',
      summary: 'Edge-cached React storefront with optimistic UI state and sub-second page loads.',
      highlights: [
        'Optimistic cart state updates deliver instant feedback with zero blocking loaders.',
        'Deployed on Vercel Global Edge CDN with zero third-party tracking script bloat.',
        'Fixed aspect-ratio media containers prevent cumulative layout shift (CLS).'
      ]
    },
    security: {
      badge: 'Strict TypeScript · Firebase Rules',
      summary: 'Type-safe frontend contracts paired with locked-down backend rules.',
      highlights: [
        'End-to-end TypeScript typing eliminates unsafe runtime payload mutations.',
        'Firebase security policies protect catalog data and user actions from unauthorized writes.',
        'HTTPS-only delivery with strict referrer and content policies on Vercel.'
      ]
    }
  },
  {
    slug: 'school-management',
    year: '2024',
    spreadNumber: '04 / 05',
    stampedDate: '08 SEP 2024',
    title: 'School Management System (SLMS)',
    category: 'Flutter Mobile App',
    oneLiner: 'Cross-platform Flutter & Firebase school ERP application for student admissions, faculty management, fee receipts, and real-time Firestore sync.',
    role: 'Flutter Developer',
    team: 'Solo Developer',
    stack: ['Flutter', 'Firebase', 'Dart'],
    highlightPhrase: 'Real-time Cloud Firestore school ERP with role-based access',
    problem: [
      'Educational institutions often rely on fragmented paper registers or disconnected spreadsheets that make tracking student enrollment, fees, and faculty rosters slow and error-prone.',
      'School administrators needed a unified Flutter & Firebase application to manage students, teachers, standards, fee receipts, and notices in real time.'
    ],
    decisions: [
      {
        decision: 'Built a unified Flutter & Dart interface for Android, web, and tablet administration.',
        reason: 'Delivers consistent 60fps UI performance across classrooms and administrative desks from a single codebase.'
      },
      {
        decision: 'Connected Firebase Cloud Firestore and Firebase Authentication for instant ERP sync.',
        reason: 'Syncs student directories, standards, fee receipts, and notice boards across devices in real time.'
      },
      {
        decision: 'Implemented modular administrative dashboards with PDF fee receipt export.',
        reason: 'Streamlines daily school operations from admission tracking to fee collection and reporting.'
      }
    ],
    processNotes: [
      { text: 'cloud firestore realtime erp sync', arrowDirection: 'down-right', target: 'firestore' },
      { text: 'role-based admin & faculty auth', arrowDirection: 'up-right', target: 'auth' },
      { text: 'instant student & fee receipt export', arrowDirection: 'left', target: 'fees' }
    ],
    technicalNote: 'Flutter + Cloud Firestore security rules with instant multi-module ERP synchronization',
    outcome: 'Live application hosted at slms.ripaldesign.studio, actively managing school enrollment, standards, faculty, and fee ledgers.',
    retrospective: [
      'Adding offline Firestore persistence queues will make fee and attendance entry seamless during campus network drops.',
      'Automated parent push notifications via Firebase Cloud Messaging would streamline notice-board announcements.'
    ],
    liveUrl: 'https://slms.ripaldesign.studio',
    githubUrl: 'https://github.com/Rachit-Dudhaiya/schoolmange',
    image: '/assets/projects/slms-flutter.jpg',
    imageCaption: 'School Management Flutter & Firebase Admin Dashboard showing Cloud Firestore sync, student totals, and ERP modules.',
    completion: 100,
    performance: {
      badge: '60fps Flutter · Firestore Sync',
      summary: 'Compiled Dart UI paired with indexed Cloud Firestore queries for instant ERP updates.',
      highlights: [
        '60fps Flutter rendering across student directory, standards, and fee management modules.',
        'Real-time Cloud Firestore streams keep enrollment and fee counts synchronized instantaneously.',
        'Client-side filtering searches student and faculty rosters with zero server round-trips.'
      ]
    },
    security: {
      badge: 'Firebase Auth · Firestore Rules',
      summary: 'Authenticated admin sessions and strict Cloud Firestore rules protect school records.',
      highlights: [
        'Firebase Authentication restricts ERP access to verified school administrator accounts.',
        'Firestore security rules validate student, teacher, and fee document writes.',
        'HTTPS/TLS encrypted communication across all Firebase endpoints.'
      ]
    }
  },
  {
    slug: 'ripal-design-studio',
    year: '2024',
    spreadNumber: '05 / 05',
    stampedDate: '19 NOV 2023',
    title: 'Ripal Design Studio',
    category: 'Flutter Mobile App',
    oneLiner: 'Cross-platform Flutter & Firebase studio management mobile app for architectural projects, blueprint file uploads, team coordination, and leave tracking.',
    role: 'Flutter Developer',
    team: 'Lead Developer',
    stack: ['Flutter', 'Firebase', 'Dart'],
    highlightPhrase: 'Mobile-first architectural studio workspace with live project sync',
    problem: [
      'An architectural and interior design studio needed a mobile workspace for architects and team members to create projects, upload site drawings, and manage leave requests on the go.',
      'Coordinating active site phases and team file views across site visits required a fast, offline-friendly cross-platform mobile app.'
    ],
    decisions: [
      {
        decision: 'Engineered a clean Warm-Paper mobile UI in Flutter & Dart tailored for field usability.',
        reason: 'Provides large touch targets for creating projects, uploading files, and managing team members on site.'
      },
      {
        decision: 'Integrated Firebase Authentication, Cloud Firestore, and Firebase Storage for blueprints.',
        reason: 'Synchronizes active project phases, file views, and leave histories in real time across the studio.'
      },
      {
        decision: 'Built role-aware action shortcuts and progress tracking for active architectural phases.',
        reason: 'Lets project leads review phase completion and manage team workflows directly from their phone.'
      }
    ],
    processNotes: [
      { text: 'flutter mobile workspace for site visits', arrowDirection: 'down-right', target: 'mobile' },
      { text: 'firebase storage blueprint & file uploads', arrowDirection: 'up-right', target: 'storage' },
      { text: 'realtime project & leave management', arrowDirection: 'left', target: 'leave' }
    ],
    technicalNote: 'Flutter + Firebase mobile architecture powering Android and web studio workflows',
    outcome: 'Live at app.ripaldesign.studio, streamlining project creation, file sharing, and team leave workflows for Ripal Design.',
    retrospective: [
      'Adding push notifications via FCM for file approvals and leave updates will speed up studio sign-offs.',
      'Supporting annotated PDF blueprint markup directly inside the app would further enhance site inspections.'
    ],
    liveUrl: 'https://app.ripaldesign.studio/',
    githubUrl: 'https://github.com/Rachit-Dudhaiya/RipalDesign',
    image: '/assets/projects/ripal-flutter.jpg',
    imageCaption: 'Ripal Design Flutter mobile application showing project creation, file uploads, team management, and leave tracking.',
    completion: 100,
    performance: {
      badge: '60fps Native · Offline Cache',
      summary: 'Smooth Flutter mobile navigation with fast Firebase project & file synchronization.',
      highlights: [
        '60fps native Dart UI transitions across Actions, Leave, Upload, and Profile tabs.',
        'Firestore local caching keeps active project details available during low-signal site visits.',
        'Optimized thumbnail & blueprint loading preserves responsive mobile memory usage.'
      ]
    },
    security: {
      badge: 'Firebase Auth · Storage Rules',
      summary: 'Protected studio project files and role-scoped team actions via Firebase security.',
      highlights: [
        'Firebase Authentication secures team member sign-in and studio workspace sessions.',
        'Storage & Firestore rules isolate project blueprints and leave records to authorized staff.',
        'HTTPS/TLS encrypted uploads and metadata sync across mobile and web.'
      ]
    }
  }
];

export const experienceData: { years: string; role: string; company: string; details?: string }[] = [
  {
    years: '2022 — Present',
    role: 'Software & Web Developer (Freelance / Projects)',
    company: 'Independent & Client Work',
    details: 'Developed production web platforms, client-side e-commerce applications, and cross-platform mobile apps for real estate, education, and architecture studios.'
  },
  {
    years: '2022 — 2026',
    role: 'B.Tech in Information & Technology',
    company: 'R.K. University, Rajkot',
    details: 'Current CGPA: 8.10 / 10.0. Core coursework in Data Structures, Algorithms, Database Management Systems, Web Technologies, and Computer Networks.'
  },
  {
    years: '2022 — 2024',
    role: 'Higher Secondary Certificate (12th GSHSEB)',
    company: 'Tapovan School, Rajkot',
    details: 'Science stream with focus on Mathematics and Computer Science.'
  }
];

export const techStackCategories = {
  codingLanguages: ['Python', 'HTML', 'CSS', 'JavaScript', 'Dart', 'Java', 'PHP', 'C', 'C++', 'C#'],
  backend: ['Firebase', 'Supabase', 'MySQL', 'Express.js', 'NoSQL', 'SQL'],
  frameworksAndLibraries: ['Flutter', 'TensorFlow', 'React', 'Tailwind CSS'],
  hostingAndDevOps: ['Vercel', 'InfinityFree', 'DigitalOcean'],
  toolsAndIDEs: ['VS Code', 'Antigravity', 'Android Studio', 'Git']
};

export const certificationsData = [
  {
    title: 'NPTEL Online Certification',
    issuer: 'NPTEL / IIT',
    type: 'Technical'
  },
  {
    title: 'CCNA: Introduction to Networks & Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    type: 'Technical'
  },
  {
    title: 'Java Programming Fundamentals, Language Features & Java SE 8 Features',
    issuer: 'Oracle / Java Certification',
    type: 'Technical'
  },
  {
    title: 'Gujarat Knowledge Consortium Certification',
    issuer: 'Education Department, Govt. of Gujarat',
    type: 'Academic Excellence'
  }
];

export const contactDetails = {
  name: 'Rachit Dudhaiya',
  title: 'Full-Stack & Mobile Developer',
  email: 'dudhaiyarachit45@gmail.com',
  phone: '+91 96870 68018',
  location: 'Punit Nagar, Rajkot 360-004, Gujarat, India',
  github: 'https://github.com/Rachit-Dudhaiya',
  linkedin: 'https://www.linkedin.com/in/rachit-dudhaiya-95a2b6352/',
  experienceYears: '3+ years hands-on development',
  status: 'B.Tech IT Student (Class of 2026) · Available for Software Developer roles & contracts'
};
