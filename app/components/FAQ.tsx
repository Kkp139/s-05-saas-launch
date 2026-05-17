"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Is Flownex really free forever?", a: "Yes — our Free plan has no time limit and supports up to 5 team members across 3 active projects. We believe the best way to earn your trust is to let you use the product without a credit card. When your team grows and needs more, you can upgrade to Pro or Enterprise anytime." },
  { q: "How does Flownex compare to Jira?", a: "Flownex is purpose-built for modern engineering teams. Compared to Jira, you get: native AI prioritisation, contextual team chat (no Slack needed), faster performance (our boards load 6× faster), a cleaner UI teams actually enjoy, and all integrations on every paid plan. Most teams complete the migration in under 2 hours using our Jira importer." },
  { q: "Can I migrate my existing projects from Jira, Notion, or Linear?", a: "Yes. We have one-click importers for Jira, Asana, Trello, Linear, and Notion. Your tasks, subtasks, custom fields, attachments, and history all transfer. Our migration wizard handles the entire process and typical teams are fully migrated and live within 2 hours." },
  { q: "How does the AI prioritisation actually work?", a: "Our AI analyses your backlog using signals like due dates, dependencies, team capacity, PR status, customer-reported severity, and your historical completion patterns. It scores each task and surfaces a recommended sprint composition. You review and approve — the AI assists, it does not override your judgement." },
  { q: "Does Flownex work for non-engineering teams?", a: "Absolutely. We have templates and workflows optimised for product management, design, marketing ops, and customer success. Many of our customers run their entire company on Flownex — not just engineering. The flexible workspace adapts to how each team works." },
  { q: "What integrations does Flownex support?", a: "Flownex integrates with 120+ tools including GitHub, GitLab, Bitbucket, Slack, Microsoft Teams, Figma, Google Drive, Notion, Confluence, Zendesk, HubSpot, PagerDuty, Datadog, and many more. We also offer a REST API and webhooks for custom integrations, and Zapier + Make.com support for no-code automation." },
  { q: "Is my data secure? What about GDPR and SOC2?", a: "Security is foundational at Flownex. We are SOC2 Type II certified and GDPR compliant. Data is encrypted at rest (AES-256) and in transit (TLS 1.3). Enterprise plans include SSO with SAML 2.0, role-based access control, detailed audit logs, and the option for data residency in the EU, US, or APAC." },
  { q: "What happens when I exceed the Free plan limits?", a: "You will receive an in-app notification when you approach limits. We never delete your data or lock you out unexpectedly. You will have 30 days to upgrade before any restrictions apply. If you need more time, just reach out — we are happy to extend your trial." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Common Questions</h2>
          <p className="text-slate-500 text-lg">Everything you need to know before switching to Flownex.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" as const }}
              className="bg-white border border-indigo-100 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-slate-900 font-bold text-sm leading-snug">{q}</span>
                {open === i
                  ? <Minus className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  : <Plus className="w-4 h-4 text-indigo-400 flex-shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" as const }}>
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
