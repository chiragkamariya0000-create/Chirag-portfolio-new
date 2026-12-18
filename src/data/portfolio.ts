export interface SubjectResult {
  code: string;
  name: string;
  type: "Theory" | "Practical" | "Non-Credit";
  totalCredits: number | null;
  earnedCredits: number | null;
  grade: string;
}

export interface SemesterResult {
  id: string;
  semesterNumber: string;
  title: string;
  examSession: string;
  status: string;
  result: string;
  sgpa: string;
  totalCredits: number;
  earnedCredits: number;
  highlightSummary: string;
  subjects: SubjectResult[];
}

export interface SchoolQualification {
  level: string;
  board: string;
  school: string;
  year: string;
  score: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  code: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role?: string;
  duration?: string;
  description: string;
  highlights: string[];
  contribution?: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  caseStudy?: CaseStudy;
}

export interface CaseStudy {
  tagline: string;
  platform: string;
  problem: string;
  solution: string;
  features: { title: string; short: string }[];
  architecture: { label: string; items: string[] }[];
}

export interface CertificationItem {
  file?: string;
  id: string;
  title: string;
  issuer: string;
  detail: string;
  category: "Cyber Security" | "Programming" | "Athletics & Co-Curricular";
}

export const portfolioData = {
  brand: {
    projectName: "DRIVE",
    ownerName: "Chirag Kamariya",
    title: "Software Developer",
    subtitle: "B.Tech CSE (Cyber Security) Undergrad · AITR, Indore",
    tagline:
      "Engineering fast, dependable web interfaces and software systems. Pursuing a B.Tech in Computer Science (Cyber Security) at AITR, Indore, with hands-on experience leading frontend development on real-time web and Android platforms.",
    availability: "Actively seeking Frontend & Software Engineering internships",
    location: "Indore, Madhya Pradesh, India",
    portraitImage: "/images/chirag-portrait.jpg",
    heroImage: "/images/hero-showroom.jpg",
    cockpitImage: "/images/cockpit-interior.jpg",
  },

  carSections: [
    { id: "home", code: "00", part: "Showroom Exterior", zone: "exterior" },
    { id: "about", code: "01", part: "Driver Cockpit", zone: "cockpit" },
    { id: "education", code: "02", part: "ECU & Powertrain", zone: "engine" },
    { id: "skills", code: "03", part: "Chassis Blueprint", zone: "chassis" },
    { id: "projects", code: "04", part: "Track Prototype", zone: "aero" },
    { id: "resume", code: "05", part: "Owner's Manual", zone: "glovebox" },
    { id: "achievements", code: "06", part: "Lap Records", zone: "podium" },
    { id: "contact", code: "08", part: "Tail-Light Bar", zone: "rear" },
  ] as const,

  contact: {
    email: "chiragkamariya0000@gmail.com",
    github: "https://github.com/chiragkamariya0000-create",
    linkedin: "https://www.linkedin.com/in/chirag-kamariya-98a255331",
    resumePath: "/Chirag_Resume.pdf",
    location: "Indore, Madhya Pradesh, India",
  },

  about: {
    headline: "Built for Precision. Driven by Code.",
    paragraphs: [
      "I am a Computer Science & Engineering (Cyber Security) undergraduate at Acropolis Institute of Technology & Research, Indore (affiliated to RGPV, Bhopal, 2024–2028), focused on frontend development, software engineering, and Data Structures & Algorithms.",
      "I led the frontend development of RapidResQ, a real-time emergency incident reporting and response platform spanning web and Android, working across interactive GPS maps, offline report queuing, live status tracking, and operations dashboards.",
      "Beyond software, competing in State and District-level Cricket and departmental coding events has strengthened my adaptability, calm execution under pressure, and collaborative teamwork.",
    ],
    specs: [
      { label: "Degree", value: "B.Tech CSE (Cyber Security)" },
      { label: "Institution", value: "AITR, Indore (RGPV)" },
      { label: "Focus", value: "Frontend & Software Engineering" },
      { label: "Status", value: "Open to Internships" },
    ],
    strengths: ["Adaptability", "Teamwork Ability"],
    interests: ["Data Structures & Algorithms", "Web Development"],
  },

  education: {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    specialization: "Cyber Security",
    institution: "Acropolis Institute of Technology & Research (AITR), Indore",
    university: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal",
    duration: "2024 – 2028",
    cgpa: "6.97",
    totalCreditsEarned: "90 / 90",
    semesters: [
      {
        id: "sem-1",
        semesterNumber: "SEM 01",
        title: "Semester I",
        examSession: "December 2024",
        status: "Regular",
        result: "PASS",
        sgpa: "6.95",
        totalCredits: 21,
        earnedCredits: 21,
        highlightSummary:
          "Strong practical execution with A grades across Basic Computer Engineering, Mechanical, Civil, and Language Lab.",
        subjects: [
          {
            code: "BT102",
            name: "Mathematics-I",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "C+",
          },
          {
            code: "BT201",
            name: "Engineering Physics",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C+",
          },
          {
            code: "BT203",
            name: "Basic Mechanical Engineering",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C+",
          },
          {
            code: "BT204",
            name: "Basic Civil Engineering & Mechanics",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "B+",
          },
          {
            code: "BT205",
            name: "Basic Computer Engineering",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C+",
          },
          {
            code: "BT201 [P]",
            name: "Engineering Physics",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B+",
          },
          {
            code: "BT203 [P]",
            name: "Basic Mechanical Engineering",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "BT204 [P]",
            name: "Basic Civil Engineering & Mechanics",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "BT205 [P]",
            name: "Basic Computer Engineering",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "BT206 [P]",
            name: "Language Lab & Seminars",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
        ],
      },
      {
        id: "sem-2",
        semesterNumber: "SEM 02",
        title: "Semester II",
        examSession: "June 2025",
        status: "Regular",
        result: "PASS",
        sgpa: "7.14",
        totalCredits: 21,
        earnedCredits: 21,
        highlightSummary:
          "Upward SGPA progression with A+ in Manufacturing Practices [P] and A grades in Chemistry [P] & English [P].",
        subjects: [
          {
            code: "BT101",
            name: "Engineering Chemistry",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C",
          },
          {
            code: "BT103",
            name: "English for Communication",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "B+",
          },
          {
            code: "BT104",
            name: "Basic Electrical & Electronics Engineering",
            type: "Theory",
            totalCredits: 2,
            earnedCredits: 2,
            grade: "B",
          },
          {
            code: "BT105",
            name: "Engineering Graphics",
            type: "Theory",
            totalCredits: 2,
            earnedCredits: 2,
            grade: "B+",
          },
          {
            code: "BT202",
            name: "Mathematics-II",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "C+",
          },
          {
            code: "BT101 [P]",
            name: "Engineering Chemistry",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "BT103 [P]",
            name: "English for Communication",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "BT104 [P]",
            name: "Basic Electrical & Electronics Engineering",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B+",
          },
          {
            code: "BT105 [P]",
            name: "Engineering Graphics",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "C",
          },
          {
            code: "BT106 [P]",
            name: "Manufacturing Practices",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A+",
          },
          {
            code: "BT108 [P]",
            name: "Swachh Bharat Unnat Bharat Abhiyan / Rural Outreach",
            type: "Practical",
            totalCredits: 2,
            earnedCredits: 2,
            grade: "B+",
          },
        ],
      },
      {
        id: "sem-3",
        semesterNumber: "SEM 03",
        title: "Semester III",
        examSession: "December 2025",
        status: "Regular",
        result: "PASS",
        sgpa: "7.46",
        totalCredits: 24,
        earnedCredits: 24,
        highlightSummary:
          "Peak SGPA (7.46); A+ in Evaluation of Internship-I and A grades in Python Workshop, OOP [P], and Digital Systems [P].",
        subjects: [
          {
            code: "CY301",
            name: "Technical Communication",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "B+",
          },
          {
            code: "CY302",
            name: "Fundamentals of Cryptography",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "C+",
          },
          {
            code: "CY303",
            name: "Data Structures",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "B",
          },
          {
            code: "CY304",
            name: "Digital Systems",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C+",
          },
          {
            code: "CY305",
            name: "Object Oriented Programming & Methodology",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "B",
          },
          {
            code: "BT107 [P]",
            name: "Evaluation of Internship-I",
            type: "Practical",
            totalCredits: 2,
            earnedCredits: 2,
            grade: "A+",
          },
          {
            code: "CY303 [P]",
            name: "Data Structures",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B",
          },
          {
            code: "CY304 [P]",
            name: "Digital Systems",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "CY305 [P]",
            name: "Object Oriented Programming & Methodology",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "A",
          },
          {
            code: "CY306 [P]",
            name: "Computer Workshop (Python Programming)",
            type: "Practical",
            totalCredits: 2,
            earnedCredits: 2,
            grade: "A",
          },
          {
            code: "BT308 [N]",
            name: "Indian Constitution (Opted)",
            type: "Non-Credit",
            totalCredits: null,
            earnedCredits: null,
            grade: "NA",
          },
        ],
      },
      {
        id: "sem-4",
        semesterNumber: "SEM 04",
        title: "Semester IV",
        examSession: "June 2026",
        status: "Regular",
        result: "PASS",
        sgpa: "6.33",
        totalCredits: 24,
        earnedCredits: 24,
        highlightSummary:
          "Core systems & security semester with A in Adv. Python Programming [P], B+ in OS [P] & DBMS [P], and B in Cyber Security.",
        subjects: [
          {
            code: "CY401",
            name: "Introduction to Linear Algebra",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "C+",
          },
          {
            code: "CY402",
            name: "Fundamental of Cyber Security",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "B",
          },
          {
            code: "CY403",
            name: "Computer Networks",
            type: "Theory",
            totalCredits: 4,
            earnedCredits: 4,
            grade: "D",
          },
          {
            code: "CY404",
            name: "Operating Systems",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C+",
          },
          {
            code: "CY405",
            name: "Database Management System",
            type: "Theory",
            totalCredits: 3,
            earnedCredits: 3,
            grade: "C+",
          },
          {
            code: "CY402 [P]",
            name: "Fundamental of Cyber Security",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B",
          },
          {
            code: "CY403 [P]",
            name: "Computer Networks",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B",
          },
          {
            code: "CY404 [P]",
            name: "Operating Systems",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B+",
          },
          {
            code: "CY405 [P]",
            name: "Database Management System",
            type: "Practical",
            totalCredits: 1,
            earnedCredits: 1,
            grade: "B+",
          },
          {
            code: "CY406 [P]",
            name: "Computer Workshop: Adv. Python Programming",
            type: "Practical",
            totalCredits: 2,
            earnedCredits: 2,
            grade: "A",
          },
          {
            code: "BT408I [N]",
            name: "Android Application Development (Opted)",
            type: "Non-Credit",
            totalCredits: null,
            earnedCredits: null,
            grade: "NA",
          },
          {
            code: "BT409I [N]",
            name: "Indian Knowledge System (Opted)",
            type: "Non-Credit",
            totalCredits: null,
            earnedCredits: null,
            grade: "NA",
          },
        ],
      },
    ] as SemesterResult[],
    schooling: [
      {
        level: "Secondary School Certificate (10+2)",
        board: "ISC",
        school: "Rani LaxmiBai Public School, Datia",
        year: "2024",
        score: "71.4%",
      },
      {
        level: "High School Certificate (10th)",
        board: "ICSE",
        school: "Rani LaxmiBai Public School, Datia",
        year: "2022",
        score: "81.17%",
      },
    ] as SchoolQualification[],
  },

  skills: [
    {
      id: "core-cs",
      code: "01 // CORE",
      category: "Languages & CS Fundamentals",
      items: [
        "C++",
        "Python",
        "Object-Oriented Programming (OOPs)",
        "Data Structures & Algorithms (DSA)",
        "DBMS",
      ],
    },
    {
      id: "frontend-mobile",
      code: "02 // INTERFACE",
      category: "Frontend & Mobile Engineering",
      items: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Capacitor (Android)",
        "MapLibre / Leaflet",
        "GPS Integration",
      ],
    },
    {
      id: "backend-realtime",
      code: "03 // POWERTRAIN",
      category: "Backend, Real-Time & APIs",
      items: [
        "Node.js",
        "Express",
        "REST APIs",
        "PostgreSQL",
        "Socket.IO",
        "Firebase Cloud Messaging",
        "Web Push",
        "Gemini API",
      ],
    },
    {
      id: "tools-platforms",
      code: "04 // PIT CREW",
      category: "Developer Tools & Deployment",
      items: ["VS Code", "Git", "GitHub", "Render"],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "rapidresq",
      title: "RapidResQ",
      subtitle: "Real-Time Emergency Incident Reporting & Response Platform",
      role: "Frontend Developer (Lead)",
      duration: "Sep 2026 – Dec 2026",
      description:
        "Full-stack emergency response platform for web and Android. Enables citizens to submit incident or SOS reports with GPS/map location and optional media, then track status updates with offline report queuing.",
      highlights: [
        "Citizen SOS and incident reporting with interactive MapLibre/Leaflet GPS location and media upload",
        "Offline report queuing with automatic sync when connectivity returns",
        "Real-time operations dashboards, staff verification, and team dispatch over Socket.IO",
        "Opt-in responder live-location sharing activated only after selecting 'En route'",
        "OTP-protected staff access, role-based permissions, audit trails, email/push alerts, and analytics",
        "AI triage powered by a local Naive Bayes model with optional Gemini suggestions while staff retain full decision control",
      ],
      contribution:
        "Led frontend architecture and user interface implementation across citizen incident submission, real-time status tracking, interactive maps, and operations dashboards for web and Android (Capacitor).",
      techStack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "REST APIs",
        "PostgreSQL",
        "Socket.IO",
        "Capacitor (Android)",
        "MapLibre / Leaflet",
        "GPS",
        "Firebase Cloud Messaging",
        "Web Push",
        "Gemini API",
        "Render",
      ],
      githubUrl: "https://github.com/rajkaran-apg/Rapid-ResQ",
      liveUrl: "https://rapid-res-q-red.vercel.app/",
      caseStudy: {
        tagline: "Report. Respond. Resolve — in real time.",
        platform: "Web + Android",
        problem:
          "In an emergency, people need a fast way to report what is happening and where, and responders need to see those reports as they arrive and know who is handling them.",
        solution:
          "RapidResQ lets citizens submit incident or SOS reports with GPS/map location and optional media, queues reports offline and syncs them when connectivity returns, and gives staff real-time dashboards for verification and team dispatch.",
        // One short title and card text per highlight, in the same order as `highlights`
        features: [
          { title: "SOS & incident reports", short: "GPS map location with optional media" },
          { title: "Offline queue", short: "Reports sync when connectivity returns" },
          { title: "Live operations", short: "Real-time dashboards and team dispatch" },
          { title: "Responder location", short: "Opt-in sharing, only once 'En route'" },
          { title: "Secure staff access", short: "OTP, roles, audit trails, analytics" },
          { title: "AI-assisted triage", short: "Naive Bayes model, staff decide" },
        ],
        architecture: [
          { label: "Clients", items: ["React", "Vite", "Tailwind CSS", "Capacitor (Android)", "MapLibre / Leaflet", "GPS"] },
          { label: "API & real-time", items: ["Node.js", "Express", "REST APIs", "Socket.IO"] },
          { label: "Data & services", items: ["PostgreSQL", "Firebase Cloud Messaging", "Web Push", "Gemini API"] },
        ],
      },
    },
    {
      id: "athelix",
      title: "AtheLix",
      subtitle: "Sports & esports community network",
      description:
        "A sports and esports community network built for RGPV CY-502 Design and Analysis of Algorithms. Members create a profile, follow organizations and receive a chronological feed of their published posts and event updates.",
      highlights: [
        "Supabase Auth with email confirmation, sign-in and required member profile onboarding.",
        "Organization discovery with follow/unfollow, listing requests reviewed by moderators, and verified organization ownership.",
        "Organization workspace for publishing member posts and events, with consent-controlled player announcements.",
        "Feed that merges followed organizations' posts, events and roster updates newest-first, with stable keyset cursor pagination.",
        "In-app notifications for followed organizations' event announcements, deduplicated per follower and event revision.",
        "Platform Admin Control Room with audited, reversible controls: maintenance mode, sign-up and post pauses, suspensions and claim approvals.",
      ],
      techStack: ["Next.js 16", "React 19", "TypeScript", "Supabase Auth", "PostgreSQL", "Row-level security (RLS)", "Zod", "Lucide React"],
      githubUrl: "https://github.com/rajkaran-apg/AtheLix",
      liveUrl: "https://athelix-rho.vercel.app/",
      caseStudy: {
        tagline: "Follow organizations. One feed for every update.",
        platform: "Web",
        problem:
          "Sports and esports updates are spread across many organizations, so members have no single place to follow them and see their posts and events in order.",
        solution:
          "AtheLix lets members follow verified organizations and merges their posts, events and roster updates into one newest-first feed, with in-app notifications for event announcements and server-side data handling over Supabase.",
        features: [
          { title: "Auth & onboarding", short: "Email confirmation and member profiles" },
          { title: "Organization network", short: "Discover, follow and claim organizations" },
          { title: "Publishing workspace", short: "Posts, events and consent-based announcements" },
          { title: "Merged feed", short: "Newest-first timeline with keyset pagination" },
          { title: "Notifications", short: "Deduplicated event alerts per follower" },
          { title: "Admin control room", short: "Audited moderation and platform controls" },
        ],
        architecture: [
          { label: "Web app", items: ["Next.js App Router", "React 19", "Responsive layouts"] },
          { label: "Server & API", items: ["Versioned /api/v1 endpoints", "Server-side sessions", "Zod validation", "DSA modules"] },
          { label: "Data layer", items: ["Supabase Auth", "PostgreSQL", "Row-level security", "Indexes & dedupe keys"] },
        ],
      },
    },
  ] as ProjectItem[],

  skillGroups: [
    { category: "Programming Languages", items: ["C++", "Python"] },
    { category: "Computer Science Fundamentals", items: ["Object-Oriented Programming (OOPs)", "Data Structures & Algorithms (DSA)", "DBMS"] },
    { category: "Frontend Development", items: ["React", "Vite", "Tailwind CSS", "Capacitor (Android)", "MapLibre / Leaflet", "GPS Integration"] },
    { category: "Backend Development", items: ["Node.js", "Express", "REST APIs", "Socket.IO", "Firebase Cloud Messaging", "Web Push", "Gemini API"] },
    { category: "Database Technologies", items: ["PostgreSQL"] },
    { category: "Developer Tools", items: ["VS Code", "Git", "GitHub", "Render"] },
    { category: "Cyber Security", items: ["Fortinet NSE 1 & NSE 2 certified", "Fundamentals of Cryptography (coursework)", "Fundamental of Cyber Security (coursework)"] },
  ] as { category: string; items: string[] }[],

  achievements: [
    {
      id: "fortinet-nse1",
      title: "Fortinet NSE 1 Certified in Cybersecurity",
      issuer: "Fortinet",
      detail: "Achieved July 24, 2026 · valid until July 24, 2028.",
      category: "Cyber Security",
      file: "/certificates/nse1.pdf",
    },
    {
      id: "fortinet-nse2",
      title: "Fortinet NSE 2 Certified in Cybersecurity",
      issuer: "Fortinet",
      detail: "Achieved July 22, 2026 · valid until July 22, 2028.",
      category: "Cyber Security",
      file: "/certificates/nse2.pdf",
    },
    {
      id: "nptel-python",
      title: "The Joy Of Computing Using Python",
      issuer: "NPTEL",
      detail: "Completed certification course with a score of 64%.",
      category: "Programming",
      file: "/certificates/python.pdf",
    },
    {
      id: "nptel-oop",
      title: "Fundamentals Of Object Oriented Programming",
      issuer: "NPTEL",
      detail: "Completed certification course with a score of 63%.",
      category: "Programming",
      file: "/certificates/oop.pdf",
    },
    {
      id: "tech-events",
      title: "Departmental Technical Events & Coding Competitions",
      issuer: "AITR, Indore",
      detail:
        "Active participant in college-level technical events and competitive coding contests.",
      category: "Athletics & Co-Curricular",
    },
    {
      id: "cricket",
      title: "State & District-Level Cricket Competitions",
      issuer: "Competitive Athletics",
      detail:
        "Represented teams across multiple State and District-level Cricket tournaments.",
      category: "Athletics & Co-Curricular",
    },
  ] as CertificationItem[],
};
