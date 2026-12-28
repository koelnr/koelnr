import styles from "@/components/home/home.module.css";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { home } from "@/config/home";

const BIG = "A person approves what matters";

// One ruled board with no gaps: the rule about people is the large cell, the other three sit around it.
export function Rules() {
  const { title, items } = home.rules;
  const big = items.find((rule) => rule.title === BIG)!;
  const rest = items.filter((rule) => rule !== big);

  return (
    <section className={styles.rules}>
      <h2>{title}</h2>
      <ul>
        <li className={styles.big}>
          <h3>
            <NeedsPerson>{big.title}</NeedsPerson>
          </h3>
          <p>{big.text}</p>
          <canvas data-obj="calendar" aria-hidden="true" />
        </li>
        {rest.map((rule) => (
          <li key={rule.title}>
            <h3>{rule.title}</h3>
            <p>{rule.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
