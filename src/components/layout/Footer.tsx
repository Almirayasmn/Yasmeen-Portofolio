import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#170c0a] text-[#fce7f3] border-t border-white/10">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 border-b border-white/10 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
        {/* BRAND */}
        <div className="lg:col-span-6 px-5 sm:px-8 lg:px-14 py-12 sm:py-16 flex flex-col justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Yasmeen Almira
            </a>
            <p className="mt-3 text-sm text-white/70 max-w-md leading-relaxed">
              UI/UX Designer, Product Requirements &amp; Frontend Developer. Informatics Engineering student at Politeknik Negeri Jakarta — open for remote &amp; cross-border opportunities.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-white/75">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Available for Remote, Internship &amp; Full-Time Roles</span>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="lg:col-span-3 px-5 sm:px-8 lg:px-10 py-10 sm:py-16 border-t sm:border-t-0 border-white/10">
          <h4 className="font-mono-code text-[11px] uppercase tracking-widest text-[#fda4af] mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li><a href="#about" className="hover:text-white transition-colors">About &amp; Education</a></li>
            <li><a href="#experience" className="hover:text-white transition-colors">Experience</a></li>
            <li><a href="#what-i-do" className="hover:text-white transition-colors">Expertise</a></li>
            <li><a href="#projects" className="hover:text-white transition-colors">Selected Work</a></li>
            <li><a href="#stack" className="hover:text-white transition-colors">Skills &amp; Tools</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* CHANNELS */}
        <div className="lg:col-span-3 px-5 sm:px-8 lg:px-10 py-10 sm:py-16 flex flex-col justify-between gap-8 border-t lg:border-t-0 border-white/10">
          <div>
            <h4 className="font-mono-code text-[11px] uppercase tracking-widest text-[#fda4af] mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href="https://www.linkedin.com/in/almirarayass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#fb7185]" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Almirayasmn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#fb7185]" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:yasmeenalmira9@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>yasmeenalmira9@gmail.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#fb7185]" />
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6288223740272"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#fb7185]" />
                </a>
              </li>
            </ul>
          </div>

          <a
            href="#top"
            className="self-start inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-[#fb7185] hover:border-[#fb7185] hover:text-[#170c0a] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="w-full px-5 sm:px-8 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
        <span>© 2026 Yasmeen Almira. All rights reserved.</span>
        <span>Jakarta, Indonesia · Politeknik Negeri Jakarta</span>
      </div>
    </footer>
  );
}
