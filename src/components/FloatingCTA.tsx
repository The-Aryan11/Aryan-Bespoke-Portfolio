// src/components/FloatingCTA.tsx

"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { WHATSAPP_LINK } from "@/constants"; // <-- IMPORT WHATSAPP_LINK

export default function FloatingCTA() {
  const prefilledMessage = encodeURIComponent(
    "Hi Aryan, I am ready to start my project and had a few questions."
  );

  return (
    <Link
      href={`${WHATSAPP_LINK}?text=${prefilledMessage}`} // <-- UPDATED LINK
      target="_blank"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-8 right-8 z-[9990] flex items-center justify-center group"
      >
        {/* PULSING RINGS */}
        <div className="absolute inset-0 bg-gold-400 rounded-full opacity-20 animate-ping" />
        <div className="absolute inset-0 bg-gold-400 rounded-full opacity-10 animate-pulse delay-75" />
        
        {/* BUTTON */}
        <div className="relative w-14 h-14 bg-obsidian border border-gold-400/50 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)] group-hover:bg-gold-400 transition-colors duration-300">
          <MessageCircle className="w-6 h-6 text-gold-400 group-hover:text-black transition-colors" />
        </div>
      </motion.div>
    </Link>
  );
}