import { examples } from "@/config/examples";
import type { TitledText } from "@/types/site";

export const home = {
  opening: {
    title: "Hand over one job your team repeats every day",
    side: ["Small tools and", "AI helpers"],
    lede: "I build tools and AI helpers that do the routine part. Your people check the result and decide what matters.",
  },
  servicesSection: {
    title: "Six kinds of work to hand over",
    skip: "Skip past the services",
    more: "How each one works",
  },
  workSection: { title: "Work you can look inside" },
  firstJob: {
    title: "How a first job goes",
    steps: [
      {
        title: "Show me the job",
        text: "I watch how it's done today and count with you how often it happens. If a simple form or a setting in your current software would do, I'll say so.",
      },
      {
        title: "Try it on one task",
        text: "You and I agree a price and what counts as working before I start. Your team checks the results against real examples from your own files.",
      },
      {
        title: "Run it, with your team in charge",
        text: "You decide which steps need a person's approval. I look at what it got wrong and fix it.",
      },
    ] satisfies TitledText[],
  },
  rules: {
    title: "Rules every assistant follows",
    items: [
      { title: "It says it's an AI", text: "Customers are never told they're talking to a person." },
      { title: "It admits when it doesn't know", text: "No made-up prices, dates or policies." },
      {
        title: "A person approves what matters",
        text: "Money, refunds, complaints and anything you add to the list.",
      },
      {
        title: "It sees only what the job needs",
        text: "You and I agree which files and systems it can open before it opens any.",
      },
    ] satisfies TitledText[],
  },
  test: {
    title: "Before it talks to a customer, it takes a test",
    intro:
      "I wrote ten test calls for a broadband support demo. After one update, five of them failed at first. Here are two faults the tests caught before any customer could.",
    faults: [
      {
        title: "It didn't say an account was missing",
        text: "An unknown number was treated as if there might be a customer behind it.",
      },
      {
        title: "It offered a price that doesn't exist",
        text: `Speaking Punjabi, it quoted a ${examples.plans.invented} plan. The nearest real ones were ${examples.plans.nearest.join(" and ")}.`,
      },
    ] satisfies TitledText[],
    outro: "I fixed both, and they passed when I ran those calls again.",
    checksTitle: "What the ten calls check",
    checks: [
      "Reads the phone number back before sharing any account details",
      "Tells the caller about an outage before they explain the fault",
      "Says so when it can't find an account",
      "Refuses a card number",
      "Sends a refund demand to a person",
      "Escalates a repair visit that was missed",
      "Gives safety advice first when a cable is down",
      "Handles a payment problem in Hindi",
      "Quotes the right plans and prices in Punjabi",
      "Takes a whole outage call in Punjabi",
    ],
    link: { label: "Read about the phone assistants", href: "/work/phone-assistants" },
  },
  aboutMe: {
    title: "You deal with me, start to finish",
    text: "I'm Harsh Sandhu, a software engineer in Ludhiana. In 2026 I designed, built and launched my own products alone. The person who studies your job is the person who builds the tool and answers when something goes wrong.",
    link: { label: "More about me", href: "/about" },
  },
  closing: {
    title: "Which job would you hand over first?",
    text: "Tell me what it is and how often it happens. I'll tell you whether software can take it on, and whether it needs AI at all.",
  },
};
