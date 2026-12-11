export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface InternshipEntry {
  id: string;
  index: string;
  company: string;
  role: string;
  period: string;
  status: string;
  isOngoing: boolean;
  summary: string;
  responsibilities: string[];
  learningOutcomes: string[];
}

export type ProjectCategory = 'Web Development' | 'AI & Data' | 'Security';

export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  status: string;
  isPrototype?: boolean;
  summary: string;
  problemStatement: string;
  objectives: string[];
  keyFeatures: string[];
  technologies: string[];
  learningOutcomes: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  architectureSteps: string[];
}

export interface AchievementEntry {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  completionDate?: string;
  focus: string;
  description: string;
  certificateUrl?: string;
}

export interface CertificationGroup {
  id: string;
  groupTitle: string;
  providerShort: string;
  platformType: string;
  certificates: CertificateEntry[];
}

export interface CodingProfileEntry {
  id: string;
  platform: 'GitHub' | 'LeetCode' | 'LinkedIn';
  handle: string;
  url: string;
  description: string;
  actionLabel: string;
}

export const PERSONAL_INFO = {
  navLogo: 'K',
  fullName: 'Kavya M',
  shortName: 'Kavya',
  role: 'Computer and Communication Engineering Student',
  location: 'Tamil Nadu, India',
  email: 'tanvanthkaviya@gmail.com',
  headline: 'Building Ideas. Exploring Technology. Creating Impact.',
  intro:
    "I'm a Computer and Communication Engineering student focused on Artificial Intelligence, software engineering, and modern full-stack web development—transforming concepts into thoughtful, practical digital tools.",
  aboutBio:
    'A Computer and Communication Engineering student interested in Artificial Intelligence, software development, full-stack technologies and continuous learning.',
  aboutExtended:
    'Pursuing my B.E. at V.S.B. Engineering College, Karur under Anna University, I focus on strengthening core computer science fundamentals while building real applications, participating in hackathons, and gaining hands-on exposure to Generative AI workflows.',
  profileImagePath: '/images/kavya-profile.jpg',
  links: {
    github: 'https://github.com/kaavyaaahh-prog',
    leetcode: 'https://leetcode.com/u/kavyaxz/',
    linkedin: 'https://www.linkedin.com/in/kavya-m-4a60133aa/',
  },
};

export interface EducationEntry {
  id: string;
  stage: 'Undergraduate Education' | 'Higher Secondary Education' | 'School Education';
  periodLabel: string;
  institution: string;
  qualification: string;
  department?: string;
  university?: string;
  metricLabel?: string;
  metricValue?: string;
  location: string;
  highlights: string[];
}

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'undergraduate',
    stage: 'Undergraduate Education',
    periodLabel: '2025 – 2029 · Current Education',
    institution: 'V.S.B. Engineering College, Karur',
    qualification: 'Bachelor of Engineering (B.E.)',
    department: 'Computer and Communication Engineering',
    university: 'Anna University',
    metricLabel: 'Current CGPA',
    metricValue: '8.01 / 10',
    location: 'Karur, Tamil Nadu',
    highlights: [
      'Core focus on Data Structures, Object-Oriented Programming, and Database Management Systems.',
      'Active participant in inter-college technical symposiums, paper presentations, and 24-hour hackathons.',
      'Exploring Generative AI and full-stack web application development alongside coursework.',
    ],
  },
  {
    id: 'hsc',
    stage: 'Higher Secondary Education',
    periodLabel: 'Higher Secondary (HSC)',
    institution: 'Vivekananda Vidyalaya Matric Higher Secondary School, Muthur',
    qualification: 'Higher Secondary Certificate (HSC)',
    metricLabel: 'HSC Percentage',
    metricValue: '86%',
    location: 'Muthur, Tamil Nadu',
    highlights: [
      'Completed Higher Secondary Certificate (HSC) studies with an 86% score.',
      'Built strong analytical foundations in mathematics and computing principles.',
    ],
  },
  {
    id: 'school',
    stage: 'School Education',
    periodLabel: 'Foundational Schooling',
    institution: 'Vivekananda Vidyalaya Matric Higher Secondary School, Muthur',
    qualification: 'Secondary & Primary School Education',
    location: 'Muthur, Tamil Nadu',
    highlights: [
      'Completed foundational schooling at Vivekananda Vidyalaya Matric Higher Secondary School, Muthur.',
      'Developed disciplined study habits and early interest in science and technology.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    items: ['Java', 'Python', 'C', 'C++'],
  },
  {
    id: 'web',
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'Flask'],
  },
  {
    id: 'database',
    title: 'Database',
    items: ['MySQL', 'SQLite', 'DBMS'],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Problem Solving',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'interests',
    title: 'Interests',
    items: [
      'Artificial Intelligence',
      'Generative AI',
      'Full Stack Development',
      'Cloud Computing',
    ],
  },
];

