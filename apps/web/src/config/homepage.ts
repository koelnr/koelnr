import type {
  HeroConfig,
  TrustStripConfig,
  WhatWeBuildConfig,
  VenturesConfig,
  ProcessConfig,
  PhilosophyConfig,
  CTAStripConfig,
  FooterConfig,
} from "@/types/site";

export const heroConfig: HeroConfig = {
  badge: "Venture Studio",
  headline: "We build businesses\nthat people actually need.",
  subheadline:
    "Koelnr conceives, builds, and scales ventures across consumer products, local services, and service platforms — from zero to operational.",
  ctas: {
    primary: { label: "See Our Ventures", href: "/ventures" },
    secondary: { label: "How We Build", href: "/#process" },
  },
};

export const trustStripConfig: TrustStripConfig = {
  items: [
    { stat: "3+", label: "Active ventures" },
    { stat: "2", label: "Cities operating" },
    { stat: "100%", label: "Founder-led" },
    { stat: "0→1", label: "Our operating model" },
  ],
};

export const whatWeBuildConfig: WhatWeBuildConfig = {
  eyebrow: "What We Build",
  heading: "Three types of business.\nOne operating model.",
  subheading:
    "We focus on categories where execution quality and proximity to the customer are competitive advantages.",
  categories: [
    {
      title: "Consumer Apps",
      description:
        "Digital products built around real human behavior — relationships, discovery, daily rituals. We validate fast and ship faster.",
      tags: ["Mobile", "B2C", "Marketplace"],
    },
    {
      title: "Local Services",
      description:
        "Boots-on-the-ground businesses in high-frequency service categories. We bring brand discipline to industries that usually lack it.",
      tags: ["Operations", "Physical", "On-Demand"],
    },
    {
      title: "Service Platforms",
      description:
        "Software-enabled service products that blend digital convenience with real-world delivery. The best of both worlds.",
      tags: ["SaaS-Enabled", "Hybrid", "Scalable"],
    },
  ],
};

export const venturesConfig: VenturesConfig = {
  eyebrow: "Portfolio",
  heading: "Our ventures.",
  subheading:
    "Each company is built with the same foundation: operational rigor, strong brand, and relentless focus on the customer.",
  ventures: [
    {
      name: "Orbit",
      category: "Consumer App",
      description:
        "A dating app built for people who are serious about meeting someone — not just swiping. Orbit uses intent signals to surface genuinely compatible matches.",
      status: "building",
      year: "2024",
      featured: true,
    },
    {
      name: "SparkWash",
      category: "Local Service",
      description:
        "A premium mobile car wash brand operating door-to-door across residential and commercial neighborhoods. Consistent quality, zero hassle.",
      status: "live",
      year: "2023",
      href: "#",
    },
    {
      name: "Project Ash",
      category: "Service Platform",
      description:
        "A service platform in stealth — combining on-demand delivery with a subscription model for a recurring household need.",
      status: "stealth",
    },
  ],
};

export const processConfig: ProcessConfig = {
  eyebrow: "How We Build",
  heading: "From insight to operation.",
  subheading:
    "We don't outsource strategy or execution. Every venture runs through the same disciplined build process.",
  steps: [
    {
      step: 1,
      title: "Spot the gap",
      description:
        "We identify categories with structural inefficiency, underserved demand, or incumbents coasting on inertia.",
    },
    {
      step: 2,
      title: "Validate before building",
      description:
        "Manual tests, concierge models, and real customer conversations before a single line of permanent code.",
    },
    {
      step: 3,
      title: "Build with intention",
      description:
        "Small, focused teams. No feature bloat. We ship the version that solves the core problem — nothing more.",
    },
    {
      step: 4,
      title: "Operate the business",
      description:
        "We run the ventures ourselves, which means we understand unit economics, customer feedback, and what actually breaks.",
    },
    {
      step: 5,
      title: "Scale what works",
      description:
        "Once a venture achieves repeatable economics, we invest in growth infrastructure — hiring, brand, and expansion.",
    },
  ],
};

export const philosophyConfig: PhilosophyConfig = {
  eyebrow: "Our Philosophy",
  heading: "Build what lasts.",
  credo:
    "Great businesses aren't built by moving fast and breaking things. They're built by moving deliberately and respecting the customer.",
  paragraphs: [
    "We started Koelnr because we believe most venture studios optimize for fundraising rounds and exit multiples — not for building companies that genuinely improve everyday life. We optimize for different things.",
    "Every venture we build has to pass a simple test: does this make someone's day meaningfully better? Not marginally better. Not 'good enough.' Meaningfully better.",
    "We don't take shortcuts on brand, product quality, or team culture. Those are the things that compound over time. The metrics that look bad in the short term are often the ones that matter most in the long run.",
  ],
};

export const ctaStripConfig: CTAStripConfig = {
  eyebrow: "Get In Touch",
  heading: "Build something real with us.",
  description:
    "We're looking for operators, collaborators, and investors who share our conviction that execution quality is the only durable edge.",
  ctas: {
    primary: { label: "Contact Us", href: "/contact" },
    secondary: { label: "View Ventures", href: "/ventures" },
  },
};

export const footerConfig: FooterConfig = {
  tagline: "Building the essential businesses of tomorrow.",
  groups: [
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Ventures", href: "/ventures" },
        { label: "How We Build", href: "/#process" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Ventures",
      links: [
        { label: "Orbit", href: "#" },
        { label: "SparkWash", href: "#" },
        { label: "Project Ash", href: "#" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "X (Twitter)", href: "https://twitter.com/koelnr", external: true },
        { label: "LinkedIn", href: "https://linkedin.com/company/koelnr", external: true },
        { label: "Instagram", href: "https://instagram.com/koelnr", external: true },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} Koelnr. All rights reserved.`,
};
