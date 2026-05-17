"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Zap, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    desc: "Perfect for small teams getting started.",
    cta: "Get Started Free",
    ctaHref: "#cta",
    highlight: false,
    features: [
      "Up to 5 team members",
      "3 active projects",
      "1 GB storage",
      "Basic task management",
      "GitHub integration",
      "Community support",
    ],
    missing: ["AI prioritisation", "Advanced automations", "Analytics dashboard", "SSO & SAML"],
  },
  {
    name: "Pro",
    monthlyPrice: 18,
    annualPrice: 14,
    desc: "For growing teams that need more power.",
    cta: "Start Free Trial",
    ctaHref: "#cta",
    highlight: true,
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "50 GB storage",
      "AI-powered prioritisation",
      "No-code automation builder",
      "Advanced analytics & DORA metrics",
      "All integrations (120+)",
      "Priority email & chat support",
      "Custom fields & views",
      "Team velocity tracking",
    ],
    missing: [],
  },
  {
    name: "Enterprise",
    monthlyPrice: 45,
    annualPrice: 38,
    desc: "Advanced security and compliance for large organisations.",
    cta: "Contact Sales",
    ctaHref: "#cta",
    highlight: false,
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "SSO with SAML 2.0",
      "SOC2 & GDPR compliance",
      "Role-based access control",
      "Audit logs",
      "Dedicated success manager",
      "99.9% uptime SLA",
      "Custom contract & invoicing",
      "On-prem deployment option",
    ],
    missing: [],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-10">
          <span className="inline-block bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Simple, transparent pricing</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">Start free, scale as you grow. No hidden fees. Cancel anytime.</p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-sm font-medium ${!annual ? "text-slate-900" : "text-slate-400"}`}>Monthly</span>
            <button onClick={() => setAnnual(!annual)}
              className={`relative w-12 h-6 rounded-full transition-colors ${annual ? "bg-indigo-600" : "bg-slate-300"}`}>
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${annual ? "left-7" : "left-1"}`} />
            </button>
            <span className={`text-sm font-medium ${annual ? "text-slate-900" : "text-slate-400"}`}>
              Annual <span className="text-emerald-600 font-bold text-xs ml-1">Save 22%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map(({ name, monthlyPrice, annualPrice, desc, cta, ctaHref, highlight, features, missing }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className={`rounded-3xl overflow-hidden border-2 ${highlight ? "border-indigo-500 scale-[1.02] shadow-2xl shadow-indigo-200" : "border-slate-200 bg-white"}`}>
              {highlight && (
                <div className="bg-indigo-600 text-white text-xs font-bold text-center py-2 uppercase tracking-widest">
                  <Zap className="w-3.5 h-3.5 inline mr-1.5" />Most Popular
                </div>
              )}
              <div className={`p-7 ${highlight ? "bg-white" : ""}`}>
                <h3 className="text-slate-900 font-black text-xl mb-1" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                <p className="text-slate-500 text-sm mb-5">{desc}</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black text-slate-900" style={{ fontFamily: "var(--font-display)" }}>
                    {monthlyPrice === 0 ? "Free" : `$${annual ? annualPrice : monthlyPrice}`}
                  </span>
                  {monthlyPrice > 0 && <span className="text-slate-400 text-sm mb-1.5">/user/mo</span>}
                </div>
                {annual && monthlyPrice > 0 && (
                  <p className="text-slate-400 text-xs mb-5">Billed annually · ${annualPrice * 12}/user/yr</p>
                )}
                <a href={ctaHref}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all mb-6 ${highlight ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-200 hover:-translate-y-0.5" : "bg-slate-100 hover:bg-slate-200 text-slate-900"}`}>
                  {cta} <ArrowRight className="w-4 h-4" />
                </a>
                <div className="space-y-2.5">
                  {features.map((f) => (
                    <div key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm">{f}</span>
                    </div>
                  ))}
                  {missing.map((f) => (
                    <div key={f} className="flex items-start gap-2 opacity-35">
                      <div className="w-4 h-4 rounded-full border-2 border-slate-300 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-400 text-sm line-through">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }} className="text-center text-slate-400 text-sm mt-8">
          All plans include a 14-day free trial of Pro features. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
