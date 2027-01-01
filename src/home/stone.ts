// The stone: one body of light behind the whole home page. Each section marked
// data-shape names what it is carved into and wears its own palette
// (styles/worlds.css). Scrolling from one to the next flies the same grains
// from the old shape to the new one in a sweep, and the room's colour follows.
// Grains add light where they overlap, blur with distance from the focus, and
// a bloom pass lets the dense parts glow. Everything per grain happens on the
// graphics card; each frame the page only sets a few numbers. With no WebGL the
// sections keep their plain colour.
import * as T from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { carve, type Shape } from "./shapes";

const TRAIL = 8;
const BANDS = 24;
const FOCUS = 6;

const vertex = /* glsl */ `
attribute vec4 aFrom; attribute vec4 aTo; attribute vec4 aRand;
uniform float uMix, uTime, uSize, uStill, uFacetA, uFacetB, uWaveA, uWaveB, uTurn, uIntro, uGain;
uniform vec3 uMain, uSoft, uHot, uSpark;
uniform vec4 uTrail[${TRAIL}]; uniform float uBands[${BANDS}];
varying vec3 vColor; varying float vCore;

vec3 flow(vec3 p) {
  return vec3(sin(p.y*1.7+uTime*.31)+sin(p.z*2.3-uTime*.23),
              sin(p.z*1.9-uTime*.27)+sin(p.x*2.1+uTime*.19),
              sin(p.x*1.6+uTime*.29)+sin(p.y*2.4-uTime*.21));
}
vec3 sound(vec3 p, float on) {
  if (on < .5) return p;
  float at = clamp((p.x+1.3)/2.6,0.,.999)*${BANDS}.;
  int i = int(at); float lift = 0.;
  for (int k=0;k<${BANDS};k++) if (k==i) lift = uBands[k];
  float idle = .5+.5*sin(uTime*2.2 - p.x*5.);
  return vec3(p.x, p.yz*(.72+idle*.3+lift*1.9));
}
void main() {
  // A few grains are dust: they drift through the whole room, near and far.
  bool dust = aRand.w > .966;
  // Grains leave in a wave from left to right, each a little early or late.
  float order = aRand.x*.45 + clamp((aFrom.x+1.3)/2.6, 0., 1.)*.4;
  float t = clamp(uMix*1.85 - order, 0., 1.);
  t = t*t*t*(t*(t*6.-15.)+10.);
  float fly = sin(3.14159*t);
  vec3 p = mix(sound(aFrom.xyz, uWaveA), sound(aTo.xyz, uWaveB), t);
  // In flight they burst outward and swirl, then settle into the new shape.
  p += normalize(p + (aRand.xyz-.5)*.6 + 1e-4)*fly*(.3+.8*aRand.z);
  float w = fly*(aRand.y-.35)*3.;
  p.xz = mat2(cos(w),-sin(w),sin(w),cos(w))*p.xz;
  p += flow(p*1.1 + aRand.xyz*3.)*fly*.16;
  p += flow(p*2.4 + aRand.w*7.)*.004*uStill;
  // The entrance: from a wide cloud into the shape.
  vec3 far = normalize(aRand.xyz-.5+1e-3)*(2.4+aRand.w*4.);
  float e = clamp(uIntro*1.5 - aRand.y*.5, 0., 1.);
  e = 1.-pow(1.-e, 3.);
  p = mix(far + flow(far*.5)*.25, p, e);

  vec4 world = modelMatrix*vec4(p, 1.);
  if (dust) {
    vec3 d = (aRand.xyz-.5)*vec3(10., 6.5, 8.);
    d += flow(d*.3 + aRand.w*20.)*.4;
    d.y = mod(d.y + uTime*(.03+.06*aRand.z) + 3.25, 6.5) - 3.25;
    world = vec4(d, 1.);
  }
  float heat = 0.;
  for (int i=0; i<${TRAIL}; i++) {
    vec2 d = world.xy - uTrail[i].xy;
    float g = exp(-dot(d,d)*9.);
    vec2 push = uTrail[i].zw*g*(.5+aRand.z);
    world.xy += push + normalize(d+1e-4)*length(push)*.45;
    world.z += length(push)*(aRand.x-.3);
    heat += length(push);
  }
  vec4 eye = viewMatrix*world;
  gl_Position = projectionMatrix*eye;
  float depth = -eye.z;
  // Out of focus: bigger and fainter, as a lens would draw it.
  float coc = abs(depth - ${FOCUS}.);
  float blur = 1. + coc*coc*1.5;
  gl_PointSize = uSize*(.35+.9*aRand.y*aRand.y)*(1.+fly*.6)*blur/depth;

  float tint = mix(aFrom.w*(1.-uFacetA), aTo.w*(1.-uFacetB), t);
  float facet = mix(aFrom.w*uFacetA, aTo.w*uFacetB, t);
  float gem = mix(uFacetA, uFacetB, t);
  float beat = abs(sin(facet*40. + uTurn*2.3 + facet*9.));
  float glint = gem*pow(beat, 10.);
  float shade = mix(1., .3+.95*pow(beat, 1.5), gem);
  float twinkle = pow(.5+.5*sin(uTime*(.7+aRand.z*2.3) + aRand.w*60.), 14.)*step(.84, aRand.z);
  // Light falls off toward the back of the shape.
  float front = clamp(1.2 - (depth - ${FOCUS}.)*.6, .3, 1.3);
  vec3 c = mix(uMain, uSoft, tint)*shade*front;
  c = mix(c, uHot, clamp(heat*5. + fly*.3, 0., 1.));
  c += uSpark*(glint*1.6 + twinkle*1.3);
  if (dust) c = mix(uMain, uSpark, .4)*.6;
  vColor = c*uGain*(.35 + .65*e)/blur*(dust ? .6 : 1.);
  vCore = clamp(glint + twinkle, 0., 1.);
}`;
const fragment = /* glsl */ `
precision highp float;
varying vec3 vColor; varying float vCore;
void main() {
  vec2 q = gl_PointCoord*2.-1.;
  float r = dot(q, q);
  if (r > 1.) discard;
  // A soft halo around a bright core: the grain is light, not a dot.
  float glow = exp(-r*4.5)*.5 + exp(-r*20.)*(1.+vCore*1.5);
  gl_FragColor = vec4(vColor*glow, 1.);
  #include <colorspace_fragment>
}`;

