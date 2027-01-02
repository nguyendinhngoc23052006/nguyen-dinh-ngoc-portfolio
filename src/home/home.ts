// The home page's moving parts that are not the stone itself.
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Clips play only while they are on screen, and not once the reader has
// paused them. With reduced motion they start paused.
let paused = still;
const loops = new IntersectionObserver((es) => {
  for (const e of es) {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting && !paused) v.play().catch(() => {});
    else v.pause();
  }
});
for (const v of document.querySelectorAll<HTMLVideoElement>("[data-loop]"))
  loops.observe(v);

const reel = document.querySelector<HTMLElement>("[data-reel]");
const pause = document.querySelector<HTMLButtonElement>("[data-reel-pause]");
const label = () => {
  reel?.classList.toggle("off", paused);
  if (pause)
    pause.textContent =
      (paused ? pause.dataset.play : pause.dataset.stop) ?? "";
};
pause?.addEventListener("click", () => {
  paused = !paused;
  label();
  for (const v of reel?.querySelectorAll("video") ?? [])
    if (paused) v.pause();
    else v.play().catch(() => {});
});
label();

const menu = document.querySelector<HTMLElement>("[data-menu]");
menu?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) menu.hidePopover();
});

// The top bar wears the colours of whatever is under it.
const bar = document.querySelector<HTMLElement>("[data-bar]");
const worlds = [
  ...document.querySelectorAll<HTMLElement>("main .world, footer.world"),
].filter((s) => !s.closest("[popover]"));
let queued = false;
const dress = () => {
  queued = false;
  let now = worlds[0];
  for (const w of worlds) {
    const r = w.getBoundingClientRect();
    if (r.top <= 40 && r.bottom > 40) now = w;
  }
  const world = [...now.classList].find((c) => c.startsWith("w-"));
  if (bar && world && !bar.classList.contains(world))
    bar.className = `bar world ${world}`;
};
window.addEventListener(
  "scroll",
  () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(dress);
    }
  },
  { passive: true },
);
dress();

// The stone is heavy, so the words come first and it follows.
const canvas = document.querySelector<HTMLCanvasElement>("#stone");
if (canvas)
  requestAnimationFrame(() => {
    import("./stone").then((m) => m.start(canvas)).catch(() => canvas.remove());
  });
