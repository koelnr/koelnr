import { examples } from "@/config/examples";
import { home } from "@/config/home";
import type { Image, Project, ProjectSlug } from "@/types/site";

export const workPage = {
  title: "What I've built, and what it could do for you",
  lede: "These are my own products and demos, so I can show you how each one works inside. Every page says what stage it has reached and what it hasn't proved yet.",
  groups: { ai: "Work that uses AI", tools: "Tools and dashboards" },
  headings: {
    what: "What it is",
    audience: "Who it's for",
    stage: "Stage",
    ai: "AI",
    problem: "The problem",
    built: "What I built",
    outcome: "What came of it",
    forYou: "What this could do for you",
    technical: "For your technical team",
  },
  smallTools: {
    title: "Prototypes and small tools",
    items: [
      {
        title: "Event guide",
        text: "Visitors ask by text or voice where a stall is or what's on next. A prototype, using Google's Gemini and ElevenLabs.",
        link: { label: "See the code for Event guide", href: "https://github.com/harshsandhu44/event-pilot" },
      },
      {
        title: "Lab voice control",
        text: "Say “turn on the fan” and the assistant sends the command to the device. A prototype for a school lab.",
        link: { label: "See the code for Lab voice control", href: "https://github.com/harshsandhu44/lab-assistant" },
      },
      {
        title: "muxx",
        text: "A small command-line tool for developers that opens a project's workspace in one step. Free and open source.",
        link: { label: "See the code for muxx", href: "https://github.com/harshsandhu44/muxx" },
      },
    ],
  },
};

const shot = (file: string, alt: string, caption?: string): Image => ({
  src: `/work/${file}.svg`,
  alt,
  width: 1600,
  height: 900,
  caption,
});

