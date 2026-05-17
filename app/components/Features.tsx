"use client";
import { motion } from "framer-motion";
import { Zap, GitBranch, MessageSquare, BarChart3, Shield, Brain } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Prioritisation",
    desc: "Our AI analyses your backlog and team capacity in real-time, automatically surfacing the highest-impact tasks and suggesting optimal sprint composition.",
    badge: "New",
    color: "indigo",
  },
  {
    icon: GitBranch,
    title: "GitHub & GitLab Sync",
    desc: "PRs, commits, and deployments automatically update your task status. No more manual status updates — your board reflects reality.",
    badge: null,
    color: "violet",
  },
  {
    icon: MessageSquare,
    title: "Contextual Team Chat",
    desc: "Threaded conversations tied directly to tasks, docs, and projects. Stop losing context in Slack. Every discussion is searchable and permanent.",
    badge: null,
    color: "cyan",
  },
  {
    icon: Zap,
    title: "No-Code Automation",
    desc: "Build powerful workflows with our visual automation builder. From Slack notifications to JIRA syncs — if-this-then-that logic without writing a line of code.",
    badge: "Popular",
    color: "indigo",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    desc: "Velocity charts, burndown graphs, DORA metrics, and custom dashboards give you the visibility to make data-driven decisions at every sprint review.",
    badge: null,
    color: "violet",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "SOC2 Type II certified, GDPR compliant, SSO with SAML 2.0, role-based access control, audit logs, and 99.9% uptime SLA on all paid plans.",
    badge: null,
    color: "cyan",
  },
];

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-500/15 border-indigo-500/25 text-indigo-400",
  violet: "bg-violet-500/15 border-violet-500/25 text-violet-400",
  cyan: "bg-cyan-500/15 border-cyan-500/25 text-cyan-400",
};

const badgeColorMap: Record<string, string> = {
  indigo: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  violet: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  cyan: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#050816]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Features</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Everything your team needs</h2>
          <p className="text-white/45 text-lg max-w-2xl mx-auto">Flownex replaces your fragmented stack of tools with one unified workspace — built for how modern engineering and product teams actually work.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc, badge, color }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/4 border border-white/8 rounded-2xl p-6 hover:bg-white/6 hover:border-white/12 transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${colorMap[color]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                {badge && (
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeColorMap[color]}`}>{badge}</span>
                )}
              </div>
              <h3 className="text-white font-black text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature highlight strip */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
          className="mt-10 bg-gradient-to-r from-indigo-600/20 via-violet-600/15 to-cyan-600/20 border border-indigo-500/25 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-black text-lg mb-1" style={{ fontFamily: "var(--font-display)" }}>Integrates with 120+ tools</h3>
            <p className="text-white/45 text-sm">GitHub, Slack, Figma, Linear, Notion, Jira, Confluence, Google Drive, Zapier — and more via API.</p>
          </div>
          <div className="flex flex-wrap gap-2 sm:flex-shrink-0">
            {["GitHub", "Slack", "Figma", "Notion", "Zapier", "+115 more"].map((t) => (
              <span key={t} className="text-[11px] font-bold bg-white/8 border border-white/12 text-white/60 px-3 py-1.5 rounded-full whitespace-nowrap">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
