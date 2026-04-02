import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import { cn } from "@/lib/utils";
import type { VenturesConfig, VentureStatus } from "@/types/site";

interface VenturesSectionProps {
  config: VenturesConfig;
}

const statusStyles: Record<VentureStatus, string> = {
  live: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  building: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  stealth: "bg-white/[0.05] text-muted-foreground border-white/[0.08]",
};

const statusLabels: Record<VentureStatus, string> = {
  live: "Live",
  building: "Building",
  stealth: "Stealth",
};

export function VenturesSection({ config }: VenturesSectionProps) {
  const featured = config.ventures.find((v) => v.featured);
  const rest = config.ventures.filter((v) => !v.featured);

  return (
    <section className="py-24 lg:py-32 bg-card/20">
      <Container>
        <GSAPReveal>
          <SectionHeader
            eyebrow={config.eyebrow}
            heading={config.heading}
            subheading={config.subheading}
            className="mb-16"
          />
        </GSAPReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 lg:gap-6">
          {/* Featured venture */}
          {featured && (
            <GSAPReveal>
              <Card
                className={cn(
                  "group relative h-full bg-card border-white/[0.07] overflow-hidden",
                  featured.href &&
                    "hover:border-primary/30 cursor-pointer transition-all duration-500",
                )}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.424 0.199 265.638 / 0.07), transparent)",
                  }}
                />
                <CardContent className="relative p-10 flex flex-col gap-6 h-full min-h-85">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase mb-2">
                        {featured.category}
                      </p>
                      <h3 className="text-foreground text-3xl font-bold tracking-tight">
                        {featured.name}
                      </h3>
                    </div>
                    <Badge
                      className={cn(
                        "shrink-0 border text-xs font-medium",
                        statusStyles[featured.status],
                      )}
                    >
                      {statusLabels[featured.status]}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {featured.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/6">
                    {featured.year && (
                      <span className="text-muted-foreground text-xs">
                        Est. {featured.year}
                      </span>
                    )}
                    {featured.href && (
                      <Link
                        href={featured.href}
                        className="text-primary text-sm font-medium hover:underline"
                      >
                        View venture →
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            </GSAPReveal>
          )}

          {/* Smaller ventures */}
          <div className="flex flex-col gap-4 lg:gap-6">
            {rest.map((venture, i) => (
              <GSAPReveal key={venture.name} delay={i * 0.1 + 0.1}>
                <Card
                  className={cn(
                    "group relative bg-card border-white/[0.07] overflow-hidden",
                    venture.href &&
                      "hover:border-primary/30 cursor-pointer transition-all duration-500",
                  )}
                >
                  <CardContent className="relative p-8 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase mb-1.5">
                          {venture.category}
                        </p>
                        <h3 className="text-foreground text-xl font-semibold tracking-tight">
                          {venture.name}
                        </h3>
                      </div>
                      <Badge
                        className={cn(
                          "shrink-0 border text-xs font-medium",
                          statusStyles[venture.status],
                        )}
                      >
                        {statusLabels[venture.status]}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {venture.description}
                    </p>
                    {venture.href && (
                      <Link
                        href={venture.href}
                        className="text-primary text-sm font-medium hover:underline self-start"
                      >
                        View venture →
                      </Link>
                    )}
                  </CardContent>
                </Card>
              </GSAPReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
