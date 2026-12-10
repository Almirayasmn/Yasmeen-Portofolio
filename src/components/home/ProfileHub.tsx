"use client";

import { useState } from "react";
import {
  GraduationCap,
  Award,
  Languages,
  Globe,
  Layout,
  FileText,
  Code2,
  ShieldCheck,
  Laptop,
  Users,
  Mic,
  ArrowRight,
} from "lucide-react";

type TabId = "overview" | "expertise" | "skills" | "beyond";

const tabs: { id: TabId; label: string; num: string }[] = [
  { id: "overview", label: "Profile & Education", num: "01" },
  { id: "expertise", label: "Expertise", num: "02" },
  { id: "skills", label: "Skills & Tools", num: "03" },
  { id: "beyond", label: "Beyond Code", num: "04" },
];

const credentials = [
  {
    title: "D4 Informatics Engineering",
    subtitle: "Politeknik Negeri Jakarta · 2023 – 2027",
    desc: "UI/UX Design, Software Dev, Mobile Computing, Project Management, SQA, Database & Decision Support Systems.",
    icon: GraduationCap,
  },
  {
    title: "BNSP Certified",
    subtitle: "Junior Web Developer",
    desc: "Nationally certified in web development engineering practices and clean software delivery.",
    icon: Award,
  },
  {
    title: "Languages",
    subtitle: "ID · EN · Mandarin (HSK 1)",
    desc: "Indonesian (Native), English (Professional / Bilingual UX), Mandarin Chinese (HSK 1 – 155/200, Passed).",
    icon: Languages,
  },
  {
    title: "Cross-Border Delivery",
    subtitle: "Nanning, China & Jakarta",
    desc: "Led a 3-person team shipping a bilingual (EN/ID) career platform with 200+ glossary terms.",
    icon: Globe,
  },
];

const expertiseList = [
  {
    title: "UI/UX Design & Prototyping",
    icon: Layout,
    desc: "User personas, end-to-end flows, wireframing & interactive Figma prototypes.",
  },
  {
    title: "Product Requirements & Bilingual UX",
    icon: FileText,
    desc: "Field specs, rule-based validation (70% CV rule), acceptance criteria & EN/ID glossaries.",
  },
  {
    title: "Frontend Web Development",
    icon: Code2,
    desc: "Responsive interfaces in React, Next.js, TypeScript & Tailwind CSS integrated with APIs.",
  },
  {
    title: "Operations & Developer Relations",
    icon: ShieldCheck,
    desc: "Program monitoring, data verification, QA checks & Web3 community outreach.",
  },
];

const skillGroups = [
  {
    title: "Design & UX",
    items: ["Figma", "Wireframing", "User Personas", "User Flows", "Prototyping", "Bilingual UX (EN/ID)"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs"],
  },
  {
    title: "Backend & Data",
    items: ["Laravel", "Node.js", "Prisma", "PostgreSQL", "Git / GitHub", "QA Verification"],
  },
  {
    title: "Product & Tools",
    items: ["Product Requirements", "System Analysis", "Notion", "Trello", "Slack", "Discord", "Telegram"],
  },
];

const beyondPillars = [
  {
    title: "Design & Engineering",
    icon: Laptop,
    desc: "Turning user needs into clear specifications and responsive interfaces.",
  },
  {
    title: "Cross-Border Collaboration",
    icon: Users,
    desc: "Aligning engineering, product, and developer communities across cultures.",
  },
  {
    title: "Creativity & Vocal Artistry",
    icon: Mic,
    desc: "Singing and artistic expression sharpen my presence, taste, and active listening.",
  },
];

export default function ProfileHub() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const currentIdx = tabs.findIndex((t) => t.id === activeTab);
  const nextTab = tabs[(currentIdx + 1) % tabs.length];

  return (
    <section
      id="about"
      className="w-full bg-white py-16 sm:py-20 border-b border-pink-100"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14">
        {/* HEADER + CONNECTED TAB SWITCHER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-pink-600 mb-2">
              03 · Interactive Profile
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              Background, expertise &amp; toolchain
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-pink-50/70 border border-pink-200/70 p-1 self-start lg:self-auto">
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-zinc-950 text-white"
                      : "text-zinc-600 hover:text-pink-600"
                  }`}
                >
                  <span className="font-mono-code text-[10px] opacity-65 mr-1.5">
                    {tab.num}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB CONTENT PANEL */}
        <div
          key={activeTab}
          className="animate-panel-in rounded-3xl bg-[#FFF9FB] border border-pink-100 p-6 sm:p-8"
        >
          {activeTab === "overview" && (
            <div className="space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-zinc-600 max-w-4xl">
                Informatics Engineering student at Politeknik Negeri Jakarta focused on UI/UX design, product requirements, and frontend development — bridging user personas, bilingual (EN/ID) UI copy alignment, and React / Next.js engineering.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {credentials.map((cred) => {
                  const Icon = cred.icon;
                  return (
                    <div
                      key={cred.title}
                      className="rounded-2xl bg-white border border-pink-100 p-5"
                    >
                      <Icon className="h-4 w-4 text-pink-500 mb-3" />
                      <h3 className="font-display text-sm font-bold text-zinc-950">
                        {cred.title}
                      </h3>
                      <p className="text-xs font-medium text-pink-600 mt-0.5">
                        {cred.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                        {cred.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "expertise" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {expertiseList.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white border border-pink-100 p-5"
                  >
                    <div className="h-9 w-9 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center mb-4">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-bold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl bg-white border border-pink-100 p-5"
                >
                  <h3 className="font-display text-sm font-bold text-zinc-950 mb-3">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-pink-50/70 border border-pink-100 px-2.5 py-1 text-xs font-medium text-zinc-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "beyond" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {beyondPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white border border-pink-100 p-5"
                  >
                    <Icon className="h-5 w-5 text-pink-500 mb-3" />
                    <h3 className="font-display text-base font-bold text-zinc-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-600">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* CONNECTED NEXT-TAB FLOW */}
          <div className="mt-6 pt-4 border-t border-pink-100 flex items-center justify-between">
            <span className="font-mono-code text-[11px] text-zinc-400">
              Tab 0{currentIdx + 1} / 0{tabs.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveTab(nextTab.id)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-pink-600 hover:text-pink-700 transition-colors cursor-pointer"
            >
              <span>Next: {nextTab.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
