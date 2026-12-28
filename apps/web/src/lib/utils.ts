import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// `page` is our own spacing token (globals.css), so px-page and px-0 must override each other.
const twMerge = extendTailwindMerge({ extend: { theme: { spacing: ["page"] } } })

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