export const INTERNSHIP_ENTRIES: InternshipEntry[] = [
  {
    id: 'livestream',
    index: '01',
    company: 'Live Stream Technologies',
    role: 'Generative AI Intern',
    period: 'June 2026',
    status: 'Completed',
    isOngoing: false,
    summary:
      'Completed structured internship training centered on Generative Artificial Intelligence fundamentals, prompt workflows, and practical AI tooling.',
    responsibilities: [
      'Studied core Generative AI model architectures and practical prompt-engineering workflows.',
      'Explored applying AI tools to everyday software problem-solving scenarios.',
      'Documented structured AI implementation patterns during guided technical sessions.',
    ],
    learningOutcomes: [
      'Stronger foundation in Artificial Intelligence and Generative AI concepts.',
      'Hands-on familiarity with integrating AI workflows into practical applications.',
    ],
  },
  {
    id: 'braineryspot',
    index: '02',
    company: 'Brainery Spot Technology',
    role: 'Artificial Intelligence Intern',
    period: '2026 – 2027 Programme',
    status: 'Ongoing / Enrolled',
    isOngoing: true,
    summary:
      'Selected for an Artificial Intelligence internship programme focused on building foundational AI knowledge and exploring practical applications of emerging technologies.',
    responsibilities: [
      'Building core AI competency through structured technical modules and guided exercises.',
      'Investigating real-world Artificial Intelligence use cases and software workflows.',
      'Practicing analytical problem-solving using modern AI tools and Python.',
    ],
    learningOutcomes: [
      'Expanding practical exposure to applied AI concepts throughout the 2026–2027 programme.',
      'Bridging academic engineering fundamentals with emerging AI workflows.',
    ],
  },
];

