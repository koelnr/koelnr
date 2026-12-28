import { cn } from "@/lib/utils";

// The opening of an inner page. It rises into place once; reduced motion turns that off (globals.css).
export function PageIntro({
  title,
  lede,
  className,
  children,
}: {
  title: string;
  lede?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "p-[clamp(20px,3.4vw,44px)] transition-[opacity,translate] duration-500 starting:translate-y-2 starting:opacity-0",
        className,
      )}
    >
      <h1 className="max-w-[13em] break-words text-[clamp(38px,6.4vw,84px)]">{title}</h1>
      {lede && <p className="mt-6 max-w-[58ch] text-lg leading-normal">{lede}</p>}
      {children}
    </div>
  );
}
