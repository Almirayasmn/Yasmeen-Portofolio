import { Layout, FileText, Code2, GraduationCap, Award, Languages, Globe } from "lucide-react";

const credentials = [
  {
    title: "D4 Informatics Engineering",
    subtitle: "Politeknik Negeri Jakarta · Sept 2023 – Present (Exp. 2027)",
    desc: "Coursework: UI/UX Design, Software Development, Mobile Computing, Project Management, Software Quality Assurance, Database & Decision Support Systems.",
    icon: GraduationCap,
  },
  {
    title: "BNSP Certified",
    subtitle: "Junior Web Developer Certification",
    desc: "Nationally certified in web development engineering practices, clean architecture, and software delivery standards.",
    icon: Award,
  },
  {
    title: "Languages",
    subtitle: "Indonesian · English · Mandarin (HSK 1)",
    desc: "Indonesian (Native), English (Bilingual UX & professional), and Mandarin Chinese (HSK 1 — 155/200, Passed).",
    icon: Languages,
  },
  {
    title: "Cross-Border Delivery",
    subtitle: "Nanning, China & Jakarta, Indonesia",
    desc: "Leading cross-functional teams across an 8-week schedule with bilingual (EN/ID) glossaries, specs, and QA verification.",
    icon: Globe,
  },
];

const pillars = [
  {
    number: "01",
    title: "UI/UX Design & Prototyping",
    role: "Product Design & Figma",
    description:
      "Translating user needs into intuitive digital interfaces through user personas, end-to-end user flows, wireframing, and interactive Figma prototypes.",
    highlights: [
      "User personas, scenarios & cross-module user flows",
      "Wireframing & interactive Figma prototyping",
      "Accessible, responsive UI across desktop & mobile",
      "Close design-to-engineering handoff & collaboration",
    ],
    icon: Layout,
  },
  {
    number: "02",
    title: "Product Requirements & Bilingual UX",
    role: "System Analysis & EN/ID Copy",
    description:
      "Aligning cross-border product, frontend, and backend teams with field-level specifications, rule-based validation logic, acceptance criteria, and bilingual UI copy.",
    highlights: [
      "Bilingual (EN/ID) UX copywriting & 200+ glossary terms",
      "Field-level specs, validation rules & acceptance criteria",
      "Cross-border team leadership & 8-week roadmap delivery",
      "Dataset synchronization & pre-deployment QA verification",
    ],
    icon: FileText,
  },
  {
    number: "03",
    title: "Frontend Engineering & Operations",
    role: "Web Dev, QA & Community",
    description:
      "Implementing responsive web interfaces with React, Next.js, TypeScript, Tailwind CSS, and Laravel — backed by experience in program monitoring, data verification, and Web3 DevRel.",
    highlights: [
      "Responsive React, Next.js, TypeScript & Tailwind CSS UIs",
      "Backend & DB integration (Laravel, Node.js, Prisma, PostgreSQL)",
      "National program monitoring, data verification & reporting",
      "Web3 developer outreach, hackathons & community support",
    ],
    icon: Code2,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#fffbfd] text-[#2b1810] border-b border-[#2b1810]/10"
    >
      {/* SECTION BAR */}
      <div className="w-full flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 border-b border-[#2b1810]/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#e11d48]">
          01 — About
        </span>
        <span className="hidden sm:inline text-[#2b1810]/50">
          Profile, Education &amp; Core Pillars
        </span>
      </div>

      {/* INTRO SPLIT */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[#2b1810]/10 lg:divide-x divide-[#2b1810]/10">
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#2b1810]">
            Where <span className="text-[#e11d48] italic">user empathy</span>,
            product clarity, and frontend craft meet.
          </h2>
        </div>

        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-14 py-10 sm:py-16 lg:py-20 flex flex-col justify-end space-y-4 text-sm sm:text-base leading-relaxed text-[#3a221c]/80 border-t lg:border-t-0 border-[#2b1810]/10">
          <p>
            Informatics Engineering student at Politeknik Negeri Jakarta with a strong focus on UI/UX design, product requirements, and frontend development. Experienced in translating user needs into intuitive digital interfaces through user personas, user flows, wireframing, and bilingual (EN/ID) UI copy alignment.
          </p>
          <p>
            Equipped with technical proficiency in Figma, React, Next.js, TypeScript, Tailwind CSS, and Laravel — enabling effective collaboration with engineering teams across cross-border and national initiatives.
          </p>
        </div>
      </div>

      {/* CREDENTIALS — 4-COL HAIRLINE STRIP */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#2b1810]/10 divide-y sm:divide-y-0 lg:divide-x divide-[#2b1810]/10">
        {credentials.map((cred, idx) => {
          const Icon = cred.icon;
          return (
            <div
              key={cred.title}
              className={`px-5 sm:px-8 lg:px-10 py-8 sm:py-10 transition-colors duration-150 hover:bg-[#fdf2f6] ${
                idx >= 2 ? "sm:border-t lg:border-t-0 border-[#2b1810]/10" : ""
              } ${idx % 2 === 1 ? "sm:border-l lg:border-l-0 border-[#2b1810]/10" : ""}`}
            >
              <Icon className="h-4 w-4 text-[#e11d48] mb-4" />
              <h3 className="font-display text-lg font-bold text-[#2b1810]">
                {cred.title}
              </h3>
              <p className="mt-1 font-mono-code text-[11px] text-[#e11d48]">
                {cred.subtitle}
              </p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#3a221c]/75">
                {cred.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* CORE PILLARS — 3-COL HAIRLINE STRIP */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#2b1810]/10">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.number}
              className="px-5 sm:px-8 lg:px-12 py-12 sm:py-14 flex flex-col justify-between transition-colors duration-150 hover:bg-[#fdf2f6]/60"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-code text-xs font-semibold text-[#e11d48]">
                    {pillar.number}
                  </span>
                  <Icon className="h-4 w-4 text-[#2b1810]/50" />
                </div>

                <p className="text-xs font-medium text-[#e11d48]">
                  {pillar.role}
                </p>
                <h4 className="font-display text-2xl font-bold text-[#2b1810] mt-1.5 leading-snug">
                  {pillar.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#3a221c]/75">
                  {pillar.description}
                </p>
              </div>

              <ul className="mt-8 pt-6 border-t border-[#2b1810]/10 space-y-2">
                {pillar.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2b1810]/80 leading-relaxed"
                  >
                    <span className="h-1.5 w-1.5 bg-[#e11d48] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
