import type { NavConfig } from "@/types/site";

export const navConfig: NavConfig = {
  logo: {
    name: "Koelnr",
    href: "/",
  },
  items: [
    { label: "Ventures", href: "/ventures" },
    { label: "How We Build", href: "/#process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    label: "Partner With Us",
    href: "/contact",
  },
};
