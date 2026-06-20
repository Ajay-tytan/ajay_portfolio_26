"use client";
import {
  useEffect, useState, useRef, useCallback,
} from "react";
import {
  motion, AnimatePresence,
  useScroll, useTransform,
  useMotionValue, useSpring,
} from "framer-motion";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

// ── Aurora canvas: flowing sine strands ─────────────────────────────────────────
function AuroraCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, t = 0, raf = 0;
    const resize = () => {
      w = c.offsetWidth; h = c.offsetHeight;
      c.width = w * devicePixelRatio; c.height = h * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    const STRANDS = 8;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let s = 0; s < STRANDS; s++) {
        const phase  = (s / STRANDS) * Math.PI * 2;
        const yBase  = h * (0.15 + (s / (STRANDS - 1)) * 0.7);
        const amp    = h * 0.07 + Math.sin(t * 0.25 + phase) * h * 0.035;
        const freq   = 0.0038 + s * 0.0006;
        const speed  = t * (0.35 + s * 0.08);
        // hue oscillates between purple (252) and cyan (195)
        const hue    = 195 + 57 * ((Math.sin(t * 0.4 + phase) + 1) / 2);
        const alpha  = 0.028 + Math.abs(Math.sin(t * 0.5 + phase)) * 0.022;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = yBase + Math.sin(x * freq + speed + phase) * amp;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${hue},85%,68%,${alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      t += 0.012;
      raf = requestAnimationFrame(tick);
    };
    resize(); tick();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ── Text scramble hook ───────────────────────────────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#&$%!?";
function useScramble(target: string, startDelay: number, duration = 1600) {
  const [text, setText] = useState(() => target.replace(/[^ ]/g, "·"));
  useEffect(() => {
    let raf = 0;
    const t = setTimeout(() => {
      const start = performance.now();
      const loop = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const resolved = Math.floor(progress * target.length);
        setText(
          target.split("").map((ch, i) => {
            if (ch === " ") return " ";
            if (i < resolved) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          }).join("")
        );
        if (progress < 1) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }, startDelay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [target, startDelay, duration]);
  return text;
}

// ── Sliding role ─────────────────────────────────────────────────────────────────
const ROLES = [
  "Full Stack Developer",
  "React.js Specialist",
  "React Native Expert",
  "AI Integration Builder",
  "Next.js Engineer",
];
function RoleSlider() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="relative overflow-hidden" style={{ height: "1.4em" }} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={idx}
          className="gradient-text font-semibold absolute left-0 whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() =>
            setTimeout(() => setIdx(n => (n + 1) % ROLES.length), 2600)
          }
        >
          {ROLES[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// ── Magnetic button ───────────────────────────────────────────────────────────────
function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 18 });
  const sy = useSpring(my, { stiffness: 180, damping: 18 });
  const onMove = useCallback((e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  }, [mx, my]);
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} className="inline-block"
      onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      {children}
    </motion.div>
  );
}

// ── Live terminal card ────────────────────────────────────────────────────────────
const LINES = [
  { t: "prompt", v: "$ ajay.getProfile()" },
  { t: "brace",  v: "{" },
  { t: "key",    k: "  role",       v: '"Full Stack Dev"',         c: "#a5f3fc" },
  { t: "key",    k: "  experience", v: '"4+ years"',               c: "#fde68a" },
  { t: "key",    k: "  stack",      v: '["React","Node","Next.js"]',c: "#bbf7d0" },
  { t: "key",    k: "  ai",         v: '["MCP","LLMs","Azure"]',   c: "#f0abfc" },
  { t: "key",    k: "  status",     v: '"available ✓"',            c: "#86efac" },
  { t: "brace",  v: "}" },
];
function TerminalCard() {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i++; setVisible(i);
      if (i >= LINES.length) clearInterval(iv);
    }, 300);
    return () => clearInterval(iv);
  }, []);
  return (
    <div className="rounded-2xl overflow-hidden"
      style={{
        background: "rgba(8,8,18,0.92)",
        border: "1px solid rgba(108,99,255,0.22)",
        boxShadow: "0 0 0 1px rgba(108,99,255,0.08), 0 24px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
      }}>
      {/* Chrome bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.05)]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
        <span className="ml-auto text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.2)" }}>
          ajay@portfolio:~
        </span>
      </div>
      {/* Body */}
      <div className="p-5 font-mono text-sm space-y-1.5 min-h-[218px]">
        {LINES.slice(0, visible).map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18 }}>
            {line.t === "prompt" && <span style={{ color: "#6c63ff" }}>{line.v}</span>}
            {line.t === "brace"  && <span style={{ color: "#94a3b8" }}>{line.v}</span>}
            {line.t === "key"    && (
              <span>
                <span style={{ color: "#94a3b8" }}>{line.k}:</span>
                <span style={{ color: line.c }}> {line.v},</span>
              </span>
            )}
          </motion.div>
        ))}
        {visible < LINES.length && (
          <span className="inline-block w-[7px] h-[1.1em] align-middle cursor-blink"
            style={{ background: "#6c63ff" }} />
        )}
      </div>
    </div>
  );
}

