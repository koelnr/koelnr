import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhatWeBuildSection } from "@/components/sections/WhatWeBuildSection";
import { VenturesSection } from "@/components/sections/VenturesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { CTASection } from "@/components/sections/CTASection";

import { navConfig } from "@/config/navigation";
import { socialsConfig } from "@/config/socials";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import {
  heroConfig,
  trustStripConfig,
  whatWeBuildConfig,
  venturesConfig,
  processConfig,
  philosophyConfig,
  ctaStripConfig,
  footerConfig,
} from "@/config/homepage";

export default function HomePage() {
  return (
    <>
      <Navbar config={navConfig} />
      <main>
        <HeroSection config={heroConfig} />
        <TrustStrip config={trustStripConfig} />
        <WhatWeBuildSection config={whatWeBuildConfig} />
        <VenturesSection config={venturesConfig} />
        <ProcessSection config={processConfig} />
        <PhilosophySection config={philosophyConfig} />
        <CTASection config={ctaStripConfig} />
      </main>
      <Footer
        config={footerConfig}
        socials={socialsConfig}
        contact={contactConfig}
        brandName={siteConfig.name}
      />
    </>
  );
}
