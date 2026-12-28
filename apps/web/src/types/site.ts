export interface Link {
  label: string;
  href: string;
}

export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export type ServiceSlug =
  | "tools-and-dashboards"
  | "replies-to-enquiries"
  | "paperwork"
  | "answers-from-documents"
  | "phone-assistants"
  | "scheduled-checking";

export type ProjectSlug =
  | "furbaby-board"
  | "bandzen"
  | "stepwhiz"
  | "phone-assistants"
  | "car-wash"
  | "tinkersim";

export interface Service {
  slug: ServiceSlug;
  /** Short title, for grid cells. May hold soft hyphens: remove them for aria-label or metadata. */
  shortTitle: string;
  title: string;
  /** Which 3D object stands for it. */
  object: "dashboard" | "letter" | "invoice" | "documents" | "phone" | "calendar";
  /** One line, for grid cells. */
  summary: string;
  description: string;
  how: string;
  suits: string;
  stays: string;
  proof: ProjectSlug[];
  proofLabel: string;
  note?: string;
}

/** For projects with no screenshot: a drawing made from sample data. */
export interface Drawing {
  title: string;
  caption?: string;
  rows: { label: string; detail: string; status?: string; needsPerson?: boolean }[];
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  /** Heading on the work index. */
  group: "ai" | "tools";
  title: string;
  /** Shorter heading for the home page. */
  shortTitle?: string;
  summary: string;
  facts: { what: string; audience: string; ai: string };
  stage: string;
  problem: string[];
  built: string[];
  point: { title: string; paragraphs: string[] };
  outcome: { numbers: { value: string; label: string }[]; paragraphs: string[] };
  forYou: string;
  service: ServiceSlug;
  technical: string[];
  links: Link[];
  /** The first one is the main picture. */
  images: Image[];
  drawing?: Drawing;
}
