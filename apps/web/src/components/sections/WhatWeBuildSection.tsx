import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import type { WhatWeBuildConfig } from "@/types/site";

interface WhatWeBuildSectionProps {
  config: WhatWeBuildConfig;
}

export function WhatWeBuildSection({ config }: WhatWeBuildSectionProps) {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <GSAPReveal>
          <SectionHeader
            eyebrow={config.eyebrow}
            heading={config.heading}
            subheading={config.subheading}
            className="mb-16"
          />
        </GSAPReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {config.categories.map((category, i) => (
            <GSAPReveal key={category.title} delay={i * 0.1}>
              <Card className="group relative h-full bg-card border-white/[0.07] hover:border-primary/30 transition-all duration-500 hover:bg-card/80 overflow-hidden">
                {/* Hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 40% at 50% 0%, oklch(0.424 0.199 265.638 / 0.08), transparent)",
                  }}
                />
                <CardContent className="relative p-8 flex flex-col gap-5 h-full">
                  <div>
                    <h3 className="text-foreground text-xl font-semibold tracking-tight mb-3">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/[0.06]">
                    {category.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-white/[0.05] text-muted-foreground border-white/[0.08] text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </GSAPReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
