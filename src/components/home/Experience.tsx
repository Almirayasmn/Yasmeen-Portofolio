"use client";

import { useState } from "react";
import { MapPin, ChevronDown, ChevronUp } from "lucide-react";

interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  points: string[];
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: "houpu-international",
    year: "Nov 2026 — Present",
    period: "Nov 2026 – Jan 2027",
    company: "Houpu International",
    role: "Team Lead & Product Requirements Intern",
    location: "Nanning, China (Cross-Border China–Indonesia Project)",
    summary:
      "Led Team 3 across an 8-week schedule to build the bilingual (EN/ID) Employment Star International job-seeker platform.",
    points: [
      "Led a 3-person cross-border team (Team 3) across an 8-week delivery schedule to build the bilingual (English/Indonesian) Employment Star International (Job-Seeker Edition) web platform.",
      "Authored 2 user personas, 5 end-to-end user scenarios, and detailed user flows covering 4 core modules: Job Search, an 11-Section Resume Builder, Job Applications, and Career Classes.",
      "Defined comprehensive field specifications, rule-based validation logic (including a 70% CV completeness threshold), acceptance criteria, and a 200+ term bilingual UI glossary to align product requirements with frontend and backend development.",
      "Collaborated on frontend UI implementation, dataset synchronization, and QA verification prior to deployment.",
    ],
    skills: [
      "Team Leadership",
      "Product Requirements",
      "System Analysis",
      "Bilingual UI Glossary",
      "Rule-Based Validation",
      "QA Verification",
    ],
  },
  {
    id: "kemendikdasmen-monitoring",
    year: "Jul 2026 — Sep 2026",
    period: "July 2026 – Sept 2026",
    company: "Ministry of Primary and Secondary Education, Indonesia",
    role: "Monitoring Staff — School Revitalization Program",
    location: "Jakarta, Indonesia",
    summary:
      "Monitored facilitator performance, daily reports, and school-level documentation using structured spreadsheet tracking systems.",
    points: [
      "Monitored facilitator performance, daily reports, and school-level documentation across the School Revitalization Program using spreadsheet-based tracking systems.",
      "Identified data anomalies, incomplete submissions, and operational gaps across participating schools.",
      "Prepared structured monitoring analyses and coordinated with team members for timely resolution.",
    ],
    skills: [
      "Program Monitoring",
      "Spreadsheet Tracking",
      "Anomaly Detection",
      "Monitoring Analysis",
    ],
  },
  {
    id: "kemendikdasmen-verificator",
    year: "Sep 2025 — Jun 2026",
    period: "Sept 2025 – June 2026",
    company: "Ministry of Primary and Secondary Education, Indonesia",
    role: "Data Verificator — Digitalization of Elementary Schools Program",
    location: "Jakarta, Indonesia",
    summary:
      "Verified and validated school-level submissions to ensure accuracy, completeness, and consistency with program requirements.",
    points: [
      "Verified and validated school-level submissions to ensure accuracy, completeness, and consistency with established program requirements.",
      "Identified discrepancies requiring follow-up and coordinated with relevant stakeholders.",
      "Maintained structured documentation to support operational reporting.",
    ],
    skills: [
      "Data Verification",
      "Compliance Validation",
      "Stakeholder Coordination",
      "Operational Reporting",
    ],
  },
  {
    id: "icp-devrel",
    year: "Jun 2025 — Aug 2025",
    period: "June 2025 – Aug 2025",
    company: "ICP Hub Indonesia",
    role: "Developer Relations Assistant",
    location: "Jakarta, Indonesia (Remote)",
    summary:
      "Conducted university and developer outreach for Web3 hackathon initiatives and managed Telegram & Discord communities.",
    points: [
      "Conducted university and developer outreach for Web3 hackathon initiatives and developer-focused programs, managing community communication across Telegram and Discord.",
      "Assisted with event coordination, participant management, external stakeholder communication, and program documentation.",
    ],
    skills: [
      "Developer Relations",
      "Web3 Hackathons",
      "University Outreach",
      "Telegram & Discord",
    ],
  },
];

export default function Experience() {
  const [expandedIds, setExpandedIds] = useState<string[]>(["houpu-international"]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="w-full bg-white py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-zinc-200/80">
          <div>
            <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
              02 · Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950">
              Work &amp; Internship History
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              setExpandedIds(
                expandedIds.length === experiences.length
                  ? []
                  : experiences.map((e) => e.id)
              )
            }
            className="self-start sm:self-auto text-xs font-medium text-zinc-500 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            {expandedIds.length === experiences.length ? "Collapse all" : "Expand all"}
          </button>
        </div>

        {/* EDITORIAL TIMELINE ROWS */}
        <div className="divide-y divide-zinc-200/80">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedIds.includes(exp.id);
            return (
              <div key={exp.id} className="py-8 sm:py-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                  {/* LEFT DATE & LOCATION */}
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs font-medium text-zinc-900">
                        {exp.year}
                      </span>
                      {idx === 0 && (
                        <span className="rounded-full bg-indigo-50 text-indigo-700 px-2 py-0.5 text-[10px] font-medium">
                          Latest
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-mono-code text-[11px] text-zinc-400">
                      {exp.period}
                    </p>
                    <p className="mt-2 inline-flex items-start gap-1.5 text-xs text-zinc-500">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400 mt-0.5 shrink-0" />
                      <span>{exp.location}</span>
                    </p>
                  </div>

                  {/* RIGHT ROLE & DETAILS */}
                  <div className="md:col-span-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-950 leading-snug">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-indigo-600">
                          {exp.company}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(exp.id)}
                        aria-expanded={isExpanded}
                        className="shrink-0 inline-flex items-center gap-1 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? "Hide" : "Details"}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {!isExpanded && (
                      <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                        {exp.summary}
                      </p>
                    )}

                    {isExpanded && (
                      <div className="mt-4 space-y-5">
                        <ul className="space-y-2.5">
                          {exp.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm text-zinc-600 leading-[1.7]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-2.5 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
