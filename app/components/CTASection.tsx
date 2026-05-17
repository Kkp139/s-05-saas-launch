"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Zap } from "lucide-react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24 bg-[#050816] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(99,102,241,0.18),transparent)]" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}>
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-600/30">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Start shipping faster today
          </h2>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
            Join 50,000+ engineering and product teams who run on Flownex. Free forever. No credit card required.
          </p>

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-indigo-500/15 border border-indigo-500/30 rounded-2xl p-8 inline-flex flex-col items-center gap-3">
              <CheckCircle className="w-10 h-10 text-indigo-400" />
              <p className="text-white font-black text-xl" style={{ fontFamily: "var(--font-display)" }}>You&apos;re on the list!</p>
              <p className="text-white/50 text-sm">Check your inbox — your workspace setup link is on the way.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                required
                className="flex-1 bg-white/8 border border-white/15 rounded-xl px-5 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/60 transition-colors"
              />
              <button type="submit"
                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-xl shadow-indigo-600/30 whitespace-nowrap">
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {["Free forever plan", "No credit card", "Setup in 2 min", "Cancel anytime"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-white/35 text-sm">
                <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />{t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
