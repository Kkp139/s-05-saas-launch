"use client";
import { motion } from "framer-motion";
import { Star, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP Engineering, CloudScale",
    quote: "We replaced Jira, Confluence, and Slack with Flownex in one month. Our sprint velocity increased by 40% and we cut 8 hours of meetings per week. I wish we had switched 2 years ago.",
    badge: "+40% Velocity",
    initials: "SC",
    rating: 5,
    from: "indigo",
  },
  {
    name: "Marcus Rivera",
    role: "CTO, FinEdge Technologies",
    quote: "The GitHub integration is flawless. PRs auto-close tasks, deployments update boards, and the team spends zero time on status updates. It just works.",
    badge: "Zero Manual Updates",
    initials: "MR",
    rating: 5,
    from: "violet",
  },
  {
    name: "Priya Nair",
    role: "Head of Product, DataPulse",
    quote: "The AI prioritisation feature is genuinely impressive. It surfaced a critical blocker our team had buried 40 items deep in the backlog. Saved our Q3 launch.",
    badge: "Saved Q3 Launch",
    initials: "PN",
    rating: 5,
    from: "cyan",
  },
  {
    name: "Tom Ashford",
    role: "Engineering Manager, Streamline AU",
    quote: "Onboarding a 35-person engineering team in two days. The migration from Jira was painless — our historical data imported perfectly and the team loved the UI from day one.",
    badge: "35 devs onboarded",
    initials: "TA",
    rating: 5,
    from: "indigo",
  },
  {
    name: "Yuki Tanaka",
    role: "Founder, LoopSaaS",
    quote: "As a solo founder building a SaaS product, Flownex Free is incredible value. I have full project visibility, GitHub sync, and customer feedback tracking all in one place.",
    badge: "Solo Founder Win",
    initials: "YT",
    rating: 5,
    from: "violet",
  },
  {
    name: "Anjali Mehta",
    role: "Director of Engineering, HealthStack",
    quote: "We needed SOC2 compliance and SSO for our enterprise clients. The Flownex Enterprise plan had everything out of the box. Our security team approved it in 3 days.",
    badge: "SOC2 Approved",
    initials: "AM",
    rating: 5,
    from: "cyan",
  },
];

const gradientMap: Record<string, string> = {
  indigo: "from-indigo-400 to-indigo-600",
  violet: "from-violet-400 to-violet-600",
  cyan: "from-cyan-400 to-cyan-600",
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#050816]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Loved by 50,000+ teams</h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto">4.9 stars on G2 and Product Hunt. Here is what engineering and product teams say after switching to Flownex.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, quote, badge, initials, rating, from }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/4 border border-white/8 rounded-3xl p-6 flex flex-col gap-4 hover:bg-white/6 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3" />{badge}
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/8">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradientMap[from]} flex items-center justify-center text-white text-xs font-black flex-shrink-0`} style={{ fontFamily: "var(--font-display)" }}>{initials}</div>
                <div>
                  <p className="text-white font-bold text-sm">{name}</p>
                  <p className="text-white/35 text-xs">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
