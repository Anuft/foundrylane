"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Check, ArrowUpRight } from "lucide-react";

interface OffersSectionProps {
  onOpenBooking: () => void;
}

export default function OffersSection({ onOpenBooking }: OffersSectionProps) {
  return (
    <section
      id="offers"
      className="relative py-16 md:py-24 bg-[#0B1220] text-ivory overflow-hidden border-t border-gold/15"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] bg-forge-glow blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-14"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-semibold mb-3">
            Offers
          </span>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-[1.12]">
            {siteConfig.offers.headline}
          </h2>
        </motion.div>

        {/* 3 Offer Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {siteConfig.offers.tiers.map((tier, idx) => {
            const isFlagship = tier.isPopular;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: idx * 0.04 }}
                className={`relative rounded-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                  isFlagship
                    ? "bg-midnight-surface/95 border-2 border-gold shadow-gold-md hover:shadow-gold-lg"
                    : "bg-midnight-surface/65 border border-gold/20 hover:border-gold/50 hover:shadow-gold-sm"
                }`}
              >
                {/* Slow pulsing gold border halo on middle card */}
                {isFlagship && (
                  <>
                    <div className="absolute -inset-0.5 rounded-sm bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark opacity-35 blur-sm animate-pulse-slow pointer-events-none" />
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                      <span className="px-3.5 py-1 rounded-full bg-gold text-midnight font-sans font-bold text-[10px] tracking-[0.22em] uppercase shadow-md">
                        {tier.badge}
                      </span>
                    </div>
                  </>
                )}

                <div className="relative z-10 p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="border-b border-gold/15 pb-5 mb-5">
                      <h3 className="font-heading font-medium text-2xl text-ivory tracking-tight mb-1">
                        {tier.name}
                      </h3>
                      <p className="font-serif italic text-lg text-gold-light mb-2">
                        &ldquo;{tier.tagline}&rdquo;
                      </p>
                      <p className="font-sans text-xs text-ivory/75 font-light leading-relaxed">
                        {tier.description}
                      </p>
                    </div>

                    <div className="space-y-3 mb-7">
                      {tier.deliverables.map((item) => (
                        <div key={item} className="flex items-start space-x-2.5 text-xs sm:text-sm text-ivory/80">
                          <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                          <span className="font-light">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={onOpenBooking}
                    data-cursor="FIT"
                    className={`w-full py-3.5 px-5 rounded-sm border text-xs font-sans uppercase tracking-[0.16em] font-semibold flex items-center justify-center space-x-2 transition-all duration-300 ${
                      isFlagship
                        ? "border-gold bg-gradient-to-r from-gold-dark via-gold to-gold-light text-midnight shadow-gold-sm hover:brightness-105"
                        : "border-gold/45 bg-midnight text-ivory hover:border-gold hover:text-gold"
                    }`}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
