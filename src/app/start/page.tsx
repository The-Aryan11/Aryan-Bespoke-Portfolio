"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CreditCard, FileText, PenTool } from "lucide-react";
import Link from "next/link";

export default function Onboarding() {
  return (
    <main className="bg-transparent min-h-screen selection:bg-gold-400 selection:text-black relative">
      <Navbar />
      
      <div className="pt-32 pb-24 container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-[0.2em]">Client Portal</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mt-4 mb-6">
            Welcome <span className="text-gradient-gold">Aboard.</span>
          </h1>
          <p className="text-zinc-400 text-lg">
            Let's get the administrative boring stuff out of the way so we can start building your legacy.
          </p>
        </div>

        {/* STEPS CARD */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-md">
          
          {/* STEP 1: CONTRACT */}
          <div className="flex gap-6 mb-12 group">
            <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-gold-400 transition-colors">
              <FileText className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">1. Sign the Agreement</h3>
              <p className="text-zinc-400 text-sm mb-4">
                This protects both of us. It outlines the deliverables, timeline, and ownership rights.
              </p>
              <Link 
                href="#" 
                className="inline-flex items-center gap-2 text-sm text-white border-b border-gold-400 pb-1 hover:text-gold-400 transition-colors"
              >
                Open Contract <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* STEP 2: PAYMENT */}
          <div className="flex gap-6 mb-12 group">
            <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-gold-400 transition-colors">
              <CreditCard className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">2. Secure Your Slot (50% Advance)</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Work begins immediately upon deposit. The remaining 50% is due only after you love the final result.
              </p>
              <Link 
                href="#" 
                className="inline-flex items-center gap-2 text-sm text-white border-b border-gold-400 pb-1 hover:text-gold-400 transition-colors"
              >
                Pay via UPI / Card <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* STEP 3: DETAILS */}
          <div className="flex gap-6 group">
            <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-gold-400 transition-colors">
              <PenTool className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">3. The Blueprint</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Upload your resume, photos, and project links here. This is the raw material I will use.
              </p>
              <Link 
                href="#" 
                className="inline-flex items-center gap-2 text-sm text-white border-b border-gold-400 pb-1 hover:text-gold-400 transition-colors"
              >
                Fill Questionnaire <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* FOOTER NOTE */}
        <div className="text-center mt-12">
          <p className="text-zinc-500 text-sm">
            Questions? <a href="#" className="text-zinc-300 hover:text-white underline">WhatsApp me directly.</a>
          </p>
        </div>

      </div>
      <Footer />
    </main>
  );
}