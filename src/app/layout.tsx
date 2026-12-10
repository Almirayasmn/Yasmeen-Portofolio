import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yasmeen Almira — UI/UX Designer, Product Requirements & Frontend Developer",
  description:
    "Portfolio of Yasmeen Almira — Informatics Engineering student focusing on UI/UX Design, Product Requirements, Bilingual (EN/ID) UX, and Frontend Development with Figma, React, Next.js, TypeScript, and Tailwind CSS.",
  keywords: [
    "Yasmeen Almira",
    "UI/UX Designer",
    "Product Design",
    "Product Requirements",
    "System Analysis",
    "Frontend Developer",
    "Figma",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Bilingual UX",
  ],
  authors: [{ name: "Yasmeen Almira" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="antialiased bg-[#1e110e] text-[#fffbfd] font-sans relative overflow-x-hidden selection:bg-[#fb7185] selection:text-[#1e110e]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
