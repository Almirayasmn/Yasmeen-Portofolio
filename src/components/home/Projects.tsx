"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  Eye,
  X,
  Globe,
  CheckCircle2,
  MapPin,
  FileText,
  Briefcase,
  GraduationCap,
  Search,
} from "lucide-react";

type ProjectCategory = "All" | "Product & Systems" | "UI/UX Design" | "Frontend Dev";

type Project = {
  id: string;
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
    featured: true,
    title: "Employment Star International — Bilingual Job-Seeker Platform",
    role: "Team Lead & Product Requirements Intern",
    categories: ["Product & Systems", "UI/UX Design", "Frontend Dev"],
    categoryLabel: "Houpu International · Nanning, China",
    year: "Nov 2026 – Jan 2027",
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
      "Led a 3-person cross-border team (Team 3) across an 8-week delivery schedule for the bilingual (EN/ID) Job-Seeker Edition",
      "Authored 2 user personas, 5 end-to-end user scenarios, and detailed flows across Job Search, 11-Section Resume Builder, Job Applications, and Career Classes",
      "Defined field specifications, rule-based validation logic (70% CV completeness threshold), acceptance criteria, and a 200+ term bilingual UI glossary",
      "Collaborated on frontend UI implementation, dataset synchronization, and QA verification prior to deployment",
    ],
    tags: ["Product Requirements", "System Analysis", "UI/UX & Frontend", "QA Validation"],
    // Drop a screenshot at public/images/projects/employment-star.png and add "/images/projects/employment-star.png" below
    images: [],
    fallbackType: "employment-star",
    metrics: [
      { label: "Core Modules", value: "4 Modules · 5 Scenarios" },
      { label: "Resume Builder", value: "11 Sections · 70% Rule" },
      { label: "Bilingual Copy", value: "200+ EN/ID Glossary" },
    ],
  },
  {
    id: "gagasan",
    title: "GAGASAN — Digital Product Repository",
    role: "UI/UX Designer",
    categories: ["UI/UX Design"],
    categoryLabel: "Politeknik Negeri Jakarta",
    year: "2025",
    summary:
      "Designed user interfaces and user experiences for Politeknik Negeri Jakarta's digital product repository and innovation platform — connecting student-developed applications and information systems with industry and government stakeholders.",
    highlights: [
      "Designed user interfaces and user experiences for a digital repository connecting student-built systems with industry and government stakeholders",
      "Developed user flows, wireframes, and interface designs to improve platform accessibility and usability",
      "Collaborated with the Project Leader and Fullstack Developers through live institutional deployment",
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
      { label: "Deliverables", value: "Flows, Wireframes & UI" },
    ],
  },
  {
    id: "sportmate",
    title: "SportMate — Sports Venue Booking Platform",
    role: "Frontend / UI Developer",
    categories: ["UI/UX Design", "Frontend Dev"],
    categoryLabel: "Web Application",
    year: "2025",
    summary:
      "Designed and developed responsive user-facing interfaces and end-to-end user flows for sports venue discovery, schedule availability browsing, and seamless court booking.",
    highlights: [
      "Designed and developed responsive user-facing interfaces and end-to-end user flows for sports venue discovery and booking",
      "Applied responsive UI/UX principles to improve clarity, navigation, and cross-device usability",
      "Collaborated with cross-functional team members across the software development lifecycle",
    ],
    tags: ["Frontend / UI Developer", "Responsive UI/UX", "User Flows", "React", "Tailwind CSS"],
    images: [],
    fallbackType: "sportmate",
    githubUrl: "https://github.com/Almirayasmn",
    metrics: [
      { label: "Role", value: "Frontend / UI Developer" },
      { label: "Scope", value: "Venue Discovery & Booking" },
      { label: "Focus", value: "Responsive UI/UX" },
    ],
  },
  {
    id: "kira",
    title: "KIRA — Asset Management & Predictive Maintenance",
    role: "Frontend Developer",
    categories: ["Frontend Dev"],
    categoryLabel: "Dashboard & IoT System",
    year: "2025 – 2026",
    summary:
      "Designed and built operational dashboard interfaces for asset management, maintenance tracking, and Remaining Useful Life (RUL) predictive maintenance using React, Next.js, TypeScript, and Tailwind CSS.",
    highlights: [
      "Built dashboard interfaces for asset management, maintenance tracking, and RUL predictive maintenance using React, Next.js, TypeScript, and Tailwind CSS",
      "Visualized telemetry metrics, asset health status, and RUL degradation curves for clear operational monitoring",
      "Collaborated with team members to integrate frontend interfaces seamlessly with backend services and databases",
    ],
    tags: ["Frontend Developer", "React", "Next.js", "TypeScript", "Tailwind CSS"],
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
      className="w-full bg-[#FAFAFA] border-y border-zinc-200/80 py-20 sm:py-28"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* HEADER & FILTER PILLS */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
              03 · Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950">
              Featured Case Studies &amp; Projects
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white border border-zinc-200 p-1 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* CASE STUDY CARDS */}
        <div className="space-y-10 sm:space-y-14">
          {filteredProjects.map((project) => {
            const activeSlide = activeSlideByProject[project.id] ?? 0;
            const currentImg = project.images[activeSlide] ?? project.images[0];

            return (
              <article
                key={project.id}
                className="rounded-3xl bg-white border border-zinc-200/80 overflow-hidden shadow-[0_1px_2px_rgba(9,9,11,0.03)]"
              >
                {/* TOP VISUAL SHOWCASE */}
                <div className="relative w-full bg-zinc-50 border-b border-zinc-200/80">
                  {project.images.length > 0 && currentImg ? (
                    <>
                      <div
                        onClick={() => setSelectedImage(currentImg)}
                        className="relative w-full aspect-[16/9] sm:aspect-[21/10] overflow-hidden cursor-zoom-in group bg-zinc-100"
                      >
                        <Image
                          src={currentImg}
                          alt={`${project.title} Preview`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 960px"
                          className="object-cover object-top"
                        />
                        <div className="absolute bottom-4 right-4 h-9 px-3 rounded-full bg-white/95 border border-zinc-200 text-zinc-800 text-xs font-medium inline-flex items-center gap-1.5 shadow-sm opacity-95 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950 transition-colors">
                          <Eye className="h-3.5 w-3.5" />
                          <span>Zoom</span>
                        </div>
                      </div>

                      {project.images.length > 1 && (
                        <div className="px-6 sm:px-8 py-3 bg-white border-t border-zinc-200/70 flex items-center justify-between gap-4">
                          <span className="font-mono-code text-[11px] text-zinc-400">
                            Screen 0{activeSlide + 1} / 0{project.images.length}
                          </span>
                          <div className="flex items-center gap-1.5">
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
                                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                                  activeSlide === i
                                    ? "bg-indigo-600 text-white"
                                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                                }`}
                              >
                                0{i + 1}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : project.fallbackType === "employment-star" ? (
                    /* CLEAN LIGHT ARCHITECTURE PREVIEW FOR EMPLOYMENT STAR INTERNATIONAL */
                    <div className="w-full p-6 sm:p-10 bg-gradient-to-br from-slate-50 via-white to-indigo-50/50">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-200/80">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-700">
                          <Globe className="h-4 w-4 text-indigo-600" />
                          <span>Employment Star International · Bilingual Web Platform (EN / ID)</span>
                        </div>
                        <span className="rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 px-2.5 py-0.5 text-[11px] font-medium">
                          70% CV Completeness Rule
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                          { icon: Search, label: "Module 01", title: "Job Search", desc: "Bilingual job discovery & filters" },
                          { icon: FileText, label: "Module 02", title: "Resume Builder", desc: "11 structured sections + 70% threshold" },
                          { icon: Briefcase, label: "Module 03", title: "Job Applications", desc: "Rule-based validation & tracking" },
                          { icon: GraduationCap, label: "Module 04", title: "Career Classes", desc: "Interview sharing & learning hub" },
                        ].map((mod) => {
                          const ModIcon = mod.icon;
                          return (
                            <div
                              key={mod.label}
                              className="rounded-2xl bg-white border border-zinc-200/80 p-4"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                                  {mod.label}
                                </span>
                                <ModIcon className="h-4 w-4 text-indigo-600" />
                              </div>
                              <p className="font-display text-sm font-bold text-zinc-950">
                                {mod.title}
                              </p>
                              <p className="mt-1 text-xs text-zinc-500 leading-relaxed">
                                {mod.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-5 pt-4 border-t border-zinc-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                        <span>2 User Personas · 5 E2E Scenarios · 200+ Bilingual UI Glossary Terms</span>
                        <span className="font-mono-code text-[11px] text-indigo-600">
                          Houpu International · Nanning, China
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* CLEAN LIGHT UX FLOW PREVIEW FOR SPORTMATE */
                    <div className="w-full p-6 sm:p-10 bg-gradient-to-br from-zinc-50 via-white to-slate-50">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-200/80">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700">
                          <MapPin className="h-4 w-4 text-indigo-600" />
                          <span>SportMate · End-to-End Venue Booking User Flow</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Responsive Mobile &amp; Web</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { step: "Step 01", title: "Venue Discovery", desc: "Browse courts by sport, area & price" },
                          { step: "Step 02", title: "Slot Selection", desc: "Check real-time availability schedules" },
                          { step: "Step 03", title: "Instant Booking", desc: "Streamlined checkout & confirmation" },
                        ].map((item) => (
                          <div
                            key={item.step}
                            className="rounded-2xl bg-white border border-zinc-200/80 p-4"
                          >
                            <span className="font-mono-code text-[10px] uppercase tracking-wider text-indigo-600">
                              {item.step}
                            </span>
                            <p className="mt-1.5 font-display text-sm font-bold text-zinc-950">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs text-zinc-500 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* CASE STUDY BODY */}
                <div className="p-6 sm:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.featured && (
                        <span className="rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold">
                          Featured Case Study
                        </span>
                      )}
                      <span className="text-xs font-medium text-zinc-500">
                        {project.categoryLabel}
                      </span>
                    </div>
                    <span className="font-mono-code text-xs text-zinc-400">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-indigo-600">
                    {project.role}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-zinc-600">
                    {project.summary}
                  </p>

                  {project.deliverables && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.deliverables.map((deliv) => (
                        <span
                          key={deliv}
                          className="rounded-lg bg-indigo-50/70 border border-indigo-100 px-2.5 py-1 font-mono-code text-[11px] text-indigo-700 font-medium"
                        >
                          {deliv}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* METRICS ROW */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-zinc-200/80">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <span className="block font-mono-code text-[11px] uppercase tracking-wider text-zinc-400">
                          {metric.label}
                        </span>
                        <span className="block text-sm font-semibold text-zinc-900 mt-0.5">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* HIGHLIGHTS */}
                  <ul className="mt-6 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-zinc-600 leading-relaxed"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* FOOTER ROW: TAGS + LINKS */}
                  <div className="mt-8 pt-6 border-t border-zinc-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(project.liveUrl || project.githubUrl) && (
                      <div className="flex items-center gap-2.5 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 text-white px-4 py-2 text-xs font-medium hover:bg-indigo-600 transition-colors"
                          >
                            <span>Live Portal</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white text-zinc-800 px-4 py-2 text-xs font-medium hover:border-zinc-400 transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-zinc-950/90 p-4 sm:p-10 flex items-center justify-center cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white hover:text-zinc-950 flex items-center justify-center transition-colors z-50"
            aria-label="Close Preview"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full">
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
