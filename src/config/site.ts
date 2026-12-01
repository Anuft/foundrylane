export interface NavItem {
  label: string;
  href: string;
}

export interface ProcessStage {
  id: string;
  stepNumber: string;
  stageName: string;
  actionWord: string;
  description: string;
  deliverable: string;
  visualCue: "ore" | "smelt" | "forge" | "finish";
}

export interface OfferTier {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  description: string;
  deliverables: string[];
  ctaText: string;
  isPopular?: boolean;
}

export interface MetricItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorTitle: string;
  companyCategory: string;
  metricBadge: string;
}

export const siteConfig = {
  name: "The Foundry Lane",
  tagline: "Forged for founders.",
  description:
    "The Foundry Lane turns founders into magnetic personal brands, so clients, investors and talent come to you already convinced.",

  // Single source of truth for the Cal.com booking link & direct email
  booking: {
    calLink: "https://cal.com/YOUR-USERNAME/strategy-call",
    contactEmail: "ahmdadnanbedira@gmail.com",
    duration: "30 minutes",
    reassurance: "30 minutes. No pitch. A clear direction for your brand.",
  },

  navigation: [
    { label: "The Foundry Lane", href: "#hero" },
    { label: "Process", href: "#process" },
    { label: "Offers", href: "#offers" },
    { label: "FAQ", href: "#faq" },
  ] as NavItem[],

  hero: {
    eyebrow: "PERSONAL BRANDING FOR FOUNDERS",
    rotatingWords: [
      "close deals",
      "raise capital",
      "attract talent",
      "win trust",
    ],
    subhead:
      "The Foundry Lane turns founders into magnetic personal brands, so clients, investors and talent come to you already convinced.",
    primaryCta: "Book Your Brand Strategy Call",
    underCta: "30 minutes. No pitch. A clear direction for your brand.",
    secondaryCta: "Watch the forge",
    trustStrip: "Trusted by founders building what's next",
    partners: [
      "AURELIUS ROBOTICS",
      "KINETIC VENTURES",
      "VALENCE APPLIED AI",
      "OCTAVE SEMICONDUCTOR",
      "VERIDIAN BIO",
      "CRESTLINE DEFENSE",
    ],
  },

  problem: {
    headline: "Your company is building. Your name isn't.",
    body: "Investors Google you before the meeting. Candidates check you before the offer. Customers scroll your profile before they buy. If what they find is silence, or noise, you're paying a tax on every deal.",
    cards: [
      {
        title: "The Invisible Founder",
        description:
          "Great product, unknown builder. Deals take longer than they should.",
      },
      {
        title: "The Inconsistent Founder",
        description:
          "Posting without a point of view. Lots of activity, little authority.",
      },
      {
        title: "The Overshadowed Founder",
        description:
          "Weaker competitors with louder voices keep winning the room.",
      },
    ],
  },

  shift: {
    headline:
      "The most valuable asset you own is the one you haven't built yet.",
    body: "Companies are trusted slowly. Founders are trusted fast. A strong personal brand shortens sales cycles, lowers hiring costs, and turns fundraising from a chase into a conversation.",
    pillars: [
      {
        label: "Sales Velocity",
        detail: "Buyers arrive pre-convinced; deals close on conviction.",
      },
      {
        label: "Hiring Gravity",
        detail: "Senior talent reaches out to build alongside you.",
      },
      {
        label: "Capital Leverage",
        detail: "Fundraising shifts from a cold chase to a warm conversation.",
      },
    ],
  },

  process: {
    headline: "Four stages. One unmistakable founder.",
    stages: [
      {
        id: "ore",
        stepNumber: "01",
        stageName: "ORE",
        actionWord: "Discover",
        description:
          "We dig for what's real: your story, your edge, the conviction that sets you apart.",
        deliverable: "Deep-dive extraction & contrarian thesis audit",
        visualCue: "ore",
      },
      {
        id: "smelt",
        stepNumber: "02",
        stageName: "SMELT",
        actionWord: "Position",
        description:
          "We burn off the generic and distil one sharp, ownable positioning.",
        deliverable: "Category-of-one positioning & narrative pillars",
        visualCue: "smelt",
      },
      {
        id: "forge",
        stepNumber: "03",
        stageName: "FORGE",
        actionWord: "Create",
        description:
          "Narrative, content, visuals and a signature point of view, shaped by hand in your voice.",
        deliverable: "Hand-crafted essays, voice cadence & visual identity",
        visualCue: "forge",
      },
      {
        id: "finish",
        stepNumber: "04",
        stageName: "FINISH",
        actionWord: "Distribute",
        description:
          "We place it where your buyers, investors and talent already look. Consistently.",
        deliverable: "Targeted weekly distribution across key channels",
        visualCue: "finish",
      },
    ] as ProcessStage[],
  },

  proof: {
    headline: "Brands that carry weight.",
    metrics: [
      {
        id: "metric-1",
        value: 310,
        prefix: "+",
        suffix: "%",
        label: "Inbound Deal Velocity",
        caption: "PLACEHOLDER — Measured across active client pipelines",
      },
      {
        id: "metric-2",
        value: 14,
        prefix: "",
        suffix: " Days",
        label: "Partner Meeting Latency",
        caption: "PLACEHOLDER — Faster warm investor introductions",
      },
      {
        id: "metric-3",
        value: 4.8,
        prefix: "",
        suffix: "x",
        label: "Executive Talent Acceptance",
        caption: "PLACEHOLDER — Inbound senior candidate conversion",
      },
    ] as MetricItem[],
    testimonials: [
      {
        id: "testimonial-1",
        quote:
          "Before our Series B, partners were quoting my essays back to me on the first call. The narrative did the heavy lifting.",
        authorTitle: "Placeholder Founder, AI Infrastructure",
        companyCategory: "Series B Enterprise AI",
        metricBadge: "Placeholder • $28M Round",
      },
      {
        id: "testimonial-2",
        quote:
          "I used to think founder branding was vanity. Three of our largest enterprise contracts started from inbound DMs.",
        authorTitle: "Placeholder CEO, Commercial Robotics",
        companyCategory: "Industrial Automation",
        metricBadge: "Placeholder • Inbound ACV",
      },
      {
        id: "testimonial-3",
        quote:
          "We beat Big Tech offers for principal researchers because candidates felt aligned with our conviction before interviewing.",
        authorTitle: "Placeholder Co-Founder, Frontier Bio",
        companyCategory: "Seed Biotech",
        metricBadge: "Placeholder • 3 Key Hires",
      },
    ] as TestimonialItem[],
  },

  offers: {
    headline: "Choose how deep we go.",
    tiers: [
      {
        id: "foundations",
        name: "Foundations",
        tagline: "Your brand, built right.",
        description: "Positioning, narrative, profile rebuild, content system.",
        deliverables: [
          "Positioning manifesto & narrative architecture",
          "LinkedIn & X executive profile rebuild",
          "90-day repeatable content playbook",
        ],
        ctaText: "Book a call to find your fit",
        isPopular: false,
      },
      {
        id: "flagship",
        name: "Flagship",
        badge: "Most Chosen",
        tagline: "Your brand, in motion.",
        description:
          "Everything in Foundations plus a monthly content engine and thought-leadership.",
        deliverables: [
          "Full Foundations positioning & visual system",
          "Monthly 45-min voice extraction, zero prep",
          "Done-for-you essays & active distribution",
        ],
        ctaText: "Book a call to find your fit",
        isPopular: true,
      },
      {
        id: "legacy",
        name: "Legacy",
        tagline: "Your brand, at scale.",
        description:
          "Done-with-you authority: press, podcasts, speaking, newsletter.",
        deliverables: [
          "Everything in Flagship with priority counsel",
          "Tier-1 podcast, press & keynote placement",
          "Executive newsletter growth engine",
        ],
        ctaText: "Book a call to find your fit",
        isPopular: false,
      },
    ] as OfferTier[],
  },

  whoItsFor: {
    headline: "Built for builders with conviction.",
    fitList: [
      "Seed to Series C founders who need outsized investor and buyer gravity",
      "Bootstrapped CEOs winning enterprise deals without cold outbound armies",
      "Operators with real opinions tired of generic corporate PR",
    ],
    notForList: [
      "Vanity metric chasers looking for viral gimmicks or AI spam",
      "Founders unwilling to spend 45 minutes a month sharing real insights",
      "Anyone wanting to sound safe and identical to competitors",
    ],
  },

  faq: [
    {
      q: "How much of my time does this take?",
      a: "45 minutes a month. We run one focused extraction interview and turn your spoken convictions into finished writing you approve in five minutes.",
    },
    {
      q: "Will it actually sound like me?",
      a: "Yes. No templates or generic AI. During the Ore stage we map your cadence, metaphors, and contrarian thesis so every piece reads in your natural voice.",
    },
    {
      q: "What if we are still in stealth?",
      a: "Stealth is the ideal window to build authority around your problem space and founder pedigree without revealing confidential IP or roadmap details.",
    },
    {
      q: "What happens on the strategy call?",
      a: "It is a 30-minute diagnostic with a founding partner. We audit your current footprint and map three sharp narrative angles you can own immediately—with zero pitch.",
    },
  ],
};
