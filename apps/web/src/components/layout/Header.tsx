"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { siteConfig } from "@/config/site";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="flex min-h-[68px] items-stretch border-b pl-page max-sm:flex-wrap">
      <Logo className="mr-auto py-4 pr-[26px]" />
      <nav aria-label="Main" className="flex max-sm:-ml-4 max-sm:w-[calc(100%+16px)] max-sm:border-t">
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname.startsWith(item.href) ? "page" : undefined}
            className="flex items-center border-l px-[22px] font-medium lowercase -outline-offset-4 hover:bg-cell aria-[current=page]:bg-cell aria-[current=page]:underline aria-[current=page]:underline-offset-4 max-[900px]:px-3.5 max-sm:min-h-[46px] max-sm:flex-1 max-sm:justify-center max-sm:px-1.5 max-sm:first:border-l-0"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
