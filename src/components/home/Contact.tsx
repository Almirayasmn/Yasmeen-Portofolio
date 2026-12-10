"use client";

import { useState } from "react";
import { Copy, Check, Send, Mail, Linkedin, Github, Phone, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/almirarayass",
    href: "https://www.linkedin.com/in/almirarayass",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/Almirayasmn",
    href: "https://github.com/Almirayasmn",
    icon: Github,
  },
  {
    label: "Email",
    value: "yasmeenalmira9@gmail.com",
    href: "mailto:yasmeenalmira9@gmail.com",
    icon: Mail,
  },
  {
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
    <section
      id="contact"
      className="w-full bg-[#FAFAFA] border-t border-zinc-200/80 py-20 sm:py-28"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: INFO & CHANNELS */}
          <div className="lg:col-span-6">
            <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-indigo-600 mb-3">
              07 · Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
              Let&apos;s build something thoughtful together.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7] text-zinc-600">
              I&apos;m open to UI/UX Design, Product Requirements, and Frontend Development opportunities — remote, hybrid, or cross-border.
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white border border-zinc-200 px-4 py-2.5 text-xs font-medium text-zinc-800 hover:border-indigo-300 hover:text-indigo-700 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
              )}
              <span>{copied ? "Copied to clipboard!" : "yasmeenalmira9@gmail.com"}</span>
            </button>

            <div className="mt-8 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
              {socialLinks.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group py-4 flex items-center justify-between gap-4 hover:text-indigo-600 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="h-4 w-4 text-zinc-400 group-hover:text-indigo-600 shrink-0" />
                      <span className="text-sm font-medium text-zinc-900 group-hover:text-indigo-600">
                        {contact.label}
                      </span>
                      <span className="text-xs text-zinc-400 truncate">
                        {contact.value}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-indigo-600 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT: CLEAN FORM */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-zinc-200/80 p-6 sm:p-8 shadow-[0_1px_2px_rgba(9,9,11,0.03)]">
              <h3 className="font-display text-xl font-bold text-zinc-950">
                Send a message
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-zinc-500 mb-6">
                Usually responds within 24 hours (UTC+7 · Jakarta).
              </p>

              <form onSubmit={handleSendEmail} className="space-y-5">
                <div>
                  <label className="text-xs font-medium text-zinc-700 block mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. UI/UX Designer or Frontend Role"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl bg-zinc-50 border border-zinc-200 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-700 block mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Hi Yasmeen, I reviewed your portfolio and would like to discuss an opportunity..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl bg-zinc-50 border border-zinc-200 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 text-white font-medium text-sm py-3.5 hover:bg-indigo-600 transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
