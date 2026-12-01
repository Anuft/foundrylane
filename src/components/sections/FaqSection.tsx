"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Plus, Minus } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-16 md:py-20 bg-[#080D17] text-ivory overflow-hidden border-t border-gold/15"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10 relative z-10">
        <div className="mb-10 text-center">
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-semibold mb-3">
            FAQ
          </span>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl text-ivory tracking-tight">
            Direct answers.
          </h2>
        </div>

        <div className="space-y-3">
          {siteConfig.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-sm border transition-colors duration-300 ${
                  isOpen
                    ? "border-gold/50 bg-midnight-surface/80"
                    : "border-gold/15 bg-midnight-surface/30 hover:border-gold/30"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-4 px-6 text-left flex items-center justify-between focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-medium text-base sm:text-lg text-ivory pr-4">
                    {item.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                      isOpen
                        ? "border-gold bg-gold text-midnight"
                        : "border-gold/30 text-gold"
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-2 border-t border-gold/10 text-sm text-ivory/75 font-sans font-light leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
