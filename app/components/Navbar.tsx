"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Menu, X, ArrowRight } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#050816]/90 backdrop-blur-md border-b border-white/8" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>Flownex</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a key={label} href={href} className="text-white/60 text-sm font-medium hover:text-white transition-colors">{label}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-white/60 text-sm font-medium hover:text-white transition-colors px-4 py-2">Sign In</a>
          <a href="#cta" className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-5 py-2 rounded-lg transition-all hover:-translate-y-0.5 shadow-lg shadow-indigo-600/25">
            Start Free <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white/70 hover:text-white p-1">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="md:hidden bg-[#050816]/95 backdrop-blur-md border-b border-white/8 px-5 py-4 flex flex-col gap-4">
          {links.map(({ label, href }) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="text-white/70 text-sm font-medium hover:text-white transition-colors">{label}</a>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
            <a href="#" className="text-white/60 text-sm text-center font-medium hover:text-white transition-colors py-2">Sign In</a>
            <a href="#cta" onClick={() => setOpen(false)} className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold text-center py-2.5 rounded-lg transition-colors">Start Free Trial</a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
