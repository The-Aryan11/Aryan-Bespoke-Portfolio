"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    // Fake loading counter
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev < 100) return prev + 1;
        clearInterval(timer);
        return 100;
      });
    }, 20);

    // Hide preloader after 2.5 seconds
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-black flex items-center justify-center"
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* CENTER CONTENT */}
          <div className="relative">
            {/* The Counter */}
            <h1 className="text-9xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-800">
              {counter}%
            </h1>
            
            {/* The Progress Bar */}
            <div className="w-full h-[1px] bg-zinc-800 mt-4 overflow-hidden">
              <motion.div 
                className="h-full bg-gold-400"
                initial={{ width: 0 }}
                animate={{ width: `${counter}%` }}
              />
            </div>
          </div>

          {/* BACKGROUND NOISE */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}