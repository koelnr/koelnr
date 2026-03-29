import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/lib/button-variants";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import { cn } from "@/lib/utils";
import type { HeroConfig } from "@/types/site";

interface HeroSectionProps {
  config: HeroConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.424 0.199 265.638 / 0.25), transparent 70%)",
        }}
      />

      {/* Subtle grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <GSAPReveal delay={0}>
          {config.badge && (
            <div className="mb-6 flex justify-center">
              <Badge
                variant="secondary"
                className="bg-white/[0.07] text-muted-foreground border border-white/[0.1] px-4 py-1.5 text-xs font-medium tracking-widest uppercase"
              >
                {config.badge}
              </Badge>
            </div>
          )}
        </GSAPReveal>

        <GSAPReveal delay={0.1}>
          <h1 className="text-foreground text-5xl font-bold tracking-tight whitespace-pre-line sm:text-6xl lg:text-8xl xl:text-[96px] leading-[1.05]">
            {config.headline}
          </h1>
        </GSAPReveal>

        <GSAPReveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground text-lg leading-relaxed sm:text-xl">
            {config.subheadline}
          </p>
        </GSAPReveal>

        <GSAPReveal delay={0.3}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={config.ctas.primary.href}
              className={cn(buttonVariants({ size: "lg" }), "min-w-[160px]")}
            >
              {config.ctas.primary.label}
            </Link>
            <Link
              href={config.ctas.secondary.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "min-w-[160px] text-muted-foreground hover:text-foreground",
              )}
            >
              {config.ctas.secondary.label}
            </Link>
          </div>
        </GSAPReveal>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--background))",
        }}
      />
    </section>
  );
}
