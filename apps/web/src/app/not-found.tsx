import Link from "next/link";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Sheet>
      <PageIntro
        title="There's no page here"
        lede="The address may be mistyped, or the page has moved. These two will get you back."
      />
      <div className={`${cell} flex flex-wrap gap-3 border-t`}>
        <Link href="/" className={buttonVariants()}>
          Go to the home page <i aria-hidden="true">↗</i>
        </Link>
        <Link href="/work" className={buttonVariants({ variant: "outline" })}>
          See my work <i aria-hidden="true">↗</i>
        </Link>
      </div>
    </Sheet>
  );
}
