"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24" style={{ background: "var(--bg-alt)" }} ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest mb-3">What I&apos;ve built</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] mx-auto mt-4 rounded-full" />
          <p className="mt-4 max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            A selection of projects I&apos;ve shipped across industries. Click any card to see more details.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => setSelected(selected === project.id ? null : project.id)}
              className={`cursor-pointer rounded-2xl border p-6 group transition-all duration-300 ${
                project.badge === "Latest" ? "lg:col-span-3 md:col-span-2" : ""
              }`}
              style={{
                background: "var(--card)",
                borderColor: selected === project.id
                  ? project.color + "60"
                  : project.badge === "Latest"
                  ? project.color + "40"
                  : "var(--divider)",
                boxShadow: project.badge === "Latest"
                  ? `0 0 40px ${project.color}15, 0 0 0 1px ${project.color}20`
                  : undefined,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = project.color + "60";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${project.color}20`;
              }}
              onMouseLeave={(e) => {
                if (selected !== project.id) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    project.badge === "Latest" ? project.color + "40" : "var(--divider)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    project.badge === "Latest"
                      ? `0 0 40px ${project.color}15, 0 0 0 1px ${project.color}20`
                      : "none";
                }
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: project.color + "20", border: `1px solid ${project.color}30` }}
                  >
                    {project.icon}
                  </div>
                  {project.badge === "Latest" && (
                    <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse inline-block" />
                      Latest Work
                    </span>
                  )}
                </div>
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0"
                  style={{
                    background: project.color + "15",
                    border: `1px solid ${project.color}30`,
                    color: project.color,
                  }}
                >
                  {project.badge === "Latest" ? "AI Project" : `Project ${String(i).padStart(2, "0")}`}
                </span>
              </div>

              <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-colors leading-snug" style={{ color: "var(--text)" }}>
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4 line-clamp-3" style={{ color: "var(--text-2)" }}>
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, j) => (
                  <span
                    key={j}
                    className="text-xs px-2.5 py-1 rounded-lg font-medium"
                    style={{ background: "var(--card-inner)", color: "var(--text-2)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Expand indicator */}
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "var(--text-2)" }}>
                  {selected === project.id ? "Hide details" : "View highlights"}
                </span>
                <motion.svg
                  animate={{ rotate: selected === project.id ? 180 : 0 }}
                  className="w-4 h-4"
                  style={{ color: project.color }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </div>

              {/* Expandable highlights */}
              <AnimatePresence>
                {selected === project.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: project.color }}>
                        Key Highlights
                      </p>
                      <ul className={`gap-2 ${project.badge === "Latest" ? "grid sm:grid-cols-2 lg:grid-cols-3" : "space-y-2"}`}>
                        {project.highlights.map((h, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm rounded-lg px-3 py-2"
                            style={{ background: "var(--bg)", color: "var(--text-2)" }}
                          >
                            <span className="mt-0.5 flex-shrink-0" style={{ color: project.color }}>✓</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Industries served */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>Industries I&apos;ve worked in</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "AI & Automation", icon: "🤖" },
              { label: "Insurance & Finance", icon: "🏦" },
              { label: "Gaming & Entertainment", icon: "🎮" },
              { label: "Healthcare", icon: "🏥" },
              { label: "E-Commerce", icon: "🛒" },
              { label: "Construction", icon: "🏗️" },
            ].map((ind, i) => (
              <span
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm border"
                style={{ background: "var(--card)", borderColor: "var(--divider)", color: "var(--text-2)" }}
              >
                <span>{ind.icon}</span>
                {ind.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
