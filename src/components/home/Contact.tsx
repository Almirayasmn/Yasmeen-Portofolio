"use client";

import { useState } from "react";
import { Copy, Check, Send, Mail, Linkedin, Github, Phone, ArrowUpRight, Globe, Sparkles } from "lucide-react";

const socialLinks = [
  {
    number: "01",
    label: "LinkedIn",
    value: "linkedin.com/in/almirarayass",
    href: "https://www.linkedin.com/in/almirarayass",
    icon: Linkedin,
  },
  {
    number: "02",
    label: "GitHub",
    value: "github.com/Almirayasmn",
    href: "https://github.com/Almirayasmn",
    icon: Github,
  },
  {
    number: "03",
    label: "Email",
    value: "yasmeenalmira9@gmail.com",
    href: "mailto:yasmeenalmira9@gmail.com",
    icon: Mail,
  },
  {
    number: "04",
    label: "WhatsApp",
    value: "+62 882-2374-0272",
    href: "https://wa.me/6288223740272",
    icon: Phone,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("yasmeenalmira9@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:yasmeenalmira9@gmail.com?subject=${encodeURIComponent(
      subject || "UI/UX / Product / Frontend Opportunity"
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="w-full bg-[#fdf2f6] text-[#2b1810]">
      {/* SECTION BAR */}
      <div className="w-full flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 border-b border-[#2b1810]/10 text-xs">
        <span className="font-mono-code font-semibold uppercase tracking-widest text-[#e11d48]">
          07 — Contact
        </span>
        <span className="hidden sm:inline text-[#2b1810]/50">
          Open to Remote &amp; Cross-Border Roles
        </span>
      </div>

      {/* HEADER SPLIT */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[#2b1810]/10 lg:divide-x divide-[#2b1810]/10">
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-14 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#2b1810]">
            Let&apos;s build something{" "}
            <span className="text-[#e11d48] italic">remarkable together.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 border-[#2b1810]/10">
          <p className="px-5 sm:px-8 lg:px-12 py-8 sm:py-12 text-sm sm:text-base leading-relaxed text-[#3a221c]/80">
            Open to UI/UX Design, Product Design, Product Requirements, and Frontend Development opportunities — remote or cross-border.
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full flex items-center justify-between px-5 sm:px-8 lg:px-12 py-4 border-t border-[#2b1810]/10 bg-[#2b1810] text-[#fffbfd] font-mono-code text-xs font-medium tracking-wider hover:bg-[#e11d48] transition-colors cursor-pointer"
          >
            <span>
              {copied ? "Copied: yasmeenalmira9@gmail.com" : "Copy: yasmeenalmira9@gmail.com"}
            </span>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* AVAILABILITY STRIP */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 border-b border-[#2b1810]/10 divide-y md:divide-y-0 md:divide-x divide-[#2b1810]/10">
        <div className="px-5 sm:px-8 lg:px-14 py-6 flex items-start gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2b1810]">
              Status
            </h4>
            <p className="text-sm text-[#3a221c]/75 mt-0.5">
              Open for Remote Full-Time, Internship &amp; Contract roles.
            </p>
          </div>
        </div>

        <div className="px-5 sm:px-8 lg:px-12 py-6 flex items-start gap-3">
          <Globe className="h-4 w-4 text-[#e11d48] mt-1 shrink-0" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2b1810]">
              Timezone
            </h4>
            <p className="text-sm text-[#3a221c]/75 mt-0.5">
              UTC+7 (Jakarta) with flexible APAC, EMEA &amp; Americas overlap.
            </p>
          </div>
        </div>

        <div className="px-5 sm:px-8 lg:px-12 py-6 flex items-start gap-3">
          <Sparkles className="h-4 w-4 text-[#e11d48] mt-1 shrink-0" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2b1810]">
              Focus Roles
            </h4>
            <p className="text-sm text-[#3a221c]/75 mt-0.5">
              UI/UX Design · Product Requirements · Frontend Development.
            </p>
          </div>
        </div>
      </div>

      {/* 50/50 CHANNELS & BORDERLESS FORM */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#2b1810]/10">
        <div className="lg:col-span-6 flex flex-col">
          <div className="px-5 sm:px-8 lg:px-14 py-4 border-b border-[#2b1810]/10 font-mono-code text-[11px] uppercase tracking-widest text-[#e11d48]">
            Direct Channels
          </div>

          <div className="flex-1 divide-y divide-[#2b1810]/10">
            {socialLinks.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.number}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group w-full px-5 sm:px-8 lg:px-14 py-6 flex items-center justify-between gap-4 transition-colors duration-150 hover:bg-[#2b1810] hover:text-[#fffbfd]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono-code text-xs text-[#e11d48] group-hover:text-[#fda4af]">
                      {contact.number}
                    </span>
                    <Icon className="h-4 w-4 shrink-0 text-[#2b1810]/55 group-hover:text-[#fda4af]" />
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold leading-tight">
                        {contact.label}
                      </p>
                      <p className="font-mono-code text-xs opacity-65 truncate mt-0.5">
                        {contact.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100 group-hover:text-[#fda4af]" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 px-5 sm:px-8 lg:px-14 py-12 sm:py-14 border-t lg:border-t-0 border-[#2b1810]/10">
          <h3 className="font-display text-2xl font-bold text-[#2b1810]">
            Send a Message
          </h3>
          <p className="mt-1.5 text-sm text-[#3a221c]/70 mb-8">
            Have a remote role, UI/UX project, or collaboration in mind? Reach out directly.
          </p>

          <form onSubmit={handleSendEmail} className="space-y-7">
            <div>
              <label className="text-xs font-medium text-[#3a221c]/75 block mb-2">
                Subject or Role Title
              </label>
              <input
                type="text"
                placeholder="e.g. UI/UX Designer / Product Requirements / Frontend Role"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-transparent border-b border-[#2b1810]/25 py-2.5 text-sm text-[#2b1810] placeholder-[#3a221c]/40 focus:border-[#e11d48] focus:outline-none transition-colors rounded-none"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#3a221c]/75 block mb-2">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Hi Yasmeen, I reviewed your portfolio and would like to connect regarding an opportunity..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-transparent border-b border-[#2b1810]/25 py-2.5 text-sm text-[#2b1810] placeholder-[#3a221c]/40 focus:border-[#e11d48] focus:outline-none transition-colors resize-none rounded-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#2b1810] text-[#fffbfd] font-medium text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-[#e11d48] transition-colors cursor-pointer"
            >
              <span>Send Message</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
