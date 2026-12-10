import { Palette, Code, Database, FileText, Globe, Award } from "lucide-react";

const skillCategories = [
  {
    title: "UI/UX & Product Design",
    code: "01",
    icon: Palette,
    skills: [
      { name: "Figma", level: "Primary" },
      { name: "UI/UX Design & Wireframing", level: "Primary" },
      { name: "User Personas & User Flows", level: "Primary" },
      { name: "Interactive Prototyping", level: "Advanced" },
      { name: "Bilingual UX Copywriting (EN/ID)", level: "Advanced" },
      { name: "Responsive UI/UX", level: "Advanced" },
      { name: "Accessibility & Usability", level: "Advanced" },
    ],
  },
  {
    title: "Frontend Development",
    code: "02",
    icon: Code,
    skills: [
      { name: "React", level: "Primary" },
      { name: "Next.js", level: "Primary" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "HTML5 / Semantic CSS", level: "Advanced" },
      { name: "REST API Integration", level: "Advanced" },
    ],
  },
  {
    title: "Backend & Databases",
    code: "03",
    icon: Database,
    skills: [
      { name: "Laravel", level: "Intermediate" },
      { name: "Node.js", level: "Intermediate" },
      { name: "Prisma", level: "Intermediate" },
      { name: "PostgreSQL", level: "Intermediate" },
      { name: "Git / GitHub", level: "Daily Use" },
      { name: "Database Systems", level: "Intermediate" },
    ],
  },
  {
    title: "Product & Operations",
    code: "04",
    icon: FileText,
    skills: [
      { name: "Product Requirements Analysis", level: "Primary" },
      { name: "System Analysis & Field Specs", level: "Advanced" },
      { name: "Rule-Based Validation & QA", level: "Advanced" },
      { name: "Testable Acceptance Criteria", level: "Advanced" },
      { name: "Roadmap Management", level: "Advanced" },
      { name: "Program Monitoring & Data Verification", level: "Advanced" },
    ],
  },
  {
    title: "Collaboration & Workflow Tools",
    code: "05",
    icon: Globe,
    skills: [
      { name: "Notion", level: "Daily Use" },
      { name: "Trello", level: "Daily Use" },
      { name: "Google Workspace", level: "Daily Use" },
      { name: "Microsoft Office", level: "Daily Use" },
      { name: "Slack", level: "Daily Use" },
      { name: "Discord & Telegram", level: "Daily Use" },
    ],
  },
  {
    title: "Certifications, Languages & Interests",
    code: "06",
    icon: Award,
    skills: [
      { name: "BNSP Junior Web Developer", level: "Certified" },
      { name: "Indonesian", level: "Native" },
      { name: "English", level: "Professional" },
      { name: "Mandarin (HSK 1 – 155/200)", level: "Passed" },
      { name: "Project Management", level: "Interest" },
      { name: "Developer Relations & Web3", level: "Interest" },
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="stack"
      className="w-full bg-[#fffbfd] text-[#2b1810] border-b border-[#2b1810]/10"
    >
      {/* SECTION BAR */}
      <div className="w-full flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 border-b border-[#2b1810]/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#e11d48]">
          05 — Skills &amp; Tools
        </span>
        <span className="hidden sm:inline text-[#2b1810]/50">
          Design, Product &amp; Engineering Stack
        </span>
      </div>

      {/* HEADER SPLIT */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[#2b1810]/10 lg:divide-x divide-[#2b1810]/10">
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#2b1810]">
            The toolchain I use to{" "}
            <span className="text-[#e11d48] italic">design &amp; ship.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-14 py-8 sm:py-14 lg:py-20 flex items-end border-t lg:border-t-0 border-[#2b1810]/10">
          <p className="text-sm sm:text-base leading-relaxed text-[#3a221c]/75">
            Curated across Figma prototyping, React &amp; Next.js engineering, bilingual product documentation, QA validation, and async collaboration.
          </p>
        </div>
      </div>

      {/* HORIZONTAL SPECIFICATION INDEX */}
      <div className="w-full divide-y divide-[#2b1810]/10">
        {skillCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="w-full grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#2b1810]/10 transition-colors duration-150 hover:bg-[#fdf2f6]/60"
            >
              <div className="lg:col-span-4 px-5 sm:px-8 lg:px-14 py-7 sm:py-8 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono-code text-[11px] font-semibold text-[#e11d48]">
                    {cat.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#2b1810] mt-0.5">
                    {cat.title}
                  </h3>
                </div>
                <Icon className="h-4 w-4 text-[#2b1810]/40 shrink-0" />
              </div>

              <div className="lg:col-span-8 px-5 sm:px-8 lg:px-14 pb-7 pt-0 lg:py-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-baseline gap-2 border-b border-[#2b1810]/12 pb-1"
                  >
                    <span className="text-sm font-medium text-[#2b1810]">
                      {skill.name}
                    </span>
                    <span className="font-mono-code text-[10px] text-[#e11d48]/80">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
