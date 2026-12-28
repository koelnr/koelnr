import { ContactForm } from "@/components/pages/ContactForm";
import { pageMetadata } from "@/components/pages/metadata";
import { PageIntro } from "@/components/pages/PageIntro";
import { cell, Sheet } from "@/components/pages/Sheet";
import { buttonVariants } from "@/components/ui/button";
import { contact } from "@/config/contact";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(contact.title, contact.lede, "/contact");

export default function ContactPage() {
  return (
    <Sheet className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <PageIntro title={contact.title} lede={contact.lede} className="border-b lg:col-span-2" />
      <div className={cell}>
        <ContactForm />
      </div>
      <div className="flex flex-col border-t lg:border-l lg:border-t-0">
        <div className={cell}>
          <h2 className="text-[28px]">{contact.help.title}</h2>
          <ul className="mt-5 border-t">
            {contact.help.items.map((item) => (
              <li key={item} className="border-b py-3">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-medium">{contact.help.warning}</p>
        </div>
        <div className={`${cell} mt-auto border-t`}>
          <h2 className="text-[28px]">{contact.direct}</h2>
          <a
            href={`mailto:${siteConfig.email}`}
            className={buttonVariants({ variant: "link", className: "mt-3 break-all text-lg" })}
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </Sheet>
  );
}
