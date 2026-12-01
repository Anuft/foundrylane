"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onLoadingComplete?: () => void;
}

export default function Preloader({ onLoadingComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setProgress(100);
      setIsDone(true);
      if (onLoadingComplete) onLoadingComplete();
      return;
    }

    let closeTimer: ReturnType<typeof setTimeout> | undefined;

    // Brisk, refined furnace heating curve (~0.9s)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          closeTimer = setTimeout(() => {
            setIsDone(true);
            if (onLoadingComplete) onLoadingComplete();
          }, 550);
          return 100;
        }
        const increment = Math.max(4, Math.floor(Math.random() * 6) + (prev > 55 ? 5 : 3));
        return Math.min(100, prev + increment);
      });
    }, 28);

    return () => {
      clearInterval(interval);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [onLoadingComplete]);

  const handleSkip = () => {
    setProgress(100);
    setIsDone(true);
    if (onLoadingComplete) onLoadingComplete();
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className={`fixed inset-0 z-[9998] flex items-center justify-center select-none overflow-hidden ${
            progress === 100 ? "pointer-events-none" : "pointer-events-auto"
          }`}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left Furnace Door */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full bg-[#070C15] border-r border-gold/30 z-10"
            animate={progress === 100 ? { x: "-100%" } : { x: 0 }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
          >
            {/* Subtle metallic texture & rivet lines */}
            <div className="absolute inset-y-0 right-8 w-px bg-gold/10" />
            <div className="absolute top-1/4 right-6 w-3 h-3 rounded-full border border-gold/40 bg-midnight" />
            <div className="absolute top-3/4 right-6 w-3 h-3 rounded-full border border-gold/40 bg-midnight" />
          </motion.div>

          {/* Right Furnace Door */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full bg-[#070C15] border-l border-gold/30 z-10"
            animate={progress === 100 ? { x: "100%" } : { x: 0 }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
          >
            <div className="absolute inset-y-0 left-8 w-px bg-gold/10" />
            <div className="absolute top-1/4 left-6 w-3 h-3 rounded-full border border-gold/40 bg-midnight" />
            <div className="absolute top-3/4 left-6 w-3 h-3 rounded-full border border-gold/40 bg-midnight" />
          </motion.div>

          {/* Golden Furnace Light Seam (bursts when splitting) */}
          <motion.div
            className="absolute inset-y-0 w-32 -translate-x-1/2 left-1/2 z-20 pointer-events-none"
            animate={
              progress === 100
                ? { opacity: [0, 1, 0], scaleX: [1, 8, 15] }
                : { opacity: 0.1 }
            }
            transition={{ duration: 0.9, ease: "easeOut" }}
            style={{
              background: "radial-gradient(ellipse at center, rgba(201, 162, 75, 0.8) 0%, rgba(122, 31, 43, 0.4) 50%, transparent 80%)",
            }}
          />

          {/* Thin gold hairline drawing across the screen */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-midnight-border z-30">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-gold-bright to-gold"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          {/* Central Loader Content */}
          <motion.div
            animate={progress === 100 ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30 flex flex-col items-center justify-center px-6 text-center"
          >
            {/* Monogram / Brand mark */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-px bg-gold/40" />
                <span className="font-heading tracking-[0.3em] text-xs uppercase text-gold font-medium">
                  THE FOUNDRY LANE
                </span>
                <div className="w-8 h-px bg-gold/40" />
              </div>
            </motion.div>

            {/* Ingot Silhouette filling with molten gold */}
            <div className="relative w-44 h-24 mb-6">
              {/* Outer Ingot Trapeze Outline */}
              <svg
                viewBox="0 0 200 100"
                className="w-full h-full drop-shadow-[0_0_25px_rgba(201,162,75,0.25)]"
              >
                <defs>
                  {/* Molten Gold Gradient */}
                  <linearGradient id="moltenGoldGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#7A1F2B" />
                    <stop offset="35%" stopColor="#C9A24B" />
                    <stop offset="85%" stopColor="#F0D28B" />
                    <stop offset="100%" stopColor="#FFF2D6" />
                  </linearGradient>

                  {/* Mask for liquid fill height */}
                  <clipPath id="ingotShape">
                    {/* Classic Foundry Ingot bevel geometry */}
                    <polygon points="35,15 165,15 185,85 15,85" />
                  </clipPath>
                </defs>

                {/* Empty Ingot Outline Background */}
                <polygon
                  points="35,15 165,15 185,85 15,85"
                  fill="#0E1626"
                  stroke="#2A374F"
                  strokeWidth="2"
                />

                {/* Internal facet line for 3D ingot look */}
                <polygon
                  points="45,25 155,25 170,75 30,75"
                  fill="none"
                  stroke="rgba(201,162,75,0.15)"
                  strokeWidth="1"
                />

                {/* Liquid Molten Fill clipped to ingot */}
                <g clipPath="url(#ingotShape)">
                  {/* Molten mass that raises with progress */}
                  <rect
                    x="0"
                    y={85 - (progress / 100) * 70}
                    width="200"
                    height="100"
                    fill="url(#moltenGoldGrad)"
                    className="transition-all duration-75 ease-out"
                  />
                  {/* Liquid surface wave shimmer */}
                  <line
                    x1="10"
                    y1={85 - (progress / 100) * 70}
                    x2="190"
                    y2={85 - (progress / 100) * 70}
                    stroke="#FFF4DB"
                    strokeWidth="2"
                    strokeOpacity="0.8"
                  />
                </g>

                {/* Foreground Ingot Edge Stroke */}
                <polygon
                  points="35,15 165,15 185,85 15,85"
                  fill="none"
                  stroke="rgba(201,162,75,0.5)"
                  strokeWidth="1.5"
                />

                {/* Stamped '999.9 FOUNDRY' marking in ingot */}
                <text
                  x="100"
                  y="55"
                  textAnchor="middle"
                  fill={progress > 60 ? "#0E1626" : "rgba(201,162,75,0.5)"}
                  fontSize="8"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                  letterSpacing="2"
                  className="transition-colors duration-300"
                >
                  999.9 AU • FORGED
                </text>
              </svg>
            </div>

            {/* Heating the forge status text */}
            <div className="flex flex-col items-center space-y-2">
              <span className="font-heading italic text-ivory/80 text-sm tracking-wide">
                Heating the forge...
              </span>

              {/* Progress counter */}
              <div className="flex items-baseline space-x-1 font-serif text-2xl text-gold font-light">
                <span className="tabular-nums tracking-widest">{progress}</span>
                <span className="text-xs text-gold/60">%</span>
              </div>
            </div>

            {/* Skip button for rapid interaction */}
            <button
              onClick={handleSkip}
              className="mt-8 text-[11px] uppercase tracking-widest text-slate-caption hover:text-gold transition-colors duration-200"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
