export type ThemeMode = 'blue' | 'cream' | 'red' | 'sand';
export type ColorScheme = 'light' | 'dark';

export interface ProjectItem {
  id: 'apnavideocall' | 'legalai' | 'quickshow' | 'homelyhub';
  index: string;
  titleTop: string;
  titleBottom: string;
  fullTitle: string;
  subtitle: string;
  year: string;
  category: string;
  role: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  architecture: {
    label: string;
    detail: string;
  }[];
  technologies: string[];
  liveUrl: string | null;
  backendUrl?: string | null;
  repoUrl: string;
  liveStatusNote?: string;
}

export interface TimelineEntry {
  yearLabel: string;
  yearValue: number;
  title: string;
  org: string;
  location?: string;
  metric?: string;
  description: string;
  tags?: string[];
}

export interface SkillEntry {
  name: string;
  learning?: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  accent: string;
  items: SkillEntry[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  issueDate: string;
  validity?: string;
  credentialId?: string;
  verifyUrl?: string;
  category: string;
  isAchievement?: boolean;
  fileUrl: string;
  downloadName: string;
}

export interface GitHubHighlightRepo {
  name: string;
  language: string;
  description: string;
  url: string;
  liveUrl?: string;
}

export const PROFILE = {
  firstName: 'AJAY',
  lastName: 'JADHAV',
  fullName: 'Ajay Jadhav',
  role: 'Full Stack Developer with AI | Software Engineer',
  heroHeading: 'Building Intelligent Digital Experiences.',
  heroSubtitle:
    "I'm Ajay Jadhav, a Full Stack Developer with AI, passionate about building scalable web applications, intelligent AI-powered solutions, and real-time systems.",
  availability: 'Open to Full-Time Opportunities & Software Engineering Roles.',
  heroTechLine: [
    'React.js',
    'Node.js',
    'Python',
    'Django',
    'MongoDB',
    'Generative AI',
    'LLMs',
  ],
  tagline: 'Full Stack · AI · Real-Time Systems',
  email: 'ajayjadhav82005@gmail.com',
  phone: '+91 8767579556',
  phoneHref: 'tel:+918767579556',
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  shortLocation: 'Chhatrapati Sambhajinagar, India',
  expectedGrad: 'Expected June 2027',
  cgpa: '8.26 / 10',
  summary:
    'Final-year B.Tech Computer Science and Design student at Maharashtra Institute of Technology, Chhatrapati Sambhajinagar (CGPA 8.26/10, graduating June 2027). Experienced in full-stack development, AI-powered applications, REST API and backend architecture, real-time WebRTC/Socket.IO systems, and problem-solving with Data Structures & Algorithms in Java.',
  summaryBullets: [
    'Final-year B.Tech Computer Science and Design — MIT, Chhatrapati Sambhajinagar',
    'CGPA: 8.26/10 · Expected Graduation: June 2027',
    'Full-stack MERN & Python/Django REST API architecture',
    'AI-powered applications with Gemini API, OpenAI API & LLMs',
    'Real-time systems using WebRTC, Socket.IO & webhook pipelines',
    'Consistent problem-solving and DSA with Java',
  ],
  // Place your actual PDF inside public/Ajay_Jadhav_Resume.pdf to enable instant binary PDF download
  resumePdfUrl: null as string | null,
  links: {
    github: 'https://github.com/AjayAJadhav123',
    linkedin: 'https://www.linkedin.com/in/ajay-jadhav-287297333',
    leetcode: 'https://leetcode.com/u/ajayjadhav0/',
    whatsapp:
      'https://wa.me/918767579556?text=Hello%20Ajay%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you%20regarding%20a%20job%2Finternship%20opportunity.%20Please%20let%20me%20know%20when%20you%20are%20available%20to%20discuss%20further.',
    instagram: 'https://www.instagram.com/ajay_jadhav_patil_96k',
  },
} as const;

export const CHAPTERS = [
  { num: '01.', label: 'Skills', meta: 'Full Stack · AI · DevOps', target: '#skills' },
  { num: '02.', label: 'Projects', meta: '4 Live & Verified Builds', target: '#projects' },
  { num: '03.', label: 'Career', meta: 'Internship · Certs · Education', target: '#career' },
  { num: '04.', label: 'GitHub', meta: '30 Public Repositories', target: '#github' },
] as const;

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    yearLabel: '2021',
    yearValue: 2021,
    title: 'Secondary School Certificate (SSC)',
    org: 'Vinayakrao Patil College',
    location: 'Vaijapur',
    metric: '57.33%',
    description:
      'Completed secondary education in July 2021, building the grit and self-driven curiosity behind a sharp upward trajectory in engineering.',
    tags: ['July 2021', 'Foundation'],
  },
  {
    yearLabel: '2023',
    yearValue: 2023,
    title: 'Higher Secondary Certificate (HSC)',
    org: 'Chhatrapati Shahu Vidyalaya',
    location: 'Vaijapur',
    metric: '88.20%',
    description:
      'Jumped by +30.87 percentage points in June 2023, cementing core mathematics, logic, and analytical foundations.',
    tags: ['June 2023', '+30.87% Leap'],
  },
  {
    yearLabel: '2024',
    yearValue: 2024,
    title: 'B.Tech in Computer Science & Design',
    org: 'Maharashtra Institute of Technology (MIT)',
    location: 'Chhatrapati Sambhajinagar',
    metric: 'CGPA 8.26 / 10',
    description:
      'Core focus on Data Structures & Algorithms (Java), OOP, DBMS, Operating Systems, Computer Networks, full-stack architecture, and AI engineering.',
    tags: ['DSA with Java', 'DBMS', 'OS', 'CN'],
  },
  {
    yearLabel: '2025',
    yearValue: 2025,
    title: 'Infosys Springboard Certifications',
    org: 'Infosys Springboard',
    metric: '2 Credentials',
    description:
      'Earned certifications in Full Stack React Development and Software Testing Techniques while launching public full-stack repositories on GitHub.',
    tags: ['React.js', 'Software Testing'],
  },
  {
    yearLabel: '2026',
    yearValue: 2026,
    title: 'WeIntern (Current), Emertxe & Hackathon',
    org: 'WeIntern Pvt. Ltd. · Emertxe · Build for Bharat 2026',
    metric: 'Currently Working',
    description:
      'Completed Emertxe MERN Stack internship (Aug–Sep 2026), qualified Round 1 at Build for Bharat 2026 (Apr 2026), earned Oracle & Microsoft certifications, and joined WeIntern Pvt. Ltd. on 26 Dec 2026 as a Full Stack Web Developer Intern (4 months, Kharadi, Pune).',
    tags: ['WeIntern (Active)', 'Emertxe', 'Microsoft AI', 'Oracle Cloud'],
  },
  {
    yearLabel: '2027',
    yearValue: 2027,
    title: 'Expected B.Tech Graduation',
    org: 'MIT, Chhatrapati Sambhajinagar',
    metric: 'June 2027',
    description:
      'Graduating as a Full Stack Developer with AI ready to contribute to production backend, frontend, real-time, and LLM-powered engineering teams.',
    tags: ['Open to Full-Time', 'SWE Roles'],
  },
];

