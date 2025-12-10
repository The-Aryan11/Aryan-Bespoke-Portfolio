import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import StarBackground from "@/components/StarBackground";
import Cursor from "@/components/Cursor"; // <--- Import Cursor
import SmoothScroll from "@/components/SmoothScroll"; // <--- Import SmoothScroll
import Preloader from "@/components/Preloader"; // <--- NEW
import FloatingCTA from "@/components/FloatingCTA";

// Fonts setup
const fontSans = "font-sans";
const fontSerif = "font-serif";

export const metadata: Metadata = {
  title: "ARYAN RANJAN | Digital Architect",
  description: "Bespoke digital portfolios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn("bg-obsidian text-slate-200 antialiased font-sans relative cursor-none md:cursor-auto")}>
        
        {/* --- THE GOD TIER STACK --- */}
        <Preloader />      {/* 1. Curtain */}
        <SmoothScroll />   {/* 2. Physics */}
        <Cursor />         {/* 3. Magnetism */}
        <StarBackground /> {/* 4. Universe */}
        <FloatingCTA />    {/* 5. Money Button */}
        
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}