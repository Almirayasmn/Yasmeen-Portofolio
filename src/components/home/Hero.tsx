import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import JakartaClock from "./JakartaClock";

export default function Hero() {
  return (
    <section
      id="top"
      className="w-full pt-24 pb-16 sm:pt-32 sm:pb-20 border-b border-pink-100"
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #fff9fb 55%, #fdf2f8 100%)",
      }}
    >
      <div className="w-full px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-16">
          {/* LEFT: CONCISE INTRO */}
          <div className="max-w-3xl">
            {/* STATUS + LOCATION */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-200/80 px-3.5 py-1 text-xs font-medium text-pink-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Open to UI/UX, Product &amp; Frontend</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5 text-pink-400" />
                <span>Jakarta, ID</span>
                <span className="text-zinc-300">·</span>
                <JakartaClock />
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-zinc-950 leading-[1.06]">
              Yasmeen Almira{" "}
              <span className="text-pink-500">.</span>
            </h1>

            <p className="mt-3 font-display text-lg sm:text-2xl text-zinc-500 font-medium">
              UI/UX Designer · Product Requirements · Frontend Developer
            </p>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl">
              Informatics Engineering student at Politeknik Negeri Jakarta. Recently led a cross-border team at{" "}
              <a
                href="#experience"
                className="text-pink-600 font-medium underline decoration-pink-200 underline-offset-4 hover:decoration-pink-500 transition-colors"
              >
                Houpu International (China)
              </a>{" "}
              building a bilingual (EN/ID) career platform with Figma, React, Next.js, and TypeScript.
            </p>

            {/* COMPACT CONNECTED ACTIONS */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-150 hover:bg-pink-600"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-pink-200 text-zinc-800 px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-150 hover:border-pink-400 hover:text-pink-700"
              >
                <span>Experience Timeline</span>
                <ArrowUpRight className="h-4 w-4 text-pink-500" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-600 hover:text-pink-600 transition-colors"
              >
                <span>Skills &amp; Bio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: NEAT COMPACT PORTRAIT (NOT OVERSIZED) */}
          <div className="shrink-0 flex items-center lg:justify-end">
            <div className="relative w-[195px] sm:w-[225px] lg:w-[245px] aspect-[4/5] rounded-2xl overflow-hidden bg-pink-50 border border-pink-200/70 shadow-[0_16px_40px_-20px_rgba(236,72,153,0.28)]">
              <Image
                src="/images/profile/yasmeen_portrait.jpg"
                alt="Yasmeen Almira"
                fill
                priority
                sizes="(max-width: 640px) 195px, 245px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
