import Image from "next/image";
import Link from "next/link";
import styles from "@/components/home/home.module.css";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";
import { featured } from "@/config/projects";

// A swipe row by default; the controller turns it into one scroll per project.
export function Projects() {
  return (
    <section id="work" className={styles.work} data-work>
      <div className={styles.hold} data-hold>
        <div className={styles.whead} data-whead>
          <h2>{home.workSection.title}</h2>
          <Link href="/work" className={buttonVariants({ variant: "link", className: styles.all })}>
            See the rest of my work
          </Link>
          <div className={styles.arrows}>
            <span data-count aria-live="polite">
              1 / {featured.length}
            </span>
            <button type="button" className={buttonVariants({ variant: "square" })} aria-label="Previous project" data-prev>
              ←
            </button>
            <button type="button" className={buttonVariants({ variant: "square" })} aria-label="Next project" data-next>
              →
            </button>
          </div>
        </div>
        <div className={styles.rail} data-rail>
          <div className={styles.track} data-track>
            {featured.map((project) => (
              <article key={project.slug} className={styles.shot} data-shot>
                <div className={styles.pic}>
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    width={project.images[0].width}
                    height={project.images[0].height}
                    sizes="(max-width: 639px) 84vw, min(74vw, 900px)"
                  />
                </div>
                <div className={styles.about}>
                  <h3>
                    <Link href={`/work/${project.slug}`}>{project.shortTitle ?? project.title}</Link>
                  </h3>
                  <div>
                    <p>{project.summary}</p>
                    <p>
                      <b>{project.name}.</b> {project.stage}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
