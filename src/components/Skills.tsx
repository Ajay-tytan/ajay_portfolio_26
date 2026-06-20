"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "@/data/portfolio";

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  Frontend:           { bg: "rgba(108,99,255,0.12)", border: "rgba(108,99,255,0.3)",  text: "#a59fff" },
  Backend:            { bg: "rgba(0,212,255,0.10)",  border: "rgba(0,212,255,0.3)",   text: "#67e8f9" },
  Databases:          { bg: "rgba(16,185,129,0.10)", border: "rgba(16,185,129,0.3)",  text: "#6ee7b7" },
  "Cloud & DevOps":   { bg: "rgba(245,158,11,0.10)", border: "rgba(245,158,11,0.3)",  text: "#fcd34d" },
  "AI & Emerging Tech": { bg: "rgba(0,212,255,0.08)", border: "rgba(0,212,255,0.35)", text: "#38bdf8" },
  Tools:              { bg: "rgba(239,68,68,0.10)",  border: "rgba(239,68,68,0.3)",   text: "#fca5a5" },
  Testing:            { bg: "rgba(139,92,246,0.10)", border: "rgba(139,92,246,0.3)",  text: "#c4b5fd" },
};

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-24" style={{ background: "var(--bg)" }} ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest mb-3">What I work with</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, i) => {
            const colors = categoryColors[skillGroup.category] || categoryColors.Frontend;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl p-6 border transition-all duration-300 group"
                style={{
                  background: "var(--card)",
                  borderColor: "rgba(108,99,255,0.12)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = colors.border;
                  (e.currentTarget as HTMLElement).style.background = colors.bg;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(108,99,255,0.12)";
                  (e.currentTarget as HTMLElement).style.background = "var(--card)";
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{skillGroup.icon}</span>
                  <h3 className="text-lg font-bold" style={{ color: "var(--text)" }}>{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: i * 0.1 + j * 0.05 }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
                      style={{
                        background: colors.bg,
                        border: `1px solid ${colors.border}`,
                        color: colors.text,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Proficiency summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-12 rounded-2xl border border-[#6c63ff]/10 p-8"
          style={{ background: "var(--card)" }}
        >
          <h3 className="text-xl font-bold mb-6 text-center" style={{ color: "var(--text)" }}>Core Proficiency</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "React / React Native", pct: 95, color: "#6c63ff" },
              { label: "Node.js / Express", pct: 85, color: "#00d4ff" },
              { label: "Next.js", pct: 88, color: "#10b981" },
              { label: ".NET / Spring Boot", pct: 75, color: "#f59e0b" },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm" style={{ color: "var(--text-2)" }}>{item.label}</span>
                  <span className="text-sm font-bold" style={{ color: item.color }}>{item.pct}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--divider)" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${item.pct}%` } : {}}
                    transition={{ duration: 1, delay: 0.8 + i * 0.15, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}88)` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
