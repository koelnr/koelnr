import { cn } from "@/lib/utils";

// One ruled block of the page: thin outline, square corners, divided inside by its children.
export function Sheet({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      className={cn("mx-page my-[clamp(16px,3vw,40px)] border bg-cell", className)}
      {...props}
    />
  );
}

/** Padding shared by the cells of a sheet. */
export const cell = "p-[clamp(20px,3.4vw,44px)]";
