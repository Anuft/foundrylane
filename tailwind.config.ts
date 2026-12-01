import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#0E1626",
          dark: "#070C15",
          surface: "#121C30",
          elevated: "#18243C",
          border: "#1F2D48",
        },
        ivory: {
          DEFAULT: "#F4EFE6",
          dark: "#E8E0D2",
          muted: "#DDD5C7",
          subtle: "#C8BEAE",
        },
        gold: {
          DEFAULT: "#C9A24B",
          light: "#E2C372",
          bright: "#F0D28B",
          dark: "#997528",
          muted: "#8C6E2E",
        },
        oxblood: {
          DEFAULT: "#7A1F2B",
          deep: "#54131C",
          glow: "#9E2A38",
        },
        slate: {
          caption: "#5B6475",
          light: "#7B869C",
          dark: "#3B4250",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        heading: ["var(--font-heading)", "Fraunces", "serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F0D28B 0%, #C9A24B 50%, #997528 100%)",
        "gold-shimmer": "linear-gradient(90deg, transparent, rgba(201,162,75,0.4), transparent)",
        "forge-glow": "radial-gradient(circle at center, rgba(201,162,75,0.18) 0%, rgba(122,31,43,0.12) 40%, transparent 75%)",
        "oxblood-vignette": "radial-gradient(circle at 50% 50%, rgba(122,31,43,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        "gold-sm": "0 0 15px rgba(201, 162, 75, 0.15)",
        "gold-md": "0 0 30px rgba(201, 162, 75, 0.25)",
        "gold-lg": "0 0 50px rgba(201, 162, 75, 0.35)",
        "oxblood-sm": "0 0 20px rgba(122, 31, 43, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
