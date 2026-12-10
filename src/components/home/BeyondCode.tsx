import { Laptop, Users, Mic } from "lucide-react";

const pillars = [
  {
    title: "Design & Engineering",
    icon: Laptop,
    text: "Translating user needs into intuitive digital products — pairing Figma prototyping, clear product requirements, and React / Next.js engineering.",
  },
  {
    title: "People & Cross-Border Teams",
    icon: Users,
    text: "Digital products succeed through clarity. I enjoy leading cross-border teams, aligning stakeholders, and supporting developer communities.",
  },
  {
    title: "Creativity & Artistry",
    icon: Mic,
    text: "Vocal music and artistic expression sharpen my presence, precision, and active listening — bringing warmth and craft to technical teams.",
  },
];

export default function BeyondCode() {
  return (
    <section id="beyond-code" className="w-full bg-white py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
            06 · Beyond Code
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 leading-[1.15]">
            Good products require more than clean code — they need empathy, clear communication, and human craft.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-zinc-200/80">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title}>
                <Icon className="h-5 w-5 text-indigo-600 mb-4" />
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-zinc-600">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
