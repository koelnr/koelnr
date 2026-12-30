import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HashLink } from "@/components/shared/HashLink";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};

// Marks a script that failed to load, for the placeholder heights in home.module.css. Inline and first in <head>, so
// that it is listening before any chunk can fail.
const onScriptError = `addEventListener("error",function(e){e.target.tagName==="SCRIPT"&&document.documentElement.setAttribute("data-failed","")},true)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: onScriptError }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <HashLink
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:border focus:bg-cell focus:px-4 focus:py-3 focus:font-medium"
        >
          Skip to content
        </HashLink>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
