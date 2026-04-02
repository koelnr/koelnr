"use client";

import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { NavConfig } from "@/types/site";

interface NavbarProps {
  config: NavConfig;
}

export function Navbar({ config }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/6 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href={config.logo.href}
          className="text-foreground text-lg font-bold tracking-tight hover:opacity-80 transition-opacity"
        >
          {config.logo.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {config.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href={config.cta.href}
            className={cn(buttonVariants({ size: "sm" }))}
          >
            {config.cta.label}
          </Link>
        </div>

        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <button
                className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Open menu"
              />
            }
          >
            <HugeiconsIcon icon={Menu01Icon} size={22} strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-72 bg-background border-l border-white/6"
            showCloseButton={false}
          >
            <div className="flex flex-col h-full pt-6 px-6">
              <div className="flex items-center justify-between mb-8">
                <Link
                  href={config.logo.href}
                  className="text-foreground text-lg font-bold tracking-tight"
                  onClick={() => setOpen(false)}
                >
                  {config.logo.name}
                </Link>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <HugeiconsIcon
                    icon={Cancel01Icon}
                    size={18}
                    strokeWidth={1.5}
                  />
                </Button>
              </div>

              <nav className="flex flex-col gap-1">
                {config.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "text-muted-foreground hover:text-foreground text-base font-medium",
                      "px-3 py-2.5 rounded-lg hover:bg-white/4 transition-all",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pb-4">
                <Link
                  href={config.cta.href}
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants(), "w-full justify-center")}
                >
                  {config.cta.label}
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
