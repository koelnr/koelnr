import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import type { FooterConfig, SocialLink, ContactConfig } from "@/types/site";

interface FooterProps {
  config: FooterConfig;
  socials: SocialLink[];
  contact: ContactConfig;
  brandName: string;
}

export function Footer({ config, socials, contact, brandName }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.06] bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="py-16 grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="space-y-4">
            <p className="text-foreground text-lg font-bold tracking-tight">
              {brandName}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {config.tagline}
            </p>
            <p className="text-muted-foreground text-sm">{contact.location}</p>
            <a
              href={`mailto:${contact.email}`}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors block"
            >
              {contact.email}
            </a>

            {/* Socials */}
            <div className="flex gap-4 pt-2">
              {socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
                >
                  {social.platform === "twitter" && "𝕏"}
                  {social.platform === "linkedin" && "in"}
                  {social.platform === "instagram" && "ig"}
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {config.groups.map((group) => (
            <div key={group.title} className="space-y-4">
              <p className="text-foreground text-xs font-semibold tracking-widest uppercase">
                {group.title}
              </p>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-white/[0.06]" />

        {/* Legal row */}
        <div className="py-6">
          <p className="text-muted-foreground text-xs">{config.legal}</p>
        </div>
      </div>
    </footer>
  );
}
