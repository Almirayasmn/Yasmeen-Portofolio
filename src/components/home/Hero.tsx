import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import JakartaClock from "./JakartaClock";

export default function Hero() {
  return (
    <section
      id="top"
      className="w-full bg-white pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* LEFT: EDITORIAL INTRO */}
          <div className="lg:col-span-7">
            {/* STATUS & LOCATION */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Open to UI/UX, Product &amp; Frontend Roles</span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                <span>Jakarta, ID</span>
                <span className="text-zinc-300">·</span>
                <JakartaClock />
              </span>
            </div>

            {/* HEADLINE */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] text-zinc-950 leading-[1.08]">
              Yasmeen Almira.
              <span className="block mt-2 text-zinc-400 font-semibold">
                Designing clear products &amp;{" "}
                <span className="text-indigo-600">responsive interfaces.</span>
              </span>
            </h1>

            {/* SUMMARY */}
            <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-zinc-600 max-w-xl">
              Informatics Engineering student focusing on UI/UX design, product requirements, and frontend development. Recently led a cross-border China–Indonesia team at{" "}
              <span className="text-zinc-900 font-medium">Houpu International</span>{" "}
              building a bilingual (EN/ID) career platform with Figma, React, Next.js, and TypeScript.
            </p>

            {/* ACTIONS */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white px-6 py-3 text-sm font-medium transition-colors duration-150 hover:bg-indigo-600"
              >
                <span>View Selected Work</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white text-zinc-900 px-6 py-3 text-sm font-medium transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500" />
              </a>
            </div>

            {/* QUICK FACTS */}
            <div className="mt-12 pt-8 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-400">
                  Latest Role
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  Houpu International
                </p>
                <p className="text-xs text-zinc-500">Team Lead &amp; Product Intern</p>
              </div>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-400">
                  Education
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  Politeknik Negeri Jakarta
                </p>
                <p className="text-xs text-zinc-500">D4 Informatics · Exp. 2027</p>
              </div>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-400">
                  Certification
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  BNSP Certified
                </p>
                <p className="text-xs text-zinc-500">Junior Web Developer</p>
              </div>
            </div>
          </div>

          {/* RIGHT: CLEAN PORTRAIT */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-[0_24px_60px_-24px_rgba(9,9,11,0.14)]">
              <Image
                src="/images/profile/yasmeen_portrait.jpg"
                alt="Yasmeen Almira — UI/UX Designer, Product Requirements & Frontend Developer"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 340px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
