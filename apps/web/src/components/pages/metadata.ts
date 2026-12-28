import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Title, description, canonical address and a complete openGraph (a page's replaces the shared one). */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      title,
      description,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.title }],
    },
  };
}
