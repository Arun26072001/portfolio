/**
 * Centralized Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update all personal details, placeholders, links, experience dates,
 * verified statistics, projects, and articles in this single file.
 */

export const PERSONAL_INFO = {
  brandInitials: 'AD',
  name: 'Arunkumar',
  roleTitles: [
    'MERN Stack Developer',
    'Full Stack Developer',
    'Software Developer',
    'Frontend Developer',
    'Backend Developer'
  ],
  availability: {
    isAvailable: true,
    badgeText: 'Available for Full-Stack Opportunities',
  },
  heroSummary:
    'Building scalable enterprise web applications, resilient RESTful APIs, and intuitive user interfaces with MongoDB, Express.js, React.js, and Node.js — backed by 2+ years of production engineering experience.',
  email: 'arunkumaradmail@gmail.com', // Replace with your email address
  location: 'Madurai, India (Open to Remote)', // Replace with your city/country
  resume: {
    fileUrl: '/resume.pdf',
    fileName: 'Arunkumar_Resume.pdf',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/arun-kumar-ad/',
    github: 'https://github.com/Arun26072001',
    instagram: 'https://www.instagram.com/arun_kumar_26701/',
    leetcode: 'https://leetcode.com/u/Arun_kumar_ad/',
    // hackerrank: 'https://www.hackerrank.com/profile/your-hackerrank-username',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'articles', label: 'Articles' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_INFO = {
  eyebrow: 'About Me',
  heading: 'Engineering reliable full-stack systems from database to UI',
  paragraphs: [
    'I am a MERN Stack Developer with over 2 years of professional software development experience designing, building, and maintaining enterprise-grade web applications.',
    'My core expertise spans the full JavaScript ecosystem — crafting responsive React.js interfaces, architecting modular Node.js & Express.js RESTful APIs, implementing secure authentication and role-based authorization, and optimizing MongoDB and relational databases.',
    'Beyond product delivery, I enjoy solving algorithmic challenges in Data Structures & Algorithms, integrating third-party business platforms and payment gateways, and exploring emerging AI technologies to build smarter developer and user workflows.',
  ],
  highlights: [
    'Enterprise-level multi-tenant & internal business platforms',
    'RESTful API architecture & third-party service integrations',
    'JWT, OAuth 2.0 & granular Role-Based Access Control (RBAC)',
    'Query tuning, indexing & database schema optimization',
  ],
  /**
   * Configurable verified statistics.
   * Update numbers to match your exact verified records.
   */
  stats: [
    {
      id: 'experience',
      value: 2,
      suffix: '+ yrs',
      label: 'Professional Experience',
      note: 'Production MERN & full-stack delivery',
    },
    {
      id: 'enterprise-platforms',
      value: 2,
      suffix: '',
      label: 'Enterprise Platforms',
      note: 'Super Admin Panel & NexsHR HRMS',
    },
    {
      id: 'featured-builds',
      value: 5,
      suffix: '+',
      label: 'Featured Applications',
      note: 'Enterprise & full-stack builds',
    },
    {
      id: 'core-technologies',
      value: 25,
      suffix: '+',
      label: 'Technologies & Tools',
      note: 'Frontend, backend, DB & security',
    },
  ],
};

export const EXPERIENCE_DATA = [
  {
    id: 'iaaxin',
    company: 'IAAXIN',
    role: 'Software Engineer',
    period: 'Sept 2024 – Sep 2025',
    location: 'Karur, Tamil Nadu',
    project: 'Super Admin Panel',
    projectTag: 'Centralized Business Management Platform',
    summary:
      'Engineered core full-stack modules for a centralized B2B SaaS administration platform managing resellers, subscriptions, domains, Workspace provisioning, and billing automation.',
    contributions: [
      'Customer & reseller management workflows with hierarchical account controls and tenant onboarding.',
      'Product catalog, tiered plan configuration, and automated subscription lifecycle management.',
      'Domain & DNS management interfaces integrated with upstream registrar/DNS APIs.',
      'Google Workspace integrations for automated organization and seat provisioning.',
      'Invoice generation, payment tracking, and Razorpay payment gateway integration with webhook verification.',
      'Automated business workflows reducing manual operational intervention across billing and provisioning.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay API', 'Google Workspace API', 'REST APIs', 'Redis', 'RabitMQ', 'MeiliSearch', 'Agenda'],
  },
  {
    id: 'webnexs',
    company: 'Webnexs',
    role: 'Junior Application Developer',
    period: 'May 2024 – Aug 2025', // Replace with actual dates (e.g., Jan 2023 – Jun 2024)
    location: 'Chennai, Tamil Nadu', // Replace with actual location
    project: 'NexsHR – Human Resource Management System',
    projectTag: 'Enterprise HRMS Platform',
    summary:
      'Contributed to the end-to-end development of an enterprise HR management suite streamlining employee lifecycles, daily attendance, leave approvals, and automated payroll processing.',
    contributions: [
      'Employee directory, onboarding records, department mapping, and document management modules.',
      'Real-time attendance tracking with shift rules, daily logs, and monthly summary reporting.',
      'Multi-level leave management workflow with balance calculation and approval routing.',
      'Automated payroll processing and downloadable payslip generation with tax/deduction breakdowns.',
      'Granular Role-Based Access Control (RBAC) separating HR admins, managers, and employee portals.',
      'Automated email notifications for leave decisions, onboarding events, and payroll alerts.',
    ],
    techStack: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'RBAC', 'Nodemailer'],
  },
  {
    id: 'rbctravels',
    company: 'RBCTravels',
    role: 'WordPress Web Developer (Helper)',
    period: 'Nov 2022 – Aug 2023',
    location: 'Madurai, Tamil Nadu',
    project: 'Travel & Marketing Websites',
    projectTag: 'Web Development & Digital Presence',
    summary:
      'Delivered and managed responsive, high-performance WordPress websites while gathering client requirements end-to-end and improving organic visibility through SEO and digital marketing.',
    contributions: [
      'Delivered and managed responsive, high-performance WordPress websites tailored to business goals.',
      'Gathered client requirements end-to-end and translated them into structured, user-friendly pages.',
      'Implemented SEO best practices to improve search engine rankings and organic website traffic.',
      'Created marketing materials and managed social media content to support brand engagement.',
    ],
    techStack: ['WordPress', 'HTML5', 'CSS3', 'Responsive Design', 'SEO', 'Content Management'],
  },
];

