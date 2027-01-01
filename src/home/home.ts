// The home page's moving parts that are not the stone itself.
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Headlines arrive word by word. The text stays whole for screen readers.
for (const h of document.querySelectorAll<HTMLElement>("[data-words]")) {
  if (still) break;
  const text = h.textContent?.trim() ?? "";
  h.setAttribute("aria-label", text);
  h.replaceChildren(
    ...text.split(/\s+/).flatMap((w, i) => {
      const outer = document.createElement("span");
      const inner = document.createElement("span");
      outer.className = "w";
      outer.setAttribute("aria-hidden", "true");
      inner.textContent = w;
      inner.style.setProperty("--d", `${i * 55}ms`);
      outer.append(inner);
      return [outer, document.createTextNode(" ")];
    }),
  );
  new IntersectionObserver(
    ([e]) => h.classList.toggle("in", e.isIntersecting),
    { threshold: 0.2 },
  ).observe(h);
}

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

// A screen leans toward the pointer.
if (!still)
  for (const box of document.querySelectorAll<HTMLElement>("[data-tilt]"))
    box.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      box.style.setProperty(
        "--rx",
        `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`,
      );
      box.style.setProperty(
        "--ry",
        `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`,
      );
    });

// The stone is heavy, so the words come first and it follows.
const canvas = document.querySelector<HTMLCanvasElement>("#stone");
if (canvas)
  requestAnimationFrame(() => {
    import("./stone").then((m) => m.start(canvas)).catch(() => canvas.remove());
  });

// The chapter readout: the number and name of the section in the middle of the screen.
const rail = document.querySelector<HTMLElement>("[data-rail]");
const chapters = [...document.querySelectorAll<HTMLElement>("[data-name]")];
if (rail && chapters.length) {
  const num = rail.querySelector<HTMLElement>("[data-rail-num]");
  const name = rail.querySelector<HTMLElement>("[data-rail-name]");
  const total = String(chapters.length).padStart(2, "0");
  const at = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        const i = chapters.indexOf(e.target as HTMLElement);
        if (num)
          num.textContent = `${String(i + 1).padStart(2, "0")} / ${total}`;
        if (name) name.textContent = chapters[i].dataset.name ?? "";
        // The opening screen has its own readout along the bottom.
        rail.classList.toggle("first", i === 0);
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  for (const c of chapters) at.observe(c);
}
