import { examples } from "@/config/examples";
import type { Service } from "@/types/site";

export const servicesPage = {
  title: "Start with one job, not a big project",
  lede: "Pick the job that comes round most often. Each service below says what the assistant does, what stays with a person and what I can show you today.",
  labels: { suits: "Suits", stays: "Stays with a person" },
  model: {
    title: "Why I build on Claude",
    paragraphs: [
      "Claude is an AI model made by Anthropic. It can read documents, hold a conversation in several languages and work inside other software, so one base covers most of these jobs.",
      "If a different model suits a job better, I use that one. bandzen marks speech with OpenAI's models, for example. And when a job needs no AI, I leave it out.",
    ],
  },
};

export const services: Service[] = [
  {
    slug: "tools-and-dashboards",
    shortTitle: "Tools & dash\u00adboards",
    title: "Tools and dashboards that fit how you work",
    object: "dashboard",
    summary: "One screen in place of the notebook and five spreadsheets.",
    description:
      "One screen for bookings, jobs, stock or payments, in place of the notebook and five spreadsheets.",
    how: "I build the screen around the way your team already works, then connect it to the software you keep. An AI assistant can read and update it too, within limits you set.",
    suits: "Service crews, workshops, clinics, coaching institutes, small warehouses",
    stays: "The owner sets who can change prices, plans and records.",
    proof: ["furbaby-board", "tinkersim", "car-wash"],
    proofLabel: "See it in",
  },
  {
    slug: "replies-to-enquiries",
    shortTitle: "Replies to enquiries",
    title: "Replies to enquiries",
    object: "letter",
    summary: "A useful first reply, drafted from your own prices and policies.",
    description:
      "Emails, website forms and ad leads get a useful first reply, drafted from your own prices and policies.",
    how: "The assistant reads the enquiry, asks for what's missing and drafts the reply. Simple ones can go straight out once you trust it. The rest wait for your team with everything already collected.",
    suits: "Hotels, coaching institutes, property agents, travel agents, shops that advertise",
    stays: "Discounts, complaints and anything unusual go to a person.",
    proof: [],
    proofLabel: "See it in",
    note: "I don't have a finished example of this one yet. The phone assistants handle the same kind of question by voice.",
  },
  {
    slug: "paperwork",
    shortTitle: "Paper\u00adwork into entries",
    title: "Paperwork turned into entries",
    object: "invoice",
    summary: "Invoices read, checked against the order and prepared for your books.",
    description:
      "Invoices, purchase orders and forms are read, checked against the order and prepared for your books.",
    how: "The assistant reads the photo or PDF, fills in the entry and marks anything that doesn't match. Your team opens a short list of finished entries instead of a pile of paper.",
    suits: "Manufacturers, wholesalers, exporters, accountants",
    stays: "Nothing reaches your books until someone approves it.",
    proof: ["bandzen"],
    proofLabel: "Closest example",
    note: "The closest work I can show is bandzen, which reads free writing and returns scores in a fixed format. I haven't connected one to accounting software yet.",
  },
  {
    slug: "answers-from-documents",
    shortTitle: "Answers from your files",
    title: "Answers from your own documents",
    object: "documents",
    summary: "Staff ask in plain words and get the answer from your policies.",
    description:
      "Staff ask a question in plain words and get the answer from your policies, manuals or price lists.",
    how: "The answer comes with the page it was taken from, so anyone can check it. If your documents don't cover the question, the assistant says so.",
    suits: "Teams of twenty or more, service centres, schools, distributors",
    stays: "You choose which documents it can read and who can ask.",
    proof: [],
    proofLabel: "See it in",
    note: "I don't have a finished example of this one yet. The phone demos follow the same rule: answer from the facts given, or say you're not sure.",
  },
  {
    slug: "phone-assistants",
    shortTitle: "Phone assist\u00adants",
    title: "Phone assistants",
    object: "phone",
    summary: `Calls answered in ${examples.languages} when you're closed.`,
    description: `Calls answered in ${examples.languages} when your team is closed or busy.`,
    how: "It says it's an AI, answers the common questions, takes the details and passes on what needs a person. It suits any line where most calls ask the same few things.",
    suits: "Reception desks, support lines, service centres, courier offices",
    stays: "Refunds, complaints and emergencies go to a person.",
    proof: ["phone-assistants"],
    proofLabel: "See it in",
    note: "These are working demos. No business has gone live with one yet.",
  },
  {
    slug: "scheduled-checking",
    shortTitle: "Weekly checking & writing",
    title: "Checking and writing on a schedule",
    object: "calendar",
    summary: "Marking, reviewing, drafting and updating, on the day you choose.",
    description:
      "Work that comes round every week: marking, reviewing, drafting, updating a catalogue.",
    how: "The assistant works from your checklist, gives a reason for each mark and does the job on the day you choose. A second check catches mistakes before anything is used.",
    suits: "Training firms, publishers, online shops, anyone with a quality checklist",
    stays: "You can approve each batch, or take a whole batch back later.",
    proof: ["stepwhiz", "bandzen"],
    proofLabel: "See it in",
  },
];
