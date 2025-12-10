"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/constants";
import Image from "next/image";
import Link from "next/link";

export default function Work() {
  return (
    <section id="projects" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-6">
        
        <div className="flex items-end justify-between mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
              Selected <span className="text-gold-400">Works.</span>
            </h2>
            <p className="text-zinc-400 max-w-md">
               A curation of high-performance digital architectures.
            </p>
          </div>
          <Link href="#" className="hidden md:flex items-center gap-2 text-gold-400 uppercase text-xs tracking-widest hover:text-white transition-colors">
            View Archive <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative block"
            >
              {/* IMAGE CARD */}
              <div className="relative h-[400px] w-full overflow-hidden rounded-lg bg-zinc-900 border border-white/5 group-hover:border-gold-400/30 transition-all duration-500">
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80 z-10" />
                
                {/* The Image */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                  <span className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-serif text-white font-bold mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}