"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import TiltCard from "../ui/TiltCard";
import GoldLineIcon from "../ui/GoldLineIcon";

export default function ProblemSection() {
  const iconMap: Record<number, "invisible" | "inconsistent" | "overshadowed"> = {
    0: "invisible",
    1: "inconsistent",
    2: "overshadowed",
  };

  return (
    <section className="relative py-16 md:py-22 bg-midnight text-ivory overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[520px] bg-oxblood-vignette blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-10 md:mb-12"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-oxblood-glow font-sans font-semibold mb-3">
            The Silent Tax
          </span>

          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-[1.12] mb-4">
            {siteConfig.problem.headline}
          </h2>

          <p className="font-sans text-base sm:text-lg text-ivory/75 font-light leading-relaxed">
            {siteConfig.problem.body}
          </p>
        </motion.div>

        {/* Three Loss Aversion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.problem.cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: idx * 0.08,
              }}
            >
              <TiltCard className="h-full p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-2.5 rounded-sm bg-midnight border border-gold/25">
                      <GoldLineIcon name={iconMap[idx]} size={28} />
                    </div>
                    <span className="font-mono text-[11px] tracking-widest text-gold/60">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-heading font-medium text-xl text-ivory mb-2.5">
                    {card.title}
                  </h3>

                  <p className="font-sans text-sm text-ivory/75 leading-relaxed font-light">
                    {card.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
