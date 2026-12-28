"use client";

import { useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { composeBody, composeMailto, MAX_LINK, MAX_LINK_WINDOWS } from "@/components/pages/email";
import { buttonVariants } from "@/components/ui/button";
import { Field } from "@/components/ui/Field";
import { contact } from "@/config/contact";
import { siteConfig } from "@/config/site";

const { job, often, business, name } = contact.fields;
const noopSubscribe = () => () => {};

type Result = { message: string; href?: string; body?: string };

export function ContactForm() {
  // The buttons stay off until the script runs, so a plain form post can't put answers in a URL.
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>({ message: "" });

  /** Returns the email, or null after pointing at the field that needs filling in. */
  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "");

    if (!value("job").trim()) {
      // Rendered before the focus moves, so the field is read out with its error. That is the one announcement.
      flushSync(() => {
        setError("Tell me the job first. A line is enough.");
        setResult({ message: "" });
      });
      form.querySelector<HTMLElement>("[name=job]")?.focus();
      return null;
    }

    setError("");
    const body = composeBody(
      [
        { label: job.inEmail, value: value("job") },
        { label: often.inEmail, value: value("often") },
        { label: business.inEmail, value: value("business") },
      ],
      value("name"),
    );
    const limit = /Windows/.test(navigator.userAgent) ? MAX_LINK_WINDOWS : MAX_LINK;
    return { body, ...composeMailto(siteConfig.email, contact.subject, body, limit) };
  }

  function writeEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = compose(event.currentTarget);
    if (!email) return;

    if (email.tooLong) {
      setResult({
        message: `Your answers are too long to pass to an email app. Copy the message and paste it into a new email to ${siteConfig.email}.`,
      });
      return;
    }

    setResult({
      message: `Your email app should open with the message ready to send. If nothing opens, copy the message and paste it into an email to ${siteConfig.email}.`,
      href: email.href,
    });
    window.location.href = email.href;
  }

  async function copy(form: HTMLFormElement) {
    const email = compose(form);
    if (!email) return;
    // Empty the status first, or a second "Copied." changes nothing and is not read out.
    setResult({ message: "" });
    try {
      await navigator.clipboard.writeText(email.body);
      await new Promise((resolve) => setTimeout(resolve, 100));
      setResult({ message: `Copied. Paste it into a new email to ${siteConfig.email}.` });
    } catch {
      setResult({
        message: `I couldn't copy it for you. Select the text below, copy it and email it to ${siteConfig.email}.`,
        body: email.body,
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={writeEmail}
      // Editing an answer drops the last result, so its link and text are never out of date.
      onInput={() => setResult({ message: "" })}
      className="grid gap-6"
    >
      <Field
        multiline
        name="job"
        label={job.label}
        placeholder={job.placeholder}
        required
        error={error}
        onChange={() => error && setError("")}
      />
      <Field name="often" label={often.label} placeholder={often.placeholder} />
      <Field name="business" label={business.label} autoComplete="organization" />
      <Field name="name" label={name.label} autoComplete="name" />

      <div className="grid gap-3">
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={!ready} className={buttonVariants()}>
            {contact.submit} <i aria-hidden="true">↗</i>
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={(event) => copy(event.currentTarget.form!)}
            className={buttonVariants({ variant: "outline" })}
          >
            Copy the message
          </button>
        </div>
        <noscript>
          <p className="font-medium">
            This form needs JavaScript. You can write to {siteConfig.email} instead.
          </p>
        </noscript>

        {/* Always in the page, so screen readers hear changes. */}
        <div role="status" className="grid gap-3 empty:sr-only">
          {result.message && <p className="font-medium">{result.message}</p>}
          {result.href && (
            <a href={result.href} className={buttonVariants({ variant: "link", className: "justify-self-start" })}>
              Open the email again
            </a>
          )}
        </div>
      </div>
      {result.body && (
        <textarea
          readOnly
          name="message"
          aria-label="Your message"
          value={result.body}
          onFocus={(event) => event.target.select()}
          className="min-h-[200px] w-full border border-quiet bg-ground p-3.5"
        />
      )}
      <p className="text-[15px] text-quiet">{contact.note}</p>
    </form>
  );
}
