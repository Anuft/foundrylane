"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";
import GoldLineIcon from "../ui/GoldLineIcon";

const ForgeProcess3D = dynamic(() => import("./ForgeProcess3D"), {
  ssr: false,
  loading: () => null,
});

export default function ForgeProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [isStriking, setIsStriking] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

  const stages = siteConfig.process.stages;
  const current = stages[activeStage];

  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hasWebGL = false;
    try {
      const c = document.createElement("canvas");
      hasWebGL = !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch {
      hasWebGL = false;
    }
    setEnable3D(isDesktop && !prefersReducedMotion && hasWebGL);

    if (prefersReducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 35%",
        onUpdate: (self) => {
          const idx = Math.min(3, Math.floor(self.progress * 4));
          setActiveStage((prev) => {
            if (prev !== idx && idx === 2) {
              setIsStriking(true);
              setTimeout(() => setIsStriking(false), 380);
            }
            return idx;
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const selectStage = (idx: number) => {
    setActiveStage(idx);
    if (idx === 2) {
      setIsStriking(true);
      setTimeout(() => setIsStriking(false), 380);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-16 md:py-24 bg-[#070C15] text-ivory overflow-hidden border-b border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-10 md:mb-12">
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-semibold mb-3">
            The Forge Process
          </span>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-[1.12]">
            {siteConfig.process.headline}
          </h2>
        </div>

        {/* Compact 2-Column Interactive Forge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 4 Stage Steps */}
          <div className="lg:col-span-6 space-y-3">
            {stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => selectStage(idx)}
                  data-cursor={stage.stageName}
                  className={`w-full text-left p-5 rounded-sm border transition-all duration-300 ${
                    isActive
                      ? "border-gold/70 bg-midnight-surface/95 shadow-gold-sm"
                      : "border-gold/15 bg-midnight-surface/35 hover:border-gold/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="pt-0.5 flex-shrink-0">
                        <GoldLineIcon name={stage.visualCue} size={24} />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-mono text-[11px] text-gold font-semibold">
                            {stage.stepNumber}
                          </span>
                          <span className="font-heading text-sm font-bold tracking-widest text-ivory">
                            {stage.stageName}
                          </span>
                          <span className="text-ivory/30">·</span>
                          <span className="font-serif italic text-sm text-gold-light">
                            {stage.actionWord}
                          </span>
                        </div>
                        <p className="font-sans text-sm text-ivory/80 font-light leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: 3D Forge Visual Stage */}
          <div
            className={`lg:col-span-6 h-[340px] sm:h-[380px] rounded-sm border border-gold/25 bg-midnight/60 relative overflow-hidden flex items-center justify-center transition-transform duration-75 ${
              isStriking ? "translate-x-1 -translate-y-1" : ""
            }`}
          >
            {/* Stage-reactive atmosphere */}
            {activeStage === 1 && (
              <div className="absolute inset-0 pointer-events-none heat-haze bg-gradient-to-t from-gold/15 via-transparent to-transparent" />
            )}
            {activeStage === 2 && isStriking && (
              <div className="absolute inset-0 pointer-events-none bg-gold/20 animate-ping" />
            )}
            {activeStage === 3 && (
              <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-gold/15 to-transparent animate-light-sweep pointer-events-none" />
            )}

            {enable3D ? (
              <ForgeProcess3D currentStage={activeStage} />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center text-center p-8"
                >
                  <div className="w-20 h-20 rounded-full border border-gold/40 bg-midnight-surface flex items-center justify-center mb-4 shadow-gold-sm">
                    <GoldLineIcon name={current.visualCue} size={36} />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-gold uppercase">
                    {current.stepNumber} · {current.stageName}
                  </span>
                  <span className="font-serif italic text-xl text-ivory mt-1">
                    {current.actionWord}
                  </span>
                </motion.div>
              </AnimatePresence>
            )}

            {/* Minimal stage caption */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-slate-caption pointer-events-none">
              <span className="text-gold">{current.stageName} · {current.actionWord}</span>
              <span>{current.deliverable}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
