"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import MagneticButton from "../ui/MagneticButton";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";

const Hero3DCanvas = dynamic(() => import("./Hero3DCanvas"), {
  ssr: false,
  loading: () => null,
});

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % siteConfig.hero.rotatingWords.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[86vh] w-full flex flex-col justify-between pt-28 md:pt-32 pb-8 overflow-hidden bg-midnight border-b border-gold/15"
    >
      {/* Subtle ambient atmosphere */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-forge-glow blur-3xl pointer-events-none opacity-55" />

      {/* Core Hero Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column: Authority Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center space-x-2.5 px-3.5 py-1 rounded-full border border-gold/30 bg-midnight-surface/80 mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-gold">
                {siteConfig.hero.eyebrow}
              </span>
            </motion.div>

            {/* Masked Headline + Kinetic Rotating Word */}
            <h1 className="mb-5 font-heading font-medium tracking-tight text-ivory text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] leading-[1.06]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                  className="block"
                >
                  Your name should
                </motion.span>
              </span>

              <span className="block overflow-hidden h-[1.22em]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block font-serif italic text-gold gold-text-shimmer"
                  >
                    {siteConfig.hero.rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>

              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="block"
                >
                  before you enter the room.
                </motion.span>
              </span>
            </h1>

            {/* Subhead */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="font-sans font-light text-base sm:text-lg text-ivory/80 max-w-xl leading-relaxed mb-7"
            >
              {siteConfig.hero.subhead}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <MagneticButton
                onClick={onOpenBooking}
                data-cursor="BOOK"
                strength={0.25}
                className="px-7 py-4 rounded-sm border border-gold bg-gradient-to-r from-gold-dark via-gold to-gold-light text-midnight font-sans font-semibold text-xs tracking-[0.18em] uppercase shadow-gold-md hover:shadow-gold-lg transition-shadow duration-300"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </MagneticButton>

              <a
                href="#process"
                data-cursor="FORGE"
                className="px-6 py-4 rounded-sm border border-gold/25 bg-midnight-surface/50 text-ivory/90 font-sans text-xs tracking-[0.18em] uppercase hover:border-gold/60 hover:text-gold transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowDown className="w-3.5 h-3.5 text-gold" />
              </a>
            </motion.div>

            {/* Reassurance */}
            <p className="mt-4 text-xs font-sans text-slate-caption flex items-center space-x-2">
              <ShieldCheck className="w-3.5 h-3.5 text-gold/80" />
              <span>{siteConfig.hero.underCta}</span>
            </p>
          </div>

          {/* Right Column: Borderless Floating 3D Molten Gold Ingot (Desktop only, no box) */}
          <div className="hidden lg:block lg:col-span-5 h-[400px] w-full relative">
            <Hero3DCanvas />
          </div>
        </div>
      </div>

      {/* Compact Trust Marquee */}
      <div className="relative z-10 mt-10 pt-6 border-t border-gold/10 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-3">
          <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-slate-caption font-semibold text-center sm:text-left">
            {siteConfig.hero.trustStrip}
          </p>
        </div>

        <div className="relative w-full overflow-hidden flex whitespace-nowrap mask-gradient">
          <div className="flex space-x-12 sm:space-x-16 animate-marquee py-1 items-center">
            {[...siteConfig.hero.partners, ...siteConfig.hero.partners, ...siteConfig.hero.partners].map(
              (partner, index) => (
                <div
                  key={`${partner}-${index}`}
                  className="flex items-center space-x-3 text-ivory/45 hover:text-gold transition-colors duration-300 select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                  <span className="font-heading tracking-[0.22em] text-[11px] uppercase font-medium">
                    {partner}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
