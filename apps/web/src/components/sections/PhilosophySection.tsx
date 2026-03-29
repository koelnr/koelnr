import { Container } from "@/components/shared/Container";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import type { PhilosophyConfig } from "@/types/site";

interface PhilosophySectionProps {
  config: PhilosophyConfig;
}

export function PhilosophySection({ config }: PhilosophySectionProps) {
  return (
    <section className="py-24 lg:py-32 bg-card/20 border-y border-white/[0.06]">
      <Container>
        <div className="max-w-4xl mx-auto">
          <GSAPReveal>
            <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-8">
              {config.eyebrow}
            </p>
          </GSAPReveal>

          <GSAPReveal delay={0.1}>
            <blockquote className="text-foreground text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl lg:text-4xl mb-12 border-l-2 border-primary/50 pl-8">
              &ldquo;{config.credo}&rdquo;
            </blockquote>
          </GSAPReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pl-0 md:pl-8">
            {config.paragraphs.map((para, i) => (
              <GSAPReveal key={i} delay={i * 0.1 + 0.15}>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {para}
                </p>
              </GSAPReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
