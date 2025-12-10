import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // CHANGE HERE: bg-transparent instead of bg-obsidian
    <main className="bg-transparent min-h-screen selection:bg-gold-400 selection:text-black relative z-10">
      <Navbar />
      <Hero />
      <Process />
      <Work />
      <Pricing />
      <Footer />
    </main>
  );
}