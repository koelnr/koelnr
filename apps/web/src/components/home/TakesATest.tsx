import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { examples } from "@/config/examples";
import { home } from "@/config/home";

// What it said, struck through, beside what was right. Same order as home.test.faults.
const answers = [
  { said: ["There might be a customer"], right: ["Can't find an account"] },
  { said: [examples.plans.invented], right: examples.plans.nearest },
];

// One ruled board: the story, the two faults at headline size, then the ten checks.
export function TakesATest() {
  const { test } = home;

  return (
    <section id="test" className={styles.test}>
      <div className={styles.sheet}>
        <div className={styles.story}>
          <h2>{test.title}</h2>
          <p>{test.intro}</p>
        </div>
        {test.faults.map((fault, i) => (
          <div key={fault.title} className={styles.fault}>
            <p className={styles.swap}>
              <del>
                <span className="sr-only">It said: </span>
                {answers[i].said.join(" ")}
              </del>
              <ins>
                <span className="sr-only">Right: </span>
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
