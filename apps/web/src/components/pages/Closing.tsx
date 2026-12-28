import Link from "next/link";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";
import { siteConfig } from "@/config/site";

export function Closing() {
  return (
    <Sheet className="grid md:grid-cols-[3fr_2fr]">
      <h2 className={`${cell} max-w-[11em]`}>{home.closing.title}</h2>
      <div className={`${cell} flex flex-col items-start justify-end gap-6 border-t md:border-l md:border-t-0`}>
        <p className="max-w-[42ch] text-lg leading-normal">{home.closing.text}</p>
        <Link href={siteConfig.cta.href} className={buttonVariants()}>
          {siteConfig.cta.label} <i aria-hidden="true">↗</i>
        </Link>
      </div>
    </Sheet>
  );
}