export const projects: Project[] = [
  {
    slug: "furbaby-board",
    name: "Furbaby Board",
    group: "ai",
    title: "One shared list, so nothing is done twice",
    shortTitle: "One shared list, nothing done twice",
    summary:
      "A household's pet care in one place. Each tick shows who did it and when, and an AI assistant can update it by chat.",
    facts: {
      what: "Furbaby Board, my own product",
      audience: "Households that share the care of a pet",
      ai: "Connects to ChatGPT, Claude and other assistants",
    },
    stage: "Live on the web and free, with an Android app on the way",
    problem: [
      "When several people share a job, it gets done twice or not at all. In a house with pets, that means a dog fed two breakfasts or a missed dose of medicine.",
    ],
    built: [
      "One list for today that everyone in the house sees, with reminders before each item.",
      "A name and a time on every tick, so nobody has to ask.",
      "Health records, documents and due dates kept with each pet.",
      "A web app that works in any browser, and an Android app.",
      "A connection that lets an AI assistant read and update the list.",
    ],
    point: {
      title: "The assistant can add, but it can't delete",
      paragraphs: [
        "You can tell ChatGPT or Claude “Max weighed 12.4 kg today” and it's logged like anything typed into the app.",
        "The assistant acts as the person who signed in and sees only their household. It can't delete or archive anything. Access stops as soon as that person disconnects it.",
      ],
    },
    outcome: {
      numbers: [],
      paragraphs: ["It's live and free to use, and the Android app is being prepared for Google Play."],
    },
    forYou:
      "Shift handovers, cleaning rounds, equipment checks and kitchen prep have the same problem. One signed list fixes it. Software you already use can often be opened to an assistant in the same careful way.",
    service: "tools-and-dashboards",
    technical: [
      "A Next.js web app and an Android app share the same data.",
      "The assistant connects through MCP, an open standard for giving AI tools limited access to software, with a normal sign-in and an Allow screen.",
    ],
    links: [
      { label: "Visit furbabyboard.com", href: "https://furbabyboard.com" },
      { label: "Read the engineering write-up", href: "https://harshsandhu.com/work/furbaby-board" },
    ],
    images: [
      shot(
        "furbaby-home",
        "A line drawing of today's shared list on a laptop and a phone, with a cat looking over and a dog ticking one off",
      ),
    ],
  },
  {
    slug: "bandzen",
    name: "bandzen",
    group: "ai",
    title: "An exam coach that marks writing and speaking",
    shortTitle: "An exam coach that marks writing and speaking",
    summary: "Students get a score, the reasons behind it and a plan for the next day's practice.",
    facts: {
      what: "bandzen, my own product",
      audience: "English exam students and coaching centres",
      ai: "Marks writing and speech, using OpenAI's models",
    },
    stage: "Live, with a free tier and a paid plan",
    problem: [
      "Students preparing for an English exam practise a lot and still don't know why their score won't move. Reading and listening are easy to check against an answer key.",
      "Writing and speaking aren't. Getting them marked properly usually means paying a tutor and waiting.",
    ],
    built: [
      "Practice and full mock tests for all four parts of the exam.",
      "A written report for each essay and spoken answer, with a score and a reason for every criterion.",
      "A study plan that changes with each result, so the weakest skill gets the time.",
      "A separate app for coaching centres, with groups, assignments and reports.",
      "A content system that drafts new practice material every day for a person to review.",
    ],
    point: {
      title: "AI marks only what needs judgement",
      paragraphs: [
        "Reading and listening have right answers, so ordinary code marks them. It's cheaper, faster and never changes its mind.",
        "AI marks the writing and the speech. It has to score each criterion separately, stay on the exam's own scale and give its reasons. Speech is marked from the recording, so pronunciation counts.",
        "Every score is labelled as an estimate, because it isn't an official result.",
      ],
    },
    outcome: {
      numbers: [
        { value: "4 weeks", label: "from first code to a live, paid product" },
        { value: "4", label: "exam skills marked on demand" },
        { value: "5", label: "connected apps, built by one person" },
      ],
      paragraphs: [
        "It went from the first line of code to a live product with a paid plan in about four weeks. There's a per-seat option for coaching centres.",
      ],
    },
    forYou:
      "Anything your team judges against a checklist can work this way: job applications, inspection reports, call recordings, tender replies. The assistant scores each point and shows why, and your people decide.",
    service: "scheduled-checking",
    technical: [
      "Next.js apps in one repository, with Supabase Postgres, Drizzle, Cloudflare R2 for audio and Polar for payments.",
      "AI output is checked against a fixed structure and held to half-band steps before it's saved. Marking runs in the background, so a student can close the tab.",
      "One module is allowed to touch the database, and every query on personal data needs the user's id. Answer keys sit in a separate table.",
    ],
    links: [
      { label: "Visit bandzen.com", href: "https://bandzen.com" },
      { label: "Read the engineering write-up", href: "https://harshsandhu.com/work/bandzen" },
    ],
    images: [
      shot(
        "bandzen-report",
        "A line drawing of an essay and a recorded answer feeding a score of 7.5 on a scale of 0 to 9, with a bar for each criterion",
      ),
    ],
  },
  {
    slug: "stepwhiz",
    name: "Stepwhiz",
    group: "ai",
    title: "A question bank that grows every week, checked twice",
    shortTitle: "A question bank that grows weekly, checked twice",
    summary:
      "A scheduled Claude job writes new practice questions, checks each one twice and drops any that could be read two ways.",
    facts: {
      what: "Stepwhiz, my own product",
      audience: "Parents of UK children in Years 3 to 6",
      ai: "Claude writes and checks the weekly questions",
    },
    stage: "In testing, before its public launch",
    problem: [
      "A practice app is only as good as its questions, and every skill needs plenty of them. Writing good ones by hand is slow.",
      "Quality matters more than quantity. A question with two right answers teaches a child the wrong thing.",
    ],
    built: [
      "An English practice app with five free questions a day and a progress screen for parents.",
      "A weekly job that counts which skills are short of questions and writes new ones for those first.",
      "Two separate checks on every question before it can be used.",
      "A record of each batch, so a whole week's questions can be withdrawn together.",
    ],
    point: {
      title: "Claude writes, and Claude has to pass inspection",
      paragraphs: [
        "The job writes original questions that follow England's national curriculum. Each one then goes through two separate checks for a single right answer.",
        "The first batch shows why. One question asked how many people went to the park in “Ana Rose, Marcus and Theo went to the park”. It could be two or three, so it was thrown out.",
      ],
    },
    outcome: {
      numbers: [
        { value: "63", label: "questions written for the first batch" },
        { value: "1", label: "rejected by the double check" },
        { value: "50", label: "added to the app, with 12 kept spare" },
      ],
      paragraphs: [
        "The first batch went into the app on 27 December 2026. The weekly job is now on the calendar, and parents can report any question they don't trust.",
        "The app is still being tested, so there's nothing to claim yet about children's results. The paid Family plan isn't on sale.",
      ],
    },
    forYou:
      "Any regular writing job with clear rules can run like this: product descriptions, training quizzes, weekly reports, replies to reviews. You can approve each batch before it's used, or check afterwards and withdraw what you don't like.",
    service: "scheduled-checking",
    technical: [
      "A scheduled Claude task writes to a Next.js app with a Neon Postgres database.",
      "Each run works out the gaps by skill and school year, writes extra questions, checks them and publishes the ones that pass under a dated batch name.",
      "A run stops itself if another batch went in within the last five days.",
    ],
    links: [{ label: "Visit stepwhiz.co.uk", href: "https://www.stepwhiz.co.uk" }],
    images: [
      shot("stepwhiz-home", "A line drawing of an owl climbing a staircase of skills, stepping onto the first missing step"),
    ],
  },
  {
    slug: "phone-assistants",
    name: "Phone assistants",
    group: "ai",
    title: `Phone assistants that speak ${examples.languageList}`,
    summary:
      "Two working demos: an after-hours receptionist and a broadband support line, both tested with scripted calls.",
    facts: {
      what: "Two working demos",
      audience: "Reception desks and support lines",
      ai: "Claude runs the conversation, with an ElevenLabs voice",
    },
    stage: "Demo with sample data, not yet used by a business",
    problem: [
      "Calls come when nobody can pick up: after closing, during lunch, or when a fault sets every phone ringing at once. A caller who gets no answer may simply try someone else.",
    ],
    built: [
      "An after-hours receptionist for an invented dental clinic. It gives opening hours and list prices, offers only the free slots it's been given and reads the booking back before confirming.",
      "A support line for a broadband company, on sample data. It confirms who's calling, tells them about an outage in their area first, tries simple fixes one at a time and prepares the repair request.",
      "Both say they're an AI at the start and switch to the caller's language.",
    ],
    point: {
      title: "Clear rules on what it may say",
      paragraphs: [
        "Claude follows the conversation and picks the next step. It can use only the facts it's given. If the answer isn't there, it says it isn't sure and offers a call back.",
        "It stops a caller who starts reading out a card number. Refunds and complaints go to a person. A report of a cable down on a road gets safety advice before anything else.",
      ],
    },
    outcome: {
      numbers: [],
      paragraphs: [
        "In a test call, the receptionist took a sample booking in Hindi from start to finish.",
        "I also wrote ten test calls for the support line. In December, an update to it failed five of them at first. It treated an unknown phone number as if there might be an account, and it later offered a plan at a price that doesn't exist. I fixed both, and they passed when I ran those calls again.",
        "Neither demo is connected to a real phone number or booking system yet.",
      ],
    },
    forYou:
      "The same approach fits a hotel desk, a coaching institute, a service centre or a courier office. I'd start with your own list of the ten calls you get most, and the test calls would be written from that.",
    service: "phone-assistants",
    technical: [
      "Built on ElevenLabs Agents, with Claude as the language model and separate instructions, facts and guardrails for each line.",
      "Each test call has written pass conditions. After every call the assistant also records the language, the outcome and whether anything was made up.",
    ],
    links: [],
    images: [],
    drawing: {
      title: "Ten test calls for the support line",
      rows: home.test.checks.map((check, i) => ({ label: String(i + 1), detail: check })),
    },
  },
  {
    slug: "car-wash",
    name: "Doorstep car wash",
    group: "tools",
    title: "Planning a doorstep car-wash round",
    summary:
      "Monthly plans, the morning route, missed washes and money collected, in one screen the crew can use.",
    facts: {
      what: "Software for a small service business",
      audience: "A crew that washes cars at customers' homes",
      ai: "None. It didn't need any",
    },
    stage: "Built in August 2026",
    problem: [
      "A doorstep car wash sells a month of washes to each flat. The crew then has to remember which cars, on which days, in which building.",
      "At the end of the month, a customer who paid for twelve washes wants to know why they got nine.",
    ],
    built: [
      "A plan for each car: which days, what time, which washer and the monthly price. Saving it fills the schedule for the next eight weeks.",
      "A route for each morning, grouped by apartment complex in the order the crew drives it.",
      "One tap to say why a wash was missed.",
      "A money screen that shows what each flat owes, including part payments.",
      "A monthly report of washes sold against washes done.",
    ],
    point: {
      title: "No AI in this one",
      paragraphs: [
        "The hard part was the rules, such as leaving fifteen minutes to travel and never booking one washer twice. Ordinary software does that exactly right every time. If your job is like this, I'll tell you.",
      ],
    },
    outcome: {
      numbers: [],
      paragraphs: [
        "The report puts the number that matters first: washes missed, and why. The owner alone can change prices and plans, while anyone on the crew can run the route and record cash.",
      ],
    },
    forYou:
      "Any business that sells a monthly plan and sends people out has the same shape: cleaning, water delivery, lift maintenance, tiffin, gardening.",
    service: "tools-and-dashboards",
    technical: [
      "A Next.js app with a Cloudflare D1 database, and separate data for each business that uses it.",
      "The scheduling and money rules live in one tested file. Corrections are recorded as reversals, so history is never lost.",
    ],
    links: [],
    images: [],
    drawing: {
      title: "Today's round",
      caption: "Drawing with sample data, not a screenshot",
      rows: [
        { label: "Green Court", detail: "Flat 204, hatchback, 6:30 am", status: "Washed" },
        { label: "Green Court", detail: "Flat 311, SUV, 7:15 am", status: "Washed" },
        {
          label: "Park View",
          detail: "Flat 12, sedan, 8:15 am",
          status: "Missed: car was out",
          needsPerson: true,
        },
        { label: "Park View", detail: "Flat 40, hatchback, 9:00 am", status: "Washed" },
      ],
    },
  },
  {
    slug: "tinkersim",
    name: "TinkerSim",
    group: "tools",
    title: "An electronics lab that opens in the browser",
    summary: "Students build a circuit, press run and see what happens, with nothing to install.",
    facts: {
      what: "TinkerSim, my own product",
      audience: "Students, hobbyists and teachers",
      ai: "None",
    },
    stage: "Live and free to use",
    problem: [
      "To test a circuit properly, you normally install specialist software made for engineers. That's a lot to ask of a beginner who wants to light one LED.",
    ],
    built: [
      "A canvas where you drag in parts, wire them up and press run.",
      "Real simulation, with voltage and current shown on each part.",
      "Error messages in plain language, and a warning on any part that would burn out.",
      "Guided lessons, each starting from a half-built circuit.",
      "Links that open a working circuit for a student, with no account needed.",
    ],
    point: {
      title: "Hard software, made simple to use",
      paragraphs: [
        "The simulation engine is the same kind engineers use. Most of the work went into catching mistakes before it runs and explaining them in words a student knows.",
      ],
    },
    outcome: {
      numbers: [],
      paragraphs: [
        "A teacher can put a working circuit in a message or on a web page, and a student opens it with one click.",
      ],
    },
    forYou:
      "Specialist software can often become a page your customers or staff simply open: a price calculator, a product configurator, a training simulator, a quotation tool.",
    service: "tools-and-dashboards",
    technical: [
      "Next.js and React Flow on the front, with the ngspice engine compiled to WebAssembly and run on the server.",
      "A shared circuit is packed into the link itself, so nothing has to be stored to share it.",
    ],
    links: [
      { label: "Visit tinkersim.com", href: "https://tinkersim.com" },
      { label: "Read the engineering write-up", href: "https://harshsandhu.com/work/tinkersim" },
    ],
    images: [
      shot("tinkersim-editor", "A line drawing of a battery, a resistor and a lit LED wired into one loop, with a run button"),
      shot(
        "tinkersim-lessons",
        "A line drawing of four lesson cards with their circuits, rising from a first LED to a diode rectifier",
        "Lessons start with a first LED and build up.",
      ),
    ],
  },
];

/** The projects shown on the home page, in this order. */
export const featured = (["furbaby-board", "bandzen", "stepwhiz"] satisfies ProjectSlug[]).map(
  (slug) => projects.find((project) => project.slug === slug)!,
);
