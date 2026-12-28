import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";
import { services } from "@/config/services";
import type { Service } from "@/types/site";

const name = (service: Service) => service.shortTitle.replace(/\u00ad/g, "");

function How({ service }: { service: Service }) {
  return (
    <>
      <p>{service.how}</p>
      <div>
        <p>
          <NeedsPerson>{service.stays}</NeedsPerson>
        </p>
        <Link href={`/services#${service.slug}`} className={buttonVariants({ variant: "link" })}>
          {home.servicesSection.more}
          <span className="sr-only">: {name(service)}</span>
        </Link>
      </div>
    </>
  );
}

// The board you travel into. Without JavaScript it is a plain grid with every text showing.
export function Services() {
  const { title, skip } = home.servicesSection;

  return (
    <section id="services" className={styles.services} data-services>
      <div className={styles.stage} data-stage>
        <div className={styles.head} data-head>
          <h2>{title}</h2>
          <a href="#test" className={buttonVariants({ variant: "link" })}>
            {skip}
          </a>
        </div>
        <div data-area>
          <div className={styles.board} data-board>
            {services.map((service) => (
              <article key={service.slug} className={styles.cell} data-cell>
                <div className={styles.art} data-art>
                  <h3 className="word">
                    <button type="button" aria-label={name(service)}>
                      {service.shortTitle}
                    </button>
                  </h3>
                  <canvas data-obj={service.object} aria-hidden="true" />
                </div>
                <p data-summary>{service.summary}</p>
                <div className={styles.more}>
                  <How service={service} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.tell} data-tell>
          {services.map((service) => (
            <div key={service.slug} data-panel>
              <How service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
