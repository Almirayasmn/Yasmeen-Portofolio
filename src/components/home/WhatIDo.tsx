import { Layout, FileText, Code2, ShieldCheck } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "UI/UX Design & Figma Prototyping",
    short: "Product Design",
    icon: Layout,
    description:
      "Translating user needs into intuitive, accessible interfaces through user personas, user flows, wireframing, and interactive Figma prototypes.",
    tags: ["Figma", "Wireframing", "User Personas", "User Flows", "Prototyping", "Accessibility"],
    deliverables: [
      "Target user personas, end-to-end scenarios & cross-module user flows",
      "Wireframes and interactive high-fidelity Figma prototypes",
      "Responsive UI/UX design across desktop and mobile viewports",
      "Design-to-engineering handoff with Project Leaders & Developers",
    ],
  },
  {
    number: "02",
    title: "Product Requirements & Bilingual UX (EN/ID)",
    short: "System Analysis & UX Copy",
    icon: FileText,
    description:
      "Defining field-level specifications, rule-based validation logic, testable acceptance criteria, and aligned bilingual (EN/ID) UI terminology for cross-border teams.",
    tags: ["Product Requirements", "System Analysis", "Bilingual Glossary (EN/ID)", "Validation Rules", "QA"],
    deliverables: [
      "Bilingual (EN/ID) UI copywriting & 200+ glossary term alignment",
      "Field-level specifications, validation logic & acceptance criteria",
      "8-week roadmap delivery & dataset synchronization",
      "Pre-deployment QA verification with engineering teams",
    ],
  },
  {
    number: "03",
    title: "Frontend Web Development",
    short: "Web Engineering",
    icon: Code2,
    description:
      "Building responsive, user-facing web applications and operational dashboards with React, Next.js, TypeScript, and Tailwind CSS.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Laravel", "Node.js", "Prisma", "PostgreSQL"],
    deliverables: [
      "Responsive web interfaces & dashboards in React, Next.js & TypeScript",
      "Clean, maintainable UI systems with Tailwind CSS",
      "Seamless frontend integration with backend APIs & databases",
      "BNSP Junior Web Developer certified engineering practices",
    ],
  },
  {
    number: "04",
    title: "Project Operations & Developer Relations",
    short: "Operations & Community",
    icon: ShieldCheck,
    description:
      "Driving structured program monitoring, data verification, stakeholder coordination, and Web3 developer community outreach.",
    tags: ["Program Monitoring", "Data Verification", "Project Management", "DevRel", "Web3 Community"],
    deliverables: [
      "Spreadsheet-based tracking, anomaly detection & monitoring analysis",
      "School & dataset validation with structured operational reporting",
      "University & developer outreach for Web3 hackathon initiatives",
      "Community management & event coordination (Telegram, Discord, Slack)",
    ],
  },
];

export default function WhatIDo() {
  return (
    <section
      id="what-i-do"
      className="w-full bg-[#fdf2f6] text-[#2b1810] border-b border-[#2b1810]/10"
    >
      {/* SECTION BAR */}
      <div className="w-full flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 border-b border-[#2b1810]/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#e11d48]">
          03 — Area of Expertise
        </span>
        <span className="hidden sm:inline text-[#2b1810]/50">
          End-to-End Product Delivery
        </span>
      </div>

      {/* TITLE SPLIT */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[#2b1810]/10 lg:divide-x divide-[#2b1810]/10">
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#2b1810]">
            Capabilities tailored for{" "}
            <span className="text-[#e11d48] italic">modern product teams.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-14 py-8 sm:py-14 lg:py-20 flex items-end border-t lg:border-t-0 border-[#2b1810]/10">
          <p className="text-sm sm:text-base leading-relaxed text-[#3a221c]/80">
            A balanced blend of UI/UX design, product requirements analysis, bilingual UX alignment, frontend engineering, and operational rigor.
          </p>
        </div>
      </div>

      {/* 2x2 HAIRLINE MATRIX */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2">
        {capabilities.map((item, index) => {
          const Icon = item.icon;
          const isRightCol = index % 2 === 1;
          const isBottomRow = index >= 2;

          return (
            <article
              key={item.number}
              className={`px-5 sm:px-8 lg:px-14 py-12 sm:py-14 flex flex-col justify-between transition-colors duration-150 hover:bg-[#fffbfd] ${
                isRightCol ? "md:border-l border-[#2b1810]/10" : ""
              } ${isBottomRow ? "border-t border-[#2b1810]/10" : ""} ${
                index === 1 ? "border-t md:border-t-0 border-[#2b1810]/10" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-code text-xs text-[#e11d48] font-semibold">
                    {item.number} · {item.short}
                  </span>
                  <Icon className="h-4 w-4 text-[#2b1810]/50" />
                </div>

                <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#2b1810] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#3a221c]/75 leading-relaxed">
                  {item.description}
                </p>

                <ul className="mt-7 pt-6 border-t border-[#2b1810]/10 space-y-2">
                  {item.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2b1810]/80 leading-relaxed"
                    >
                      <span className="h-1.5 w-1.5 bg-[#e11d48] mt-2 shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 pt-5 border-t border-[#2b1810]/10 font-mono-code text-[11px] text-[#2b1810]/60">
                {item.tags.join("  ·  ")}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
