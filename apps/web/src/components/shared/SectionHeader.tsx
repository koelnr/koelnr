import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-primary text-xs font-semibold tracking-widest uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-foreground text-3xl font-bold tracking-tight whitespace-pre-line lg:text-5xl",
        )}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className={cn(
            "text-muted-foreground text-base leading-relaxed lg:text-lg",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
