"use client";

import React, { useEffect, useState } from "react";

export default function StarBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* STATIC STARS (The quiet background) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      
      {/* SHOOTING STARS */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="shooting-star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5000 + 1000}ms`,
            animationDuration: `${Math.random() * 3000 + 3000}ms`,
            opacity: Math.random() * 0.5 + 0.1,
          }}
        />
      ))}
      
      {/* TWINKLING DOTS */}
      {[...Array(50)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute bg-white rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            opacity: Math.random() * 0.5 + 0.1,
            animation: `pulse ${Math.random() * 3 + 2}s infinite ease-in-out`
          }}
        />
      ))}
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}