// ── Tech marquee ─────────────────────────────────────────────────────────────────
const TECH = [
  "React.js","React Native","Next.js","TypeScript","Node.js",
  "AI Models","MCP Server","Azure","Super Memory",".NET Core",
  "PostgreSQL","MongoDB","Firebase","Tailwind CSS","Spring Boot",
];
function Marquee() {
  const all = [...TECH, ...TECH];
  return (
    <div className="absolute bottom-14 left-0 right-0 overflow-hidden pointer-events-none select-none">
      <div className="absolute left-0 top-0 h-full w-24 z-10"
        style={{ background: "linear-gradient(90deg,var(--bg),transparent)" }} />
      <div className="absolute right-0 top-0 h-full w-24 z-10"
        style={{ background: "linear-gradient(-90deg,var(--bg),transparent)" }} />
      <motion.div className="flex gap-10 whitespace-nowrap w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}>
        {all.map((t, i) => (
          <span key={i} className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.1)" }}>
            <span className="w-1 h-1 rounded-full flex-shrink-0"
              style={{ background: i % 3 === 0 ? "#6c63ff" : "#00d4ff" }} />
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────────
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY   = useTransform(scrollYProgress, [0, 1], ["0px", "90px"]);
  const contentOp  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const backdropY  = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const backdropOp = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse tracking
  const rawX = useMotionValue(0), rawY = useMotionValue(0);
  const smX  = useSpring(rawX, { stiffness: 52, damping: 20 });
  const smY  = useSpring(rawY, { stiffness: 52, damping: 20 });

  // 3-D tilt for the whole content block
  const rotX = useTransform(smY, v => v * -9);
  const rotY = useTransform(smX, v => v * 11);

  // Cursor glow
  const cx = useMotionValue(-500), cy = useMotionValue(-500);
  const gcx = useSpring(cx, { stiffness: 110, damping: 24 });
  const gcy = useSpring(cy, { stiffness: 110, damping: 24 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
      cx.set(e.clientX); cy.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY, cx, cy]);

  // Scramble name
  const scrambled = useScramble("Ajay Kumar Josyula", 500, 1800);

  return (
    <section
      id="home" ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Aurora background */}
      <AuroraCanvas />

      {/* Film grain overlay (SVG data URI) */}
      <div className="absolute inset-0 pointer-events-none z-[1] opacity-[0.22]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Cursor glow */}
      <motion.div className="fixed pointer-events-none z-50 rounded-full"
        style={{
          width: 520, height: 520, x: gcx, y: gcy,
          translateX: "-50%", translateY: "-50%",
          background: "radial-gradient(circle, rgba(108,99,255,0.065) 0%, transparent 62%)",
        }}
      />

      {/* Giant backdrop text — slowest parallax layer */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ y: backdropY, opacity: backdropOp }}
      >
        <span className="font-black leading-none whitespace-nowrap"
          style={{
            fontSize: "clamp(100px, 22vw, 340px)",
            letterSpacing: "-0.04em",
            color: "transparent",
            WebkitTextStroke: "1px rgba(108,99,255,0.042)",
          }}>
          DEV·AI
        </span>
      </motion.div>

      {/* ── 3-D tilt content wrapper ── */}
      <motion.div
        className="max-w-6xl mx-auto px-6 relative z-20 w-full pt-20 pb-28"
        style={{
          y: contentY, opacity: contentOp,
          rotateX: rotX, rotateY: rotY,
          transformPerspective: 1100,
        }}
      >
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 xl:gap-16 items-center">

          {/* ── Left: copy ── */}
          <div>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex items-center gap-3 mb-7"
            >
              <span className="block w-8 h-px bg-gradient-to-r from-[#6c63ff] to-transparent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#6c63ff]">
                Available for hire
              </span>
            </motion.div>

            {/* Scramble name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <h1
                className="font-black leading-[0.86] tracking-tight mb-7 font-mono"
                style={{ fontSize: "clamp(46px, 7.8vw, 92px)" }}
              >
                <span className="gradient-text">{scrambled}</span>
              </h1>
            </motion.div>

            {/* Sliding role */}
            <div className="text-xl md:text-2xl text-[#94a3b8] mb-8">
              <RoleSlider />
            </div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7 }}
              className="text-[#64748b] text-base md:text-lg max-w-md leading-relaxed mb-10"
            >
              4+ years shipping production apps — React, Node, .NET, and now
              building agentic AI with LLMs, MCP servers &amp; Azure.
              Insurance · Healthcare · E-Commerce · AI automation.
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Magnetic>
                <a
                  href="#projects"
                  onClick={e => {
                    e.preventDefault();
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-white cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    background: "linear-gradient(135deg,#6c63ff,#00d4ff)",
                    boxShadow: "0 8px 32px rgba(108,99,255,0.38)",
                  }}
                >
                  View My Work
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/resume.pdf" download
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-white cursor-pointer hover:bg-[#6c63ff]/10 transition-all"
                  style={{ border: "1px solid rgba(108,99,255,0.35)" }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download CV
                </a>
              </Magnetic>
            </motion.div>

            {/* Socials + inline stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.45 }}
              className="flex items-center gap-5 flex-wrap"
            >
              {[
                {
                  href: personalInfo.linkedin, label: "LinkedIn",
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                },
                {
                  href: personalInfo.github, label: "GitHub",
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
                },
                {
                  href: `mailto:${personalInfo.email}`, label: "Email",
                  icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
                },
              ].map(({ href, label, icon }) => (
                <a key={label} href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#4b5563] hover:text-white transition-all duration-200"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(108,99,255,0.5)")}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)")}
                >
                  {icon}
                </a>
              ))}

              <div className="w-px h-5 bg-[#1f2937]" />

              {[
                { v: "4+", l: "yrs" },
                { v: "7+", l: "apps" },
                { v: "5",  l: "sectors" },
              ].map(({ v, l }) => (
                <div key={l} className="text-center">
                  <div className="text-sm font-black gradient-text leading-none">{v}</div>
                  <div className="text-[8px] uppercase tracking-widest mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: terminal + identity card ── */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateY: -12 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: 0.65, duration: 0.9, ease: [0.34, 1.1, 0.64, 1] }}
            className="hidden lg:flex flex-col gap-4"
            style={{ transformStyle: "preserve-3d" }}
          >
            <TerminalCard />

            {/* Identity strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="flex items-center gap-4 px-5 py-3.5 rounded-2xl"
              style={{
                background: "rgba(15,15,28,0.85)",
                border: "1px solid rgba(108,99,255,0.14)",
                backdropFilter: "blur(14px)",
              }}
            >
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#6c63ff]/25 flex-shrink-0 bg-[#1a1a3e]">
                <Image src="/photo.jpg" alt={personalInfo.name} fill
                  className="object-cover object-top"
                  onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
              </div>
              <div className="min-w-0">
                <div className="text-white text-sm font-bold truncate">{personalInfo.name}</div>
                <div className="text-[11px] truncate" style={{ color: "#6c63ff" }}>
                  Full Stack · AI Developer
                </div>
              </div>
              <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[10px] text-[#10b981] font-semibold">Open to work</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Marquee */}
      <Marquee />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <div className="relative w-px h-10 overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
          <motion.div className="absolute top-0 left-0 w-full"
            style={{ background: "linear-gradient(to bottom, #6c63ff, #00d4ff)" }}
            initial={{ height: 0 }}
            animate={{ height: ["0%", "100%", "0%"], y: ["0%", "0%", "100%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.5 }}
          />
        </div>
        <span className="text-[9px] font-bold uppercase tracking-[0.25em]"
          style={{ color: "rgba(255,255,255,0.14)" }}>scroll</span>
      </motion.div>
    </section>
  );
}
