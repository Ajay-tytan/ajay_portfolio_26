"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isLight = mounted && theme === "light";

  return (
    <footer
      className="border-t py-8"
      style={{ background: "var(--bg-alt)", borderColor: "var(--divider)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <Image
              src="/logo.png"
              alt="Ajay Kumar Logo"
              width={48}
              height={34}
              className="object-contain mx-auto md:mx-0"
              style={{ filter: isLight ? "none" : "invert(1) brightness(2)" }}
            />
            <p className="text-xs mt-1" style={{ color: "var(--text-3)" }}>Full Stack Developer</p>
          </div>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>
            © {year} {personalInfo.name}. Crafted with ❤️ & Next.js
          </p>
          <div className="flex gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-[#6c63ff] transition-colors"
              style={{ color: "var(--text-3)" }}
            >
              LinkedIn
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-[#6c63ff] transition-colors"
              style={{ color: "var(--text-3)" }}
            >
              GitHub
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm hover:text-[#6c63ff] transition-colors"
              style={{ color: "var(--text-3)" }}
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
