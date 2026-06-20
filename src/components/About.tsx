"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { personalInfo, stats } from "@/data/portfolio";

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-24" style={{ background: "var(--bg-alt)" }} ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest mb-3">Get to know me</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div
              className="relative rounded-2xl overflow-hidden border border-[#6c63ff]/20 p-8"
              style={{ background: "var(--card)" }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#6c63ff]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#00d4ff]/10 rounded-full blur-3xl" />
              <div className="relative z-10 text-center">
                <div className="relative w-28 h-28 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[#6c63ff]/40">
                  <Image
                    src="/photo.jpg"
                    alt="Ajay Kumar Josyula"
                    fill
                    className="object-cover object-top"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
                <h3 className="text-2xl font-bold mb-1" style={{ color: "var(--text)" }}>{personalInfo.name}</h3>
                <p className="gradient-text font-semibold mb-4">{personalInfo.title}</p>
                <p style={{ color: "var(--text-2)" }} className="text-sm">{personalInfo.location}</p>
                <div className="flex justify-center gap-4 mt-6">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#0077b5]/20 border border-[#0077b5]/30 text-[#0077b5] text-sm font-medium hover:bg-[#0077b5]/30 transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="px-4 py-2 rounded-lg bg-[#6c63ff]/20 border border-[#6c63ff]/30 text-[#a59fff] text-sm font-medium hover:bg-[#6c63ff]/30 transition-colors"
                  >
                    Email Me
                  </a>
                </div>
              </div>
            </div>

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-4 p-5 rounded-xl border border-[#6c63ff]/10"
              style={{ background: "var(--card)" }}
            >
              <p className="text-[#6c63ff] text-xs font-semibold uppercase tracking-widest mb-3">Education</p>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>M.Tech – Instrumentation Technology</p>
                    <p className="text-xs" style={{ color: "var(--text-2)" }}>Andhra University</p>
                  </div>
                  <span className="text-[#10b981] text-xs font-bold">81%</span>
                </div>
                <div className="w-full h-px" style={{ background: "var(--divider)" }} />
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>B.Tech – Engineering</p>
                    <p className="text-xs" style={{ color: "var(--text-2)" }}>Sree Vidyanikethan Engineering College</p>
                  </div>
                  <span className="text-[#10b981] text-xs font-bold">75%</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text + stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold mb-6" style={{ color: "var(--text)" }}>
              Building <span className="gradient-text">Digital Experiences</span> That Matter
            </h3>
            <div className="space-y-4 leading-relaxed mb-10" style={{ color: "var(--text-2)" }}>
              <p>
                I&apos;m a Full Stack Developer with <strong style={{ color: "var(--text)" }}>4+ years of experience</strong> building
                robust, scalable web and mobile applications. My expertise spans React.js, React Native,
                Node.js, and .NET, with a strong command over modern frontend architectures and RESTful APIs.
              </p>
              <p>
                I specialize in translating complex business requirements into intuitive digital experiences
                that drive <strong style={{ color: "var(--text)" }}>business agility, customer engagement, and faster
                time-to-market</strong>. I&apos;ve led end-to-end development cycles across industries including
                construction, healthcare, e-commerce, and insurance.
              </p>
              <p>
                I thrive in agile environments and bring a product mindset to every project — balancing
                technical excellence with user-centric design.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="border border-[#6c63ff]/10 rounded-xl p-5 text-center hover:border-[#6c63ff]/30 transition-colors"
                  style={{ background: "var(--card)" }}
                >
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm" style={{ color: "var(--text-2)" }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA row */}
            <div className="flex flex-wrap gap-4">
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white hover:opacity-90 transition-opacity shadow-lg shadow-[#6c63ff]/25"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-3 rounded-full font-semibold border border-[#6c63ff]/40 hover:border-[#6c63ff] hover:bg-[#6c63ff]/10 transition-all"
                style={{ color: "var(--text)" }}
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
