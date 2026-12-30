import styles from "@/components/home/home.module.css";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { home } from "@/config/home";

// One ruled drawing: three joined columns whose tops climb, so the grid lines are the staircase.
export function FirstJob() {
  const { firstJob } = home;

  return (
    <section className={styles.steps}>
      <h2>{firstJob.title}</h2>
      <ol data-draw>
        {firstJob.steps.map((step, i) => (
          <li key={step.title}>
            <span aria-hidden="true">{i + 1}</span>
            <div>
              {/* Red only on the step where your team approves. */}
              <h3>{i === firstJob.steps.length - 1 ? <NeedsPerson>{step.title}</NeedsPerson> : step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
