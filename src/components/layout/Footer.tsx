import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-zinc-900 border-t border-pink-100">
      <div className="w-full px-6 sm:px-10 lg:px-14 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-2 font-display font-bold text-zinc-950">
            <span className="h-2 w-2 rounded-full bg-pink-500" />
            <span>Yasmeen Almira</span>
          </span>
          <span className="text-zinc-300">·</span>
          <span className="text-xs text-zinc-500">
            UI/UX · Product Requirements · Frontend
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-600">
          <a
            href="https://www.linkedin.com/in/almirarayass"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-pink-600 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://github.com/Almirayasmn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-pink-600 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="mailto:yasmeenalmira9@gmail.com"
            className="inline-flex items-center gap-1 hover:text-pink-600 transition-colors"
          >
            <span>Email</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-full bg-pink-50 text-pink-600 px-3 py-1.5 font-medium hover:bg-pink-100 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
