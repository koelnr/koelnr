import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";

export function AboutMe() {
  const { aboutMe } = home;

  return (
    <section className={styles.aboutMe}>
      <h2>{aboutMe.title}</h2>
      <div>
        <p>{aboutMe.text}</p>
        <Link href={aboutMe.link.href} className={buttonVariants({ variant: "outline" })}>
          {aboutMe.link.label} <i aria-hidden="true">↗</i>
        </Link>
      </div>
    </section>
  );
}
