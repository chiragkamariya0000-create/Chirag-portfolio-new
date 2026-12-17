"use client";

import Link from "next/link";
import { ArrowLeft, Printer, Mail, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ResumePage() {
  const { brand, contact, education, skills, projects, achievements } =
    portfolioData;

  return (
    <div className="min-h-screen bg-white/50 text-[#101216] py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:text-black print:p-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto max-w-4xl mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/#resume"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-white/50 border border-black/15 hover:border-[#E63946] text-[#101216] rounded-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#E63946]" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider bg-[#E63946] hover:bg-[#c92d39] text-white rounded-sm transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Resume Document Sheet */}
      <article className="mx-auto max-w-4xl bg-white/50 border border-black/15 rounded-sm p-6 sm:p-10 md:p-12 print:border-0 print:bg-white print:text-black print:p-6">
        {/* Header */}
        <header className="pb-6 border-b border-black/15 print:border-neutral-300 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E63946] print:text-neutral-700 mb-1">
              {brand.title}
            </p>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] print:text-black">
              {brand.ownerName}
            </h1>
            <p className="mt-1 text-sm text-[#474c55] print:text-neutral-700">
              {brand.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-[#22252c] print:text-neutral-800">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E63946]"
            >
              <Mail className="w-3.5 h-3.5 text-[#E63946] print:text-black" />
              <span>{contact.email}</span>
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#E63946]"
            >
              <span>github.com/chiragkamariya0000-create</span>
              <ExternalLink className="w-3 h-3 print:hidden" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#E63946]"
            >
              <span>linkedin.com/in/chirag-kamariya-98a255331</span>
              <ExternalLink className="w-3 h-3 print:hidden" />
            </a>
            <span className="text-[#474c55] print:text-neutral-600">
              {contact.location}
            </span>
          </div>
        </header>

        {/* Career Objective */}
        <section className="py-6 border-b border-black/15 print:border-neutral-300">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E63946] print:text-black font-semibold mb-2">
            Career Objective
          </h2>
          <p className="text-sm text-[#22252c] print:text-neutral-800 leading-relaxed">
            Enthusiastic and self-motivated Computer Science undergraduate with
            a strong interest in software development, frontend engineering,
            problem-solving, and modern web technologies. Seeking Frontend and
            Software Engineering internship opportunities to build reliable,
            high-impact products.
          </p>
        </section>

        {/* Education */}
        <section className="py-6 border-b border-black/15 print:border-neutral-300">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E63946] print:text-black font-semibold mb-4">
            Education
          </h2>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <h3 className="font-semibold text-[#101216] print:text-black">
                  {education.degree} ({education.specialization})
                </h3>
                <p className="text-xs text-[#474c55] print:text-neutral-700">
                  {education.institution} — Affiliated to {education.university}
                </p>
              </div>
              <div className="font-mono text-xs text-[#101216] print:text-black shrink-0">
                {education.duration} · CGPA: {education.cgpa}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {education.schooling.map((s) => (
                <div
                  key={s.level}
                  className="bg-white/50 border border-black/15 p-3 rounded-sm print:bg-neutral-50 print:border-neutral-300"
                >
                  <p className="text-xs font-semibold text-[#101216] print:text-black">
                    {s.level} ({s.board}, {s.year})
                  </p>
                  <p className="text-xs text-[#474c55] print:text-neutral-700 mt-0.5">
                    {s.school} — <strong className="text-[#101216] print:text-black">{s.score}</strong>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="py-6 border-b border-black/15 print:border-neutral-300">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E63946] print:text-black font-semibold mb-3">
            Technical Skills
          </h2>
          <div className="space-y-2 text-sm">
            {skills.map((group) => (
              <p
                key={group.id}
                className="text-[#22252c] print:text-neutral-800"
              >
                <strong className="text-[#101216] print:text-black">
                  {group.category}:
                </strong>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Project */}
        <section className="py-6 border-b border-black/15 print:border-neutral-300">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E63946] print:text-black font-semibold mb-4">
            Project Experience
          </h2>
          {projects.map((p) => (
            <div key={p.id} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-semibold text-base text-[#101216] print:text-black">
                  {p.title} — {p.subtitle}
                </h3>
                <span className="font-mono text-xs text-[#474c55] print:text-neutral-700 shrink-0">
                  {p.role} · {p.duration}
                </span>
              </div>
              <p className="text-sm text-[#22252c] print:text-neutral-800 leading-relaxed">
                {p.description}
              </p>
              <p className="text-xs text-[#474c55] print:text-neutral-700">
                <strong className="text-[#101216] print:text-black">
                  Contribution:
                </strong>{" "}
                {p.contribution}
              </p>
              <p className="text-xs font-mono text-[#474c55] print:text-neutral-700">
                <strong className="text-[#101216] print:text-black">
                  Tech Stack:
                </strong>{" "}
                {p.techStack.join(" · ")}
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono">
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E63946] print:text-black underline"
                >
                  GitHub: {p.githubUrl}
                </a>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E63946] print:text-black underline"
                  >
                    Live: {p.liveUrl}
                  </a>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Certifications & Co-Curriculars */}
        <section className="pt-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#E63946] print:text-black font-semibold mb-3">
            Certifications &amp; Co-Curricular Activities
          </h2>
          <ul className="space-y-1.5 text-sm text-[#22252c] print:text-neutral-800 list-disc pl-5">
            {achievements.map((item) => (
              <li key={item.id}>
                <strong className="text-[#101216] print:text-black">
                  {item.title}
                </strong>{" "}
                ({item.issuer}) — {item.detail}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
