export type CategoryId =
  | "ai-machine-learning"
  | "data-engineering"
  | "data-science"
  | "ai-automation"
  | "computer-vision"
  | "supply-chain"
  | "logistics"
  | "geospatial-intelligence"
  | "web-applications"
  | "qa-security"
  | "learning-research";

export type TrackId =
  | "ai-ml-engineer"
  | "data-engineer"
  | "ai-automation"
  | "supply-chain"
  | "telecom"
  | "qa-automation";

export type Status =
  | "Active"
  | "In progress"
  | "Prototype"
  | "Showcase only"
  | "Archived"
  | "Completed";

export type Origin =
  | "Original"
  | "Client work"
  | "Extended open source"
  | "Study"
  | "University"
  | "Internship"
  | "Fellowship";

export interface Metric {
  value: string;
  label: string;
  /** Short context, e.g. dataset or baseline. */
  note?: string;
  /** 0–1 fill for a circular gauge (bounded, higher-is-better metrics only). */
  gauge?: number;
}

export interface ProjectImage {
  src: string;
  caption: string;
  w: number;
  h: number;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line card description. */
  short: string;
  category: CategoryId;
  also?: CategoryId[];
  tracks: TrackId[];
  origin: Origin;
  status: Status;
  /** Position in the home-page featured list (1 = first). */
  featured?: number;
  /** "hidden" keeps the record in the database but off the site. */
  visibility?: "public" | "hidden";
  repo?: string;
  repoNote?: string;
  demo?: string;
  tech: string[];
  overview: string;
  problem: string;
  solution: string;
  /** Ordered stages, drawn as an original pipeline diagram. */
  pipeline: string[];
  models?: string[];
  features: string[];
  metrics?: Metric[];
  metricsNote?: string;
  limitations?: string[];
  images?: ProjectImage[];
  history?: { label: string; url: string; note?: string }[];
  credit?: { name: string; url?: string; license?: string; note?: string };
}

export interface Category {
  id: CategoryId;
  title: string;
  short: string;
  eyebrow: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  motif: "network" | "grid" | "contour" | "pose" | "flow" | "terminal" | "shield" | "layers" | "route" | "bars" | "book";
}
