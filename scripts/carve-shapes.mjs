#!/usr/bin/env node
// Turns two real models into the point clouds the home page's stone is carved
// into, public/media/knight.bin and visor.bin:
//
//   node scripts/carve-shapes.mjs <knight.glb> <visor.glb>
//
//   knight.glb  the Live Game Engine's assets/models/kaykit/Knight.glb (CC0)
//   visor.glb   public/media/visor.glb
//
// Format: 48,000 points a file, each four little-endian int16
// (x, y, z, tint) scaled by 1/16000. Points are in random order, so a phone can
// draw the first part of each shape and still get the whole of it.
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const [knight, visor] = process.argv.slice(2);
if (!knight || !visor)
  throw new Error("usage: carve-shapes.mjs <knight.glb> <visor.glb>");
const server = await createServer({
  configFile: false,
  root: process.cwd(),
  logLevel: "error",
  server: { port: 0 },
  appType: "custom",
});
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(e.message));
await page.route("**/carve", (r) =>
  r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
);
await page.route("**/knight-in", (r) =>
  r.fulfill({ body: readFileSync(knight) }),
);
await page.route("**/visor-in", (r) =>
  r.fulfill({ body: readFileSync(visor) }),
);
await page.goto(`${base}carve`);
const out = await page.evaluate(async () => {
  const T = await import("/node_modules/three/build/three.module.js");
  const { GLTFLoader } = await import(
    "/node_modules/three/examples/jsm/loaders/GLTFLoader.js"
  );
  const N = 48000;
  const load = async (u) => new GLTFLoader().loadAsync(u);
  const sample = (root, turn, dark) => {
    root.updateMatrixWorld(true);
    const tris = [];
    const v = [new T.Vector3(), new T.Vector3(), new T.Vector3()];
    root.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      const g = o.geometry;
      const n = g.index ? g.index.count : g.attributes.position.count;
      const tint = dark(o);
      for (let i = 0; i < n; i += 3) {
        for (let k = 0; k < 3; k++) {
          o.getVertexPosition(g.index ? g.index.getX(i + k) : i + k, v[k]);
          v[k].applyMatrix4(o.matrixWorld).applyEuler(turn);
        }
        const area = new T.Vector3()
          .subVectors(v[1], v[0])
          .cross(new T.Vector3().subVectors(v[2], v[0]))
          .length();
        tris.push({ a: v.map((x) => x.clone()), area, tint });
      }
    });
    const box = new T.Box3();
    for (const t of tris) for (const x of t.a) box.expandByPoint(x);
    const c = box.getCenter(new T.Vector3());
    const s = 2 / Math.max(...box.getSize(new T.Vector3()).toArray());
    const sum = [];
    let total = 0;
    for (const t of tris) {
      total += t.area;
      sum.push(total);
    }
    const data = new Int16Array(N * 4);
    for (let i = 0; i < N; i++) {
      const r = Math.random() * total;
      let lo = 0;
      let hi = sum.length - 1;
      while (lo < hi) {
        const m = (lo + hi) >> 1;
        if (sum[m] < r) lo = m + 1;
        else hi = m;
      }
      const t = tris[lo];
      let a = Math.random();
      let b = Math.random();
      if (a + b > 1) {
        a = 1 - a;
        b = 1 - b;
      }
      const p = t.a[0]
        .clone()
        .addScaledVector(t.a[1].clone().sub(t.a[0]), a)
        .addScaledVector(t.a[2].clone().sub(t.a[0]), b)
        .sub(c)
        .multiplyScalar(s);
      data.set(
        [p.x, p.y, p.z, t.tint].map((x) => Math.round(x * 16000)),
        i * 4,
      );
    }
    let bin = "";
    const bytes = new Uint8Array(data.buffer);
    for (let i = 0; i < bytes.length; i += 8192)
      bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(bin);
  };
  const k = await load("/knight-in");
  const names = [];
  k.scene.traverse((o) => {
    if (o.isMesh) names.push(o.name);
  });
  // The hero raises the sword: one frame of the model's own animation.
  for (const o of k.scene.getObjectsByProperty("isMesh", true))
    if (/crossbow|2H_|Badge|Rectangle|Spike|_Offhand/i.test(o.name))
      o.visible = false;
  const mixer = new T.AnimationMixer(k.scene);
  const clip =
    k.animations.find((a) => /1H_Melee_Attack_Chop$/i.test(a.name)) ??
    k.animations[0];
  mixer.clipAction(clip).play();
  mixer.setTime(clip.duration * 0.3);
  const knightData = sample(k.scene, new T.Euler(0, 0, 0), (o) =>
    /sword|shield|cape|helmet/i.test(o.name) ? 1 : 0,
  );
  const vis = await load("/visor-in");
  const visorData = sample(vis.scene, new T.Euler(-Math.PI / 2, 0, 0), (o) =>
    /strap|battery|pod|cap_|screw|leg/.test(o.name) ? 1 : 0,
  );
  return {
    names,
    clip: clip.name,
    clips: k.animations.map((a) => a.name),
    data: [knightData, visorData],
  };
});
console.log(
  out.names.join(" "),
  "|",
  out.clip,
  "|",
  out.clips.filter((c) => /1H|Cheer/.test(c)).join(" "),
);
for (const [i, name] of ["knight", "visor"].entries())
  writeFileSync(`public/media/${name}.bin`, Buffer.from(out.data[i], "base64"));
await browser.close();
await server.close();
