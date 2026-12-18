"use client";

import Marginalia, { type MgnProject, type MgnTool, type MgnWeb } from "./marginalia/marginalia-portfolio";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { SemesterResults } from "./SemesterResults";
import { ContactForm } from "./ContactForm";

const SITE = "https://chirag-portfolio-2.onrender.com";

// Marks/colours for the tool tiles; the notes come from the data (which project or category uses them)
const TILES: [name: string, mark: string, bg: string, fg: string][] = [
  ["C++", "C++", "#00599c", "#ffffff"],
  ["Python", "Py", "#306998", "#ffd43b"],
  ["React", "Re", "#20232a", "#61dafb"],
  ["Vite", "Vi", "#646cff", "#ffffff"],
  ["Tailwind CSS", "Tw", "#0f172a", "#38bdf8"],
  ["Node.js", "No", "#3c873a", "#ffffff"],
  ["Express", "Ex", "#222222", "#ffffff"],
  ["PostgreSQL", "Pg", "#336791", "#ffffff"],
  ["Socket.IO", "IO", "#010101", "#ffffff"],
  ["Capacitor (Android)", "Cap", "#119eff", "#ffffff"],
  ["Git", "Git", "#f05032", "#ffffff"],
  ["GitHub", "GH", "#181717", "#ffffff"],
  ["Render", "Rn", "#000000", "#46e3b7"],
];

