"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Github,
  X,
  Globe,
  Search,
  FileText,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

type ExperienceItem = {
  id: string;
  shortTitle: string;
  year: string;
  period: string;
  company: string;
  role: string;
  location: string;
  points: string[];
  skills: string[];
  linkedProjectId?: string;
  linkedProjectLabel?: string;
};

type ProjectCategory = "All" | "Product & Systems" | "UI/UX Design" | "Frontend Dev";

type ProjectItem = {
  id: string;
  featured?: boolean;
  shortTitle: string;
  title: string;
  role: string;
  categories: Exclude<ProjectCategory, "All">[];
  categoryLabel: string;
  year: string;
  teaser: string;
  summary: string;
  deliverables?: string[];
  highlights: string[];
  tags: string[];
  images: string[];
  fallbackType?: "employment-star" | "sportmate";
  liveUrl?: string;
  githubUrl?: string;
  metrics: { label: string; value: string }[];
  linkedExpId?: string;
};

const experiences: ExperienceItem[] = [
  {
    id: "houpu-international",
    shortTitle: "Houpu International",
    year: "Nov 2026 – Present",
    period: "Nov 2026 – Jan 2027",
    company: "Houpu International",
    role: "Team Lead & Product Requirements Intern",
    location: "Nanning, China (Cross-Border China–Indonesia)",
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
      "200+ EN/ID Glossary",
      "70% CV Rule",
      "QA Verification",
    ],
    linkedProjectId: "employment-star",
    linkedProjectLabel: "Employment Star International",
  },
  {
    id: "kemendikdasmen-monitoring",
    shortTitle: "School Revitalization",
    year: "Jul – Sep 2026",
    period: "July 2026 – Sept 2026",
    company: "Ministry of Primary and Secondary Education, Indonesia",
    role: "Monitoring Staff — School Revitalization Program",
    location: "Jakarta, Indonesia",
    points: [
      "Monitored facilitator performance, daily reports, and school-level documentation across the School Revitalization Program using spreadsheet-based tracking systems.",
      "Identified data anomalies, incomplete submissions, and operational gaps across participating schools.",
      "Prepared structured monitoring analyses and coordinated with team members for timely resolution.",
    ],
    skills: ["Program Monitoring", "Spreadsheet Tracking", "Anomaly Detection", "Team Coordination"],
  },
  {
    id: "kemendikdasmen-verificator",
    shortTitle: "Elementary Digitalization",
    year: "Sep 2025 – Jun 2026",
    period: "Sept 2025 – June 2026",
    company: "Ministry of Primary and Secondary Education, Indonesia",
    role: "Data Verificator — Digitalization of Elementary Schools Program",
    location: "Jakarta, Indonesia",
    points: [
      "Verified and validated school-level submissions to ensure accuracy, completeness, and consistency with established program requirements.",
      "Identified discrepancies requiring follow-up and coordinated with relevant stakeholders.",
      "Maintained structured documentation to support operational reporting.",
    ],
    skills: ["Data Verification", "Compliance Validation", "Stakeholder Coordination", "Reporting"],
  },
  {
    id: "icp-devrel",
    shortTitle: "ICP Hub Indonesia",
    year: "Jun – Aug 2025",
    period: "June 2025 – Aug 2025",
    company: "ICP Hub Indonesia",
    role: "Developer Relations Assistant",
    location: "Jakarta, Indonesia (Remote)",
    points: [
      "Conducted university and developer outreach for Web3 hackathon initiatives and developer-focused programs, managing community communication across Telegram and Discord.",
      "Assisted with event coordination, participant management, external stakeholder communication, and program documentation.",
    ],
    skills: ["Developer Relations", "Web3 Hackathons", "University Outreach", "Telegram & Discord"],
  },
];

