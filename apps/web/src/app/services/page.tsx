import Link from "next/link";
import { Closing } from "@/components/pages/Closing";
import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { NeedsPerson } from "@/components/shared/NeedsPerson";
import { buttonVariants } from "@/components/ui/button";
import { projects } from "@/config/projects";
import { services, servicesPage } from "@/config/services";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/site";

export const metadata = pageMetadata("Services", servicesPage.lede, "/services");

const { labels } = servicesPage;
const anchor = "scroll-mt-4";
const huge = "break-words text-[clamp(34px,6vw,80px)]";
const medium = "break-words text-[clamp(30px,3.6vw,48px)]";
const lead = "max-w-[44ch] text-[clamp(20px,2vw,24px)] font-medium leading-snug";
const how = "max-w-[62ch] text-lg leading-normal";

type FactProps = { service: Service; className?: string };

function Suits({ service, className }: FactProps) {
  return (
    <div className={cn("p-5", className)}>
      <dt className="font-bold">{labels.suits}</dt>
      <dd className="mt-1">{service.suits}</dd>
    </div>
  );
}

function Stays({ service, className }: FactProps) {
  return (
    <div className={cn("p-5", className)}>
      <dt className="font-bold">{labels.stays}</dt>
      <dd className="mt-2">
        <NeedsPerson>{service.stays}</NeedsPerson>
      </dd>
    </div>
  );
}

/** Links to finished work, the honest note, or both. */
function Proof({ service, className }: FactProps) {
  return (
    <div className={cn("p-5", className)}>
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
  );
}

export default function ServicesPage() {
  const { title, lede, model } = servicesPage;
  const [tools, replies, paperwork, documents, phone, scheduled] = services;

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

      {/* Six compositions, so the page doesn't read as one block repeated. Order follows the config. */}
      <Sheet id={tools.slug} className={anchor}>
        <div className={cell}>
          <h2 className={`${huge} max-w-[12em]`}>{tools.title}</h2>
          <div className="mt-8 grid gap-x-12 gap-y-4 lg:grid-cols-2">
            <p className={lead}>{tools.description}</p>
            <p className={how}>{tools.how}</p>
          </div>
        </div>
        <dl className="grid border-t md:grid-cols-3">
          <Suits service={tools} className="border-b md:border-b-0 md:border-r" />
          <Stays service={tools} className="border-b md:border-b-0 md:border-r" />
          <Proof service={tools} />
        </dl>
      </Sheet>

      {/* Two jobs made of messages and paper, side by side. */}
      <div className="mx-page my-[clamp(16px,3vw,40px)] grid border bg-cell lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]">
        {[replies, paperwork].map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            className={`${anchor} grid border-t first:border-t-0 lg:row-span-3 lg:grid-rows-subgrid lg:border-l lg:border-t-0 lg:first:border-l-0`}
          >
            <div className={cell}>
              <h2 className={`${medium} max-w-[11em]`}>{service.title}</h2>
              <p className={`${lead} mt-6`}>{service.description}</p>
              <p className={`${how} mt-4`}>{service.how}</p>
            </div>
            <dl className="contents">
              <div className="grid content-start border-t">
                <Suits service={service} className="border-b" />
                <Proof service={service} />
              </div>
              <Stays service={service} className="border-t" />
            </dl>
          </section>
        ))}
      </div>

      {/* The facts come first here: a narrow column on the left. */}
      <Sheet id={documents.slug} className={`${anchor} grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}>
        <div className={`${cell} lg:order-2`}>
          <h2 className={`${medium} max-w-[14em]`}>{documents.title}</h2>
          <p className={`${lead} mt-6`}>{documents.description}</p>
          <p className={`${how} mt-4`}>{documents.how}</p>
        </div>
        <dl className="flex flex-col border-t lg:border-r lg:border-t-0">
          <Suits service={documents} className="border-b" />
          <Stays service={documents} className="border-b" />
          <Proof service={documents} />
        </dl>
      </Sheet>

      {/* One large statement, with what a person keeps as the last line across the whole sheet. */}
      <Sheet id={phone.slug} className={anchor}>
        <div className={cell}>
          <h2 className={huge}>{phone.title}</h2>
          <p className="mt-6 max-w-[24ch] text-[clamp(26px,4vw,52px)] font-medium leading-tight tracking-[-0.02em]">
            {phone.description}
          </p>
        </div>
        <dl>
          <div className="grid border-t md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <p className={`${how} ${cell}`}>{phone.how}</p>
            <div className="grid content-start border-t md:border-l md:border-t-0">
              <Suits service={phone} className="border-b" />
              <Proof service={phone} />
            </div>
          </div>
          <Stays service={phone} className="border-t bg-ground md:px-11 [&_dd]:text-[clamp(20px,2.4vw,30px)]" />
        </dl>
      </Sheet>

      <Sheet id={scheduled.slug} className={`${anchor} grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]`}>
        <div className={cell}>
          <h2 className={`${medium} max-w-[13em]`}>{scheduled.title}</h2>
          <p className={`${lead} mt-6`}>{scheduled.description}</p>
          <p className={`${how} mt-4`}>{scheduled.how}</p>
          <dl className="mt-8 border-t">
            <Stays service={scheduled} className="px-0" />
          </dl>
        </div>
        <dl className="grid border-t lg:border-l lg:border-t-0">
          <Suits service={scheduled} className="border-b" />
          <Proof service={scheduled} />
        </dl>
      </Sheet>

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
