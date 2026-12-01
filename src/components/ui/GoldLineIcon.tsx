"use client";

import { motion, Variants } from "framer-motion";

interface GoldLineIconProps {
  name: "invisible" | "inconsistent" | "overshadowed" | "ore" | "smelt" | "forge" | "finish" | "seal" | "flame";
  className?: string;
  size?: number;
}

const pathVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0.2 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
      opacity: { duration: 0.25 },
    },
  },
};

export default function GoldLineIcon({ name, className = "", size = 48 }: GoldLineIconProps) {
  const renderIconPaths = () => {
    switch (name) {
      case "invisible":
        return (
          <>
            <motion.path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" variants={pathVariants} />
            <motion.circle cx="12" cy="12" r="3" variants={pathVariants} />
            <motion.line x1="4" y1="20" x2="20" y2="4" variants={pathVariants} />
          </>
        );

      case "inconsistent":
        return (
          <>
            <motion.path d="M3 12h3l2-6 3 12 3-10 3 7 2-3h2" variants={pathVariants} />
            <motion.circle cx="12" cy="12" r="9" strokeDasharray="3 3" variants={pathVariants} />
          </>
        );

      case "overshadowed":
        return (
          <>
            <motion.circle cx="10" cy="12" r="7" variants={pathVariants} />
            <motion.path d="M14 5.5A7 7 0 0 1 14 18.5" variants={pathVariants} />
            <motion.line x1="3" y1="21" x2="21" y2="21" variants={pathVariants} />
          </>
        );

      case "ore":
        return (
          <>
            <motion.polygon points="12,2 21,7 21,17 12,22 3,17 3,7" variants={pathVariants} />
            <motion.line x1="12" y1="2" x2="12" y2="22" variants={pathVariants} />
            <motion.line x1="3" y1="7" x2="21" y2="17" variants={pathVariants} />
            <motion.line x1="3" y1="17" x2="21" y2="7" variants={pathVariants} />
          </>
        );

      case "smelt":
        return (
          <>
            <motion.path d="M5 6h14l-2 11a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4L5 6z" variants={pathVariants} />
            <motion.path d="M7 10c2-1 4 1 6 0s3-1 4 0" variants={pathVariants} />
            <motion.path d="M10 2c0 2-1 2-1 3" variants={pathVariants} />
            <motion.path d="M14 2c0 2-1 2-1 3" variants={pathVariants} />
          </>
        );

      case "forge":
        return (
          <>
            <motion.path d="M4 10h16v3c0 2-2 3-5 3H9c-3 0-5-1-5-3v-3z" variants={pathVariants} />
            <motion.path d="M7 16l-3 5h16l-3-5" variants={pathVariants} />
            <motion.line x1="12" y1="3" x2="12" y2="7" variants={pathVariants} />
            <motion.line x1="7" y1="5" x2="9" y2="7" variants={pathVariants} />
            <motion.line x1="17" y1="5" x2="15" y2="7" variants={pathVariants} />
          </>
        );

      case "finish":
        return (
          <>
            <motion.rect x="3" y="3" width="18" height="18" rx="2" variants={pathVariants} />
            <motion.path d="M9 7h6M9 11h4M9 7v10" variants={pathVariants} />
            <motion.path d="M17 5l-2 2" variants={pathVariants} />
          </>
        );

      case "seal":
        return (
          <motion.polygon points="12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8" variants={pathVariants} />
        );

      case "flame":
        return (
          <>
            <motion.path d="M12 2c2 4 6 7 6 12a6 6 0 1 1-12 0c0-4 3-7 6-12z" variants={pathVariants} />
            <motion.path d="M12 10c1 2 3 3.5 3 6a3 3 0 1 1-6 0c0-2 1.5-3.5 3-6z" variants={pathVariants} />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#C9A24B"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`filter drop-shadow-[0_0_8px_rgba(201,162,75,0.3)] ${className}`}
    >
      {renderIconPaths()}
    </motion.svg>
  );
}
