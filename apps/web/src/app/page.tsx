import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { home } from "@/config/home";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";

// Temporary home page: the approved opening without the 3D object, then a plain list of services.
export default function HomePage() {
  const { opening, servicesSection } = home;

  return (
    <>
      <section className="mx-page my-[clamp(16px,3vw,40px)] grid grid-cols-[minmax(0,1fr)_92px] border bg-cell max-sm:grid-cols-1">
        <div className="min-h-[clamp(420px,56vw,620px)] p-[clamp(22px,3.4vw,44px)] max-sm:min-h-[500px]">
          <h1 className="max-w-[11em]">{opening.title}</h1>
        </div>
        <div className="flex flex-col border-l max-sm:flex-row max-sm:items-center max-sm:border-l-0 max-sm:border-t">
          <p className="ml-auto mr-auto flex-1 pb-[26px] pt-[26px] font-medium leading-tight [writing-mode:vertical-rl] first-letter:lowercase max-sm:ml-0 max-sm:pl-[22px] max-sm:pr-[22px] max-sm:pb-3.5 max-sm:pt-3.5 max-sm:[writing-mode:horizontal-tb]">
            {opening.side[0]}
            <br />
            {opening.side[1]}
          </p>
          <a
            href="#services"
            aria-label="See the services"
            className={buttonVariants({
              variant: "square",
              className:
                "h-[92px] w-full border-0 border-t text-[28px] -outline-offset-4 max-sm:size-[72px] max-sm:border-l max-sm:border-t-0",
            })}
          >
            <i aria-hidden="true">↓</i>
          </a>
        </div>
        <div className="col-span-full flex flex-wrap items-center justify-between gap-x-12 gap-y-5 border-t px-[clamp(22px,3.4vw,44px)] py-[clamp(20px,2.6vw,32px)]">
          <p className="max-w-[46ch] text-lg leading-normal">{opening.lede}</p>
          <Link href={siteConfig.cta.href} className={buttonVariants()}>
            {siteConfig.cta.label} <i aria-hidden="true">↗</i>
          </Link>
        </div>
      </section>

      <Container id="services" className="py-[clamp(56px,9vw,120px)]">
        <h2>{servicesSection.title}</h2>
        <ul className="mt-9 border-t">
          {services.map((service) => (
            <li key={service.slug} className="grid gap-2 border-b py-5 sm:grid-cols-2 sm:gap-8">
              <h3>{service.title}</h3>
              <p className="text-lg">{service.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
