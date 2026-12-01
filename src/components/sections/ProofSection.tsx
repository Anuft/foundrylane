"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/config/site";
import TiltCard from "../ui/TiltCard";
import { Quote } from "lucide-react";

function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    hasAnimated.current = true;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(value * ease);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  const formatted =
    value % 1 === 0 ? Math.round(displayValue).toString() : displayValue.toFixed(1);

  return (
    <span ref={ref} className="tabular-nums font-serif">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function ProofSection() {
  return (
    <section className="relative py-16 md:py-22 bg-midnight text-ivory overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[420px] bg-forge-glow blur-3xl opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10 md:mb-12"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-semibold mb-3">
            Proof
          </span>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight leading-[1.12]">
            {siteConfig.proof.headline}
          </h2>
        </motion.div>

        {/* 3 Metric Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {siteConfig.proof.metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              className="p-6 rounded-sm border border-gold/20 bg-midnight-surface/60"
            >
              <div className="text-4xl sm:text-5xl text-gold-bright mb-2">
                <CountUpNumber
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <h3 className="font-sans font-semibold text-xs uppercase tracking-[0.18em] text-ivory mb-1">
                {metric.label}
              </h3>
              <p className="font-mono text-[11px] text-slate-caption">
                {metric.caption}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3 Placeholder Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.proof.testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
            >
              <TiltCard className="h-full p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <Quote className="w-5 h-5 text-gold/50" />
                    <span className="px-2 py-0.5 rounded-sm bg-gold/10 border border-gold/25 text-[10px] font-mono tracking-wider uppercase text-gold">
                      {t.metricBadge}
                    </span>
                  </div>
                  <p className="font-serif italic text-base sm:text-lg text-ivory/90 leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-gold/10">
                  <span className="block font-heading text-sm text-ivory font-medium">
                    {t.authorTitle}
                  </span>
                  <span className="text-xs font-sans text-slate-caption">
                    {t.companyCategory}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
