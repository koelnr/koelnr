import Link from "next/link";
import { buttonVariants } from "@/lib/button-variants";
import { Container } from "@/components/shared/Container";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import { cn } from "@/lib/utils";
import type { CTAStripConfig } from "@/types/site";

interface CTASectionProps {
  config: CTAStripConfig;
}

export function CTASection({ config }: CTASectionProps) {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, oklch(0.424 0.199 265.638 / 0.18), transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <GSAPReveal>
            <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-4">
              {config.eyebrow}
            </p>
            <h2 className="text-foreground text-3xl font-bold tracking-tight lg:text-5xl mb-6">
              {config.heading}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              {config.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={config.ctas.primary.href}
                className={cn(buttonVariants({ size: "lg" }), "min-w-[160px]")}
              >
                {config.ctas.primary.label}
              </Link>
              <Link
                href={config.ctas.secondary.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "min-w-[160px]",
                )}
              >
                {config.ctas.secondary.label}
              </Link>
            </div>
          </GSAPReveal>
        </div>
      </Container>
    </section>
  );
}
