export type CourseCategory =
  | 'all'
  | 'programming'
  | 'data'
  | 'erp'
  | 'school';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  mode: string;
  audience: string;
  summary: string;
  skills: string[];
  syllabus: {
    module: string;
    topics: string[];
  }[];
  outcome: string;
}

export interface HeroIdeTrack {
  id: string;
  label: string;
  fileName: string;
  courseId: string;
  duration: string;
  labSplit: string;
  codeLines: {
    lineNum: string;
    content: string;
    accent?: 'keyword' | 'string' | 'comment' | 'highlight';
  }[];
  highlights: string[];
}

export interface AdvantageItem {
  number: string;
  title: string;
  metric: string;
  description: string;
  span: 'wide' | 'narrow';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  locality: string;
  courseTaken: string;
  rating: number;
  beforeOutcome: string;
  quote: string;
}

export const PHONE_DISPLAY = '09313625773';
export const PHONE_HREF = 'tel:09313625773';
export const CAMPUS_ADDRESS =
  '61, Mathura Road Flyover, Hari Nagar Ashram, Near Hari Mandir, New Delhi - 110014';

export const COURSE_TABS: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Courses' },
  { id: 'programming', label: 'Programming & Full-Stack' },
  { id: 'data', label: 'Data Science & BI' },
  { id: 'erp', label: 'Office, Tally & ERP' },
  { id: 'school', label: 'School & Foundation (Class 6–12)' },
];

export const TERMINAL_TRACKS: string[] = [
  'Initializing Full-Stack Python & React Career Track...',
  'Mastering Data Science, SQL & Power BI Dashboards...',
  'Configuring Tally Prime GST & Enterprise ERP Workflows...',
  'Building Strong Foundations in C, C++, Java & CBSE CS...',
];

