// Every product on the site, in the order the pages show them.
import * as aiVisor from "./ai-visor";
import * as autoTradingTerminal from "./auto-trading-terminal";
import * as browserTools from "./browser-tools";
import * as cloudAiEngine from "./cloud-ai-engine";
import * as dinhNgocEdu from "./dinh-ngoc-edu";
import * as faceDemo from "./face-demo";
import * as firmwareHub from "./firmware-hub";
import * as kwookCareer from "./kwook-career";
import * as leKhanh from "./le-khanh";
import * as liveGameEngine from "./live-game-engine";
import * as mauHeritageHub from "./mau-heritage-hub";
import * as ngocAnh from "./ngoc-anh";
import * as opsPlatform from "./ops-platform";
import * as saasmath from "./saasmath";
import type { CaseStudy, Deck, Flagship, Project } from "./types";
import * as voiceStudio from "./voice-studio";

/** Built at work. */
export const caseStudies: CaseStudy[] = [
  opsPlatform.product,
  mauHeritageHub.product,
  kwookCareer.product,
];

/** Built on my own, each with its own colors and page. */
export const flagships: Flagship[] = [
  autoTradingTerminal.product,
  liveGameEngine.product,
  aiVisor.product,
  voiceStudio.product,
  cloudAiEngine.product,
  firmwareHub.product,
];

/** Public projects, each linking its source. */
export const projects: Project[] = [
  dinhNgocEdu.product,
  faceDemo.product,
  saasmath.product,
  browserTools.product,
  ngocAnh.product,
  leKhanh.product,
];

/** The screens of each product that has any. */
export const decks: Record<string, Deck> = {
  "ops-platform": opsPlatform.deck,
  "mau-heritage-hub": mauHeritageHub.deck,
  "kwook-career": kwookCareer.deck,
  "auto-trading-terminal": autoTradingTerminal.deck,
  "live-game-engine": liveGameEngine.deck,
  "ai-visor": aiVisor.deck,
  "voice-studio": voiceStudio.deck,
  "dinh-ngoc-edu": dinhNgocEdu.deck,
  "face-demo": faceDemo.deck,
  saasmath: saasmath.deck,
  "browser-tools": browserTools.deck,
  "ngoc-anh": ngocAnh.deck,
  "le-khanh": leKhanh.deck,
};

export const flagship = (slug: string): Flagship => {
  const f = flagships.find((x) => x.slug === slug);
  if (!f) throw new Error(`no flagship "${slug}"`);
  return f;
};
