const skillCategories = [
  {
    title: "UI/UX & Product Design",
    skills: [
      "Figma",
      "Wireframing",
      "User Personas",
      "User Flows",
      "Prototyping",
      "Bilingual UX Copy (EN/ID)",
      "Responsive UI/UX",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "HTML5 / CSS3",
      "REST API Integration",
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      "Laravel",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Git / GitHub",
      "Database Systems",
    ],
  },
  {
    title: "Product & QA",
    skills: [
      "Product Requirements",
      "System Analysis",
      "Field Specifications",
      "Rule-Based Validation",
      "Acceptance Criteria",
      "QA Verification",
      "Data Verification",
    ],
  },
  {
    title: "Tools & Collaboration",
    skills: [
      "Notion",
      "Trello",
      "Google Workspace",
      "Microsoft Office",
      "Slack",
      "Discord",
      "Telegram",
    ],
  },
  {
    title: "Credentials & Languages",
    skills: [
      "BNSP Junior Web Developer",
      "Indonesian (Native)",
      "English (Professional)",
      "Mandarin (HSK 1 · 155/200)",
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="stack"
      className="w-full bg-[#FAFAFA] border-y border-zinc-200/80 py-20 sm:py-28"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
            05 · Skills &amp; Toolchain
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950">
            Tools, technologies &amp; qualifications.
          </h2>
        </div>

        <div className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <h3 className="md:col-span-4 font-display text-sm font-semibold text-zinc-950">
                {cat.title}
              </h3>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white border border-zinc-200/90 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