export const SKILLS_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    level: 'Core Production Stack',
    accent: 'cyan',
    description: 'Accessible, responsive, state-driven user interfaces with modern component architectures.',
    skills: [
      { name: 'React.js', key: 'react', level: 'Core' },
      { name: 'JavaScript', key: 'javascript', level: 'Core' },
      { name: 'HTML5', key: 'html5', level: 'Core' },
      { name: 'CSS3', key: 'css3', level: 'Core' },
      { name: 'Tailwind CSS', key: 'tailwind', level: 'Core' },
      { name: 'Bootstrap', key: 'bootstrap', level: 'Proficient' },
      { name: 'Material UI', key: 'mui', level: 'Proficient' },
      { name: 'Redux Toolkit', key: 'redux', level: 'Core' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    level: 'API & Real-Time Systems',
    accent: 'indigo',
    description: 'Scalable service layers, RESTful contracts, webhooks, and event-driven communication.',
    skills: [
      { name: 'Node.js', key: 'nodejs', level: 'Core' },
      { name: 'Express.js', key: 'express', level: 'Core' },
      { name: 'REST APIs', key: 'api', level: 'Core' },
      { name: 'Socket.IO', key: 'socketio', level: 'Familiar' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    level: 'Data Modeling & Caching',
    accent: 'emerald',
    description: 'Schema design, aggregation pipelines, relational queries, and low-latency caching.',
    skills: [
      { name: 'MongoDB', key: 'mongodb', level: 'Core' },
      { name: 'MySQL', key: 'mysql', level: 'Proficient' },
    ],
  },
  {
    id: 'security',
    title: 'Authentication & Security',
    level: 'Identity & Access',
    accent: 'amber',
    description: 'Stateless session tokens, federated OAuth flows, and multi-role permission matrices.',
    skills: [
      { name: 'JWT', key: 'jwt', level: 'Core' },
      { name: 'Role-Based Access Control', key: 'rbac', level: 'Core' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    level: 'Dev Workflow & Messaging',
    accent: 'sky',
    description: 'Version control, API verification, async message queues, and full-text search engines.',
    skills: [
      { name: 'Git', key: 'git', level: 'Core' },
      { name: 'GitHub', key: 'github', level: 'Core' },
      { name: 'GitLab', key: 'gitlab', level: 'Proficient' },
      { name: 'Postman', key: 'postman', level: 'Core' },
      { name: 'Bruno', key: 'bruno', level: 'Core' },
      { name: 'Grafana', key: 'grafana', level: 'Proficient' },
      { name: 'RabbitMQ', key: 'rabbitmq', level: 'Proficient' },
      { name: 'Meilisearch', key: 'meilisearch', level: 'Proficient' },
      { name: 'npm', key: 'npm', level: 'Core' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    level: 'Multi-Paradigm',
    accent: 'violet',
    description: 'Writing maintainable application logic, DSA solutions, and structured queries.',
    skills: [
      { name: 'JavaScript', key: 'javascript', level: 'Core' },
      { name: 'Java', key: 'java', level: 'Proficient' },
      { name: 'TypeScript', key: 'typescript', level: 'Proficient' },
      { name: 'SQL', key: 'sql', level: 'Core' },
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Mobile', 'Frontend', 'Backend'];

export const PROJECTS_DATA = [
  {
    id: 'super-admin-panel',
    title: 'Super Admin Panel',
    subtitle: 'IAAXIN • Enterprise Business Control Center',
    category: 'Full Stack',
    categories: ['Full Stack', 'Backend', 'Frontend'],
    confidential: true,
    confidentialNote: 'Confidential Company Project — Source code and live links are restricted.',
    theme: {
      gradient: 'from-cyan-500/25 via-blue-600/20 to-indigo-600/25',
      accentColor: '#06B6D4',
      icon: 'shield',
    },
    shortDescription:
      'Centralized B2B administration platform unifying reseller management, subscriptions, DNS provisioning, Google Workspace, and Razorpay billing.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Google Workspace API'],
    keyFeatures: [
      'Customer & multi-tier reseller hierarchy management',
      'Subscription lifecycle, invoicing & Razorpay checkout/webhooks',
      'Automated Domain, DNS & Google Workspace provisioning',
    ],
    githubUrl: null,
    liveUrl: null,
    details: {
      problem:
        'Managing resellers, cloud subscriptions, domains, Google Workspace accounts, and recurring invoices across disconnected tools created manual bottlenecks and billing reconciliation errors.',
      solution:
        'Built a unified Super Admin Panel centralizing tenant administration, third-party registrar/Workspace APIs, and automated Razorpay payment processing under strict role permissions.',
      architecture:
        'Modular React SPA frontend communicating with an Express.js REST API layer, backed by MongoDB schemas for tenants, plans, invoices, and audit logs, plus webhook handlers for real-time payment confirmation.',
      contributions: [
        'Designed and implemented customer, reseller, and subscription management modules end-to-end.',
        'Integrated Razorpay payment flows, invoice generation, and automated workflow triggers.',
        'Connected Domain/DNS management and Google Workspace provisioning APIs with validation safeguards.',
      ],
    },
  },
  {
    id: 'nexshr-hrms',
    title: 'NexsHR – HR Management System',
    subtitle: 'Webnexs • Enterprise Workforce Platform',
    category: 'Full Stack',
    categories: ['Full Stack', 'Backend', 'Frontend'],
    confidential: true,
    confidentialNote: 'Confidential Company Project — Source code and live links are restricted.',
    theme: {
      gradient: 'from-indigo-500/25 via-violet-600/20 to-purple-600/25',
      accentColor: '#6366F1',
      icon: 'users',
    },
    shortDescription:
      'End-to-end HRMS suite handling employee records, attendance logs, leave workflows, automated payroll, payslips, and RBAC.',
    techStack: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'RBAC'],
    keyFeatures: [
      'Employee onboarding, attendance tracking & leave approval engine',
      'Automated monthly payroll calculation & payslip generation',
      'Role-Based Access Control & automated email notifications',
    ],
    githubUrl: null,
    liveUrl: null,
    details: {
      problem:
        'HR teams relied on spreadsheets and manual email chains to track attendance, approve leave requests, and calculate monthly payroll across growing departments.',
      solution:
        'Delivered NexsHR, an integrated HR portal with role-scoped dashboards for HR administrators, reporting managers, and employees.',
      architecture:
        'React & Redux Toolkit state architecture consuming RESTful Node/Express services, enforcing middleware-level RBAC and triggering transactional email notifications for leave and payroll milestones.',
      contributions: [
        'Developed employee management, attendance tracking, and multi-stage leave request workflows.',
        'Implemented payroll processing logic, downloadable payslip generation, and automated email alerts.',
        'Enforced Role-Based Access Control across API endpoints and frontend route guards.',
      ],
    },
  },
  {
    id: 'travel-management-system',
    title: 'Travel Management System',
    subtitle: 'React Native Mobile App • Booking & Itinerary Platform',
    category: 'Mobile',
    categories: ['Full Stack', 'Mobile', 'Frontend', 'Backend'],
    confidential: false,
    theme: {
      gradient: 'from-emerald-500/25 via-teal-500/20 to-cyan-600/25',
      accentColor: '#10B981',
      icon: 'compass',
    },
    shortDescription:
      'Cross-platform React Native mobile application for travel planning and package booking, featuring destination discovery, itinerary scheduling, JWT authentication, and booking management.',
    techStack: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    keyFeatures: [
      'Mobile-first destination discovery with category, budget & duration filters',
      'Interactive trip itinerary builder & real-time booking status tracking',
      'JWT-secured authentication & mobile user profile / reservation history',
    ],
    githubUrl: 'https://github.com/Arun26072001/taxi_booking_application',
    liveUrl: '',
    details: {
      problem:
        'Travelers need a fast, intuitive mobile experience to browse curated tour packages, organize trip schedules on the go, and track booking confirmations in one place.',
      solution:
        'Engineered a cross-platform React Native mobile application backed by a Node.js and MongoDB REST API, delivering smooth navigation, package booking workflows, and itinerary management.',
      architecture:
        'React Native mobile client with stack/tab navigation and persistent token storage communicating with an Express.js REST API and Mongoose schemas for users, packages, reviews, and bookings.',
      contributions: [
        'Developed cross-platform React Native screens for destination browsing, package details, and booking flows.',
        'Built Node.js/Express REST APIs for package filtering, booking creation, and JWT authentication.',
        'Structured MongoDB queries and aggregations for package ratings, availability checks, and trip history.',
      ],
    },
  }
];

export const ARTICLES_DATA = [
  {
    id: 'nodejs-event-loop',
    title: 'Understanding the Node.js Event Loop',
    category: 'Backend & Runtime',
    status: 'Draft', // Change to 'Published' and add externalUrl when published
    date: 'Draft Outline • 2026',
    readingTime: '7 min read',
    externalUrl: '', // Add Medium / Dev.to / Hashnode / LinkedIn article URL when published
    platform: 'Technical Draft',
    accent: 'from-emerald-500/20 to-cyan-500/20',
    description:
      'A practical deep dive into libuv phases, microtask queues (process.nextTick vs Promises), and avoiding event-loop blocking in production APIs.',
    outline: [
      'Call stack, libuv thread pool, and non-blocking I/O fundamentals',
      'The 6 Event Loop phases: Timers, Pending, Poll, Check, and Close',
      'Microtasks priority: process.nextTick vs Promise callbacks',
      'Diagnosing event loop lag with worker threads & async patterns',
    ],
  },
  {
    id: 'jwt-auth-rbac',
    title: 'Authentication and Authorization Using JWT',
    category: 'Security & Auth',
    status: 'Draft',
    date: 'Draft Outline • 2026',
    readingTime: '8 min read',
    externalUrl: '',
    platform: 'Technical Draft',
    accent: 'from-amber-500/20 to-orange-500/20',
    description:
      'Designing secure stateless authentication in Express.js with short-lived access tokens, HttpOnly refresh token rotation, and RBAC middleware.',
    outline: [
      'Authentication vs Authorization: clean separation of concerns',
      'JWT anatomy (Header, Payload, Signature) and signing best practices',
      'Access + Refresh token rotation using HttpOnly, SameSite cookies',
      'Building reusable Role-Based Access Control (RBAC) Express middleware',
    ],
  },
  {
    id: 'mongodb-aggregation',
    title: 'MongoDB Aggregation Pipelines',
    category: 'Databases',
    status: 'Draft',
    date: 'Draft Outline • 2026',
    readingTime: '6 min read',
    externalUrl: '',
    platform: 'Technical Draft',
    accent: 'from-green-500/20 to-teal-500/20',
    description:
      'Transforming complex reporting queries into high-performance pipelines with $match, $group, $lookup, $facet, and index-aware stage ordering.',
    outline: [
      'When to choose Aggregation Pipelines over application-level loops',
      'Core stages: $match, $project, $unwind, $group, and $lookup',
      'Paginated analytics with $facet in enterprise dashboards',
      'Pipeline optimization: early $match filtering and compound indexes',
    ],
  },
  {
    id: 'data-structures-algorithms',
    title: 'Data Structures and Algorithms in Practice',
    category: 'Problem Solving',
    status: 'Draft',
    date: 'Draft Outline • 2026',
    readingTime: '9 min read',
    externalUrl: '',
    platform: 'Technical Draft',
    accent: 'from-indigo-500/20 to-blue-500/20',
    description:
      'Connecting core DSA patterns—hash maps, sliding windows, trees, and graphs—to real-world full-stack performance bottlenecks.',
    outline: [
      'Time & space complexity analysis for backend API endpoints',
      'Sliding window & hash map patterns for rate limiting and deduplication',
      'Tree structures in hierarchical permissions and nested categories',
      'Consistent daily problem-solving habits on LeetCode & HackerRank',
    ],
  },
  {
    id: 'ai-apps-mern-stack',
    title: 'Building AI Applications Using the MERN Stack',
    category: 'AI & Full Stack',
    status: 'Draft',
    date: 'Draft Outline • 2026',
    readingTime: '8 min read',
    externalUrl: '',
    platform: 'Technical Draft',
    accent: 'from-violet-500/20 to-cyan-500/20',
    description:
      'Architecting streaming LLM responses, vector search with MongoDB Atlas, prompt guardrails, and responsive AI UI patterns in React and Node.js.',
    outline: [
      'Server-Sent Events (SSE) & streaming responses from Express to React',
      'Managing API keys securely on the Node.js backend',
      'Retrieval-Augmented Generation (RAG) fundamentals with MongoDB vector search',
      'Handling rate limits, retries, and optimistic UI states gracefully',
    ],
  },
];

export const CODING_PROFILES = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'https://leetcode.com/u/Arun_kumar_ad/', // Replace with your handle
    url: PERSONAL_INFO.socials.leetcode,
    description:
      'Practicing Data Structures & Algorithms across arrays, trees, graphs, and dynamic programming to strengthen problem-solving efficiency.',
    stats: [
      { label: 'Problems Solved', value: 'Configure in portfolio.js' },
      { label: 'Focus Areas', value: 'DSA & Algorithms' },
    ],
    accent: 'amber',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'https://github.com/Arun26072001', // Replace with your real GitHub username to enable live public API stats
    githubUsername: '', // Set your exact GitHub username (e.g., 'octocat') to fetch verified public repo count
    url: PERSONAL_INFO.socials.github,
    description:
      'Hosting full-stack MERN projects, reusable React components, backend REST API templates, and open-source explorations.',
    stats: [
      { label: 'Public Repositories', value: 'Configure username' },
      { label: 'Primary Stack', value: 'JS / MERN' },
    ],
    accent: 'cyan',
  },
  // {
  //   id: 'hackerrank',
  //   name: 'HackerRank',
  //   handle: '@your-hackerrank-username', // Replace with your handle
  //   url: PERSONAL_INFO.socials.hackerrank,
  //   description:
  //     'Validating core fundamentals in JavaScript, Python, SQL queries, and algorithmic problem-solving challenges.',
  //   stats: [
  //     { label: 'Skill Tracks', value: 'JS • Python • SQL' },
  //     { label: 'Practice Focus', value: 'Problem Solving' },
  //   ],
  //   accent: 'emerald',
  // },
];
