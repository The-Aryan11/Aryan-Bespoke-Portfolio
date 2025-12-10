// src/components/Footer.tsx

import { WHATSAPP_LINK } from "@/constants"; // <-- IMPORT WHATSAPP_LINK

export default function Footer() {
  const prefilledMessage = encodeURIComponent(
    "Hi Aryan, I am ready to start my project and secure a slot for my bespoke portfolio."
  );

  return (
    <footer className="py-24 border-t border-white/10 bg-black relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-8">
          Ready to build your <br />
          <span className="text-gold-400">Legacy?</span>
        </h2>
        
        <p className="text-zinc-400 max-w-xl mx-auto mb-12 text-lg">
          I only take on 3 clients per month to ensure absolute focus. 
          Secure your slot before the schedule fills up.
        </p>

        <a 
          href={`${WHATSAPP_LINK}?text=${prefilledMessage}`} // <-- UPDATED LINK
          target="_blank"
          className="inline-block px-12 py-5 bg-gold-400 text-black font-bold text-lg tracking-widest uppercase hover:bg-white transition-all transform hover:scale-105"
        >
          Start Now
        </a>

        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-zinc-600 text-sm">
          <p>© Aryan Ranjan. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#process" className="hover:text-gold-400 transition-colors">
              Process
            </a>
            <a href="#projects" className="hover:text-gold-400 transition-colors">
              Work
            </a>
            <a href="#pricing" className="hover:text-gold-400 transition-colors">
              Pricing
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}