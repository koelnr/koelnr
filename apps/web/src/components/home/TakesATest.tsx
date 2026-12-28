import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";

export function TakesATest() {
  const { test } = home;

  return (
    <section id="test" className={styles.test}>
      <div className={styles.story}>
        <h2>{test.title}</h2>
        <p>{test.intro}</p>
        <ul>
          {test.faults.map((fault) => (
            <li key={fault.title}>
              <h3>{fault.title}</h3>
              <p>{fault.text}</p>
            </li>
          ))}
        </ul>
        <p>{test.outro}</p>
        <Link href={test.link.href} className={buttonVariants({ variant: "outline" })}>
          {test.link.label} <i aria-hidden="true">↗</i>
        </Link>
      </div>
      <div className={styles.sheet}>
        <h3>{test.checksTitle}</h3>
        <ol>
          {test.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
