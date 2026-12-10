"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Expertise", href: "#what-i-do" },
  { name: "Work", href: "#projects" },
  { name: "Skills", href: "#stack" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#1e110e]/95 border-b border-white/10">
        <nav className="w-full flex items-stretch justify-between h-16">
          {/* BRAND */}
          <div className="flex items-center gap-4 px-5 sm:px-8 lg:px-14 border-r border-white/10">
            <a
              href="#top"
              className="flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-white"
            >
              <span className="h-2 w-2 bg-[#fb7185]" />
              <span>Yasmeen Almira</span>
            </a>

            <span className="hidden xl:inline-flex items-center gap-2 pl-4 border-l border-white/10 text-[11px] font-mono-code text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Open to Work</span>
            </span>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-stretch flex-1 justify-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative flex items-center px-4 lg:px-5 text-xs font-medium tracking-wide transition-colors duration-150 ${
                    isActive
                      ? "text-[#fda4af]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#fb7185] transition-opacity duration-150 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* RIGHT CTA */}
          <div className="flex items-stretch border-l border-white/10">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-[#fb7185] text-[#1e110e] px-6 lg:px-8 text-xs font-semibold tracking-wide transition-colors duration-150 hover:bg-[#fda4af]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden px-5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-[#fda4af]" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 w-full bg-[#1e110e] border-b border-white/15 md:hidden text-white">
          <div className="divide-y divide-white/10">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-5 py-4 text-sm font-medium text-white/90 hover:bg-white/5 hover:text-[#fda4af] transition-colors flex items-center justify-between"
              >
                <span>
                  <span className="font-mono-code text-xs text-[#fb7185] mr-3">
                    0{idx + 1}
                  </span>
                  {link.name}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#fda4af]" />
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 py-4 bg-[#fb7185] text-[#1e110e] font-semibold text-sm"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </>
  );
}
