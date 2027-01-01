// What is said about each product. Every text is in both languages, and every figure or claim names where it was read:
// the tests refuse one that does not.
import type { T } from "../text";

/** A claim about a system's design, with the place in that system's own design documents it comes from ("goals §5"). */
export interface Claim extends T {
  src: string;
}

/** A system I built at work. Private: described, never linked. */
export interface CaseStudy {
  slug: string;
  name: string;
  tagline: T;
  // What the CV says about the system: three lines, each cited.
  highlights: Claim[];
  status: T;
  problem: Claim;
  idea: Claim;
  decisions: { label: T; text: Claim }[];
  built: Claim[];
  proof: Claim[];
  notYet: Claim;
  tags: string[];
  // What I can walk an interviewer through on demo data.
  discuss: T[];
  // The system's model as layers of blocks, drawn as a diagram.
  model?: { src: string; layers: { name: T; blocks: T[] }[] };
}

/** A product I built on my own, with its own colors on the home page. */
export interface Flagship {
  /** Also its file here, its images in public/work, and its colors in styles/worlds.css. */
  slug: string;
  name: string;
  /** What exists today: shipped, running, in development, designed, concept. */
  status: T;
  /** One line for the index, the CV and search results. */
  line: T;
  /** Two lines for the CV: what it does and what proves it. */
  cv: T;
  headline: T;
  intro: T;
  facts: { value: T; label: T }[];
  story: { title: T; text: T }[];
  /** What is not true yet, said plainly. */
  honest: T;
  tags: string[];
  /** Every figure used above, as written, and where it was read. */
  figures: Record<string, string>;
}

/**
 * A public project: the CV prints `line`, the site `desc`. `url` is its live address, left out until known, since a guessed
 * link that 404s is worse than none.
 */
export interface Project {
  title: string;
  line: T;
  desc: T;
  tags: string[];
  url?: string;
  source: string;
  /** Its file here, and its images in public/work. */
  deck: string;
}

export interface Slide {
  /** `<deck>/<file>` — a key of screens.json and public/work/<deck>/<file>.webp */
  image: string;
  title: T;
  text: T;
  /** What the caption rests on: the screen itself and the step that produced it. */
  src: string;
}

/**
 * Real screens of a product in use. Each image's size, origin and date live in screens.json, written by
 * scripts/import-screens.mjs. Private systems run on invented demo data: no real staff, applicants, faces or pay.
 */
export interface Deck {
  /** Shown above the slides: where the screens come from. */
  note: T;
  slides: Slide[];
}
