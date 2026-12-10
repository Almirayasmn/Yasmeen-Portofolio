"use client";

import { useState } from "react";
import { MapPin, Plus, Minus, ArrowRight } from "lucide-react";

interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  company: string;
  role: string;
  type: string;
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
    type: "Cross-Border Internship",
    location: "Nanning, China (Cross-Border China–Indonesia Project)",
    summary:
      "Led Team 3 (3-person cross-border team) across an 8-week schedule to build the bilingual (EN/ID) Employment Star International job-seeker web platform.",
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
      "Bilingual UI Glossary (EN/ID)",
      "Rule-Based Validation",
      "Acceptance Criteria",
      "Frontend UI & QA",
    ],
  },
  {
    id: "kemendikdasmen-monitoring",
    year: "Jul 2026 — Sep 2026",
    period: "July 2026 – Sept 2026",
    company: "Ministry of Primary and Secondary Education, Indonesia",
    role: "Monitoring Staff — School Revitalization Program",
    type: "Operations & Monitoring",
    location: "Jakarta, Indonesia",
    summary:
      "Monitored facilitator performance, daily reports, and school-level documentation across the School Revitalization Program using spreadsheet-based tracking systems.",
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
      "Team Coordination",
    ],
  },
  {
    id: "kemendikdasmen-verificator",
    year: "Sep 2025 — Jun 2026",
    period: "Sept 2025 – June 2026",
    company: "Ministry of Primary and Secondary Education, Indonesia",
    role: "Data Verificator — Digitalization of Elementary Schools Program",
    type: "Data Verification & QA",
    location: "Jakarta, Indonesia",
    summary:
      "Verified and validated school-level submissions to ensure accuracy, completeness, and consistency with established program requirements.",
    points: [
      "Verified and validated school-level submissions to ensure accuracy, completeness, and consistency with established program requirements.",
      "Identified discrepancies requiring follow-up and coordinated with relevant stakeholders.",
      "Maintained structured documentation to support operational reporting.",
    ],
    skills: [
      "Data Verification",
      "Compliance Validation",
      "Discrepancy Follow-Up",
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
    type: "DevRel & Community",
    location: "Jakarta, Indonesia (Remote)",
    summary:
      "Conducted university and developer outreach for Web3 hackathon initiatives and managed community communication across Telegram and Discord.",
    points: [
      "Conducted university and developer outreach for Web3 hackathon initiatives and developer-focused programs, managing community communication across Telegram and Discord.",
      "Assisted with event coordination, participant management, external stakeholder communication, and program documentation.",
    ],
    skills: [
      "Developer Relations",
      "Web3 Hackathons",
      "University Outreach",
      "Telegram & Discord",
      "Event Coordination",
    ],
  },
];

export default function Experience() {
  const [expandedIds, setExpandedIds] = useState<string[]>(["houpu-international"]);

  const toggleRow = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === experiences.length;

  return (
    <section
      id="experience"
      className="w-full bg-[#1e110e] text-white border-b border-white/10"
    >
      {/* SECTION BAR */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-14 py-4 border-b border-white/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#fda4af]">
          02 — Work &amp; Internship Experience
        </span>

        <button
          type="button"
          onClick={() =>
            setExpandedIds(allExpanded ? [] : experiences.map((e) => e.id))
          }
          className="inline-flex items-center gap-1.5 font-mono-code text-xs text-white/75 hover:text-[#fda4af] transition-colors cursor-pointer"
        >
          {allExpanded ? (
            <>
              <Minus className="h-3.5 w-3.5 text-[#fb7185]" />
              <span>Collapse All</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5 text-[#fb7185]" />
              <span>Expand All</span>
            </>
          )}
        </button>
      </div>

      {/* HEADER SPLIT */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-white/10 lg:divide-x divide-white/10">
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            Proven track record of{" "}
            <span className="text-[#fda4af] italic">execution &amp; impact.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-14 py-8 sm:py-14 lg:py-20 flex flex-col justify-end border-t lg:border-t-0 border-white/10">
          <p className="text-sm sm:text-base leading-relaxed text-white/70">
            Hands-on leadership across an international China–Indonesia internship at Houpu International, national education programs at Kemendikdasmen, and Web3 developer ecosystems.
          </p>
        </div>
      </div>

      {/* EDGE-TO-EDGE LEDGER */}
      <div className="w-full divide-y divide-white/10">
        {experiences.map((exp, index) => {
          const isExpanded = expandedIds.includes(exp.id);
          return (
            <div
              key={exp.id}
              className={`relative w-full transition-colors duration-150 ${
                isExpanded ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
              }`}
            >
              <div
                className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-150 ${
                  isExpanded ? "bg-[#fb7185]" : "bg-transparent"
                }`}
              />

              <button
                type="button"
                onClick={() => toggleRow(exp.id)}
                aria-expanded={isExpanded}
                className="w-full text-left px-5 sm:px-8 lg:px-14 py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start lg:items-center cursor-pointer"
              >
                {/* PERIOD */}
                <div className="lg:col-span-3 flex flex-row lg:flex-col items-baseline lg:items-start justify-between gap-1">
                  <span className="font-mono-code text-xs font-semibold text-[#fda4af]">
                    0{index + 1} · {exp.year}
                  </span>
                  <span className="font-mono-code text-[11px] text-white/50">
                    {exp.period}
                  </span>
                </div>

                {/* ROLE & COMPANY */}
                <div className="lg:col-span-6">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#fda4af]/90">
                    {exp.company}
                  </p>
                  {!isExpanded && (
                    <p className="mt-2 text-xs sm:text-sm text-white/60 line-clamp-2">
                      {exp.summary}
                    </p>
                  )}
                </div>

                {/* LOCATION & TOGGLE */}
                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/10">
                  <div className="lg:text-right">
                    <span className="block text-xs font-medium text-white/80">
                      {exp.type}
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-white/50">
                      <MapPin className="h-3 w-3 text-[#fb7185] shrink-0" />
                      <span className="truncate max-w-[220px]">{exp.location}</span>
                    </span>
                  </div>

                  <span
                    className={`h-8 w-8 shrink-0 flex items-center justify-center border transition-colors ${
                      isExpanded
                        ? "bg-[#fb7185] border-[#fb7185] text-[#1e110e]"
                        : "border-white/20 text-white"
                    }`}
                  >
                    {isExpanded ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </button>

              {isExpanded && (
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-t border-white/10 lg:divide-x divide-white/10 bg-black/15">
                  <div className="lg:col-span-8 px-5 sm:px-8 lg:px-14 py-7 sm:py-9">
                    <ul className="divide-y divide-white/10 border-y border-white/10">
                      {exp.points.map((point) => (
                        <li
                          key={point}
                          className="py-3.5 flex items-start gap-3 text-xs sm:text-sm text-white/85 leading-relaxed"
                        >
                          <ArrowRight className="h-4 w-4 text-[#fb7185] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-white/10">
                    <div>
                      <span className="font-mono-code text-[11px] uppercase tracking-widest text-white/50 block mb-3">
                        Core Focus
                      </span>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs text-white/85 border-b border-[#fb7185]/40 pb-0.5"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <span className="font-mono-code text-[10px] uppercase tracking-widest text-white/45 block">
                        Location
                      </span>
                      <p className="mt-1 text-xs font-medium text-white flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#fb7185] shrink-0" />
                        <span>{exp.location}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
