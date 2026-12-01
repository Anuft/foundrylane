"use client";

interface GoldPourTransitionProps {
  direction?: "dark-to-light" | "light-to-dark";
}

export default function GoldPourTransition({ direction = "dark-to-light" }: GoldPourTransitionProps) {
  const isDarkToLight = direction === "dark-to-light";

  return (
    <div className="relative w-full overflow-hidden leading-none z-20 select-none pointer-events-none -my-1">
      {/* Molten Gold Accent Hairline Stream */}
      <div className="relative w-full h-8 sm:h-12">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Molten Liquid Gold Gradient */}
            <linearGradient id="goldPourGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7A1F2B" stopOpacity="0.8" />
              <stop offset="25%" stopColor="#C9A24B" />
              <stop offset="50%" stopColor="#FFF2D6" />
              <stop offset="75%" stopColor="#C9A24B" />
              <stop offset="100%" stopColor="#7A1F2B" stopOpacity="0.8" />
            </linearGradient>

            <filter id="goldGlow" x="-10%" y="-10%" width="120%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#C9A24B" floodOpacity="0.5" />
            </filter>
          </defs>

          {/* Undulating Molten Pour Path */}
          <path
            d={
              isDarkToLight
                ? "M0,0 C320,80 500,20 720,65 C940,110 1180,40 1440,85 L1440,120 L0,120 Z"
                : "M0,120 C320,40 500,100 720,55 C940,10 1180,80 1440,35 L1440,0 L0,0 Z"
            }
            fill={isDarkToLight ? "#F4EFE6" : "#0E1626"}
          />

          {/* Molten Edge Contour with Gold Glow */}
          <path
            d={
              isDarkToLight
                ? "M0,0 C320,80 500,20 720,65 C940,110 1180,40 1440,85"
                : "M0,120 C320,40 500,100 720,55 C940,10 1180,80 1440,35"
            }
            stroke="url(#goldPourGrad)"
            strokeWidth="3.5"
            fill="none"
            filter="url(#goldGlow)"
          />
        </svg>
      </div>
    </div>
  );
}
