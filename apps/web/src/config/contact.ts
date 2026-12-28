import { examples } from "@/config/examples";

export const contact = {
  title: "Tell me about one job",
  lede: "A few lines are enough. I'll reply with whether software can take it on, what a first try would look like and what I'd need to see.",
  // The three questions, then the visitor's name. `inEmail` labels the line in the email body.
  fields: {
    job: {
      label: "What's the job?",
      placeholder: `We type supplier invoices into ${examples.accounting} by hand`,
      inEmail: "The job",
    },
    often: {
      label: "How often does it happen, and who does it now?",
      placeholder: "About 30 a day, two people in accounts",
      inEmail: "How often",
    },
    business: { label: "What does your business do?", inEmail: "The business" },
    name: { label: "Your name" },
  },
  submit: "Write the email",
  subject: "A job for you",
  note: "This opens your own email app. Nothing is sent or stored by this page.",
  direct: "Or write to me directly",
  help: {
    title: "What helps me answer",
    items: [
      "Who does the job today, and how long it takes",
      "What goes wrong when it's done in a hurry",
      "Which software you already use",
    ],
    warning: "Please don't send passwords or customers' private details.",
  },
};