export const PROJECT_ENTRIES: ProjectEntry[] = [
  {
    id: 'retailiq',
    number: '01',
    title: 'RetailIQ — Sales & Inventory Copilot',
    subtitle: 'AI-Assisted Retail Analytics & Stock Intelligence',
    categories: ['Web Development', 'AI & Data'],
    status: 'Live Demo · Active Repository',
    summary:
      'A retail-focused Sales and Inventory Management System built to help store managers manage products, monitor stock levels, track sales performance, and receive AI-assisted restocking guidance.',
    problemStatement:
      'Store operators relying on disconnected spreadsheets lack unified visibility into stock depletion, low-stock thresholds, and actionable restocking decisions.',
    objectives: [
      'Unify product catalog management, sales tracking, and inventory visibility in one dashboard.',
      'Surface low-stock and out-of-stock alerts before inventory runs dry.',
      'Provide an AI Copilot powered by Gemini API for retail performance summaries and restocking priorities.',
    ],
    keyFeatures: [
      'Retail management dashboard with user authentication',
      'Product & inventory management with search and filtering',
      'Sales tracking and visual sales analytics',
      'Low-stock and out-of-stock threshold alerts',
      'Restocking management and AI Copilot business insights',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Python',
      'Django REST Framework',
      'SQLite',
      'Gemini API',
      'Postman',
    ],
    learningOutcomes: [
      'Designed RESTful APIs using Django REST Framework and verified endpoints with Postman.',
      'Connected a TypeScript + React client to an SQLite-backed Python service.',
      'Applied Gemini API reasoning to retail inventory and sales context.',
    ],
    liveDemoUrl: 'https://retailiq-sales-inventory-copilot.ai.studio/',
    githubUrl:
      'https://github.com/kaavyaaahh-prog/retailiq-sales-inventory-copilot',
    architectureSteps: [
      'React + TS Dashboard',
      'Django REST API',
      'SQLite Stock Ledger',
      'Threshold Engine',
      'Gemini AI Copilot',
    ],
  },
  {
    id: 'securedeploy',
    number: '02',
    title:
      'SecureDeploy AI — One-Click Pre-Deployment Security & Misconfiguration Scanner',
    subtitle: 'NIRAL Hackathon 2026 · Pre-Deployment Security Prototype',
    categories: ['Security', 'AI & Data'],
    status: 'Live Prototype · NIRAL Hackathon 2026',
    isPrototype: true,
    summary:
      'A security-focused developer tool created for NIRAL Hackathon 2026 to help identify potential configuration misconfigurations, exposed settings, and dependency risks prior to application deployment.',
    problemStatement:
      'Builders shipping fast prototypes frequently deploy with unsafe default configurations or overlooked dependency issues because manual pre-deployment checks are easy to skip.',
    objectives: [
      'Provide a streamlined pre-deployment scan workflow for project configuration and dependency checks.',
      'Present prioritized security findings with clear, AI-assisted remediation explanations.',
      'Support comparing scan results across iterations as a prototype foundation.',
    ],
    keyFeatures: [
      'Pre-deployment configuration and misconfiguration check workflow',
      'Dependency risk inspection prototype',
      'Prioritized security findings and risk summary view',
      'AI-assisted remediation guidance',
      'Hackathon prototype deployed for live evaluation',
    ],
    technologies: ['Python', 'Flask', 'SQLite', 'AI-Assisted Analysis'],
    learningOutcomes: [
      'Scoped, built, and deployed a working security scanner prototype within a 24-hour hackathon.',
      'Studied common pre-deployment web misconfigurations and dependency hygiene practices.',
      'Structured clear risk summaries and remediation workflows for developers.',
    ],
    liveDemoUrl: 'https://securedeploy-ai.ai.studio/',
    architectureSteps: [
      'Project Input',
      'Config Check',
      'Dependency Audit',
      'AI Risk Summary',
      'Remediation Guide',
    ],
  },
  {
    id: 'portfolio-builder',
    number: '03',
    title: 'AI-Powered Portfolio Builder & Internship Recommendation System',
    subtitle: 'Automated Student Portfolio & Career Matching Platform',
    categories: ['Web Development', 'AI & Data'],
    status: 'Implemented',
    summary:
      'A web application designed to help students generate structured professional portfolios directly from uploaded resume PDFs and discover relevant internship opportunities aligned with their skills, education, and interests.',
    problemStatement:
      'Students often spend hours manually formatting portfolios from scratch while struggling to filter fragmented internship listings that match their actual coursework and skill set.',
    objectives: [
      'Extract structured text and skill signals from student resume PDFs automatically.',
      'Generate an editable portfolio draft with live preview and publishing controls.',
      'Provide ATS-oriented resume feedback and targeted internship matching.',
    ],
    keyFeatures: [
      'Student registration, authentication, and profile management',
      'Resume PDF upload with automated text extraction',
      'AI-powered portfolio generation via Ollama Llama 3.1',
      'Interactive portfolio preview, editing, and publishing',
      'ATS resume scoring feedback',
    ],
    technologies: [
      'Python',
      'Flask',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
      'Ollama Llama 3.1',
    ],
    learningOutcomes: [
      'Architected relational database schemas in MySQL and backend routes in Flask.',
      'Integrated local LLM inference (Ollama Llama 3.1) for resume parsing and content structuring.',
      'Built clean multi-step authentication and editing workflows.',
    ],
    githubUrl: 'https://github.com/kaavyaaahh-prog/AI_Portfolio_Builder',
    architectureSteps: [
      'Resume PDF Upload',
      'Text Extraction',
      'Llama 3.1 Structuring',
      'ATS Score & Preview',
      'Published Portfolio',
    ],
  },
];

export const HACKATHON_FEATURE = {
  title: 'NIRAL Hackathon 2026',
  institution: 'Sri Shakthi Institute of Engineering and Technology, Coimbatore',
  format: '24-Hour Innovation Challenge',
  dates: 'December 3–4, 2026',
  projectTitle:
    'SecureDeploy AI — One-Click Pre-Deployment Security & Misconfiguration Scanner',
  projectDemoUrl: 'https://securedeploy-ai.ai.studio/',
  description:
    'Participated in a 24-hour intensive innovation challenge, collaborating from problem framing through live prototype deployment under real hackathon time constraints.',
  takeaways: [
    'Collaborated under a 24-hour deadline from concept validation to live demo.',
    'Practiced technical pitching and architectural trade-off prioritization.',
    'Applied security-first engineering principles in a team challenge environment.',
  ],
};

