// src/components/Pricing.tsx

"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { SERVICES, WHATSAPP_LINK } from "@/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import SpotlightCard from "@/components/SpotlightCard";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-6">
        
        {/* SECTION TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            Investment <span className="text-gold-400">Plans.</span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Transparent pricing. No hidden fees. Choose the tier that matches your ambition.
          </p>
        </div>

        {/* CARDS GRID */}
        {/* CRITICAL: items-stretch makes the grid row match the height of the tallest child */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"> 
          {SERVICES.map((service, index) => {
            
            // NOTE: Assuming WHATSAPP_LINK and SERVICES are defined in "@/constants"
            const prefilledMessage = encodeURIComponent(
              `Hi Aryan, I am interested in the "${service.title}" plan for my portfolio. I'm ready to discuss the next steps!`
            );
            const whatsappLink = `${WHATSAPP_LINK}?text=${prefilledMessage}`;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                // CRITICAL: flex h-full forces this wrapper to fill the full grid height
                className="flex h-full" 
              >
                <SpotlightCard
                  // CRITICAL: flex-col and h-full enable the internal Flexbox alignment
                  className={cn( 
                    "flex flex-col w-full p-8 transition-colors duration-300 h-full", 
                    service.isPopular && "border-gold-400/50"
                  )}
                >
                  {/* HEADER CONTENT */}
                  <div className="mb-8">
                    {service.isPopular && (
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-glow/10 py-1 px-3 rounded-full mb-3">
                        <Star className="w-3 h-3 fill-gold-400" />
                        Most Popular
                      </span>
                    )}
                    <h3 className="text-3xl font-serif font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-baseline mb-4">
                      <span className="text-5xl font-bold font-serif text-gold-400">
                        {service.price}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* FEATURES */}
                  {/* CRITICAL: flex-1 makes this element grow and push the button to the bottom */}
                  <ul className="space-y-4 mb-8 flex-1"> 
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                        <Check className="w-5 h-5 text-gold-400 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* BUTTON */}
                  {/* CRITICAL: mt-auto sticks the button to the very end of the flex container */}
                  <Link
                    href={whatsappLink}
                    target="_blank"
                    className={cn(
                      "w-full block text-center py-4 rounded-lg font-bold uppercase text-sm tracking-wider transition-all mt-auto relative z-20", 
                      service.isPopular
                        ? "bg-gold-400 text-black hover:bg-white"
                        : "bg-white/10 text-white hover:bg-white hover:text-black"
                    )}
                  >
                    Choose Plan
                  </Link>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}