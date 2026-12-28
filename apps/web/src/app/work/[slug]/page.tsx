import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DrawingSheet } from "@/components/pages/DrawingSheet";
import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";
import { projects, workPage } from "@/config/projects";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";
import type { Image as Shot } from "@/types/site";

// Only the slugs below exist; anything else is the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const { name, title } = project;
  const full = title.startsWith(name) ? title : `${name}: ${title}`;
  return pageMetadata(full, project.summary, `/work/${slug}`);
}

const heading = "text-[clamp(28px,3.4vw,44px)]";
const row = "grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]";
const body = `${cell} grid content-start gap-4 border-t text-lg leading-normal md:border-l md:border-t-0`;

function Paragraphs({ items }: { items: string[] }) {
  return items.map((text) => (
    <p key={text} className="max-w-[62ch]">
      {text}
    </p>
  ));
}

function Figure({ image, preload }: { image: Shot; preload?: boolean }) {
  return (
    <figure className="border-t">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="100vw"
        preload={preload}
        className="h-auto w-full"
      />
      {image.caption && <figcaption className="border-t px-5 py-3 text-quiet">{image.caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const service = services.find((item) => item.slug === project.service)!;
  const [main, ...more] = project.images;
  const { headings } = workPage;
  const facts = [
    [headings.what, project.facts.what],
    [headings.audience, project.facts.audience],
    [headings.stage, project.stage],
    [headings.ai, project.facts.ai],
  ];

  return (
    <article>
      <Sheet>
        <PageIntro title={project.title}>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-6">
            <b className="text-lg font-medium">{project.name}</b>
            <Link href="/work" className={buttonVariants({ variant: "link" })}>
              All work
            </Link>
          </p>
        </PageIntro>
        <dl className="grid gap-px border-t bg-line sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-cell p-5">
              <dt className="font-bold">{label}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
        {main && <Figure image={main} preload />}
        {project.drawing && <DrawingSheet drawing={project.drawing} className="border-t" />}
      </Sheet>

      <Sheet>
        <div className={row}>
          <h2 className={`${cell} ${heading}`}>{headings.problem}</h2>
          <div className={body}>
            <Paragraphs items={project.problem} />
          </div>
        </div>
        <div className={`${row} border-t`}>
          <h2 className={`${cell} ${heading}`}>{headings.built}</h2>
          <ol className="border-t md:border-l md:border-t-0">
            {project.built.map((item, i) => (
              <li key={item} className="flex border-b text-lg last:border-b-0">
                <span aria-hidden="true" className="w-14 flex-none border-r py-4 text-center font-bold">
                  {i + 1}
                </span>
                <span className="px-5 py-4">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </Sheet>

      <Sheet>
        <h2 className={`${cell} max-w-[13em] text-[clamp(34px,5.4vw,68px)]`}>{project.point.title}</h2>
        <div className={`${cell} grid gap-6 border-t text-lg leading-normal lg:grid-flow-col lg:auto-cols-fr`}>
          <Paragraphs items={project.point.paragraphs} />
        </div>
      </Sheet>

      <Sheet>
        <h2 className={`${cell} ${heading}`}>{headings.outcome}</h2>
        {project.outcome.numbers.length > 0 && (
          <ul className="grid border-t sm:grid-cols-3">
            {project.outcome.numbers.map((number) => (
              <li
                key={number.label}
                className="border-t p-5 first:border-t-0 sm:border-l sm:border-t-0 sm:first:border-l-0"
              >
                <b className="word block text-[clamp(40px,6vw,76px)]">{number.value}</b>
                <span className="mt-2 block">{number.label}</span>
              </li>
            ))}
          </ul>
        )}
        <div className={`${cell} grid gap-4 border-t text-lg leading-normal`}>
          <Paragraphs items={project.outcome.paragraphs} />
        </div>
        {more.map((image) => (
          <Figure key={image.src} image={image} />
        ))}
      </Sheet>

      <Sheet className={row}>
        <h2 className={`${cell} ${heading}`}>{headings.forYou}</h2>
        <div className={body}>
          <p className="max-w-[62ch]">{project.forYou}</p>
          <p>
            Service:{" "}
            <Link href={`/services#${service.slug}`} className={buttonVariants({ variant: "link" })}>
              {service.title}
            </Link>
          </p>
          <Link href={siteConfig.cta.href} className={buttonVariants({ className: "justify-self-start" })}>
            {siteConfig.cta.label} <i aria-hidden="true">↗</i>
          </Link>
        </div>
      </Sheet>

      <Sheet className={row}>
        <h2 className={`${cell} text-[28px]`}>{headings.technical}</h2>
        <div className={`${cell} grid content-start gap-4 border-t md:border-l md:border-t-0`}>
          <Paragraphs items={project.technical} />
          {project.links.length > 0 && (
            <ul className="flex flex-wrap gap-x-7">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={buttonVariants({ variant: "link" })}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Sheet>

      <nav aria-label="Next project" className="mx-page my-[clamp(16px,3vw,40px)] border bg-cell">
        <Link
          href={`/work/${next.slug}`}
          className="flex items-center justify-between gap-6 -outline-offset-4 hover:bg-ink hover:text-cell"
        >
          <span className={cell}>
            <span className="block font-medium">Next: {next.name}</span>
            <span className="word mt-2 block text-[clamp(26px,3.6vw,48px)]">{next.title}</span>
          </span>
          <span aria-hidden="true" className="grid w-[72px] flex-none place-items-center self-stretch border-l text-2xl sm:w-[92px]">
            →
          </span>
        </Link>
      </nav>
    </article>
  );
}
