import { Laptop, Users, Mic } from "lucide-react";

const pillars = [
  {
    number: "01",
    title: "Design & Engineering",
    subtitle: "UI/UX · Product Systems",
    icon: Laptop,
    text: "Translating user needs into intuitive digital products — pairing Figma prototyping, clear product requirements, and React / Next.js engineering.",
    tags: ["Figma", "Product Design", "React / Next.js", "Bilingual UX (EN/ID)"],
  },
  {
    number: "02",
    title: "People & Cross-Border Teams",
    subtitle: "Empathy · Alignment",
    icon: Users,
    text: "Digital products succeed through clarity. I thrive leading cross-border teams, aligning stakeholders, and supporting developer & Web3 communities.",
    tags: ["Team Leadership", "DevRel & Web3", "Stakeholder Engagement", "Mandarin HSK 1"],
  },
  {
    number: "03",
    title: "Creativity & Artistry",
    subtitle: "Vocal Performance · Taste",
    icon: Mic,
    text: "Vocal music and artistic expression sharpen my presence, precision, and active listening — bringing creative storytelling and energy to product teams.",
    tags: ["Vocal Performance", "Visual Taste", "Storytelling", "Active Listening"],
  },
];

const marqueeItems = [
  "UI/UX & PRODUCT DESIGN",
  "BILINGUAL UX (EN/ID)",
  "PRODUCT REQUIREMENTS",
  "FRONTEND DEVELOPMENT",
  "CROSS-BORDER COLLABORATION",
];

export default function BeyondCode() {
  return (
    <section
      id="beyond-code"
      className="w-full bg-[#241310] text-white border-b border-white/10 overflow-hidden"
    >
      {/* SECTION BAR */}
      <div className="w-full flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 border-b border-white/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#fda4af]">
          06 — Philosophy
        </span>
        <span className="hidden sm:inline text-white/50">Beyond Code</span>
      </div>

      {/* MANIFESTO */}
      <div className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-24">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.06] max-w-4xl">
          I don&apos;t just build interfaces.{" "}
          <span className="text-[#fda4af] italic">
            I connect humans, clarity, and craft.
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/70">
          Great digital products demand more than clean code — they require clear bilingual articulation, proactive empathy, visual taste, and thoughtful collaboration across cultures.
        </p>
      </div>

      {/* PURE CSS GPU-COMPOSITED MARQUEE (ZERO JS OVERHEAD) */}
      <div className="w-full overflow-hidden py-4 border-y border-white/10 bg-black/15">
        <div className="animate-marquee">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 whitespace-nowrap font-mono-code text-xs tracking-[0.2em] uppercase text-white/80"
            >
              {marqueeItems.map((item) => (
                <span key={`${loop}-${item}`} className="inline-flex items-center gap-8 sm:gap-12">
                  <span>{item}</span>
                  <span className="text-[#fb7185]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3-COLUMN HAIRLINE STRIP */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.number}
              className="px-5 sm:px-8 lg:px-12 py-12 sm:py-14 flex flex-col justify-between transition-colors duration-150 hover:bg-white/[0.025]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-code text-xs font-semibold text-[#fda4af]">
                    {pillar.number}
                  </span>
                  <Icon className="h-4 w-4 text-white/50" />
                </div>

                <p className="text-xs text-[#fb7185] font-medium">
                  {pillar.subtitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-1.5">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {pillar.text}
                </p>
              </div>

              <p className="mt-8 pt-5 border-t border-white/10 font-mono-code text-[11px] text-[#fda4af]/75">
                {pillar.tags.join("  ·  ")}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