const projects: ProjectItem[] = [
  {
    id: "employment-star",
    featured: true,
    shortTitle: "Employment Star",
    title: "Employment Star International — Bilingual Job-Seeker Platform",
    role: "Team Lead & Product Requirements Intern",
    categories: ["Product & Systems", "UI/UX Design", "Frontend Dev"],
    categoryLabel: "Houpu International · China",
    year: "Nov 2026 – Jan 2027",
    teaser: "Bilingual (EN/ID) career platform with 4 core modules, 11-section CV builder & 70% validation rule.",
    summary:
      "A bilingual (English & Indonesian) career and recruitment web platform developed during an international internship at Houpu International (Nanning, China). Designed end-to-end user flows, field-level data rules, acceptance criteria, and frontend interfaces across job discovery, an 11-section CV builder, rule-based application validation, interview sharing, and career classes.",
    deliverables: [
      "4 Core Modules",
      "5 E2E User Scenarios",
      "11-Section Resume Builder",
      "200+ Bilingual UI Glossary Terms",
      "Rule-Based Validation (70% CV Threshold)",
    ],
    highlights: [
      "Led Team 3 across an 8-week schedule for the bilingual (EN/ID) Job-Seeker Edition",
      "Authored 2 personas, 5 E2E scenarios & flows across Job Search, 11-Section CV Builder, Applications & Career Classes",
      "Defined field specs, 70% CV completeness rule, acceptance criteria & 200+ bilingual UI glossary terms",
      "Collaborated on frontend UI implementation, dataset synchronization & pre-deployment QA",
    ],
    tags: ["Product Requirements", "System Analysis", "UI/UX & Frontend", "QA Validation"],
    // Drop a screenshot at public/images/projects/employment-star.png and add "/images/projects/employment-star.png" below
    images: [],
    fallbackType: "employment-star",
    metrics: [
      { label: "Modules", value: "4 Modules · 5 Scenarios" },
      { label: "CV Builder", value: "11 Sections · 70% Rule" },
      { label: "Glossary", value: "200+ EN/ID Terms" },
    ],
    linkedExpId: "houpu-international",
  },
  {
    id: "gagasan",
    shortTitle: "GAGASAN",
    title: "GAGASAN — Digital Product Repository & Innovation Platform",
    role: "UI/UX Designer",
    categories: ["UI/UX Design"],
    categoryLabel: "Politeknik Negeri Jakarta",
    year: "2025",
    teaser: "Campus digital product repository connecting student apps with industry & government.",
    summary:
      "Designed user interfaces and user experiences for Politeknik Negeri Jakarta's digital product repository and innovation platform — connecting student-developed applications and information systems with industry and government stakeholders.",
    highlights: [
      "Designed UI/UX for a digital repository connecting student-built apps with industry & government stakeholders",
      "Developed user flows, wireframes & interface designs to improve accessibility and usability",
      "Collaborated with the Project Leader and Fullstack Developers through live institutional launch",
    ],
    tags: ["UI/UX Designer", "Figma", "User Flows", "Wireframing", "Accessibility"],
    images: [
      "/images/projects/gagasan-1.png",
      "/images/projects/gagasan-2.png",
      "/images/projects/gagasan-3.png",
      "/images/projects/gagasan-ti.png",
    ],
    liveUrl: "https://gagasan.tik.pnj.ac.id/",
    githubUrl: "https://github.com/Almirayasmn",
    metrics: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Institution", value: "Politeknik Negeri Jakarta" },
      { label: "Status", value: "Live Production" },
    ],
  },
  {
    id: "sportmate",
    shortTitle: "SportMate",
    title: "SportMate — Sports Venue Booking Platform",
    role: "Frontend / UI Developer",
    categories: ["UI/UX Design", "Frontend Dev"],
    categoryLabel: "Responsive Web App",
    year: "2025",
    teaser: "Responsive venue discovery & end-to-end court booking interfaces.",
    summary:
      "Designed and developed responsive user-facing interfaces and end-to-end user flows for sports venue discovery, schedule availability browsing, and seamless court booking.",
    highlights: [
      "Designed and developed responsive user-facing interfaces and end-to-end venue discovery & booking flows",
      "Applied responsive UI/UX principles to improve clarity and cross-device usability",
      "Collaborated across the software development lifecycle with team members",
    ],
    tags: ["Frontend / UI Developer", "Responsive UI/UX", "User Flows", "React", "Tailwind CSS"],
    images: [],
    fallbackType: "sportmate",
    githubUrl: "https://github.com/Almirayasmn",
    metrics: [
      { label: "Role", value: "Frontend / UI Dev" },
      { label: "Flow", value: "Discovery & Booking" },
      { label: "UX", value: "Responsive Mobile & Web" },
    ],
  },
  {
    id: "kira",
    shortTitle: "KIRA",
    title: "KIRA — Asset Management & Predictive Maintenance System",
    role: "Frontend Developer",
    categories: ["Frontend Dev"],
    categoryLabel: "Dashboard & IoT Telemetry",
    year: "2025 – 2026",
    teaser: "Asset health dashboard & Remaining Useful Life (RUL) predictive maintenance UI.",
    summary:
      "Designed and built operational dashboard interfaces for asset management, maintenance tracking, and Remaining Useful Life (RUL) predictive maintenance using React, Next.js, TypeScript, and Tailwind CSS.",
    highlights: [
      "Built dashboard interfaces for asset management, maintenance tracking & RUL prediction using React, Next.js, TypeScript & Tailwind CSS",
      "Visualized telemetry metrics, asset health status & degradation curves clearly",
      "Integrated frontend interfaces seamlessly with backend services and databases",
    ],
    tags: ["Frontend Developer", "React", "Next.js", "TypeScript", "Tailwind CSS"],
    images: ["/images/profile/KIRA.png", "/images/profile/KIRA2.png"],
    githubUrl: "https://github.com/syhenn1/kira-rul-system",
    metrics: [
      { label: "Role", value: "Frontend Developer" },
      { label: "Stack", value: "React · Next.js · TS" },
      { label: "Domain", value: "RUL Maintenance" },
    ],
  },
];

