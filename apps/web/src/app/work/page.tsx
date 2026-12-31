import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/pages/Closing";
import { DrawingSheet } from "@/components/pages/DrawingSheet";
import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";
import { featured, projects, workPage } from "@/config/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/site";

export const metadata = pageMetadata("Work", workPage.lede, "/work");

const rest = projects.filter((project) => !featured.includes(project));

/** Heading, summary and stage. The whole entry is clickable through the heading's link. */
function Words({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("flex flex-col items-start gap-4 p-[clamp(20px,2.6vw,34px)]", className)}>
      <h3 className="text-[clamp(26px,2.8vw,38px)]">
        <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 hover:underline">
          {project.title}
        </Link>
      </h3>
      <p className="max-w-[52ch] text-lg leading-normal">{project.summary}</p>
      <p className="mt-auto text-quiet">
        <b className="font-medium text-ink">{project.name}.</b> {project.stage}
      </p>
    </div>
  );
}

function Picture({
  project,
  sizes,
  preload,
  className,
}: {
  project: Project;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const [image] = project.images;
  if (!image) return project.drawing ? <DrawingSheet drawing={project.drawing} className={className} /> : null;
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={preload}
      className={cn("h-auto w-full", className)}
    />
  );
}

export default function WorkPage() {
  const [lead, ...pair] = featured;

  return (
    <>
      <Sheet>
        <PageIntro title={workPage.title} lede={workPage.lede} />

        {/* The three main products lead. */}
        <h2 className="sr-only">Main products</h2>
        <article className="relative grid border-t lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="self-center">
            <Picture project={lead} sizes="(min-width: 1024px) 60vw, 100vw" preload />
          </div>
          <Words project={lead} className="border-t lg:border-l lg:border-t-0" />
        </article>
        <div className="grid border-t md:grid-cols-2">
          {pair.map((project) => (
            <article
              key={project.slug}
              className="relative flex flex-col border-t first:border-t-0 md:border-l md:border-t-0 md:first:border-l-0"
            >
              <Picture project={project} sizes="(min-width: 720px) 50vw, 100vw" />
              <Words project={project} className="flex-1 border-t" />
            </article>
          ))}
        </div>
      </Sheet>

      {(["ai", "tools"] as const).map((group) => {
        const entries = rest.filter((project) => project.group === group);
        const alone = entries.length === 1;
        return (
          <Sheet key={group}>
            <h2 className={`${cell} text-[clamp(30px,4vw,52px)]`}>{workPage.groups[group]}</h2>
            {/* Side by side, the two entries share rows, so their pictures and words line up. */}
            <div className={cn("grid border-t", !alone && "lg:grid-cols-2 lg:grid-rows-[auto_auto]")}>
              {entries.map((project) => (
                <article
                  key={project.slug}
                  className={cn(
                    "relative grid",
                    alone
                      ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                      : "border-t first:border-t-0 lg:row-span-2 lg:grid-rows-subgrid lg:border-l lg:border-t-0 lg:first:border-l-0",
                  )}
                >
                  {alone ? (
                    <>
                      <Words project={project} />
                      <div className="border-t lg:border-l lg:border-t-0">
                        <Picture project={project} sizes="(min-width: 1024px) 60vw, 100vw" className="h-full" />
                      </div>
                    </>
                  ) : (
                    <>
                      {/* The picture sits uncropped on the same mat as the list drawing beside it. */}
                      <div
                        className={cn(
                          "border-b",
                          project.images.length > 0 && "flex items-center bg-ground p-[clamp(14px,2.4vw,32px)]",
                        )}
                      >
                        <Picture
                          project={project}
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className={project.images.length ? "border" : "h-full"}
                        />
                      </div>
                      <Words project={project} />
                    </>
                  )}
                </article>
              ))}
            </div>
          </Sheet>
        );
      })}

      <Sheet>
        <h2 className={`${cell} text-[clamp(30px,4vw,52px)]`}>{workPage.smallTools.title}</h2>
        <ul className="grid border-t lg:grid-cols-3">
          {workPage.smallTools.items.map((item) => (
            <li
              key={item.title}
              className="flex flex-col items-start gap-3 border-t p-5 first:border-t-0 lg:border-l lg:border-t-0 lg:first:border-l-0"
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href={item.link.href} className={buttonVariants({ variant: "link", className: "mt-auto" })}>
                {item.link.label}
              </a>
            </li>
          ))}
        </ul>
      </Sheet>

      <Closing />
    </>
  );
}
