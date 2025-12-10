"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import BookingModal from "@/components/BookingModal"; // <--- 1. IMPORT IT

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-glow rounded-full blur-[120px] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        
        {/* ANIMATED TAGLINE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded-full border border-white/10 bg-white/5 text-xs tracking-[0.2em] text-gold-400 uppercase mb-6">
            The New Standard
          </span>
        </motion.div>

        {/* MAIN HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.1] mb-8"
        >
          Bespoke Digital <br />
          <span className="text-gradient-gold">Showcases.</span>
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          You have the skills. I give them the stage they deserve.
          Replace your CV with a digital empire that outperforms the competition.
        </motion.p>

        {/* BUTTONS CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center justify-center gap-4"
        >
          {/* 1. VIEW PACKAGES BUTTON */}
          <Link
            href="#pricing"
            className="px-8 py-4 bg-gold-400 text-black font-bold tracking-wide uppercase hover:bg-white transition-all duration-300 w-full md:w-auto block"
          >
            View Packages
          </Link>

          {/* 2. CALENDLY BUTTON (This was missing) */}
          <BookingModal />

        </motion.div>

      </div>
    </section>
  );
}