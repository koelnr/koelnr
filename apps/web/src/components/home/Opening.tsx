import Link from "next/link";
import { HashLink } from "@/components/shared/HashLink";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";
import { siteConfig } from "@/config/site";

export function Opening() {
  const { opening } = home;

  return (
    <section className={styles.open} data-open>
      <div className={styles.say} data-say>
        <h1>{opening.title}</h1>
        <canvas data-obj="phone" aria-hidden="true" />
      </div>
      <div className={styles.side}>
        <p>
          {opening.side[0]}
          <br />
          {opening.side[1]}
        </p>
        <HashLink
          href="#services"
          aria-label="See the services"
          className={buttonVariants({ variant: "square", className: styles.down })}
        >
          <i aria-hidden="true">↓</i>
        </HashLink>
      </div>
      <div className={styles.under}>
        <p>{opening.lede}</p>
        <Link href={siteConfig.cta.href} className={buttonVariants()}>
          {siteConfig.cta.label} <i aria-hidden="true">↗</i>
        </Link>
      </div>
    </section>
  );
}
