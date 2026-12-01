"use client";

import React, { useRef, useState, MouseEvent } from "react";
import { motion, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  "data-cursor"?: string;
  strength?: number;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  "data-cursor": dataCursor,
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [ripplePos, setRipplePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const springConfig = { stiffness: 220, damping: 18 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();

    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    x.set(middleX * strength);
    y.set(middleY * strength);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setRipplePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setRipplePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={dataCursor}
      className={`relative overflow-hidden group select-none ${className}`}
    >
      {/* Gold ripple effect */}
      {ripplePos.active && (
        <span
          className="pointer-events-none absolute w-36 h-36 rounded-full bg-gold/25 blur-md -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 animate-ping opacity-70"
          style={{ left: ripplePos.x, top: ripplePos.y }}
        />
      )}
      {children}
    </motion.button>
  );
}
