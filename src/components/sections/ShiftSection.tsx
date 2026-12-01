"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function ShiftSection() {
  return (
    <section className="relative py-16 md:py-24 bg-ivory text-midnight overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-10 md:mb-12"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-oxblood font-sans font-semibold mb-3">
            The Shift
          </span>

          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-midnight tracking-tight leading-[1.12] mb-4">
            {siteConfig.shift.headline}
          </h2>

          <p className="font-sans text-base sm:text-lg text-slate-caption font-normal leading-relaxed">
            {siteConfig.shift.body}
          </p>
        </motion.div>

        {/* Crisp 3-Pillar Authority Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gold-dark/25 pt-8">
          {siteConfig.shift.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
                delay: idx * 0.08,
              }}
              className="flex flex-col space-y-1.5 pr-4"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-gold-dark font-semibold">
                0{idx + 1} · {pillar.label}
              </span>
              <p className="font-sans text-sm text-midnight/80 leading-relaxed">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
