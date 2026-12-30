"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

// A link to a part of the same page. A plain <a href="#..."> makes a history entry that Next's router ignores, so Back
// from the next page would leave that page on screen. Next's <Link> does nothing when the hash is already in the URL,
// so a second click is scrolled and focused here. The target needs tabIndex={-1} to take the focus.
export function HashLink({ href, onClick, ...props }: ComponentProps<"a"> & { href: `#${string}` }) {
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (location.hash !== href || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView();
        target.focus({ preventScroll: true });
      }}
    />
  );
}