const categories: ProjectCategory[] = [
  "All",
  "Product & Systems",
  "UI/UX Design",
  "Frontend Dev",
];

export default function WorkAndExperience() {
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const [modalSlide, setModalSlide] = useState(0);

  const activeExp = experiences[activeExpIdx];
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  const openProjectIdx = openProjectId
    ? projects.findIndex((p) => p.id === openProjectId)
    : -1;
  const openProject = openProjectIdx >= 0 ? projects[openProjectIdx] : null;

  const openCaseStudy = (id: string) => {
    setOpenProjectId(id);
    setModalSlide(0);
  };

  useEffect(() => {
    if (!openProjectId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenProjectId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openProjectId]);

  const jumpToExperience = (expId: string) => {
    const idx = experiences.findIndex((e) => e.id === expId);
    if (idx >= 0) setActiveExpIdx(idx);
    setOpenProjectId(null);
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ======================================================= */}
      {/* 01 // CONNECTED INTERACTIVE EXPERIENCE TIMELINE         */}
      {/* ======================================================= */}
      <section
        id="experience"
        className="w-full bg-white py-16 sm:py-20 border-b border-pink-100"
      >
        <div className="w-full px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-pink-600 mb-2">
                01 · Connected Timeline
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Experience — click each node to explore
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveExpIdx((prev) =>
                    prev === 0 ? experiences.length - 1 : prev - 1
                  )
                }
                className="h-9 w-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-pink-400 hover:text-pink-600 transition-colors cursor-pointer"
                aria-label="Previous experience"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-code text-xs text-zinc-400 px-1">
                0{activeExpIdx + 1} / 0{experiences.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveExpIdx((prev) => (prev + 1) % experiences.length)
                }
                className="h-9 w-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-pink-400 hover:text-pink-600 transition-colors cursor-pointer"
                aria-label="Next experience"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* CONNECTED NODE STEPPER */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {experiences.map((exp, idx) => {
              const isActive = idx === activeExpIdx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveExpIdx(idx)}
                  className={`group text-left rounded-2xl p-4 border transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-pink-50/80 border-pink-400 shadow-[0_6px_20px_-10px_rgba(236,72,153,0.35)]"
                      : "bg-zinc-50/70 border-zinc-200/80 hover:border-pink-200 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold ${
                        isActive ? "text-pink-600" : "text-zinc-400"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? "bg-pink-500" : "bg-zinc-300 group-hover:bg-pink-300"
                        }`}
                      />
                      <span>0{idx + 1}</span>
                    </span>
                    <span className="font-mono-code text-[10px] text-zinc-500">
                      {exp.year}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-zinc-950 truncate">
                    {exp.shortTitle}
                  </p>
                  <p className="text-xs text-zinc-500 truncate mt-0.5">
                    {exp.role}
                  </p>
                </button>
              );
            })}
          </div>

          {/* ACTIVE EXPERIENCE COMPACT DETAIL PANEL */}
          <div
            key={activeExp.id}
            className="animate-panel-in rounded-3xl bg-[#FFF9FB] border border-pink-200/70 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* LEFT SUMMARY */}
              <div className="lg:col-span-4 space-y-3">
                <span className="inline-block rounded-full bg-pink-100 text-pink-700 px-3 py-1 font-mono-code text-[11px] font-medium">
                  {activeExp.period}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 leading-snug">
                  {activeExp.role}
                </h3>
                <p className="text-sm font-semibold text-pink-600">
                  {activeExp.company}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-pink-400 shrink-0" />
                  <span>{activeExp.location}</span>
                </p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {activeExp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white border border-pink-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {activeExp.linkedProjectId && (
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => openCaseStudy(activeExp.linkedProjectId!)}
                      className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white px-4 py-2 text-xs font-medium hover:bg-pink-600 transition-colors cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-pink-300" />
                      <span>Open Case Study: {activeExp.linkedProjectLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT HIGHLIGHTS */}
              <div className="lg:col-span-8">
                <ul className="space-y-3">
                  {activeExp.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-500 mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 02 // COMPACT FULL-WIDTH PROJECTS GRID (CLICK TO OPEN)  */}
      {/* ======================================================= */}
      <section
        id="projects"
        className="w-full bg-[#FFF9FB] py-16 sm:py-20 border-b border-pink-100"
      >
        <div className="w-full px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-pink-600 mb-2">
                02 · Selected Work
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Projects — click any card for full case study
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white border border-pink-200/80 p-1 self-start md:self-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-pink-600 text-white"
                      : "text-zinc-600 hover:text-pink-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* 4-COLUMN COMPACT VISUAL GRID — SMALL PROPORTIONAL THUMBNAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => openCaseStudy(project.id)}
                className="group text-left rounded-2xl bg-white border border-zinc-200/80 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-pink-300 hover:shadow-[0_16px_36px_-18px_rgba(236,72,153,0.28)] cursor-pointer"
              >
                <div className="w-full">
                  {/* COMPACT THUMBNAIL (h-44 max) */}
                  <div className="relative w-full h-44 bg-zinc-50 border-b border-zinc-100 overflow-hidden">
                    {project.images.length > 0 ? (
                      <Image
                        src={project.images[0]}
                        alt={project.shortTitle}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : project.fallbackType === "employment-star" ? (
                      <div className="h-full w-full p-4 bg-gradient-to-br from-pink-50 via-white to-rose-50 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] font-mono-code text-pink-600 font-semibold">
                          <span className="inline-flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            <span>EN / ID</span>
                          </span>
                          <span>70% CV RULE</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 my-auto">
                          {[
                            { icon: Search, label: "Job Search" },
                            { icon: FileText, label: "11-Sec CV" },
                            { icon: Briefcase, label: "Applications" },
                            { icon: GraduationCap, label: "Classes" },
                          ].map((m) => {
                            const Icon = m.icon;
                            return (
                              <div
                                key={m.label}
                                className="rounded-lg bg-white border border-pink-100 px-2.5 py-2 flex items-center gap-1.5"
                              >
                                <Icon className="h-3 w-3 text-pink-500 shrink-0" />
                                <span className="text-[11px] font-medium text-zinc-700 truncate">
                                  {m.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        <span className="text-[10px] font-mono-code text-zinc-500">
                          200+ Bilingual Glossary Terms
                        </span>
                      </div>
                    ) : (
                      <div className="h-full w-full p-4 bg-gradient-to-br from-zinc-50 via-white to-pink-50/70 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] font-mono-code text-pink-600 font-semibold">
                          <span>UX FLOW</span>
                          <span>RESPONSIVE</span>
                        </div>
                        <div className="space-y-1.5 my-auto">
                          {["01 · Venue Discovery", "02 · Live Court Schedule", "03 · Instant Booking"].map(
                            (step) => (
                              <div
                                key={step}
                                className="rounded-lg bg-white border border-zinc-200/80 px-2.5 py-1.5 text-[11px] font-medium text-zinc-700 flex items-center justify-between"
                              >
                                <span>{step}</span>
                                <CheckCircle2 className="h-3 w-3 text-pink-500" />
                              </div>
                            )
                          )}
                        </div>
                        <span className="text-[10px] font-mono-code text-zinc-400">
                          Sports Venue Booking
                        </span>
                      </div>
                    )}

                    {project.featured && (
                      <span className="absolute top-3 left-3 rounded-full bg-pink-600 text-white px-2.5 py-0.5 text-[10px] font-semibold">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* COMPACT CARD TEXT */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400 font-mono-code mb-1.5">
                      <span className="truncate">{project.categoryLabel}</span>
                      <span className="shrink-0">{project.year.split(" ")[0]}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-zinc-950 group-hover:text-pink-600 transition-colors">
                      {project.shortTitle}
                    </h3>
                    <p className="text-xs font-medium text-pink-600 mt-0.5">
                      {project.role}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 line-clamp-2">
                      {project.teaser}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-zinc-100 flex items-center justify-between text-xs font-medium text-zinc-700 group-hover:text-pink-600 transition-colors">
                  <span>View case study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* CONNECTED CASE STUDY MODAL (CLICK THROUGH PROJECTS)     */}
      {/* ======================================================= */}
      {openProject && (
        <div
          onClick={() => setOpenProjectId(null)}
          className="fixed inset-0 z-50 bg-zinc-950/60 p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-in relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-pink-100 shadow-2xl"
          >
            {/* MODAL TOP BAR */}
            <div className="sticky top-0 z-20 bg-white/95 border-b border-zinc-100 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono-code text-xs font-semibold text-pink-600">
                  0{openProjectIdx + 1} / 0{projects.length}
                </span>
                <span className="text-zinc-300">·</span>
                <span className="text-xs text-zinc-500 truncate">
                  {openProject.categoryLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setOpenProjectId(null)}
                className="h-8 w-8 rounded-full bg-zinc-100 text-zinc-600 hover:bg-pink-100 hover:text-pink-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* COMPACT VISUAL PREVIEW (NOT OVERSIZED) */}
            <div className="px-6 pt-5">
              {openProject.images.length > 0 ? (
                <div className="rounded-2xl overflow-hidden border border-zinc-200/80 bg-zinc-50">
                  <div className="relative w-full h-52 sm:h-64 bg-zinc-100">
                    <Image
                      src={openProject.images[modalSlide] ?? openProject.images[0]}
                      alt={openProject.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 720px"
                      className="object-contain bg-zinc-50"
                    />
                  </div>
                  {openProject.images.length > 1 && (
                    <div className="px-4 py-2.5 bg-white border-t border-zinc-100 flex items-center justify-between">
                      <span className="font-mono-code text-[11px] text-zinc-400">
                        Screen 0{modalSlide + 1} / 0{openProject.images.length}
                      </span>
                      <div className="flex gap-1.5">
                        {openProject.images.map((img, i) => (
                          <button
                            key={img}
                            type="button"
                            onClick={() => setModalSlide(i)}
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors cursor-pointer ${
                              modalSlide === i
                                ? "bg-pink-600 text-white"
                                : "bg-zinc-100 text-zinc-600 hover:bg-pink-50"
                            }`}
                          >
                            0{i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : openProject.fallbackType === "employment-star" ? (
                <div className="rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50/70 via-white to-rose-50/70 p-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { icon: Search, title: "Job Search", desc: "Bilingual Discovery" },
                      { icon: FileText, title: "11-Section CV", desc: "70% Threshold Rule" },
                      { icon: Briefcase, title: "Applications", desc: "Rule-Based Validation" },
                      { icon: GraduationCap, title: "Career Classes", desc: "Interview Sharing" },
                    ].map((m) => {
                      const Icon = m.icon;
                      return (
                        <div
                          key={m.title}
                          className="rounded-xl bg-white border border-pink-100 p-3"
                        >
                          <Icon className="h-4 w-4 text-pink-500 mb-2" />
                          <p className="font-display text-xs font-bold text-zinc-900">
                            {m.title}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5">{m.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-pink-100 bg-gradient-to-br from-zinc-50 via-white to-pink-50/60 p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { step: "01", title: "Venue Discovery", desc: "Filter by sport & area" },
                      { step: "02", title: "Live Schedule", desc: "Pick available time slots" },
                      { step: "03", title: "Instant Booking", desc: "Responsive checkout flow" },
                    ].map((s) => (
                      <div key={s.step} className="rounded-xl bg-white border border-zinc-200/80 p-3">
                        <span className="font-mono-code text-[10px] text-pink-600 font-semibold">
                          STEP {s.step}
                        </span>
                        <p className="font-display text-xs font-bold text-zinc-900 mt-1">
                          {s.title}
                        </p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* MODAL DETAILS */}
            <div className="p-6 space-y-5">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 leading-snug">
                  {openProject.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-pink-600">
                  {openProject.role} · {openProject.year}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {openProject.summary}
                </p>
              </div>

              {openProject.deliverables && (
                <div className="flex flex-wrap gap-1.5">
                  {openProject.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-full bg-pink-50 border border-pink-200/70 px-2.5 py-1 font-mono-code text-[11px] text-pink-700"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-3 gap-3 py-3.5 border-y border-zinc-100">
                {openProject.metrics.map((m) => (
                  <div key={m.label}>
                    <span className="block font-mono-code text-[10px] uppercase text-zinc-400">
                      {m.label}
                    </span>
                    <span className="block text-xs sm:text-sm font-semibold text-zinc-900 mt-0.5">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <ul className="space-y-2">
                {openProject.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600 leading-relaxed"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-pink-500 mt-2 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* ACTION LINKS + LINKED ROLE */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {openProject.liveUrl && (
                  <a
                    href={openProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-pink-600 text-white px-4 py-2 text-xs font-medium hover:bg-pink-700 transition-colors"
                  >
                    <span>Live Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {openProject.githubUrl && (
                  <a
                    href={openProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-800 hover:border-pink-300 hover:text-pink-600 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {openProject.linkedExpId && (
                  <button
                    type="button"
                    onClick={() => jumpToExperience(openProject.linkedExpId!)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 text-pink-700 px-4 py-2 text-xs font-medium hover:bg-pink-100 transition-colors cursor-pointer"
                  >
                    <span>Related Experience: Houpu International</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* CONNECTED PREV / NEXT PROJECT FOOTER */}
            <div className="border-t border-zinc-100 px-6 py-4 bg-zinc-50/70 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    openProjectIdx === 0 ? projects.length - 1 : openProjectIdx - 1;
                  openCaseStudy(projects[prevIdx].id);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-pink-600 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {
                    projects[
                      openProjectIdx === 0 ? projects.length - 1 : openProjectIdx - 1
                    ].shortTitle
                  }
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextIdx = (openProjectIdx + 1) % projects.length;
                  openCaseStudy(projects[nextIdx].id);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-pink-600 hover:text-pink-700 transition-colors cursor-pointer"
              >
                <span>
                  Next: {projects[(openProjectIdx + 1) % projects.length].shortTitle}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