export const HERO_IDE_TRACKS: HeroIdeTrack[] = [
  {
    id: 'programming',
    label: 'Programming',
    fileName: 'core_java_dsa.java',
    courseId: 'c-cpp-java',
    duration: '4 Months · 1:1 Practical Lab',
    labSplit: '70% Hands-on Coding / 30% Theory',
    codeLines: [
      { lineNum: '01', content: 'public class CareerFoundation {', accent: 'keyword' },
      { lineNum: '02', content: '  String[] stack = {"C", "C++", "Core Java", "DSA"};', accent: 'string' },
      { lineNum: '03', content: '  int labPracticeRatio = 100; // Personal workstation', accent: 'comment' },
      { lineNum: '04', content: '  boolean interviewReady = true;', accent: 'highlight' },
      { lineNum: '05', content: '}' },
    ],
    highlights: [
      'Pointers, Memory Management & Modular Logic in C',
      'Object-Oriented Architecture & STL in C++',
      'Core Java Collections, Exception Handling & JDBC',
    ],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    fileName: 'analytics_pipeline.py',
    courseId: 'python-data-science',
    duration: '5 Months · Live Datasets',
    labSplit: 'Real Business Case Studies',
    codeLines: [
      { lineNum: '01', content: 'import pandas as pd', accent: 'keyword' },
      { lineNum: '02', content: 'import powerbi_connector as pbi', accent: 'keyword' },
      { lineNum: '03', content: 'df = pd.read_sql("SELECT * FROM sales_2026", db)', accent: 'string' },
      { lineNum: '04', content: 'pbi.publish_executive_dashboard(df, kpi="Revenue")', accent: 'highlight' },
      { lineNum: '05', content: '# Ready for Data Analyst & MIS Roles', accent: 'comment' },
    ],
    highlights: [
      'Python Scripting, NumPy & Pandas Data Cleaning',
      'Complex SQL Joins, Subqueries & Aggregations',
      'Interactive Power BI DAX Models & Executive Dashboards',
    ],
  },
  {
    id: 'erp',
    label: 'Accounting & ERP',
    fileName: 'gst_ledger_audit.erp',
    courseId: 'tally-prime-gst',
    duration: '3 Months · Practical Billing',
    labSplit: 'Live GST Returns & MIS Excel',
    codeLines: [
      { lineNum: '01', content: 'MODULE: TallyPrime_4_Enterprise', accent: 'keyword' },
      { lineNum: '02', content: 'TAX_ENGINE: GSTR-1, GSTR-3B, e-Invoicing, TDS', accent: 'string' },
      { lineNum: '03', content: 'EXCEL_MIS: XLOOKUP, Pivot Tables, Payroll Macros', accent: 'highlight' },
      { lineNum: '04', content: 'PLACEMENT_TARGET: Accounts & Finance Executive', accent: 'comment' },
    ],
    highlights: [
      'Company Creation, Cost Centres & Inventory Valuation',
      'End-to-End GST Billing, e-Way Bill & Return Reconciliation',
      'Advanced Excel Automation for Financial MIS Reporting',
    ],
  },
  {
    id: 'web',
    label: 'Web Tech',
    fileName: 'fullstack_app.tsx',
    courseId: 'fullstack-web',
    duration: '6 Months · 4 Live Projects',
    labSplit: 'Portfolio & GitHub Deployment',
    codeLines: [
      { lineNum: '01', content: 'import { Server } from "express";', accent: 'keyword' },
      { lineNum: '02', content: 'const stack = ["HTML5", "CSS3", "React", "Node.js"];', accent: 'string' },
      { lineNum: '03', content: 'deployPortfolio({ student: "Ashram_Batch_2026" });', accent: 'highlight' },
      { lineNum: '04', content: '// Weekly code reviews & mock technical interviews', accent: 'comment' },
    ],
    highlights: [
      'Responsive UI Engineering with HTML5, CSS3 & Modern JS',
      'Component Architecture, Hooks & State in React',
      'REST APIs with Node.js, Express & Database Integration',
    ],
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'fullstack-web',
    code: 'ACTC-FS01',
    title: 'Full-Stack Web Development',
    category: 'programming',
    categoryLabel: 'Programming & Full-Stack',
    duration: '6 Months',
    mode: 'Offline Lab + Practical',
    audience: 'College Graduates & Job Seekers',
    summary:
      'Build production-ready responsive web applications from semantic HTML5 and modern CSS3 to interactive React frontends and Node.js backend APIs.',
    skills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React', 'Node.js', 'Git'],
    outcome: '4 Deployed Portfolio Projects + Technical Interview Prep',
    syllabus: [
      {
        module: '01. Semantic Web & Modern Layout Systems',
        topics: ['HTML5 Accessibility & Forms', 'CSS3 Flexbox, Grid & Responsive Breakpoints', 'Tailwind Utility Workflows'],
      },
      {
        module: '02. JavaScript Core & DOM Engineering',
        topics: ['ES6+ Modules, Async/Await & Fetch APIs', 'Client-Side State & Event Architecture', 'Debugging & Browser DevTools'],
      },
      {
        module: '03. React & Node.js Full-Stack Integration',
        topics: ['React Components, Hooks & Routing', 'REST APIs with Node.js & Express', 'SQL/NoSQL Persistence & Hosting'],
      },
    ],
  },
  {
    id: 'python-data-science',
    code: 'ACTC-DS02',
    title: 'Python & Data Science / Power BI Analytics',
    category: 'data',
    categoryLabel: 'Data Science & BI',
    duration: '5 Months',
    mode: 'Offline Lab + Practical',
    audience: 'Graduates, Analysts & Working Professionals',
    summary:
      'Master analytical programming with Python, clean and model business datasets using Pandas and SQL, and design executive dashboards in Power BI.',
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'DAX'],
    outcome: '3 Real-World Analytics Dashboards & Case Portfolio',
    syllabus: [
      {
        module: '01. Python Programming for Data',
        topics: ['Data Structures, Functions & File Handling', 'NumPy Vectorization & Pandas DataFrames', 'Data Cleaning & Exploratory Analysis'],
      },
      {
        module: '02. Relational Databases & SQL Querying',
        topics: ['Schema Design & Normalization', 'Joins, Window Functions & Aggregations', 'Connecting Databases to Python Scripts'],
      },
      {
        module: '03. Power BI Visualization & Storytelling',
        topics: ['Power Query ETL Transformations', 'DAX Measures & Time Intelligence', 'Interactive Executive Dashboards'],
      },
    ],
  },
  {
    id: 'c-cpp-java',
    code: 'ACTC-PR03',
    title: 'C, C++ & Core Java Programming',
    category: 'programming',
    categoryLabel: 'Programming & Full-Stack',
    duration: '4 Months',
    mode: 'Offline Lab + Practical',
    audience: 'B.Tech, BCA, MCA & Engineering Aspirants',
    summary:
      'Build rock-solid algorithmic thinking, memory-level clarity in C/C++, and enterprise object-oriented programming mastery in Core Java.',
    skills: ['C Language', 'C++ OOP', 'Core Java', 'Collections', 'DSA Basics'],
    outcome: 'Strong Coding Test & Campus Placement Readiness',
    syllabus: [
      {
        module: '01. Structured Programming in C',
        topics: ['Control Flow, Functions & Recursion', 'Arrays, Pointers & Dynamic Memory', 'File I/O & Modular Code Design'],
      },
      {
        module: '02. Object-Oriented C++ & Problem Solving',
        topics: ['Classes, Inheritance & Polymorphism', 'Templates & Standard Template Library (STL)', 'Sorting, Searching & Linked Lists'],
      },
      {
        module: '03. Core Java Application Development',
        topics: ['JVM Architecture & OOP Principles', 'Exception Handling, Multithreading & Streams', 'Collections Framework & JDBC Connectivity'],
      },
    ],
  },
  {
    id: 'tally-prime-gst',
    code: 'ACTC-AC04',
    title: 'Tally Prime with GST & Advanced Excel',
    category: 'erp',
    categoryLabel: 'Office, Tally & ERP',
    duration: '3 Months',
    mode: 'Offline Lab + Practical',
    audience: 'Commerce Students, Accountants & Business Owners',
    summary:
      'Practical accounting, GST billing, TDS compliance, inventory control, and corporate MIS spreadsheet automation designed for Delhi NCR finance roles.',
    skills: ['Tally Prime', 'GST Returns', 'TDS & Payroll', 'Advanced Excel', 'MIS'],
    outcome: 'Job-Ready Accounts Executive & Billing Specialist',
    syllabus: [
      {
        module: '01. Accounting & Tally Prime Architecture',
        topics: ['Voucher Entry, Ledgers & Balance Sheets', 'Inventory Batches, Godowns & Cost Centres', 'Bank Reconciliation & Payroll Processing'],
      },
      {
        module: '02. Live GST & Statutory Compliance',
        topics: ['CGST, SGST, IGST Configuration & HSN Codes', 'GSTR-1, GSTR-3B, e-Way Bill & e-Invoicing', 'TDS Deduction & Reconciliation Workflows'],
      },
      {
        module: '03. Advanced Excel for Corporate MIS',
        topics: ['VLOOKUP, XLOOKUP, INDEX-MATCH & Nested IFs', 'Pivot Tables, Slicers & Dynamic Charts', 'Data Validation & Reporting Automation'],
      },
    ],
  },
  {
    id: 'oracle-erp',
    code: 'ACTC-DB05',
    title: 'Oracle Database & Enterprise Software Modules',
    category: 'erp',
    categoryLabel: 'Office, Tally & ERP',
    duration: '4 Months',
    mode: 'Offline Lab + Practical',
    audience: 'IT Graduates & Backend / Operations Professionals',
    summary:
      'Deep-dive into enterprise relational databases, Oracle SQL, PL/SQL stored procedures, and structured business ERP data workflows.',
    skills: ['Oracle SQL', 'PL/SQL', 'Triggers', 'ERP Workflows', 'Data Modeling'],
    outcome: 'Enterprise Database & Backend Operations Proficiency',
    syllabus: [
      {
        module: '01. Relational Architecture & Oracle SQL',
        topics: ['DDL, DML, Constraints & Indexing', 'Multi-Table Joins & Analytical Queries', 'Views, Sequences & Performance Tuning'],
      },
      {
        module: '02. PL/SQL Programming & Automation',
        topics: ['Cursors, Stored Procedures & Functions', 'Database Triggers & Exception Handling', 'Package Modularization'],
      },
      {
        module: '03. Enterprise ERP Data Modules',
        topics: ['Procurement, Inventory & Order-to-Cash Schemas', 'Audit Trails & Role-Based Access Patterns', 'Reporting Exports & Backup Practices'],
      },
    ],
  },
  {
    id: 'school-cs',
    code: 'ACTC-SC06',
    title: 'Computer Fundamentals & School CS (CBSE Class 6–12)',
    category: 'school',
    categoryLabel: 'School & Foundation (Class 6–12)',
    duration: 'Academic Term / 3–6 Months',
    mode: 'Offline Lab + Practical',
    audience: 'CBSE / ICSE Students (Classes 6 to 12)',
    summary:
      'Focused board-exam and practical file preparation in Python, SQL, Computer Networks, and Office productivity with personal mentor guidance.',
    skills: ['CBSE Python', 'MySQL', 'Networking', 'MS Office', 'Practical Viva'],
    outcome: 'High Board Exam Practical Scores & Early Logic Clarity',
    syllabus: [
      {
        module: '01. Class 6–10 Digital Fluency & Logic',
        topics: ['Operating Systems, MS Word, Excel & PowerPoint', 'HTML Web Design & Visual Programming', 'Cyber Safety & Scratch / Python Basics'],
      },
      {
        module: '02. Class 11–12 CBSE Python & Data Handling',
        topics: ['Functions, File Handling (CSV/Binary) & Stacks', 'MySQL Queries & Python-MySQL Connectivity', 'Computer Networks & Protocol Concepts'],
      },
      {
        module: '03. Practical File, Project & Mock Viva',
        topics: ['Complete CBSE Practical Record Guidance', 'Live Coding Mock Tests & Past Paper Drills', '1-on-1 Doubt Clearing Before Exams'],
      },
    ],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01.',
    title: '25+ Years of Teaching Excellence in South Delhi',
    metric: 'Est. 1999 · Hari Nagar Ashram',
    description:
      'Founded at Mathura Road Flyover, ACTC has guided three generations of students across Ashram, Lajpat Nagar, Bhogal, and Maharani Bagh with consistent academic discipline.',
    span: 'wide',
  },
  {
    number: '02.',
    title: '1:1 Practical Lab Sessions & Live Projects',
    metric: 'Dedicated Workstation Per Student',
    description:
      'Every concept taught in class is immediately coded, tested, and debugged on individual lab systems with faculty supervision.',
    span: 'narrow',
  },
  {
    number: '03.',
    title: 'Dedicated Job Placement & Interview Prep',
    metric: 'Resume, Mock Tech Rounds & Referrals',
    description:
      'Structured portfolio reviews, practical coding tests, and employer connections across Delhi NCR IT firms and accounts departments.',
    span: 'narrow',
  },
  {
    number: '04.',
    title: 'Affordable Fee Structure with Easy Installments',
    metric: 'Transparent Fees · Flexible Batches',
    description:
      'Career-grade technical education accessible to students and working professionals, with morning, afternoon, and evening schedules and monthly installment plans.',
    span: 'wide',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rohan-sharma',
    name: 'Rohan Sharma',
    role: 'Junior Frontend Developer, Okhla Phase II',
    locality: 'Lajpat Nagar',
    courseTaken: 'Full-Stack Web Development',
    rating: 5,
    beforeOutcome: 'From B.Com graduate with zero coding background to 3 deployed React projects in 6 months',
    quote:
      'At ACTC, faculty never rush through slides. Every HTML, JavaScript, and React concept was typed and debugged line by line in the lab until I could build complete apps on my own.',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'Accounts & GST Executive, Nehru Place',
    locality: 'Hari Nagar Ashram',
    courseTaken: 'Tally Prime with GST & Advanced Excel',
    rating: 5,
    beforeOutcome: 'Cleared practical GST & Excel assessment within 2 weeks of completing the 3-month batch',
    quote:
      'Unlike institutes that only teach textbook theory, ACTC made us practice live GSTR-1 reconciliation, e-Way bills, and XLOOKUP MIS sheets every day. That hands-on confidence got me hired.',
  },
  {
    id: 'ankit-verma',
    name: 'Ankit Verma',
    role: 'B.Tech CSE Student (3rd Year)',
    locality: 'Bhogal',
    courseTaken: 'C, C++ & Core Java Programming',
    rating: 5,
    beforeOutcome: 'Improved university coding lab grades and cleared campus technical screening',
    quote:
      'Walking distance from Ashram Metro made evening batches super convenient after college. My concepts in pointers, OOP, and Java collections finally clicked because of 1-on-1 lab attention.',
  },
  {
    id: 'sneha-gupta',
    name: 'Sneha Gupta',
    role: 'MIS & Data Analyst, South Extension',
    locality: 'Sarai Kale Khan',
    courseTaken: 'Python & Data Science / Power BI Analytics',
    rating: 4,
    beforeOutcome: 'Transitioned from manual Excel reporting to automated Python & Power BI dashboards',
    quote:
      'The faculty patiently walked me through SQL joins, Pandas data cleaning, and Power BI DAX measures using real retail datasets. I now automate weekly reports at my office in minutes.',
  },
];
