import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import type { ProcessConfig } from "@/types/site";

interface ProcessSectionProps {
  config: ProcessConfig;
}

export function ProcessSection({ config }: ProcessSectionProps) {
  return (
    <section id="process" className="py-24 lg:py-32">
      <Container>
        <GSAPReveal>
          <SectionHeader
            eyebrow={config.eyebrow}
            heading={config.heading}
            subheading={config.subheading}
            className="mb-20"
          />
        </GSAPReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {config.steps.map((step, i) => (
            <GSAPReveal key={step.step} delay={i * 0.08}>
              <div className="flex flex-col gap-4">
                <span
                  className="text-6xl font-bold tracking-tighter leading-none select-none"
                  style={{ color: "oklch(1 0 0 / 0.07)" }}
                >
                  {String(step.step).padStart(2, "0")}
                </span>
                <div className="h-px w-10 bg-primary/50" />
                <h3 className="text-foreground text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </GSAPReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