interface Look {
  back: T.Color;
  main: T.Color;
  soft: T.Color;
  hot: T.Color;
  spark: T.Color;
}

export function start(canvas: HTMLCanvasElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scenes = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
  if (!scenes.length) return;
  const small = window.innerWidth < 760;
  const n = small ? 32000 : 90000;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const names = scenes.map((s) => s.dataset.shape ?? "stone");

  const looks: Look[] = scenes.map((s) => {
    const css = getComputedStyle(s);
    const c = (k: string) => new T.Color(css.getPropertyValue(k).trim());
    return {
      back: c("--bg"),
      main: c("--grain"),
      soft: c("--grain-2"),
      hot: c("--hot"),
      spark: c("--spark"),
    };
  });
  // Each shape is carved the first time it is needed, so the opening stone
  // does not wait for the rest.
  const buffers: Record<string, T.BufferAttribute> = {};
  const shape = (k: string) => {
    if (!buffers[k]) {
      const points: Shape = carve(k, n, (real) => {
        buffers[k].array.set(real);
        buffers[k].needsUpdate = true;
      });
      buffers[k] = new T.BufferAttribute(points, 4);
    }
    return buffers[k];
  };
  const rand = new Float32Array(n * 4).map(() => Math.random());
  const geometry = new T.BufferGeometry();
  geometry.setAttribute(
    "position",
    new T.BufferAttribute(new Float32Array(n * 3), 3),
  );
  geometry.setAttribute("aRand", new T.BufferAttribute(rand, 4));
  const uniforms = {
    uMix: { value: 0 },
    uTime: { value: 0 },
    uSize: { value: 1 },
    uGain: { value: 1 },
    uIntro: { value: still ? 1 : 0 },
    uStill: { value: still ? 0 : 1 },
    uTurn: { value: 0 },
    uFacetA: { value: 0 },
    uFacetB: { value: 0 },
    uWaveA: { value: 0 },
    uWaveB: { value: 0 },
    uTrail: { value: Array.from({ length: TRAIL }, () => new T.Vector4()) },
    uBands: { value: new Array(BANDS).fill(0) as number[] },
    uMain: { value: new T.Color() },
    uSoft: { value: new T.Color() },
    uHot: { value: new T.Color() },
    uSpark: { value: new T.Color() },
  };
  const points = new T.Points(
    geometry,
    new T.ShaderMaterial({
      uniforms,
      vertexShader: vertex,
      fragmentShader: fragment,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  points.frustumCulled = false;
  const scene = new T.Scene();
  scene.background = new T.Color();
  scene.add(points);
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.z = FOCUS;

  // The glow: only what is already bright spills light around it.
  const composer = new EffectComposer(
    renderer,
    new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType }),
  );
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.85, 0.55, 0.32);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // A machine that cannot keep up loses sharpness first, then grains, then glow.
  let cuts = 0;
  let gain = 1;
  let halfH = 1;
  let halfW = 1;
  // The free space between the name and the words, in the scene's units.
  const room = { size: 0, middle: 0 };
  const resize = () => {
    const w = window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan((16 * Math.PI) / 180) * FOCUS;
    halfW = halfH * camera.aspect;
    const name = document.querySelector(".hero .display");
    const words = document.querySelector(".hero-say .claim");
    if (name && words) {
      const from = name.getBoundingClientRect().bottom + window.scrollY;
      const to = words.getBoundingClientRect().top + window.scrollY;
      room.size = Math.max(0, ((to - from) / h) * 2 * halfH);
      room.middle = halfH * (1 - (from + to) / h);
    }
    const drawn =
      geometry.drawRange.count === Infinity ? n : geometry.drawRange.count;
    // Fewer grains each carry more light, so a shape stays as bright.
    uniforms.uSize.value =
      h * renderer.getPixelRatio() * (small ? 0.019 : 0.0165) * 1.12 ** cuts;
    gain = Math.min(1.6, 0.62 * Math.sqrt(48000 / drawn));
    bloom.strength = small ? 0.6 : 0.85;
  };
  window.addEventListener("resize", resize);
  resize();
  // The room is measured from text, which moves once the fonts arrive.
  document.fonts?.ready.then(resize);

  // The hand in the grains: a short trail of where the pointer was and how fast.
  const hand = new T.Vector2(9, 9);
  const last = new T.Vector2(9, 9);
  let slot = 0;
  let gap = 0;
  const lean = new T.Vector2();
  window.addEventListener(
    "pointermove",
    (e) => {
      hand.set(
        ((e.clientX / window.innerWidth) * 2 - 1) * halfW,
        -((e.clientY / window.innerHeight) * 2 - 1) * halfH,
      );
      if (last.x === 9) last.copy(hand);
    },
    { passive: true },
  );

  let analyser: AnalyserNode | null = null;
  let heard = new Uint8Array(0);
  window.addEventListener("voice", (e) => {
    analyser = (e as CustomEvent<AnalyserNode>).detail;
    heard = new Uint8Array(analyser.frequencyBinCount);
  });

  // Where the reader is: 2.4 means shape 2 is 40% of the way to shape 3.
  const place = () => {
    const vh = window.innerHeight;
    let at = 0;
    for (let i = 1; i < scenes.length; i++) {
      const top = scenes[i].getBoundingClientRect().top;
      at = i - 1 + Math.min(1, Math.max(0, 1 - top / (vh * 0.95)));
      if (at < i) break;
    }
    return at;
  };
  let at = place();
  let time = 0;
  let before = performance.now();
  let slow = 0;
  let turn = 0;
  let zoom = 1;
  const face: Record<string, number> = {
    knight: 0.25,
    visor: -0.65,
    market: -0.42,
    wave: -0.35,
    wall: -0.3,
    board: 0.6,
    people: 0.2,
  };
  const tilt: Record<string, number> = {
    stone: 0.32,
    board: 0.62,
    visor: 0.24,
    people: 0.26,
    wall: 0.2,
    market: 0.14,
  };
  // Some shapes are wide and flat, some tall: each fills the same space.
  const fit: Record<string, number> = {
    visor: 1.4,
    market: 0.84,
    wave: 0.86,
    wall: 0.82,
    board: 1.12,
  };

  const frame = (now: number) => {
    const dt = Math.min(0.05, Math.max(0, now - before) / 1000);
    slow = now - before > 30 ? slow + 1 : Math.max(0, slow - 0.5);
    before = now;
    if (slow > 24 && cuts < 4) {
      cuts++;
      slow = 0;
      if (cuts === 1) renderer.setPixelRatio(1);
      if (cuts === 2) geometry.setDrawRange(0, Math.round(n * 0.6));
      if (cuts === 3) bloom.enabled = false;
      if (cuts === 4) geometry.setDrawRange(0, Math.round(n * 0.36));
      resize();
    }
    if (!still) {
      time += dt;
      uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt / 2.6);
    }
    const target = place();
    if (Math.abs(target - at) > 1.6) at = target - Math.sign(target - at);
    at += (target - at) * (still ? 1 : 1 - Math.exp(-dt * 5.5));
    if (Math.abs(target - at) < 0.0005) at = target;
    const i = Math.min(scenes.length - 1, Math.floor(at));
    const j = Math.min(scenes.length - 1, i + 1);
    const m = at - i;
    geometry.setAttribute("aFrom", shape(names[i]));
    geometry.setAttribute("aTo", shape(names[j]));
    uniforms.uMix.value = m;
    uniforms.uFacetA.value = names[i] === "stone" ? 1 : 0;
    uniforms.uFacetB.value = names[j] === "stone" ? 1 : 0;
    uniforms.uWaveA.value = names[i] === "wave" ? 1 : 0;
    uniforms.uWaveB.value = names[j] === "wave" ? 1 : 0;
    uniforms.uTime.value = time;
    // The colours turn over early, before the next section's words come into view.
    const c = T.MathUtils.smoothstep(m, 0.02, 0.26);
    uniforms.uMain.value.lerpColors(looks[i].main, looks[j].main, c);
    uniforms.uSoft.value.lerpColors(looks[i].soft, looks[j].soft, c);
    uniforms.uHot.value.lerpColors(looks[i].hot, looks[j].hot, c);
    uniforms.uSpark.value.lerpColors(looks[i].spark, looks[j].spark, c);
    (scene.background as T.Color).lerpColors(looks[i].back, looks[j].back, c);

    if (!still) {
      gap += dt;
      const trail = uniforms.uTrail.value;
      for (const v of trail) {
        v.z *= Math.exp(-dt * 3.2);
        v.w *= Math.exp(-dt * 3.2);
      }
      if (gap > 0.03 && hand.x !== 9) {
        const v = trail[slot];
        const vx = T.MathUtils.clamp((hand.x - last.x) * 0.55, -0.3, 0.3);
        const vy = T.MathUtils.clamp((hand.y - last.y) * 0.55, -0.3, 0.3);
        if (Math.hypot(vx, vy) > 0.004) {
          v.set(hand.x, hand.y, vx, vy);
          slot = (slot + 1) % TRAIL;
        }
        last.copy(hand);
        gap = 0;
      }
      lean.x += (((hand.x === 9 ? 0 : hand.x) / halfW) * 0.22 - lean.x) * 0.05;
      lean.y += (((hand.x === 9 ? 0 : hand.y) / halfH) * 0.14 - lean.y) * 0.05;
    }
    const bands = uniforms.uBands.value;
    if (analyser) analyser.getByteFrequencyData(heard);
    for (let k = 0; k < BANDS; k++) {
      const mirror = Math.abs(k - (BANDS - 1) / 2) * 2;
      const v = heard.length ? heard[Math.floor(2 + mirror * 1.6)] / 255 : 0;
      bands[k] += (v - bands[k]) * 0.35;
    }

    // The stone turns all the way round; everything else sways, face to reader.
    const near = names[Math.round(at)];
    turn += dt * (still ? 0 : 0.32);
    const isStone = near === "stone";
    const goal = isStone
      ? turn
      : (face[near] ?? 0) + Math.sin(time * 0.45) * 0.28;
    const full = Math.PI * 2;
    let diff = (goal - points.rotation.y) % full;
    if (diff > Math.PI) diff -= full;
    if (diff < -Math.PI) diff += full;
    points.rotation.y += diff * (isStone ? 0.12 : 0.045) + lean.x * 0.02;
    uniforms.uTurn.value = points.rotation.y;
    points.rotation.x +=
      ((tilt[near] ?? 0.04) - lean.y - points.rotation.x) * 0.06;
    const wide = camera.aspect > 1.05;
    const scale = wide
      ? Math.min(1.18, halfW * 0.44)
      : Math.min(0.9, halfW * 0.78);
    zoom += ((fit[near] ?? 1) - zoom) * 0.06;
    // On a phone the opening stone fits between the name and the words below it.
    const top = wide ? 0 : Math.max(0, 1 - at);
    // Never smaller than half: packed any tighter, the grains burn into one white spot.
    const fitted = Math.min(scale, Math.max(scale * 0.5, room.size * 0.5));
    const size = (scale + (fitted - scale) * top) * zoom;
    points.scale.setScalar(size);
    // A shape drawn smaller packs the same grains into less screen: each gives less light.
    uniforms.uGain.value = gain * Math.min(1, (size / 1.18) ** 1.2 + 0.15);
    points.position.set(
      wide ? halfW * 0.44 : 0,
      wide ? 0 : halfH * 0.38 * (1 - top) + room.middle * top,
      0,
    );
    composer.render(dt);
  };

  const showing = new Set<Element>();
  const run = () => {
    const on = showing.size > 0 && !document.hidden;
    before = performance.now();
    renderer.setAnimationLoop(on ? frame : null);
  };
  const seen = new IntersectionObserver((es) => {
    for (const e of es)
      if (e.isIntersecting) showing.add(e.target);
      else showing.delete(e.target);
    run();
  });
  for (const s of scenes) seen.observe(s);
  document.addEventListener("visibilitychange", run);
  document.documentElement.classList.add("has-stone");
}
