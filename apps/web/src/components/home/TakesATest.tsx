import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { examples } from "@/config/examples";
import { home } from "@/config/home";

// What it did, struck through, beside what it should do. Same order as home.test.faults.
const answers = [
  { did: "It treated the number as", wrong: "maybe a customer", should: "It should say", right: ["can't find an account"] },
  { did: "It quoted", wrong: examples.plans.invented, should: "The real plans", right: examples.plans.nearest },
];

// One ruled board: the story, the two faults at headline size, then the ten checks.
export function TakesATest() {
  const { test } = home;

  return (
    <section id="test" tabIndex={-1} className={styles.test}>
      <div className={styles.sheet}>
        <div className={styles.story}>
          <h2>{test.title}</h2>
          <p>{test.intro}</p>
        </div>
        {test.faults.map((fault, i) => (
          <div key={fault.title} className={styles.fault}>
            <p className={styles.swap}>
              <span>{answers[i].did}</span>
              <del>{answers[i].wrong}</del>
              <span>{answers[i].should}</span>
              <ins>
                {answers[i].right.map((right) => (
                  <span key={right}>{right}</span>
                ))}
              </ins>
            </p>
            <h3>{fault.title}</h3>
            <p>{fault.text}</p>
          </div>
        ))}
        <div className={styles.outro}>
          <p>{test.outro}</p>
          <Link href={test.link.href} className={buttonVariants({ variant: "outline" })}>
            {test.link.label} <i aria-hidden="true">↗</i>
          </Link>
        </div>
        <h3 className={styles.checksTitle}>{test.checksTitle}</h3>
        <ol className={styles.checks}>
          {test.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
