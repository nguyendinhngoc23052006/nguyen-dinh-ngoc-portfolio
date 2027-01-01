// Every text on the site and the CV is { en, vi }, so both languages come from
// one entry. A figure a text quotes comes from metrics.json, never typed: a test
// fails otherwise.
export type Lang = "en" | "vi";
export type T = Record<Lang, string>;

export const n = (x: number, lang: Lang) =>
  x.toLocaleString(lang === "en" ? "en-US" : "vi-VN");

/** A text that is the same in both languages. */
export const same = (x: string): T => ({ en: x, vi: x });
