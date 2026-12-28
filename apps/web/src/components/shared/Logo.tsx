import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-baseline gap-[9px]", className)}>
      <b className="text-[28px] font-bold leading-tight tracking-[-0.045em]">{siteConfig.name}</b>
      <span className="whitespace-nowrap text-sm text-quiet">by {siteConfig.owner}</span>
    </Link>
  );
}
