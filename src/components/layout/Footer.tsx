import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-zinc-900 border-t border-zinc-200/80">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-zinc-200/80">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-zinc-950"
            >
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              <span>Yasmeen Almira</span>
            </a>
            <p className="mt-3 text-sm text-zinc-500 leading-relaxed">
              UI/UX Designer, Product Requirements &amp; Frontend Developer. Informatics Engineering student at Politeknik Negeri Jakarta.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-16 text-sm">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                Navigation
              </h4>
              <ul className="space-y-2 text-zinc-600">
                <li><a href="#about" className="hover:text-zinc-950 transition-colors">About</a></li>
                <li><a href="#experience" className="hover:text-zinc-950 transition-colors">Experience</a></li>
                <li><a href="#projects" className="hover:text-zinc-950 transition-colors">Selected Work</a></li>
                <li><a href="#stack" className="hover:text-zinc-950 transition-colors">Skills</a></li>
                <li><a href="#contact" className="hover:text-zinc-950 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                Connect
              </h4>
              <ul className="space-y-2 text-zinc-600">
                <li>
                  <a
                    href="https://www.linkedin.com/in/almirarayass"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-indigo-600 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Almirayasmn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-indigo-600 transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:yasmeenalmira9@gmail.com"
                    className="inline-flex items-center gap-1 hover:text-indigo-600 transition-colors"
                  >
                    <span>Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6288223740272"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-indigo-600 transition-colors"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>© 2026 Yasmeen Almira · Jakarta, Indonesia</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-indigo-600 font-medium transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
