// ─── Primitives ──────────────────────────────────────────────────────────────

export interface CTA {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

// ─── Site ─────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage?: string;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavConfig {
  logo: {
    name: string;
    href: string;
  };
  items: NavItem[];
  cta: CTA;
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export interface HeroConfig {
  badge?: string;
  headline: string;
  subheadline: string;
  ctas: {
    primary: CTA;
    secondary: CTA;
  };
}

// ─── Trust Strip ──────────────────────────────────────────────────────────────

export interface TrustItem {
  stat: string;
  label: string;
}

export interface TrustStripConfig {
  items: TrustItem[];
}

// ─── What We Build ────────────────────────────────────────────────────────────

export interface CategoryCard {
  title: string;
  description: string;
  tags: string[];
}

export interface WhatWeBuildConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
  categories: CategoryCard[];
}

// ─── Ventures ─────────────────────────────────────────────────────────────────

export type VentureStatus = "live" | "building" | "stealth";

export interface Venture {
  name: string;
  category: string;
  description: string;
  status: VentureStatus;
  year?: string;
  href?: string;
  featured?: boolean;
}

export interface VenturesConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
  ventures: Venture[];
}

// ─── Process ──────────────────────────────────────────────────────────────────

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ProcessConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
  steps: ProcessStep[];
}

// ─── Philosophy ───────────────────────────────────────────────────────────────

export interface PhilosophyConfig {
  eyebrow: string;
  heading: string;
  credo: string;
  paragraphs: string[];
}

// ─── CTA Strip ────────────────────────────────────────────────────────────────

export interface CTAStripConfig {
  eyebrow: string;
  heading: string;
  description: string;
  ctas: {
    primary: CTA;
    secondary: CTA;
  };
}

// ─── Footer ───────────────────────────────────────────────────────────────────

export interface FooterLinkGroup {
  title: string;
  links: NavItem[];
}

export interface FooterConfig {
  tagline: string;
  groups: FooterLinkGroup[];
  legal: string;
}

// ─── Socials ──────────────────────────────────────────────────────────────────

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
}

// ─── Contact ──────────────────────────────────────────────────────────────────

export interface ContactConfig {
  email: string;
  location: string;
  formEndpoint?: string;
}
