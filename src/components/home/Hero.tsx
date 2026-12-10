import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import JakartaClock from "./JakartaClock";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[calc(100vh)] pt-16 flex flex-col bg-[#1e110e] text-white"
      style={{
        backgroundImage:
          "radial-gradient(60% 50% at 12% 18%, rgba(251, 113, 133, 0.14) 0%, rgba(30, 17, 14, 0) 70%)",
      }}
    >
      {/* TOP BAR */}
      <div className="w-full flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-14 py-3.5 border-b border-white/10 text-xs text-white/70">
        <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#fda4af]">
          UI/UX Design · Product Requirements · Frontend
        </span>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#fb7185]" />
            <span>Jakarta, Indonesia</span>
          </span>
          <JakartaClock />
        </div>
      </div>

      {/* FULL-BLEED SPLIT */}
      <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 border-b border-white/10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between lg:border-r border-white/10">
          <div className="px-5 sm:px-8 lg:px-14 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16">
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#fda4af] mb-6">
              Portfolio · 2026
            </p>

            <h1 className="font-display text-[3.4rem] sm:text-[5.25rem] md:text-[6.5rem] xl:text-[8rem] font-bold leading-[0.92] tracking-[-0.035em] text-white">
              Yasmeen
              <span className="block text-[#fda4af] italic font-bold">
                Almira<span className="text-white not-italic">.</span>
              </span>
            </h1>

            <div className="mt-8 sm:mt-11 max-w-xl">
              <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-white leading-snug">
                Translating user needs into intuitive, well-specified digital products.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
                Informatics Engineering student focused on UI/UX design, product requirements, and frontend development — bridging user personas, bilingual (EN/ID) UX alignment, and React / Next.js engineering.
              </p>
            </div>
          </div>

          {/* FLUSH BOTTOM ACTIONS & SPECIALTIES */}
          <div className="w-full border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-white/10 sm:divide-x divide-white/10">
              <a
                href="#projects"
                className="group flex items-center justify-between px-5 sm:px-8 lg:px-14 py-5 bg-[#fb7185] text-[#1e110e] text-xs font-mono-code font-semibold uppercase tracking-widest transition-colors duration-150 hover:bg-[#fda4af]"
              >
                <span>View Selected Work</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group flex items-center justify-between px-5 sm:px-8 lg:px-14 py-5 text-white text-xs font-mono-code font-semibold uppercase tracking-widest transition-colors duration-150 hover:bg-white hover:text-[#1e110e] border-t sm:border-t-0 border-white/10"
              >
                <span>Connect / Hire</span>
                <ArrowUpRight className="h-4 w-4 text-[#fda4af] group-hover:text-[#1e110e]" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-white/10 text-xs text-white/70">
              {[
                "UI/UX & Figma",
                "Product Requirements",
                "Bilingual UX (EN/ID)",
                "React · Next.js · Tailwind",
              ].map((item) => (
                <div key={item} className="px-4 sm:px-6 lg:px-8 py-4 truncate">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FULL-BLEED PORTRAIT */}
        <div className="lg:col-span-5 xl:col-span-4 relative min-h-[420px] sm:min-h-[520px] lg:min-h-full w-full overflow-hidden bg-[#261411]">
          <Image
            src="/images/profile/yasmeen_portrait.jpg"
            alt="Yasmeen Almira — UI/UX Designer, Product Requirements & Frontend Developer"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e110e]/75 via-transparent to-transparent" />
          <div className="absolute bottom-0 inset-x-0 px-5 sm:px-8 py-4 border-t border-white/10 bg-[#1e110e]/80 flex items-center justify-between text-[11px] font-mono-code text-white/80">
            <span>Politeknik Negeri Jakarta</span>
            <span className="text-[#fda4af]">Remote Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}
