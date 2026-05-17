"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle, Star } from "lucide-react";

const stats = [
  { value: "50,000+", label: "Teams Worldwide" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "3.2×", label: "Faster Delivery" },
  { value: "4.9★", label: "G2 Rating" },
];

const logos = ["Stripe", "Notion", "Linear", "Vercel", "Figma", "Loom"];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#050816] flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.25),transparent)]" />
      <div className="absolute top-0 left-0 right-0 bottom-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      {/* Glow orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center py-20">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          Now in General Availability — v2.0 is here
        </motion.div>

        {/* Headline */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6" style={{ fontFamily: "var(--font-display)" }}>
          The workflow platform<br />
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">teams actually love</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/50 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Flownex unifies your tasks, docs, automations, and team chat in one intelligent workspace. Ship 3× faster with half the meetings.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a href="#cta" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-base font-bold px-8 py-4 rounded-xl transition-all hover:-translate-y-0.5 shadow-xl shadow-indigo-600/30">
            Start for Free <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#" className="flex items-center gap-2 bg-white/8 border border-white/15 text-white text-base font-medium px-8 py-4 rounded-xl hover:bg-white/12 transition-all">
            <Play className="w-4 h-4 text-indigo-400" /> Watch Demo (2 min)
          </a>
        </motion.div>

        {/* Trust signals */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-16">
          {["No credit card required", "Free forever plan", "Setup in 2 minutes"].map((t) => (
            <span key={t} className="flex items-center gap-1.5 text-white/40 text-sm">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />{t}
            </span>
          ))}
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mx-auto max-w-4xl">
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-indigo-900/30">
            {/* Window bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-[#161b22]">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-amber-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-4 bg-white/8 rounded-md h-5 flex items-center px-3">
                <span className="text-white/30 text-[10px]">app.flownex.io/workspace</span>
              </div>
            </div>
            {/* Mock dashboard content */}
            <div className="p-5 grid grid-cols-3 gap-4 min-h-[280px]">
              <div className="col-span-1 space-y-3">
                <div className="bg-indigo-600/15 border border-indigo-500/20 rounded-xl p-3">
                  <div className="text-indigo-300 text-xs font-bold mb-2">Sprint 24 · In Progress</div>
                  {["Design review", "API integration", "QA testing", "Deploy to staging"].map((t, i) => (
                    <div key={t} className="flex items-center gap-2 mb-1.5">
                      <div className={`w-3 h-3 rounded-sm border ${i < 2 ? "bg-indigo-500 border-indigo-400" : "border-white/20"} flex-shrink-0`} />
                      <span className="text-white/50 text-[11px]">{t}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white/5 border border-white/8 rounded-xl p-3">
                  <div className="text-white/30 text-[10px] font-bold uppercase mb-2">Team Online</div>
                  <div className="flex gap-1 flex-wrap">
                    {["AK", "SR", "MJ", "TP", "LW"].map((i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center text-white text-[9px] font-black">{i}</div>
                    ))}
                    <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/40 text-[9px]">+8</div>
                  </div>
                </div>
              </div>
              <div className="col-span-2 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {[{ l: "Tasks Done", v: "142", c: "text-emerald-400" }, { l: "In Progress", v: "28", c: "text-indigo-400" }, { l: "Blockers", v: "3", c: "text-amber-400" }].map(({ l, v, c }) => (
                    <div key={l} className="bg-white/5 border border-white/8 rounded-xl p-3">
                      <div className={`text-2xl font-black ${c}`} style={{ fontFamily: "var(--font-display)" }}>{v}</div>
                      <div className="text-white/30 text-[10px]">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white/5 border border-white/8 rounded-xl p-3">
                  <div className="text-white/30 text-[10px] font-bold uppercase mb-2">Burndown — Sprint 24</div>
                  <div className="flex items-end gap-1 h-16">
                    {[85, 78, 72, 65, 55, 48, 38, 32, 22, 14].map((h, i) => (
                      <div key={i} className={`flex-1 rounded-t-sm ${i < 7 ? "bg-indigo-500/60" : "bg-indigo-500/25"}`} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="bg-white/5 border border-white/8 rounded-xl p-3">
                  <div className="text-white/30 text-[10px] font-bold uppercase mb-2">Recent Activity</div>
                  {["Sara merged PR #284 — Auth module", "Tom completed: Mobile responsive layout", "AI auto-assigned 3 tasks from backlog"].map((a) => (
                    <div key={a} className="flex items-center gap-2 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                      <span className="text-white/30 text-[10px]">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Glow under mockup */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-indigo-600/20 blur-2xl rounded-full" />
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }} className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>{value}</div>
              <div className="text-white/40 text-sm">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Trusted by */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }} className="mt-14">
          <p className="text-white/25 text-xs font-bold uppercase tracking-widest mb-5">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center gap-8">
            {logos.map((l) => (
              <span key={l} className="text-white/20 text-base font-black" style={{ fontFamily: "var(--font-display)" }}>{l}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
