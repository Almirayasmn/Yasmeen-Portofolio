import { Layout, FileText, Code2, ShieldCheck } from "lucide-react";

const capabilities = [
  {
    title: "UI/UX Design & Prototyping",
    short: "Product Design",
    icon: Layout,
    description:
      "Translating user needs into intuitive, accessible interfaces through user personas, user flows, wireframing, and interactive Figma prototypes.",
    deliverables: [
      "User personas, scenarios & cross-module user flows",
      "Wireframes & interactive high-fidelity Figma prototypes",
      "Responsive UI/UX across desktop and mobile",
    ],
  },
  {
    title: "Product Requirements & Bilingual UX",
    short: "System Analysis & EN/ID Copy",
    icon: FileText,
    description:
      "Defining field-level specifications, rule-based validation logic, acceptance criteria, and aligned bilingual (EN/ID) UI terminology.",
    deliverables: [
      "Bilingual (EN/ID) UX copy & 200+ glossary alignment",
      "Field specs, validation rules (70% CV rule) & acceptance criteria",
      "Dataset synchronization & pre-deployment QA verification",
    ],
  },
  {
    title: "Frontend Web Development",
    short: "Web Engineering",
    icon: Code2,
    description:
      "Building responsive web interfaces and operational dashboards with React, Next.js, TypeScript, and Tailwind CSS.",
    deliverables: [
      "Modular React, Next.js & TypeScript interfaces",
      "Backend & database integration (Laravel, Node.js, Prisma, PostgreSQL)",
      "BNSP Junior Web Developer certified practices",
    ],
  },
  {
    title: "Project Operations & DevRel",
    short: "Operations & Community",
    icon: ShieldCheck,
    description:
      "Driving structured program monitoring, data verification, stakeholder alignment, and Web3 developer community outreach.",
    deliverables: [
      "Spreadsheet tracking, anomaly detection & monitoring analysis",
      "School-level data verification & compliance reporting",
      "University outreach & community coordination (Discord, Telegram)",
    ],
  },
];

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="w-full bg-white py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
            04 · Expertise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950">
            What I bring to product &amp; engineering teams.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-zinc-400">
                    {item.short}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-zinc-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-zinc-600">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-500"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
