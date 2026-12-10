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
      className="w-full bg-[#FFF9FB] py-16 sm:py-20"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: CHANNELS */}
          <div className="lg:col-span-6">
            <p className="font-mono-code text-xs font-medium uppercase tracking-widest text-pink-600 mb-2">
              04 · Contact
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Let&apos;s build something thoughtful together.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-xl">
              Open for UI/UX Design, Product Requirements, and Frontend roles — remote or cross-border.
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white border border-pink-200 px-4 py-2 text-xs font-medium text-zinc-800 hover:border-pink-400 hover:text-pink-600 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-pink-400" />
              )}
              <span>{copied ? "Email copied!" : "yasmeenalmira9@gmail.com"}</span>
            </button>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {socialLinks.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group rounded-2xl bg-white border border-pink-100 p-4 flex items-center justify-between gap-3 hover:border-pink-300 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="h-4 w-4 text-pink-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-900 group-hover:text-pink-600 transition-colors">
                          {contact.label}
                        </p>
                        <p className="text-[11px] text-zinc-500 truncate">
                          {contact.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-pink-500 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT: COMPACT FORM */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSendEmail}
              className="rounded-3xl bg-white border border-pink-100 p-6 sm:p-8 space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-zinc-950">
                Quick Message
              </h3>

              <div>
                <label className="text-xs font-medium text-zinc-600 block mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="e.g. UI/UX Designer / Frontend Role"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl bg-zinc-50 border border-zinc-200 px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:bg-white focus:border-pink-400 focus:ring-2 focus:ring-pink-100 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-600 block mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Hi Yasmeen, I'd love to connect about an opportunity..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl bg-zinc-50 border border-zinc-200 px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:bg-white focus:border-pink-400 focus:ring-2 focus:ring-pink-100 focus:outline-none transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 text-white font-medium text-xs sm:text-sm px-6 py-3 hover:bg-pink-600 transition-colors cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
