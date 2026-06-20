"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";
  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="relative w-9 h-9 rounded-full flex items-center justify-center overflow-hidden transition-colors"
      style={{
        border: "1px solid rgba(108,99,255,0.3)",
        background: "transparent",
      }}
      whileTap={{ scale: 0.9 }}
      whileHover={{ borderColor: "rgba(108,99,255,0.7)" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          /* Sun icon */
          <motion.svg
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-4 h-4 text-[#fbbf24]"
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
          </motion.svg>
        ) : (
          /* Moon icon */
          <motion.svg
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-4 h-4 text-[#6c63ff]"
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ["home", "about", "skills", "projects", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  const isLight = mounted && theme === "light";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? isLight
            ? "rgba(248,248,255,0.92)"
            : "rgba(7,7,15,0.90)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(108,99,255,0.18)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.15)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => handleNav("#home")} className="flex items-center" aria-label="Home">
          <Image
            src="/logo.png"
            alt="Ajay Kumar Logo"
            width={52}
            height={37}
            className="object-contain"
            style={{ filter: isLight ? "none" : "invert(1) brightness(2)" }}
            priority
          />
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm font-medium transition-all duration-200 relative group"
                style={{
                  color: active === id
                    ? "var(--text)"
                    : "var(--text-2)",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = active === id ? "var(--text)" : "var(--text-2)")}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] transition-all duration-300 ${
                    active === id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}

          <ThemeToggle />

          <a
            href="/resume.pdf"
            download
            className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white hover:opacity-90 transition-opacity"
          >
            Resume
          </a>
        </div>

        {/* Mobile right: toggle + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              style={{ background: "var(--text)" }} />
            <span className={`block h-0.5 w-6 transition-all ${menuOpen ? "opacity-0" : ""}`}
              style={{ background: "var(--text)" }} />
            <span className={`block h-0.5 w-6 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              style={{ background: "var(--text)" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: isLight ? "rgba(248,248,255,0.97)" : "rgba(13,13,26,0.97)",
              borderBottom: "1px solid rgba(108,99,255,0.15)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-left py-1 text-sm font-medium transition-colors hover:text-[#6c63ff]"
                  style={{ color: "var(--text-2)" }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                download
                className="inline-block text-center px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