export const CURRENT_INTERNSHIP = {
  company: 'WeIntern Pvt. Ltd.',
  shortMark: 'WI',
  role: 'Full Stack Web Developer Intern',
  status: 'Currently Working',
  startDate: '26 December 2026',
  duration: '4 Months',
  location: 'Offline – Kharadi, Pune, Maharashtra',
  stipend: 'Up to ₹10,000 (performance-based during the live project phase)',
  description:
    'Currently working as a Full Stack Web Developer Intern at WeIntern, gaining practical experience in full-stack web development, real-world project implementation, backend development, API integration, and collaborative software development.',
  focusAreas: [
    'Full-Stack Web Development',
    'Backend Development',
    'API Integration',
    'Real-World Project Implementation',
    'Collaborative Software Development',
  ],
} as const;

export const EXPERIENCE = {
  company: 'Emertxe',
  role: 'MERN Stack Developer Intern',
  status: 'Previous Experience · Completed',
  period: '12 August 2026 – 16 September 2026',
  certificateId: 'WMSI26_008',
  project: 'HomelyHub',
  projectSubtitle: 'Full-Stack Property Booking Platform',
  intro:
    'During my MERN Stack internship at Emertxe, I built backend APIs, data schemas, payment verification flows, and media pipelines for HomelyHub — deployed across Vercel, Render, and MongoDB Atlas.',
  bullets: [
    'Developed RESTful APIs using Node.js and Express.js.',
    'Designed MongoDB schemas for property listings, users, and bookings.',
    'Implemented multi-parameter property search, filtering, and pagination.',
    'Integrated Cashfree payment gateway for end-to-end online booking checkout.',
    'Implemented secure payment webhook verification and automated state transitions.',
    'Integrated ImageKit CDN for optimized property and avatar image uploads.',
    'Worked with Vercel, Render, and MongoDB Atlas for decoupled deployment.',
  ],
  technologies: [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'MongoDB Atlas',
    'Cashfree',
    'ImageKit',
    'Vercel',
    'Render',
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'apnavideocall',
    index: '01',
    titleTop: 'APNA',
    titleBottom: 'VIDEO CALL',
    fullTitle: 'Apna Video Call — Real-Time Video Conferencing Platform',
    subtitle: 'WebRTC · Socket.IO · Gemini AI · Live Demo',
    year: '2026',
    category: 'Real-Time · WebRTC & AI',
    role: 'Full Stack Developer',
    image: '/images/screenshot-apnavideocall.webp',
    imageAlt: 'Live screenshot of Apna Video Call homepage showing WebRTC video room preview, meeting controls, and AI assistant',
    summary:
      'Real-time video conferencing platform with secure authentication, WebRTC video communication, Socket.IO signaling, AI assistant, waiting room, host approval, raise hand, emoji reactions, and live transcription.',
    highlights: [
      'Built peer-to-peer WebRTC video & audio conferencing with TURN/STUN NAT traversal and Socket.IO signaling.',
      'Implemented waiting room & host approval controls, raise hand queue, live emoji reactions, and secure JWT authentication.',
      'Integrated Google Gemini API AI assistant alongside live meeting transcription and multilingual i18next localization.',
    ],
    architecture: [
      { label: 'Media & Signaling', detail: 'WebRTC peer mesh with TURN/STUN relays + Socket.IO room signaling' },
      { label: 'AI Assistant', detail: 'Google Gemini API meeting assistant + live speech transcription' },
      { label: 'Moderation & Auth', detail: 'Waiting room, host approval, raise hand, reactions & JWT auth' },
      { label: 'Localization & Cloud', detail: 'i18next multilingual UI deployed on Vercel + Render backend' },
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'WebRTC',
      'Gemini API',
      'JWT',
      'TURN/STUN',
      'i18next',
    ],
    liveUrl: 'https://videoconfersing.vercel.app/',
    backendUrl: 'https://apna-video-call-qieq.onrender.com/',
    repoUrl: 'https://github.com/AjayAJadhav123/videoconfersing',
  },
  {
    id: 'legalai',
    index: '02',
    titleTop: 'LEGAL',
    titleBottom: 'AI',
    fullTitle: 'LegalAI — AI-Powered Legal Case Analysis Platform',
    subtitle: 'Python · Django · Gemini 2.5 Flash · Live Demo',
    year: '2026',
    category: 'AI · Legal Workflow Automation',
    role: 'Full Stack & AI Developer',
    image: '/images/screenshot-legalai.webp',
    imageAlt: 'Live screenshot of LegalAI platform displaying MACT legal assistant interface and quick-prompt actions',
    summary:
      'AI-powered legal case analysis platform for motor accident claims using document processing, AI-assisted legal workflows, structured case timelines, and intelligent legal document analysis.',
    highlights: [
      'Built a Django & Django REST Framework backend integrating Google Gemini 2.5 Flash for Indian MACT & medical claim workflows.',
      'Engineered a PyMuPDF document ingestion pipeline parsing unstructured legal filings into structured, searchable SQLite records.',
      'Generated structured chronological case & medical timelines and AI-assisted legal drafting directly from uploaded documents.',
    ],
    architecture: [
      { label: 'Backend API', detail: 'Python, Django & Django REST Framework orchestrating analysis pipelines' },
      { label: 'AI Engine', detail: 'Google Gemini 2.5 Flash for structured extraction & legal workflows' },
      { label: 'Document Parser', detail: 'PyMuPDF PDF ingestion converting unstructured filings into records' },
      { label: 'Data & Interface', detail: 'SQLite case store paired with clean responsive Tailwind CSS UI' },
    ],
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'Google Gemini 2.5 Flash',
      'PyMuPDF',
      'SQLite',
      'Tailwind CSS',
    ],
    liveUrl: 'https://legalx.me',
    repoUrl: 'https://github.com/AjayAJadhav123/LEGAL-AI-',
  },
  {
    id: 'quickshow',
    index: '03',
    titleTop: 'QUICK',
    titleBottom: 'SHOW',
    fullTitle: 'QuickShow — Full-Stack Movie Ticket Booking Platform',
    subtitle: 'Real-Time Seat Locking · Cashfree · OpenAI · Live Demo',
    year: '2026',
    category: 'Real-Time · Full Stack MERN',
    role: 'Full Stack Developer',
    image: '/images/screenshot-quickshow.webp',
    imageAlt: 'Live screenshot of QuickShow movie ticket booking catalog with trending movies, ratings, and filter pills',
    summary:
      'Full-stack movie ticket booking application featuring real-time seat selection, Socket.IO seat locking, payment integration, admin dashboard, authentication, RBAC, and AI-powered movie recommendations.',
    highlights: [
      'Engineered real-time seat selection with server-side Socket.IO seat locking to prevent double-booking race conditions.',
      'Built a React.js admin dashboard managing movies, theaters, screens, seat layouts, and live booking/revenue analytics.',
      'Integrated Cashfree payments with webhook verification, Clerk/JWT auth, RBAC, rate limiting, TMDB metadata, and OpenAI recommendations.',
    ],
    architecture: [
      { label: 'Concurrency', detail: 'Socket.IO rooms with atomic server-side seat locks and TTL expiry' },
      { label: 'Payments & Auth', detail: 'Cashfree webhook verification, Clerk authentication, RBAC & rate limiting' },
      { label: 'Admin Suite', detail: 'React.js dashboard for shows, screens, layouts & live analytics' },
      { label: 'AI & Enrichment', detail: 'TMDB live catalog metadata + OpenAI personalized movie recommendations' },
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Cashfree',
      'Clerk',
      'OpenAI API',
      'TMDB API',
    ],
    liveUrl: 'https://movie-ticket-booking-seven-psi.vercel.app/movies',
    repoUrl: 'https://github.com/AjayAJadhav123/Movie-Ticket-Booking',
  },
  {
    id: 'homelyhub',
    index: '04',
    titleTop: 'HOMELY',
    titleBottom: 'HUB',
    fullTitle: 'HomelyHub — Full-Stack Property Booking Platform',
    subtitle: 'Emertxe Internship · MERN Stack · Cashfree',
    year: '2026',
    category: 'MERN Stack · Payments',
    role: 'MERN Stack Developer Intern',
    image: '/images/screenshot-homelyhub.webp',
    imageAlt: 'Live screenshot of HomelyHub property booking platform showing search bar and property stay listings',
    summary:
      'Full-stack property booking platform featuring dynamic property search, filters, pagination, favorites, booking inquiries, Cashfree payment integration, verified webhooks, and optimized image uploads.',
    highlights: [
      'Developed RESTful APIs with Node.js and Express.js for multi-parameter search, dynamic filtering, pagination, and booking inquiries.',
      'Designed MongoDB schemas for users, properties, and bookings with indexed search filters.',
      'Integrated Cashfree payments with server-side price validation, webhook verification, and ImageKit CDN image uploads.',
      'Decoupled full-stack architecture using Vercel, Render, and MongoDB Atlas.',
    ],
    architecture: [
      { label: 'Frontend', detail: 'React.js client with dynamic search, filters, pagination & ImageKit CDN' },
      { label: 'Backend API', detail: 'Node.js & Express.js REST endpoints for listings, auth & bookings' },
      { label: 'Database', detail: 'MongoDB & MongoDB Atlas schemas supporting multi-parameter queries' },
      { label: 'Payments', detail: 'Cashfree order creation with server-side validation & verified webhooks' },
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Cashfree',
      'ImageKit',
      'Vercel',
      'Render',
    ],
    // Verified live production deployment discovered via GitHub Deployments API (Production – homelyhub-c4md)
    liveUrl: 'https://homelyhub-c4md.vercel.app/',
    backendUrl: 'https://homelyhub-zspm.onrender.com/',
    repoUrl: 'https://github.com/AjayAJadhav123/Homelyhub',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    accent: '01',
    items: [
      { name: 'JavaScript (ES6+)' },
      { name: 'Python' },
      { name: 'Java' },
      { name: 'TypeScript' },
      { name: 'SQL' },
      { name: 'C' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: '02',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'React.js' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    accent: '03',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Python Django' },
      { name: 'Django REST Framework' },
      { name: 'FastAPI' },
      { name: 'REST APIs' },
      { name: 'JWT Authentication' },
      { name: 'Socket.IO' },
      { name: 'Webhooks' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & GenAI',
    accent: '04',
    items: [
      { name: 'Google Gemini API' },
      { name: 'OpenAI API' },
      { name: 'LLM Integration' },
      { name: 'AI-powered Applications' },
      { name: 'Prompt Engineering' },
      { name: 'RAG', learning: true },
      { name: 'Vector Databases', learning: true },
      { name: 'AI Agents', learning: true },
    ],
  },
  {
    id: 'databases',
    label: 'Database',
    accent: '05',
    items: [
      { name: 'MongoDB' },
      { name: 'MongoDB Atlas' },
      { name: 'SQLite' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Tools',
    accent: '06',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'Kubernetes', learning: true },
      { name: 'CI/CD', learning: true },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'Postman' },
      { name: 'ImageKit' },
      { name: 'Oracle Cloud Infrastructure' },
    ],
  },
  {
    id: 'core',
    label: 'Core CS',
    accent: '07',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'DBMS' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-sql-ai',
    issuer: 'Microsoft',
    title: 'Microsoft Certified: SQL AI Developer Associate',
    issueDate: 'Earned: 19 November 2026',
    validity: 'Expires: 20 November 2027',
    credentialId: '5AD30BDCEE535B5D · Cert #7R5A4C-61DAD5',
    category: 'AI & Databases',
    fileUrl: '/assets/certificates/Ajay_Jadhav_Microsoft_SQL_AI_Developer_Associate.pdf',
    downloadName: 'Ajay_Jadhav_Microsoft_SQL_AI_Developer_Associate.pdf',
  },
  {
    id: 'oci-architect',
    issuer: 'Oracle University',
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issueDate: 'Issued: August 20, 2026',
    credentialId: '330445847OCI26CAA',
    category: 'Cloud Architecture',
    fileUrl: '/assets/certificates/Ajay_Jadhav_OCI_Architect_Associate.pdf',
    downloadName: 'Ajay_Jadhav_OCI_Architect_Associate.pdf',
  },
  {
    id: 'oracle-agentic',
    issuer: 'Oracle University',
    title: 'Agentic AI Certified Foundations Associate',
    issueDate: 'Issued: August 08, 2026',
    credentialId: '330445847AAI26OFA',
    category: 'Artificial Intelligence',
    fileUrl: '/assets/certificates/Ajay_Jadhav_Oracle_Agentic_AI_Foundations_Associate.pdf',
    downloadName: 'Ajay_Jadhav_Oracle_Agentic_AI_Foundations_Associate.pdf',
  },
  {
    id: 'emertxe-mern',
    issuer: 'Emertxe (Affiliated to NSDC & ESSCI)',
    title: 'Certificate of Internship — MERN Stack (HomelyHub)',
    issueDate: '12 August 2026 – 16 September 2026',
    credentialId: 'WMSI26_008',
    category: 'Internship Certificate',
    fileUrl: '/assets/certificates/Ajay_Jadhav_Emertxe_MERN_Internship.pdf',
    downloadName: 'Ajay_Jadhav_Emertxe_MERN_Internship.pdf',
  },
  {
    id: 'infosys-react',
    issuer: 'Infosys Springboard',
    title: 'Learning Full Stack React',
    issueDate: 'Completed: March 2, 2026 (Issued March 3, 2026)',
    verifyUrl: 'https://verify.onwingspan.com',
    category: 'Frontend Engineering',
    fileUrl: '/assets/certificates/Ajay_Jadhav_Infosys_Full_Stack_React.pdf',
    downloadName: 'Ajay_Jadhav_Infosys_Full_Stack_React.pdf',
  },
  {
    id: 'infosys-testing',
    issuer: 'Infosys Springboard',
    title: 'Software Testing Techniques',
    issueDate: 'Completed: April 18, 2026 (Issued April 19, 2026)',
    verifyUrl: 'https://verify.onwingspan.com',
    category: 'Quality Assurance',
    fileUrl: '/assets/certificates/Ajay_Jadhav_Infosys_Software_Testing_Techniques.pdf',
    downloadName: 'Ajay_Jadhav_Infosys_Software_Testing_Techniques.pdf',
  },
  {
    id: 'build-for-bharat',
    issuer: 'MIT Chhatrapati Sambhajinagar · Findability Sciences · Sakal',
    title: 'Build for Bharat 2026 — National Innovation Hackathon (Qualified Round 1)',
    issueDate: 'Held: 25 April 2026',
    category: 'Hackathon Achievement',
    isAchievement: true,
    fileUrl: '/assets/certificates/Ajay_Jadhav_Build_For_Bharat_2026.pdf',
    downloadName: 'Ajay_Jadhav_Build_For_Bharat_2026.pdf',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science and Design',
    school: 'Maharashtra Institute of Technology (MIT), Chhatrapati Sambhajinagar',
    period: 'Expected June 2027',
    score: 'CGPA: 8.26 / 10',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Chhatrapati Shahu Vidyalaya, Vaijapur',
    period: 'June 2023',
    score: '88.20%',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    school: 'Vinayakrao Patil College, Vaijapur',
    period: 'July 2021',
    score: '57.33%',
  },
] as const;

export const GITHUB_VERIFIED = {
  username: 'AjayAJadhav123',
  profileUrl: 'https://github.com/AjayAJadhav123',
  publicReposCount: 30,
  joined: 'August 2025',
  highlightedRepos: [
    {
      name: 'videoconfersing',
      language: 'JavaScript',
      description: 'Apna Video Call — WebRTC, Socket.IO, Gemini AI, live transcription & waiting room.',
      url: 'https://github.com/AjayAJadhav123/videoconfersing',
      liveUrl: 'https://videoconfersing.vercel.app/',
    },
    {
      name: 'LEGAL-AI-',
      language: 'Python',
      description: 'AI-Powered Legal Workflow Automation for Indian MACT & medical cases.',
      url: 'https://github.com/AjayAJadhav123/LEGAL-AI-',
      liveUrl: 'https://legalx.me',
    },
    {
      name: 'Movie-Ticket-Booking',
      language: 'JavaScript',
      description: 'QuickShow — MERN stack ticket booking with Socket.IO seat locking & AI recommendations.',
      url: 'https://github.com/AjayAJadhav123/Movie-Ticket-Booking',
      liveUrl: 'https://movie-ticket-booking-seven-psi.vercel.app/movies',
    },
    {
      name: 'Homelyhub',
      language: 'JavaScript',
      description: 'Full-stack property booking platform with Cashfree payments, webhooks & ImageKit.',
      url: 'https://github.com/AjayAJadhav123/Homelyhub',
      liveUrl: 'https://homelyhub-c4md.vercel.app/',
    },
    {
      name: 'SigmaGPT',
      language: 'JavaScript',
      description: 'OpenAI ChatGPT-style conversational interface built with JavaScript.',
      url: 'https://github.com/AjayAJadhav123/SigmaGPT',
    },
    {
      name: 'QueueLess',
      language: 'Full Stack',
      description: 'Queue management full-stack web application repository.',
      url: 'https://github.com/AjayAJadhav123/QueueLess',
    },
  ] as GitHubHighlightRepo[],
};

export interface EngineeringPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  projectRef: string;
  summary: string;
  patterns: string[];
  stack: string[];
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'realtime',
    index: '01',
    title: 'Real-Time & Concurrency',
    subtitle: 'Preventing race conditions & syncing live state across clients',
    projectRef: 'QuickShow & Apna Video Call',
    summary:
      'Designed stateful multi-user rooms where concurrent actions stay deterministic—combining Socket.IO atomic server-side seat locks with WebRTC peer media signaling and TURN/STUN relays.',
    patterns: [
      'Server-side seat locking with TTL expiry to prevent double-booking',
      'WebRTC peer negotiation with TURN/STUN traversal & Socket.IO rooms',
      'Host approval, waiting rooms, raise-hand queue & live reactions',
    ],
    stack: ['WebRTC', 'Socket.IO', 'Node.js', 'TURN/STUN'],
  },
  {
    id: 'payments',
    index: '02',
    title: 'Server-First Payment Integrity',
    subtitle: 'Never trusting client prices or unverified checkout callbacks',
    projectRef: 'HomelyHub & QuickShow',
    summary:
      'Built production Cashfree payment lifecycles where order amounts are calculated strictly on the server and booking confirmation occurs only after cryptographic webhook verification.',
    patterns: [
      'Server-side price validation before generating Cashfree payment orders',
      'Cryptographic webhook signature verification & idempotent state updates',
      'JWT + Clerk RBAC protection with API rate limiting',
    ],
    stack: ['Cashfree API', 'Webhooks', 'Express.js', 'JWT / Clerk'],
  },
  {
    id: 'ai-pipelines',
    index: '03',
    title: 'Applied AI & Document Pipelines',
    subtitle: 'Turning unstructured PDFs & conversations into structured outputs',
    projectRef: 'LegalAI, Apna Video Call & QuickShow',
    summary:
      'Integrated Google Gemini 2.5 Flash and OpenAI APIs directly into backend REST workflows—extracting chronological medical/legal timelines from raw PDFs and powering real-time meeting assistants.',
    patterns: [
      'PyMuPDF document ingestion converting raw filings into SQLite records',
      'Gemini 2.5 Flash structured prompt workflows for MACT legal drafting',
      'Live meeting transcription, AI assistant & personalized movie discovery',
    ],
    stack: ['Gemini 2.5 Flash', 'OpenAI API', 'Django REST', 'PyMuPDF'],
  },
  {
    id: 'core-cs',
    index: '04',
    title: 'Core CS & DSA Foundations',
    subtitle: 'Writing maintainable backend schemas and algorithmic problem solving',
    projectRef: 'B.Tech CSD · LeetCode & GitHub',
    summary:
      'Applying Data Structures & Algorithms with Java alongside relational/NoSQL database modeling, Operating Systems, and Computer Networks to keep full-stack applications predictable under load.',
    patterns: [
      'Data Structures & Algorithms practice in Java on LeetCode',
      'Indexed MongoDB Atlas & SQLite schemas for multi-parameter filtering',
      'Decoupled frontend/backend deployments across Vercel & Render',
    ],
    stack: ['Java & DSA', 'DBMS', 'MongoDB', 'SQLite'],
  },
];
