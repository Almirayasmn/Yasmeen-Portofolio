import { GraduationCap, Award, Languages, Globe } from "lucide-react";

const credentials = [
  {
    title: "D4 Informatics Engineering",
    subtitle: "Politeknik Negeri Jakarta · 2023 – 2027",
    desc: "UI/UX Design, Software Development, Mobile Computing, Project Management, SQA, Database & Decision Support Systems.",
    icon: GraduationCap,
  },
  {
    title: "BNSP Certified",
    subtitle: "Junior Web Developer",
    desc: "Nationally certified in web development engineering practices, clean architecture, and software delivery standards.",
    icon: Award,
  },
  {
    title: "Trilingual Readiness",
    subtitle: "ID · EN · Mandarin (HSK 1)",
    desc: "Indonesian (Native), English (Bilingual UX & professional), and Mandarin Chinese (HSK 1 — 155/200, Passed).",
    icon: Languages,
  },
  {
    title: "Cross-Border Delivery",
    subtitle: "Nanning, China & Jakarta",
    desc: "Led a 3-person team across an 8-week schedule shipping a bilingual (EN/ID) career platform with 200+ glossary terms.",
    icon: Globe,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#FAFAFA] border-y border-zinc-200/80 py-20 sm:py-28"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* INTRO TWO-COL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
              01 · About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
              Bridging product thinking, user empathy, and frontend code.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[15px] sm:text-base leading-[1.75] text-zinc-600">
            <p>
              I&apos;m an Informatics Engineering student at Politeknik Negeri Jakarta with a strong focus on UI/UX design, product requirements, and frontend development. I specialize in turning ambiguous user needs into structured personas, end-to-end user flows, field specifications, and clean interactive interfaces.
            </p>
            <p>
              Equipped with hands-on proficiency in Figma, React, Next.js, TypeScript, Tailwind CSS, and Laravel, I collaborate directly with engineering teams across cross-border internships, national Ministry of Education programs, and developer communities.
            </p>
          </div>
        </div>

        {/* 4 CLEAN CREDENTIAL CARDS */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {credentials.map((cred) => {
            const Icon = cred.icon;
            return (
              <div
                key={cred.title}
                className="rounded-2xl bg-white border border-zinc-200/80 p-5 transition-colors duration-150 hover:border-indigo-200"
              >
                <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-bold text-zinc-950">
                  {cred.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-indigo-600">
                  {cred.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-500">
                  {cred.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