export const ACHIEVEMENT_ENTRIES: AchievementEntry[] = [
  {
    id: 'szikra',
    title: "Second Prize — Szikra'26",
    organization: 'Jai Shriram College',
    category: 'Competition Award',
    description:
      "Awarded Second Prize at Szikra'26 technical symposium hosted by Jai Shriram College.",
  },
  {
    id: 'paper',
    title: 'AI in Action — Paper Presentation',
    organization: 'Sri Eshwar College of Engineering',
    category: 'Technical Presentation',
    description:
      'Presented a technical paper titled "AI in Action" exploring practical Artificial Intelligence applications and workflows.',
  },
  {
    id: 'events',
    title: 'Inter-College Technical Events & Coding Hackathons',
    organization: 'Academic & Developer Community',
    category: 'Continuous Participation',
    description:
      'Actively competing in inter-college technical symposiums and coding hackathons to test problem-solving speed and build practical prototypes.',
  },
];

/**
 * Certifications & Professional Learning
 * Add verified certificates inside the matching provider's `certificates` array.
 * Empty provider groups are omitted from display until verified entries are added.
 */
export const CERTIFICATION_GROUPS: CertificationGroup[] = [
  {
    id: 'ibm',
    groupTitle: 'IBM Certifications',
    providerShort: 'IBM',
    platformType: 'IBM',
    certificates: [],
  },
  {
    id: 'hcl',
    groupTitle: 'HCL Certifications',
    providerShort: 'HCL',
    platformType: 'HCL',
    certificates: [],
  },
  {
    id: 'tata-forage',
    groupTitle: 'Tata Forage Job Simulations',
    providerShort: 'Tata Forage',
    platformType: 'Tata · Forage',
    certificates: [],
  },
  {
    id: 'other-forage',
    groupTitle: 'Other Forage Job Simulations',
    providerShort: 'Forage',
    platformType: 'Forage',
    certificates: [],
  },
  {
    id: 'infosys-springboard',
    groupTitle: 'Infosys Springboard Certifications',
    providerShort: 'Infosys Springboard',
    platformType: 'Infosys Springboard',
    certificates: [
      {
        id: 'oop-python',
        title: 'Object-Oriented Programming using Python',
        issuer: 'Infosys Springboard',
        focus: 'Object-Oriented Design & Python',
        description:
          'Completed coursework covering classes, inheritance, encapsulation, polymorphism, and object-oriented software design in Python.',
      },
    ],
  },
  {
    id: 'scaler-topics',
    groupTitle: 'Scaler Topics Certifications',
    providerShort: 'Scaler Topics',
    platformType: 'Scaler Topics',
    certificates: [
      {
        id: 'dbms-scaler',
        title: 'Database Management System',
        issuer: 'Scaler Topics',
        focus: 'Relational Databases & Normalization',
        description:
          'Learned relational database architecture, ER modeling, normalization principles, indexing, and SQL querying fundamentals.',
      },
    ],
  },
  {
    id: 'csc',
    groupTitle: 'CSC Computer Education Certifications',
    providerShort: 'CSC Computer Education',
    platformType: 'CSC Computer Education',
    certificates: [
      {
        id: 'adpp-csc',
        title: 'Advanced Diploma in Python Programming',
        issuer: 'CSC Computer Education',
        focus: 'Core & Applied Python',
        description:
          'Comprehensive training in Python syntax, data structures, modular programming, and practical application logic.',
      },
    ],
  },
];

export const CODING_PROFILES: CodingProfileEntry[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@kaavyaaahh-prog',
    url: 'https://github.com/kaavyaaahh-prog',
    description:
      'Exploring software architecture, sharing academic and personal repositories, and documenting full-stack and AI projects.',
    actionLabel: 'Visit GitHub',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: '@kavyaxz',
    url: 'https://leetcode.com/u/kavyaxz/',
    description:
      'Practicing algorithmic challenges to sharpen logic, time-space analysis, and data structure fluency.',
    actionLabel: 'Visit LeetCode',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'Kavya M',
    url: 'https://www.linkedin.com/in/kavya-m-4a60133aa/',
    description:
      'Connecting with engineers, sharing internship milestones, hackathon learnings, and academic progress.',
    actionLabel: 'Connect on LinkedIn',
  },
];
