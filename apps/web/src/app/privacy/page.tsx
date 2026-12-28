import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const description = "What this website does and does not do with your information.";

export const metadata = pageMetadata("Privacy", description, "/privacy");

const { owner, location, email } = siteConfig;

const mail = (
  <a href={`mailto:${email}`} className="whitespace-nowrap font-medium underline underline-offset-4">
    {email}
  </a>
);

const sections: { title: string; paragraphs: React.ReactNode[] }[] = [
  {
    title: "Who runs this site",
    paragraphs: [`koelnr is run by ${owner}, ${location}. You can write to me at the address below.`],
  },
  {
    title: "What the site does with your information",
    paragraphs: [
      "This site has no accounts, no forms that send anything, no analytics and no cookies. The site itself stores nothing about you.",
      "The contact form puts your answers into an email for you to send. This site does not receive them. If your email opens in a web service such as Gmail, that service gets the text when it opens the draft. The copy button puts the same text on your clipboard.",
    ],
  },
  {
    title: "When you email me",
    paragraphs: [
      "Your name, email address and message arrive in the koelnr mailbox, which is hosted by Microsoft. I use them only to reply to you and to discuss the work.",
      "I delete enquiry emails 12 months after the last message. If you become a client, I keep them while we work together and afterwards for as long as tax or contract records require.",
    ],
  },
  {
    title: "Asking for a copy or for deletion",
    paragraphs: [
      <>
        You can ask for a copy of what I hold about you, or ask me to correct or delete it. I may have to keep some
        records if the law requires it.
      </>,
      <>Write to {mail}.</>,
    ],
  },
  {
    title: "Server logs",
    paragraphs: [
      "Whoever hosts this site may keep standard server logs, including IP addresses and the pages requested.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <Sheet className="mx-auto w-[min(820px,calc(100%-2*var(--spacing-page)))]">
      <PageIntro title="Privacy" lede={description}>
        <p className="mt-4 text-quiet">
          <time dateTime="2026-12-29">29 December 2026</time>
        </p>
      </PageIntro>
      {sections.map((section) => (
        <div key={section.title} className={`${cell} border-t`}>
          <h2 className="text-[26px]">{section.title}</h2>
          <div className="mt-4 grid gap-3 text-lg leading-relaxed">
            {section.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      ))}
      <p className={`${cell} border-t`}>
        <a href={`mailto:${email}`} className={buttonVariants({ variant: "outline" })}>
          Email me <i aria-hidden="true">↗</i>
        </a>
      </p>
    </Sheet>
  );
}