export default function Portfolio() {
  const { brand, contact, about, education, skills, projects, achievements, skillGroups } = portfolioData;
  const rr = projects.find((p) => p.id !== "athelix") ?? projects[0];
  const cs = rr.caseStudy;

  const groupOf = (tool: string) => skills.find((c) => c.items.some((i) => i.startsWith(tool.split(" ")[0])))?.category;
  const tools: MgnTool[] = TILES.map(([name, mark, bg, fg]) => ({
    name,
    mark,
    bg,
    fg,
    note: rr.techStack.some((t) => t.startsWith(name.split(" ")[0])) ? "used in RapidResQ" : groupOf(name),
  }));

  const webOf = (p: ProjectItem): MgnWeb => ({
    url: p.liveUrl,
    github: p.githubUrl,
    role: p.role,
    duration: p.duration,
    platform: p.caseStudy?.platform,
    problem: p.caseStudy?.problem,
    solution: p.caseStudy?.solution,
    contribution: p.contribution,
    features: p.caseStudy?.features.map((f, i) => ({ ...f, text: p.highlights[i] })),
    architecture: p.caseStudy?.architecture,
    stack: p.techStack,
  });

  const rapid: MgnProject = {
    name: rr.title,
    tagline: cs?.tagline,
    kind: "Web & Android · Emergency response platform",
    year: "2026",
    device: "browser",
    accent: "#c8402f",
    tag: "lead frontend",
    summary:
      "A full-stack emergency response platform for web and Android. Citizens [submit incident or SOS reports] with GPS/map location and optional media, then *track status updates*, with offline report queuing that syncs when connectivity returns.",
    challenge: "One frontend for citizens and staff, live across web and Android.",
    stats: [
      { value: rr.highlights.length, label: "core capabilities across reporting, dispatch and triage" },
      { value: rr.techStack.length, label: "technologies in the stack" },
      { value: 2, label: "platforms: web and Android (Capacitor)" },
    ],
    images: [],
    screens: ["overview", "features", "stack"],
    href: rr.liveUrl,
    hrefLabel: "open the live demo",
    web: webOf(rr),
  };

  const ax = projects.find((p) => p.id === "athelix")!;
  const athelix: MgnProject = {
    name: ax.title,
    tagline: ax.caseStudy?.tagline,
    kind: "Web · Sports & esports community network",
    year: "2026",
    device: "browser",
    accent: "#1f5f5b",
    tag: "CY-502 project",
    summary:
      "A sports and esports community network for [RGPV CY-502 Design and Analysis of Algorithms]. Members *follow organizations* and get one chronological feed of their posts and event updates.",
    challenge: "Merging posts, events and roster updates into one fast timeline.",
    stats: [
      { value: ax.highlights.length, label: "core capabilities from sign-up to admin controls" },
      { value: ax.techStack.length, label: "technologies in the stack" },
      { value: 6, label: "algorithm modules in the codebase" },
    ],
    images: [],
    screens: ["overview", "features", "stack"],
    href: ax.liveUrl,
    hrefLabel: "open the live demo",
    web: webOf(ax),
  };

  const badges = ["NSE 1", "NSE 2", "64%", "63%", "AITR", "State"];

  return (
    <main>
      <Marginalia
        name={brand.ownerName}
        role={brand.title}
        year="2026"
        location="Indore, India"
        title="Portfolio"
        docLabel="Selected Work"
        portrait={brand.portraitImage}
        traits={["adaptable", "team player", "DSA", "web dev", "frontend", "cyber security"]}
        greeting="Hello."
        bio={
          "I'm a Computer Science & Engineering (Cyber Security) undergraduate at *Acropolis Institute of Technology & Research, Indore* (RGPV, 2024–2028), focused on [frontend development, software engineering] and Data Structures & Algorithms. " +
          "I led the frontend of *RapidResQ*, a real-time emergency reporting and response platform for web and Android, from interactive GPS maps to operations dashboards. " +
          "Beyond software, State and District-level cricket and departmental coding events have sharpened my [adaptability] and teamwork."
        }
        educationIntro={`${education.totalCreditsEarned} credits cleared across four semesters, cumulative CGPA ${education.cgpa}. Marksheets are below.`}
        education={[
          { title: "B.Tech CSE (Cyber Security)", place: `${education.institution} · RGPV, Bhopal · CGPA ${education.cgpa}`, period: education.duration, circled: true },
          ...education.schooling.map((q) => ({ title: `${q.level} — ${q.score}`, place: `${q.board} · ${q.school}`, period: q.year })),
        ]}
        educationExtra={<SemesterResults />}
        cvUrl={SITE + contact.resumePath}
        cvNote="my resume"
        languages={[]}
        tools={tools}
        toolNote="hover a tile"
        skillsIntro="Frontend and software engineering on a base of core computer science, with a cyber security degree behind it."
        skillGroups={skillGroups}
        books={[
          { title: "Data Structures", color: "#1f2a2b" },
          { title: "Cryptography", color: "#E0613A" },
          { title: "Operating Systems", color: "#efe8dc" },
          { title: "DBMS", color: "#2f3b52" },
          { title: "Computer Networks", color: "#d9a441" },
          { title: "Cyber Security", color: "#1f1f21" },
        ]}
        booksNote="from my coursework"
        projectsNote="open a window for the case study"
        projects={[rapid, athelix]}
        achievements={achievements.map((a, i) => ({ badge: badges[i], title: a.title, issuer: a.issuer, detail: a.detail, category: a.category, file: a.file }))}
        achievementsNote="certificates open as PDFs"
        facts={[
          { doodle: "cricket", text: "State & District-level cricket tournaments" },
          { doodle: "code", text: "Departmental technical events & coding contests" },
          { doodle: "shield", text: "Fortinet NSE 1 & NSE 2 certified" },
          { doodle: "globe", text: "Based in Indore, Madhya Pradesh" },
        ]}
        factsNote="beyond the code"
        thanks="Thank you"
        email={contact.email}
        links={[
          { label: "GitHub", href: contact.github },
          { label: "LinkedIn", href: contact.linkedin },
          { label: "Resume (PDF)", href: contact.resumePath },
        ]}
        letter={
          "Thanks for scrolling this far. I'm a B.Tech CSE (Cyber Security) student at AITR, Indore, and I'm actively looking for Frontend and Software Engineering internships.\n\n" +
          "If you're building something where reliable interfaces matter, I'd love to hear from you."
        }
        signature="Chirag"
        thanksExtra={<ContactForm to={contact.email} />}
        sections={["cover", "hello", "education", "skills", "projects", "cases", "achievements", "facts", "thanks"]}
        colors={{ paper: "#EFE8DC", night: "#1F2A2B", ink: "#2A2420", pen: "#E0613A" }}
      />
      <span className="sr-only">{about.headline}</span>
    </main>
  );
}
