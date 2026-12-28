import { cn } from "@/lib/utils";

// Class names only, so server and client components can both use it on a <Link>, <a> or <button>.
// Put the arrow in <i aria-hidden="true">: it nudges on hover.

const arrow =
  "[&_i]:not-italic [&_i]:transition-transform [&_i]:duration-300 [&:hover:not(:disabled)_i]:translate-x-[3px] [&:hover:not(:disabled)_i]:-translate-y-[3px]";

const filled =
  "inline-flex min-h-[52px] items-center justify-between gap-7 whitespace-nowrap border border-ink px-5 font-medium transition-colors active:translate-y-px disabled:opacity-35";

const variants = {
  solid: cn(filled, "bg-ink text-cell"),
  outline: cn(filled, "text-ink hover:bg-ink hover:text-cell"),
  square:
    "grid size-12 place-items-center border border-ink text-xl transition-colors disabled:cursor-default disabled:opacity-35 [&:hover:not(:disabled)]:bg-ink [&:hover:not(:disabled)]:text-cell",
  link: "inline-block py-2.5 font-medium underline underline-offset-4",
};

export function buttonVariants({
  variant = "solid",
  className,
}: { variant?: keyof typeof variants; className?: string } = {}) {
  return cn(arrow, variants[variant], className);
}
