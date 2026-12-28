import Link from "next/link";
import { Closing } from "@/components/pages/Closing";
import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";
import { about } from "@/config/about";

export const metadata = pageMetadata("About", about.lede, "/about");

const heading = "text-[clamp(30px,4vw,52px)]";

export default function AboutPage() {
  const { history, onePerson, otherSite } = about;

  return (
    <>
      <Sheet>
        <PageIntro title={about.title} />
        <p className={`${cell} border-t text-[clamp(21px,2.6vw,34px)] font-medium leading-snug`}>
          {about.lede}
        </p>
      </Sheet>

      {/* History sits to the right of an empty margin, like an entry in a ledger. */}
      <section className="mx-page my-[clamp(16px,3vw,40px)] border bg-cell lg:ml-[24vw]">
        <div className={cell}>
          <h2 className={heading}>{history.title}</h2>
          <div className="mt-6 grid max-w-[62ch] gap-4 text-lg leading-normal">
            {history.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link href={history.link.href} className={buttonVariants({ variant: "outline", className: "mt-7" })}>
            {history.link.label} <i aria-hidden="true">↗</i>
          </Link>
        </div>
      </section>

      <Sheet>
        <h2 className={`${cell} ${heading}`}>{onePerson.title}</h2>
        <ol className="grid border-t md:grid-cols-3">
          {onePerson.items.map((item, i) => (
            <li
              key={item}
              className="flex min-h-[180px] flex-col justify-between gap-8 border-t p-6 first:border-t-0 md:border-l md:border-t-0 md:first:border-l-0"
            >
              <span aria-hidden="true" className="word text-[48px]">
                {i + 1}
              </span>
              <p className="text-xl font-medium leading-snug">{item}</p>
            </li>
          ))}
        </ol>
      </Sheet>

      <Sheet className="flex flex-wrap items-center justify-between gap-x-12">
        <div className={cell}>
          <h2 className="text-[28px]">{otherSite.title}</h2>
          <p className="mt-3 max-w-[58ch] text-lg leading-normal">{otherSite.text}</p>
        </div>
        <a
          href={otherSite.link.href}
          className={buttonVariants({ variant: "outline", className: "mx-5 mb-5 md:mr-11 md:mt-5" })}
        >
          {otherSite.link.label} <i aria-hidden="true">↗</i>
        </a>
      </Sheet>

      <Closing />
    </>
  );
}
