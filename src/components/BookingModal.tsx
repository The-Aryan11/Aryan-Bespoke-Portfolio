"use client";

import { useState, useEffect } from "react";
import { PopupModal } from "react-calendly";
import { Calendar } from "lucide-react";

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <>
      {/* THE TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-8 py-4 bg-transparent border border-gold-400 text-gold-400 font-bold uppercase tracking-widest hover:bg-gold-400 hover:text-black transition-all duration-300 flex items-center gap-2 group w-full md:w-auto justify-center"
      >
        <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform" />
        Book Discovery Call
      </button>

      {/* THE MODAL */}
      {isOpen && isMounted && (
        <PopupModal
          url="https://calendly.com/ranjanayush317/15-min-discovery-call"
          onModalClose={() => setIsOpen(false)}
          open={isOpen}
          rootElement={document.body}
        />
      )}
    </>
  );
}