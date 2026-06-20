"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const subject = encodeURIComponent(form.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Ajay,\n\nMy name is ${form.name}.\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, "_blank");
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="py-24" style={{ background: "var(--bg)" }} ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest mb-3">Get in touch</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] mx-auto mt-4 rounded-full" />
          <p className="mt-4 max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            Open to freelance projects, full-time opportunities, or just a friendly chat about tech.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl border border-[#6c63ff]/10 p-6" style={{ background: "var(--card)" }}>
              <h3 className="font-bold text-lg mb-5" style={{ color: "var(--text)" }}>Contact Details</h3>
              <div className="space-y-4">
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-[#6c63ff]/15 border border-[#6c63ff]/30 flex items-center justify-center text-[#6c63ff] flex-shrink-0 group-hover:bg-[#6c63ff]/25 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "var(--text-2)" }}>Email</p>
                    <p className="text-sm font-medium group-hover:text-[#6c63ff] transition-colors" style={{ color: "var(--text)" }}>{personalInfo.email}</p>
                  </div>
                </a>

                <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-[#00d4ff]/15 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] flex-shrink-0 group-hover:bg-[#00d4ff]/25 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "var(--text-2)" }}>Phone</p>
                    <p className="text-sm font-medium group-hover:text-[#00d4ff] transition-colors" style={{ color: "var(--text)" }}>{personalInfo.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#10b981]/15 border border-[#10b981]/30 flex items-center justify-center text-[#10b981] flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "var(--text-2)" }}>Location</p>
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{personalInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="rounded-2xl border border-[#6c63ff]/10 p-6" style={{ background: "var(--card)" }}>
              <h3 className="font-bold text-sm mb-4" style={{ color: "var(--text)" }}>Find me online</h3>
              <div className="flex gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0077b5]/15 border border-[#0077b5]/30 text-[#0077b5] text-sm font-medium hover:bg-[#0077b5]/25 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium hover:bg-[#ffffff]/10 transition-colors"
                  style={{ background: "var(--card-inner)", borderColor: "var(--divider)", color: "var(--text)" }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              </div>
            </div>

            {/* Resume download */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-semibold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white hover:opacity-90 transition-opacity shadow-lg shadow-[#6c63ff]/25"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download My Resume
            </a>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#6c63ff]/10 p-8 space-y-5"
              style={{ background: "var(--card)" }}
            >
              <h3 className="font-bold text-xl mb-2" style={{ color: "var(--text)" }}>Send me a message</h3>
              <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>
                Fill out the form below and I&apos;ll get back to you as soon as possible.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "var(--text-2)" }}>Your Name *</label>
                  <input
                    required
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all"
                    style={{
                      background: "var(--card-inner)",
                      borderColor: "var(--divider)",
                      color: "var(--text)",
                    }}
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={(e) => { e.target.style.borderColor = "#6c63ff"; e.target.style.boxShadow = "0 0 0 3px rgba(108,99,255,0.15)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--divider)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "var(--text-2)" }}>Email Address *</label>
                  <input
                    required
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all"
                    style={{
                      background: "var(--card-inner)",
                      borderColor: "var(--divider)",
                      color: "var(--text)",
                    }}
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={(e) => { e.target.style.borderColor = "#6c63ff"; e.target.style.boxShadow = "0 0 0 3px rgba(108,99,255,0.15)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--divider)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium mb-1.5 block" style={{ color: "var(--text-2)" }}>Subject</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all"
                  style={{
                    background: "var(--card-inner)",
                    borderColor: "var(--divider)",
                    color: "var(--text)",
                  }}
                  placeholder="Project inquiry / Job opportunity / Freelance work"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  onFocus={(e) => { e.target.style.borderColor = "#6c63ff"; e.target.style.boxShadow = "0 0 0 3px rgba(108,99,255,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--divider)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <div>
                <label className="text-xs font-medium mb-1.5 block" style={{ color: "var(--text-2)" }}>Message *</label>
                <textarea
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all resize-none"
                  style={{
                    background: "var(--card-inner)",
                    borderColor: "var(--divider)",
                    color: "var(--text)",
                  }}
                  placeholder="Tell me about your project or what you're looking for..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={(e) => { e.target.style.borderColor = "#6c63ff"; e.target.style.boxShadow = "0 0 0 3px rgba(108,99,255,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--divider)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="w-full py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#6c63ff] to-[#00d4ff] text-white hover:opacity-90 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {status === "sending" && (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                )}
                {status === "sent" ? "✅ Email client opened!" : status === "sending" ? "Opening..." : "Send Message"}
              </button>

              {status === "sent" && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-[#10b981]"
                >
                  Your email client was opened with a pre-filled message. Hit send to reach me!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
