import Link from "next/link";
import { siteConfig } from "@/config/site";

const linkClass = "inline-block py-2.5 font-medium underline underline-offset-4";

export function Footer() {
  const { owner, location, email, links, footer } = siteConfig;

  return (
    <footer className="grid gap-4 border-t px-page py-8">
      <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </a>
        ))}
        <a href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
        <Link href="/privacy" className={linkClass}>
          Privacy
        </Link>
        <a href="/licenses.txt" className={linkClass}>
          Licences
        </a>
      </nav>
      <p className="text-[15px] text-quiet">
        © {footer.year} {owner}, {location}. {footer.note} Other product names belong to their owners.
      </p>
    </footer>
  );
}
