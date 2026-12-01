# The Foundry Lane — "Forged for founders."

A premium, motion-rich, 3D digital experience engineered for **The Foundry Lane**, a personal branding agency for high-conviction founders.

## 🏛️ Visual & Brand Identity: "Quiet Authority"
- **Deep Midnight (`#0E1626`)**: 60% base tone representing executive gravitas.
- **Soft Ivory (`#F4EFE6`)**: 25% editorial contrast for "The Shift" and high-readability typography.
- **Burnished Gold (`#C9A24B`)**: 10% accents, CTAs, hairline borders, and 3D metal shaders.
- **Oxblood (`#7A1F2B`)**: 5% high-contrast focal points per screen.
- **Slate (`#5B6475`)**: Subtle technical metadata and captions.
- **Tactile Texture**: Private members' club film grain overlay, thin gold hairlines, and ambient forge glows.

---

## 🛠️ Stack & Libraries
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Scroll Choreography & Physics**: GSAP, ScrollTrigger, Lenis Smooth Scroll
- **UI Animation**: Framer Motion
- **Icons**: Custom line-drawn animated SVG paths with stroke-dashoffset reveals
- **Celebration Physics**: Canvas Confetti (custom molten gold & furnace ember sparks)
- **Direct Scheduling**: Cal.com inline embed & modal via `@calcom/embed-react`

---

## ⚡ Motion & 3D Choreography

1. **Furnace Split Preloader**:
   - Thin gold hairline draws across the screen.
   - Trapezoidal ingot silhouette fills with molten gold as a numeric counter runs 0 to 100.
   - Text status: *"Heating the forge..."*.
   - Screen splits left and right like furnace doors with a warm center seam flash to reveal the hero.
2. **Interactive 3D Molten Ingot Hero**:
   - Chamfered gold bar floating in 3D space with physically-based metal shader (metallic: 0.94, roughness: 0.22, clearcoat).
   - Upward-drifting ember particles with physics reset.
   - Dynamic 3D gold point light that follows the cursor coordinates.
   - Masked line typography reveals + rotating kinetic words (*"close deals"*, *"raise capital"*, *"attract talent"*, *"win trust"*).
   - Magnetic primary CTA with gold ripple on hover.
3. **The Pinned Forge Process (Signature Moment)**:
   - Scrubbed by scroll or interactive stage selectors through 4 distinct 3D states:
     - **01 ORE (Discover)**: Craggy dark raw mineral chunk with internal gold veins.
     - **02 SMELT (Position)**: Molten liquid gold boiling in a crucible with heat-haze shimmer.
     - **03 FORGE (Create)**: Heavy anvil, mould cast, and hammer strike with spark burst and camera tremor.
     - **04 FINISH (Distribute)**: Polished gold "F" monogram plaque with a sweeping specular light glint.
4. **"Gold Pour" Section Transitions**:
   - Liquid gold SVG contour wipe separating Deep Midnight and Soft Ivory sections.
5. **3D Perspective Tilt Cards**:
   - Cards track cursor coordinates with spring physics and an edge spotlight radial gradient.
6. **Stroke-Dashoffset Animated Icons**:
   - Geometric SVG icons reveal paths when scrolling into the viewport.
7. **Pulsing Offer Cards**:
   - Flagship (*"Most Chosen"*) tier features an ambient pulsing gold border.
8. **Molten Gold Fill CTA Button & Ember Burst**:
   - Liquid molten gold fills the button from bottom to top on hover.
   - Furnace ember spark burst fires upon booking confirmation or test preview trigger.
9. **Custom Gold Ring Cursor**:
   - Trailing spring physics with magnetic expansion over interactive targets. Disabled on touch devices and reduced motion.

---

## 📅 Cal.com Booking Configuration

The single source of truth for the Cal.com scheduling link is located in `src/config/site.ts`:

```ts
// src/config/site.ts
export const siteConfig = {
  booking: {
    calLink: "https://cal.com/YOUR-USERNAME/strategy-call", // Change to your Cal link
    calUsername: "YOUR-USERNAME",
    calNamespace: "strategy-call",
    duration: "30 minutes",
    reassurance: "30 minutes. No pitch. A clear direction for your brand.",
  },
  // ...
};
```

---

## 🚀 Running the Project

```bash
# Navigate to project directory
cd /Users/ahmedadnan/.gemini/antigravity/scratch/the-foundry-lane

# Development server (running on port 3044)
npm run dev -- -p 3044

# Production build
npm run build
npm start
```
