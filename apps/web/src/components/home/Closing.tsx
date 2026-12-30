import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";
import { siteConfig } from "@/config/site";

export function Closing() {
  const { closing } = home;

  return (
    <section className={styles.end}>
      <div>
        <h2>{closing.title}</h2>
        <p>{closing.text}</p>
        <Link href={siteConfig.cta.href} className={buttonVariants()}>
          {siteConfig.cta.label} <i aria-hidden="true">↗</i>
        </Link>
      </div>
      <div className={styles.obj}>
        <canvas data-obj="invoice" aria-hidden="true" />
      </div>
    </section>
  );
}
