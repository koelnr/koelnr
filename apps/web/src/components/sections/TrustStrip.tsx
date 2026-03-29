import { Separator } from "@/components/ui/separator";
import { GSAPReveal } from "@/components/shared/GSAPReveal";
import type { TrustStripConfig } from "@/types/site";

interface TrustStripProps {
  config: TrustStripConfig;
}

export function TrustStrip({ config }: TrustStripProps) {
  return (
    <section className="border-y border-white/[0.06] bg-card/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GSAPReveal>
          <div className="flex flex-col sm:flex-row items-center divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
            {config.items.map((item) => (
              <div
                key={item.label}
                className="flex-1 flex flex-col items-center justify-center py-8 px-6 text-center gap-1"
              >
                <span className="text-foreground text-3xl font-bold tracking-tight">
                  {item.stat}
                </span>
                <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </GSAPReveal>
      </div>
    </section>
  );
}
