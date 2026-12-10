"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  Eye,
  X,
  ArrowRight,
  Globe,
  Layers,
  MapPin,
  CheckCircle2,
} from "lucide-react";

type ProjectCategory = "All" | "Product & Systems" | "UI/UX Design" | "Frontend Dev";

type Project = {
  id: string;
  number: string;
  featured?: boolean;
  title: string;
  role: string;
  categories: Exclude<ProjectCategory, "All">[];
  categoryLabel: string;
  year: string;
  summary: string;
  deliverables?: string[];
  highlights: string[];
  tags: string[];
  images: string[];
  fallbackType?: "employment-star" | "sportmate";
  liveUrl?: string;
  githubUrl?: string;
  metrics: { label: string; value: string }[];
};

const projectData: Project[] = [
  {
    id: "employment-star",
    number: "01",
    featured: true,
    title: "Employment Star International — Bilingual Job-Seeker Platform",
    role: "Team Lead & Product Requirements Intern",
    categories: ["Product & Systems", "UI/UX Design", "Frontend Dev"],
    categoryLabel: "International Internship · Houpu International (Nanning, China)",
    year: "Nov 2026 — Jan 2027",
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
      "Led Team 3 (3-person cross-border team) across an 8-week schedule for the bilingual (EN/ID) Job-Seeker Edition",
      "Authored 2 user personas, 5 end-to-end user scenarios, and user flows across Job Search, 11-Section Resume Builder, Job Applications, and Career Classes",
      "Defined field-level specifications, rule-based validation logic (including a 70% CV completeness threshold), acceptance criteria, and a 200+ term bilingual UI glossary",
      "Collaborated on frontend UI implementation, dataset synchronization, and pre-deployment QA verification",
    ],
    tags: ["Product Requirements", "System Analysis", "UI/UX & Frontend", "QA Validation"],
    // Drop a screenshot at public/images/projects/employment-star.png and add "/images/projects/employment-star.png" below
    images: [],
    fallbackType: "employment-star",
    metrics: [
      { label: "Core Scope", value: "4 Modules · 5 Scenarios" },
      { label: "CV Builder", value: "11 Sections · 70% Rule" },
      { label: "Bilingual UI", value: "200+ EN/ID Glossary" },
    ],
  },
  {
    id: "gagasan",
    number: "02",
    title: "GAGASAN",
    role: "UI/UX Designer",
    categories: ["UI/UX Design"],
    categoryLabel: "Digital Product Repository & Innovation Platform · PNJ",
    year: "2025",
    summary:
      "Designed user interfaces and user experiences for Politeknik Negeri Jakarta's digital product repository and innovation platform — connecting student-developed applications and information systems with industry partners and government stakeholders.",
    highlights: [
      "Designed user interfaces and user experiences for a digital repository connecting student-developed applications and information systems with industry and government stakeholders",
      "Developed user flows, wireframes, and interface designs to improve platform accessibility and usability",
      "Collaborated closely with the Project Leader and Fullstack Developers from design exploration through live deployment",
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
      { label: "Focus", value: "Flows, Wireframes & UI" },
    ],
  },
  {
    id: "sportmate",
    number: "03",
    title: "SportMate",
    role: "Frontend / UI Developer",
    categories: ["UI/UX Design", "Frontend Dev"],
    categoryLabel: "Sports Venue Booking Platform",
    year: "2025",
    summary:
      "Designed and developed responsive user-facing interfaces and end-to-end user flows for sports venue discovery, schedule availability browsing, and seamless court booking across the software development lifecycle.",
    highlights: [
      "Designed and developed responsive user-facing interfaces and end-to-end user flows for sports venue discovery and booking",
      "Applied responsive UI/UX principles to improve clarity, booking flow usability, and cross-device consistency",
      "Collaborated with cross-functional team members across the full software development lifecycle",
    ],
    tags: ["Frontend / UI Developer", "Responsive UI/UX", "User Flows", "React", "Tailwind CSS"],
    images: [],
    fallbackType: "sportmate",
    githubUrl: "https://github.com/Almirayasmn",
    metrics: [
      { label: "Role", value: "Frontend / UI Developer" },
      { label: "Core Flow", value: "Venue Discovery & Booking" },
      { label: "Approach", value: "Responsive UI/UX" },
    ],
  },
  {
    id: "kira",
    number: "04",
    title: "KIRA",
    role: "Frontend Developer",
    categories: ["Frontend Dev"],
    categoryLabel: "Asset Management & Predictive Maintenance System",
    year: "2025 — 2026",
    summary:
      "Designed and built operational dashboard interfaces for asset management, maintenance tracking, and Remaining Useful Life (RUL) predictive maintenance using React, Next.js, TypeScript, and Tailwind CSS.",
    highlights: [
      "Designed and built dashboard interfaces for asset management, maintenance tracking, and Remaining Useful Life (RUL) predictive maintenance using React, Next.js, TypeScript, and Tailwind CSS",
      "Visualized telemetry metrics, asset health status, and RUL degradation curves for clear operational monitoring",
      "Collaborated with team members to integrate frontend interfaces seamlessly with backend services and databases",
    ],
    tags: ["Frontend Developer", "React", "Next.js", "TypeScript", "Tailwind CSS", "RUL Prediction"],
    images: ["/images/profile/KIRA.png", "/images/profile/KIRA2.png"],
    githubUrl: "https://github.com/syhenn1/kira-rul-system",
    metrics: [
      { label: "Role", value: "Frontend Developer" },
      { label: "Stack", value: "React · Next.js · TS" },
      { label: "Domain", value: "Asset & RUL Prediction" },
    ],
  },
];

