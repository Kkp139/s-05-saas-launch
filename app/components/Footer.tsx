"use client";
import { motion } from "framer-motion";
import { Zap, AtSign, Globe, MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";

const product = ["Features", "Pricing", "Changelog", "Roadmap", "Security", "Status Page"];
const company = ["About", "Blog", "Careers", "Press Kit", "Partners", "Contact"];
const resources = ["Documentation", "API Reference", "Jira Migration Guide", "Community", "Templates", "Webinars"];
const legal = ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"];

export default function Footer() {
  return (
    <footer className="bg-[#020610] border-t border-white/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>Flownex</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-xs">The workflow platform that replaces Jira, Confluence, and Slack for modern engineering teams.</p>
            <div className="flex gap-3 mb-6">
              {[
                { icon: AtSign, label: "Twitter" },
                { icon: Globe, label: "LinkedIn" },
                { icon: MessageCircle, label: "Discord" },
                { icon: AtSign, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center text-white/40 hover:bg-indigo-600/20 hover:text-indigo-400 transition-colors">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <a href="mailto:hello@flownex.io" className="flex items-center gap-2 text-white/35 text-xs hover:text-indigo-300 transition-colors">
                <Mail className="w-3.5 h-3.5" /> hello@flownex.io
              </a>
              <a href="tel:+18005551234" className="flex items-center gap-2 text-white/35 text-xs hover:text-indigo-300 transition-colors">
                <Phone className="w-3.5 h-3.5" /> +1 800 555 1234
              </a>
            </div>
          </div>

          {/* Links */}
          {[{ title: "Product", items: product }, { title: "Company", items: company }, { title: "Resources", items: resources }].map(({ title, items }) => (
            <div key={title}>
              <h4 className="text-white font-black text-sm mb-4 uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/40 text-xs hover:text-indigo-300 transition-colors flex items-center gap-1.5 group">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />{item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">© 2025 Flownex Inc. All rights reserved. Made with ♥ for engineering teams.</p>
          <div className="flex gap-5">
            {legal.map((t) => (
              <a key={t} href="#" className="text-white/25 text-xs hover:text-indigo-300 transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
