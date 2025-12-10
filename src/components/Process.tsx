"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";

const STEPS = [
  {
    title: "Discovery",
    desc: "We analyze your career goals, target audience, and personal brand voice.",
    icon: Search,
  },
  {
    title: "Architecture",
    desc: "I design a wireframe tailored to your industry. We agree on the look and feel.",
    icon: PenTool,
  },
  {
    title: "Development",
    desc: "I write clean, SEO-optimized code (Next.js) that Google loves. No drag-and-drop builders.",
    icon: Code,
  },
  {
    title: "Launch",
    desc: "We deploy to a global server. I hand over the keys, and you enter the market.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-transparent relative border-y border-white/5">
      <div className="container mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            From Concept to <span className="text-gold-400">Launch.</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl">
            A streamlined workflow designed for speed and precision.
          </p>
        </div>

        {/* STEPS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* CONNECTING LINE (Desktop only) */}
              {index !== STEPS.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-[1px] bg-gradient-to-r from-gold-400/50 to-transparent -z-10" />
              )}

              {/* ICON CIRCLE */}
              <div className="w-16 h-16 rounded-full bg-obsidian border border-white/10 group-hover:border-gold-400/50 flex items-center justify-center mb-6 transition-colors duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] z-10 relative">
                <step.icon className="w-6 h-6 text-white group-hover:text-gold-400 transition-colors" />
              </div>

              {/* TEXT */}
              <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}