const categories: ProjectCategory[] = [
  "All",
  "Product & Systems",
  "UI/UX Design",
  "Frontend Dev",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeSlideByProject, setActiveSlideByProject] = useState<Record<string, number>>({});

  const filteredProjects =
    activeCategory === "All"
      ? projectData
      : projectData.filter((p) => p.categories.includes(activeCategory));

  return (
    <section
      id="projects"
      className="w-full bg-[#1e110e] text-white border-b border-white/10"
    >
      {/* SECTION BAR */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-14 py-4 border-b border-white/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#fda4af]">
          04 — Selected Work &amp; Case Studies
        </span>
        <span className="text-white/50">
          Showing {filteredProjects.length} of {projectData.length} projects
        </span>
      </div>

      {/* HEADER + FLUSH FILTER BAR */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-white/10 lg:divide-x divide-white/10">
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            Product specifications,{" "}
            <span className="text-[#fda4af] italic">UI/UX &amp; builds.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 border-white/10">
          <p className="px-5 sm:px-8 lg:px-12 py-8 sm:py-12 text-sm sm:text-base text-white/70 leading-relaxed">
            From a cross-border bilingual career platform in China to campus innovation repositories, booking flows, and predictive maintenance dashboards.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10 divide-x divide-y sm:divide-y-0 divide-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`py-3.5 px-2.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#fb7185] text-[#1e110e] font-semibold"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FULL-BLEED 50/50 PROJECT BANDS */}
      <div className="w-full divide-y divide-white/10">
        {filteredProjects.map((project, index) => {
          const activeSlide = activeSlideByProject[project.id] ?? 0;
          const currentImg = project.images[activeSlide] ?? project.images[0];
          const reverseLayout = index % 2 === 1;

          return (
            <article
              key={project.id}
              className="w-full grid grid-cols-1 lg:grid-cols-12"
            >
              {/* VISUAL HALF */}
              <div
                className={`lg:col-span-6 relative flex flex-col bg-[#150b09] border-b lg:border-b-0 border-white/10 ${
                  reverseLayout ? "lg:order-2 lg:border-l" : "lg:border-r"
                }`}
              >
                {project.images.length > 0 && currentImg ? (
                  <>
                    <div
                      className="relative w-full flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[520px] overflow-hidden cursor-zoom-in group"
                      onClick={() => setSelectedImage(currentImg)}
                    >
                      <Image
                        src={currentImg}
                        alt={`${project.title} Preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#150b09]/50 via-transparent to-transparent" />

                      <div className="absolute top-0 left-0 px-4 py-2 bg-[#150b09]/85 border-r border-b border-white/10 font-mono-code text-[10px] text-[#fda4af]">
                        {project.number} · {activeSlide + 1}/{project.images.length}
                      </div>

                      <div className="absolute bottom-4 right-4 h-9 w-9 flex items-center justify-center bg-[#150b09]/85 border border-white/25 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="h-4 w-4" />
                      </div>
                    </div>

                    {project.images.length > 1 && (
                      <div
                        className="w-full grid border-t border-white/10 divide-x divide-white/10"
                        style={{
                          gridTemplateColumns: `repeat(${project.images.length}, minmax(0, 1fr))`,
                        }}
                      >
                        {project.images.map((img, i) => (
                          <button
                            key={img}
                            type="button"
                            onClick={() =>
                              setActiveSlideByProject((prev) => ({
                                ...prev,
                                [project.id]: i,
                              }))
                            }
                            className={`py-3 text-[11px] font-mono-code transition-colors cursor-pointer ${
                              activeSlide === i
                                ? "bg-[#fb7185] text-[#1e110e] font-semibold"
                                : "bg-[#190d0b] text-white/60 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            Screen 0{i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : project.fallbackType === "employment-star" ? (
                  /* CLEAN EDITORIAL FALLBACK PREVIEW FOR EMPLOYMENT STAR INTERNATIONAL */
                  <div className="w-full flex-1 min-h-[360px] sm:min-h-[420px] lg:min-h-[520px] bg-gradient-to-br from-[#271412] via-[#3a1a22] to-[#5a1c2e] flex flex-col justify-between">
                    <div className="px-5 sm:px-8 py-4 border-b border-white/10 flex items-center justify-between text-[11px] font-mono-code">
                      <span className="text-[#fda4af] font-semibold">
                        FEATURED CASE STUDY · EN / ID
                      </span>
                      <span className="text-white/65">NANNING, CHINA</span>
                    </div>

                    <div className="px-5 sm:px-8 lg:px-12 py-10 my-auto space-y-7">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs text-[#fda4af] font-mono-code mb-3">
                          <Globe className="h-3.5 w-3.5 text-[#fb7185]" />
                          <span>Employment Star International · Job-Seeker Edition</span>
                        </div>
                        <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                          Bilingual recruitment platform built across 4 core modules &amp; rule-based validation.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 border-y border-white/15 divide-x divide-y divide-white/15">
                        {[
                          { idx: "01", title: "Job Search", note: "Bilingual Discovery" },
                          { idx: "02", title: "Resume Builder", note: "11-Section CV · 70% Rule" },
                          { idx: "03", title: "Job Applications", note: "Rule-Based Validation" },
                          { idx: "04", title: "Career Classes", note: "Interview Sharing & Prep" },
                        ].map((mod) => (
                          <div key={mod.idx} className="p-4">
                            <span className="font-mono-code text-[10px] text-[#fda4af] block">
                              MODULE {mod.idx}
                            </span>
                            <span className="font-display text-sm sm:text-base font-bold text-white block mt-0.5">
                              {mod.title}
                            </span>
                            <span className="text-[11px] text-white/65 block mt-0.5">
                              {mod.note}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="px-5 sm:px-8 py-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-code text-white/75">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-[#fda4af]" />
                        <span>200+ Bilingual UI Glossary Terms</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>70% CV Completeness Rule</span>
                      </span>
                    </div>
                  </div>
                ) : (
                  /* CLEAN EDITORIAL FALLBACK PREVIEW FOR SPORTMATE */
                  <div className="w-full flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-[520px] bg-gradient-to-br from-[#261411] via-[#3c1c23] to-[#5c1e31] flex flex-col justify-between">
                    <div className="px-5 sm:px-8 py-4 border-b border-white/10 flex items-center justify-between text-[11px] font-mono-code">
                      <span className="text-[#fda4af]">UX FLOW ARCHITECTURE</span>
                      <span className="text-white/65">RESPONSIVE UI</span>
                    </div>

                    <div className="px-5 sm:px-8 lg:px-12 py-10 my-auto">
                      <div className="inline-flex items-center gap-2 text-xs text-[#fda4af] font-mono-code mb-3">
                        <MapPin className="h-3.5 w-3.5 text-[#fb7185]" />
                        <span>End-to-End Venue Booking Flow</span>
                      </div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug mb-8">
                        Discover sports venues, inspect court schedules, and book seamlessly across devices.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                        {[
                          { step: "01", label: "Venue Discovery", meta: "Filter & Availability" },
                          { step: "02", label: "Slot Selection", meta: "Live Court Schedule" },
                          { step: "03", label: "Instant Booking", meta: "Confirmation Flow" },
                        ].map((flow) => (
                          <div key={flow.step} className="py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                            <span className="font-mono-code text-[10px] text-[#fda4af] block">
                              STEP {flow.step}
                            </span>
                            <span className="font-display text-sm font-bold text-white block mt-1">
                              {flow.label}
                            </span>
                            <span className="text-[11px] text-white/65 block mt-0.5">
                              {flow.meta}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="px-5 sm:px-8 py-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-code text-white/75">
                      <span>Sports Venue Platform</span>
                      <span className="text-emerald-300">Mobile &amp; Web Ready</span>
                    </div>
                  </div>
                )}
              </div>

              {/* EDITORIAL SPEC HALF */}
              <div
                className={`lg:col-span-6 flex flex-col justify-between ${
                  reverseLayout ? "lg:order-1" : ""
                }`}
              >
                {/* TOP META */}
                <div className="px-5 sm:px-8 lg:px-12 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono-code text-[#fda4af] font-medium">
                    {project.featured ? "Featured · " : ""}
                    {project.categoryLabel}
                  </span>
                  <span className="font-mono-code text-white/50">{project.year}</span>
                </div>

                {/* BODY */}
                <div className="px-5 sm:px-8 lg:px-12 py-9 sm:py-11 flex-1">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono-code text-xs text-[#fb7185] font-medium">
                    {project.role}
                  </p>

                  <p className="mt-5 text-sm sm:text-base text-white/75 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* DELIVERABLES STRIP (IF PRESENT) */}
                  {project.deliverables && (
                    <p className="mt-5 font-mono-code text-xs text-[#fda4af] leading-relaxed">
                      {project.deliverables.join("  •  ")}
                    </p>
                  )}

                  {/* 3-COL METRICS */}
                  <div className="mt-7 grid grid-cols-3 border-y border-white/10 divide-x divide-white/10">
                    {project.metrics.map((item) => (
                      <div key={item.label} className="py-3.5 px-3 first:pl-0 last:pr-0">
                        <span className="block font-mono-code text-[10px] uppercase tracking-wider text-white/45">
                          {item.label}
                        </span>
                        <span className="block text-xs font-semibold text-white mt-1 truncate">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* HIGHLIGHTS */}
                  <ul className="mt-6 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 leading-relaxed"
                      >
                        <ArrowRight className="h-4 w-4 text-[#fb7185] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* INLINE TAGS */}
                  <p className="mt-7 pt-5 border-t border-white/10 font-mono-code text-[11px] text-white/55">
                    {project.tags.join("  ·  ")}
                  </p>
                </div>

                {/* ACTION ROW */}
                {(project.liveUrl || project.githubUrl) && (
                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 border-t border-white/10 sm:divide-x divide-white/10 font-mono-code text-xs uppercase tracking-widest">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-5 sm:px-8 lg:px-12 py-4 bg-[#fb7185] text-[#1e110e] font-semibold hover:bg-[#fda4af] transition-colors"
                      >
                        <span>Live Portal</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-between px-5 sm:px-8 lg:px-12 py-4 text-white hover:bg-white hover:text-[#1e110e] transition-colors border-t sm:border-t-0 border-white/10 ${
                          !project.liveUrl ? "sm:col-span-2" : ""
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Github className="h-4 w-4" />
                          <span>Repository</span>
                        </span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 p-4 sm:p-10 flex items-center justify-center cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 h-10 w-10 flex items-center justify-center border border-white/25 bg-black/70 text-white hover:bg-[#fb7185] hover:text-[#1e110e] transition-colors z-50"
            aria-label="Close Preview"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative max-w-6xl max-h-[85vh] w-full h-full border border-white/15">
            <Image
              src={selectedImage}
              alt="Enlarged Project Preview"
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
