import Link from "next/link";
import { Closing } from "@/components/pages/Closing";
import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { buttonVariants } from "@/components/ui/button";
import { projects } from "@/config/projects";
import { services, servicesPage } from "@/config/services";

export const metadata = pageMetadata("Services", servicesPage.lede, "/services");

export default function ServicesPage() {
  const { title, lede, labels, model } = servicesPage;

  return (
    <>
      <Sheet>
        <PageIntro title={title} lede={lede} />
        <nav aria-label="Services on this page" className="border-t">
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug} className="bg-cell">
                <a
                  href={`#${service.slug}`}
                  className="flex h-full items-center justify-between gap-4 px-5 py-4 font-medium -outline-offset-4 hover:bg-ink hover:text-cell"
                >
                  {service.title}{" "}
                  <span aria-hidden="true" className="flex-none">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Sheet>

      {services.map((service) => (
        <Sheet
          key={service.slug}
          id={service.slug}
          className="grid scroll-mt-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
        >
          <div className={cell}>
            <h2 className="max-w-[14em] break-words text-[clamp(30px,4vw,52px)]">{service.title}</h2>
            <p className="mt-6 max-w-[44ch] text-[clamp(20px,2vw,24px)] font-medium leading-snug">
              {service.description}
            </p>
            <p className="mt-4 max-w-[62ch] text-lg leading-normal">{service.how}</p>
          </div>
          <dl className="flex flex-col border-t lg:border-l lg:border-t-0">
            <div className="border-b p-5">
              <dt className="font-bold">{labels.suits}</dt>
              <dd className="mt-1">{service.suits}</dd>
            </div>
            <div className="border-b p-5">
              <dt className="font-bold">{labels.stays}</dt>
              <dd className="mt-2">
                <NeedsPerson>{service.stays}</NeedsPerson>
              </dd>
            </div>
            <div className="p-5">
              {service.proof.length > 0 && (
                <>
                  <dt className="font-bold">{service.proofLabel}</dt>
                  <dd className="flex flex-wrap gap-x-5">
                    {service.proof.map((slug) => (
                      <Link key={slug} href={`/work/${slug}`} className={buttonVariants({ variant: "link" })}>
                        {projects.find((project) => project.slug === slug)!.name}
                      </Link>
                    ))}
                  </dd>
                </>
              )}
              {service.note && (
                <>
                  <dt className="sr-only">Where it stands</dt>
                  <dd className="mt-1 text-quiet">{service.note}</dd>
                </>
              )}
            </div>
          </dl>
        </Sheet>
      ))}

      <Sheet className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <h2 className={`${cell} text-[clamp(30px,4vw,52px)]`}>{model.title}</h2>
        <div className={`${cell} grid gap-4 border-t text-lg leading-normal md:border-l md:border-t-0`}>
          {model.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[60ch]">
              {paragraph}
            </p>
          ))}
        </div>
      </Sheet>

      <Closing />
    </>
  );
}
