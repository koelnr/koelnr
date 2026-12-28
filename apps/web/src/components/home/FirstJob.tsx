import styles from "@/components/home/home.module.css";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { home } from "@/config/home";

export function FirstJob() {
  const { firstJob, rules } = home;

  return (
    <>
      {/* The steps climb down like stairs; the rules are a ruled list beside their heading. */}
      <section className={styles.steps}>
        <h2>{firstJob.title}</h2>
        <ol>
          {firstJob.steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.rules}>
        <h2>{rules.title}</h2>
        <ul>
          {rules.items.map((rule) => (
            <li key={rule.title}>
              {/* Red only on the rule about a person deciding. */}
              <h3>{rule.title === "A person approves what matters" ? <NeedsPerson>{rule.title}</NeedsPerson> : rule.title}</h3>
              <p>{rule.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
