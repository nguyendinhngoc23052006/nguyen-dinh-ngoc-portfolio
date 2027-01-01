// The stone: one body of particles behind the whole home page. Each section
// marked data-shape names what it is carved into and wears its own palette
// (styles/worlds.css). Scrolling from one to the next flies the same particles
// from the old shape to the new one, and the background follows.
// Everything per particle happens on the graphics card; each frame the page
// only sets a few numbers. With no WebGL the sections keep their plain colour.
import * as T from "three";
import { carve, FULL } from "./shapes";

const TRAIL = 8;
const BANDS = 24;

const vertex = /* glsl */ `
attribute vec4 aFrom; attribute vec4 aTo; attribute vec4 aRand;
uniform float uMix, uTime, uSize, uStill, uFacetA, uFacetB, uWaveA, uWaveB, uTurn;
uniform vec4 uTrail[${TRAIL}]; uniform float uBands[${BANDS}];
varying float vTint, vHeat, vGlint; varying float vShade;

vec3 swirl(vec3 p) {
  return vec3(sin(p.y*2.1+uTime*.5)+cos(p.z*1.7-uTime*.3), sin(p.z*1.9-uTime*.4)+cos(p.x*2.3+uTime*.2), sin(p.x*1.8+uTime*.35)+cos(p.y*2.2-uTime*.45));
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
  float t = clamp((uMix*1.7 - aRand.x*.7), 0., 1.);
  t = t*t*(3.-2.*t);
  float fly = sin(3.14159*t);
  vec3 a = sound(aFrom.xyz, uWaveA), b = sound(aTo.xyz, uWaveB);
  vec3 p = mix(a, b, t);
  float w = fly*(aRand.y-.2)*2.4;
  p.xz = mat2(cos(w),-sin(w),sin(w),cos(w))*p.xz;
  p += swirl(p*1.2+aRand.xyz)*fly*(.22+.4*aRand.z);
  p += swirl(p*2.6+aRand.w*6.)*.006*uStill;
  // A few loose grains drift around the shape.
  float loose = step(.982, aRand.w)*uStill;
  p += loose*(aRand.xyz-.5)*vec3(1.7,1.7,2.) + loose*.2*swirl(aRand.xyz*4.);

  vec4 world = modelMatrix*vec4(p,1.);
  float heat = 0.;
  for (int i=0;i<${TRAIL};i++) {
    vec2 d = world.xy-uTrail[i].xy;
    float g = exp(-dot(d,d)*9.);
    vec2 push = uTrail[i].zw*g*(.5+aRand.z);
    world.xy += push + normalize(d+1e-4)*length(push)*.45;
    world.z += length(push)*(aRand.x-.3);
    heat += length(push);
  }
  vec4 eye = viewMatrix*world;
  gl_Position = projectionMatrix*eye;
  gl_PointSize = uSize*(.65+.75*aRand.y)*(1.+fly*.5)/-eye.z;
  float tint = mix(aFrom.w*(1.-uFacetA), aTo.w*(1.-uFacetB), t);
  float facet = mix(aFrom.w*uFacetA, aTo.w*uFacetB, t);
  vTint = tint;
  float beat = abs(sin(facet*40.+uTurn*2.3+facet*9.));
  float gem = mix(uFacetA,uFacetB,t);
  vGlint = gem*pow(beat, 14.);
  vShade = mix(1., .42+.75*pow(beat,1.6), gem);
  vHeat = clamp(heat*5.,0.,1.)+fly*.18;
}`;
const fragment = /* glsl */ `
precision mediump float;
uniform vec3 uMain, uSoft, uHot, uBack;
varying float vTint, vHeat, vGlint, vShade;
void main() {
  vec2 q = gl_PointCoord*2.-1.;
  float r = dot(q,q);
  if (r>1.) discard;
  float light = .62+.5*max(0., dot(vec3(q.x,-q.y,sqrt(1.-r)), normalize(vec3(-.5,.75,.6))));
  vec3 c = mix(uMain, uSoft, vTint)*vShade*light;
  c = mix(c, uHot, clamp(vHeat,0.,1.));
  c = mix(c, vec3(1.,1.,.94), clamp(vGlint,0.,.9));
  gl_FragColor = vec4(c,1.);
  #include <colorspace_fragment>
}`;

interface Look {
  back: T.Color;
  main: T.Color;
  soft: T.Color;
  hot: T.Color;
}

export function start(canvas: HTMLCanvasElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scenes = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
  if (!scenes.length) return;
  const small = window.innerWidth < 760;
  const n = small ? 20000 : FULL;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 1.5));
  const names = scenes.map((s) => s.dataset.shape ?? "stone");

  const looks: Look[] = scenes.map((s) => {
    const css = getComputedStyle(s);
    const c = (k: string) => new T.Color(css.getPropertyValue(k).trim());
    return {
      back: c("--bg"),
      main: c("--grain"),
      soft: c("--grain-2"),
      hot: c("--spark"),
    };
  });
  const buffers: Record<string, T.BufferAttribute> = {};
  for (const k of new Set(names)) {
    const points = carve(k, n, (real) => {
      buffers[k].array.set(real);
      buffers[k].needsUpdate = true;
    });
    buffers[k] = new T.BufferAttribute(points, 4);
  }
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
    uBack: { value: new T.Color() },
  };
  const points = new T.Points(
    geometry,
    new T.ShaderMaterial({
      uniforms,
      vertexShader: vertex,
      fragmentShader: fragment,
    }),
  );
  points.frustumCulled = false;
  const scene = new T.Scene();
  scene.background = new T.Color();
  scene.add(points);
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.z = 6;

  let cuts = 0;
  let halfH = 1;
  let halfW = 1;
  // The free space between the name and the words, in the scene's units.
  const room = { size: 0, middle: 0 };
  const resize = () => {
    const w = window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan((16 * Math.PI) / 180) * 6;
    halfW = halfH * camera.aspect;
    const name = document.querySelector(".hero .display");
    const words = document.querySelector(".hero-say");
    if (name && words) {
      const from = name.getBoundingClientRect().bottom + window.scrollY;
      const to = words.getBoundingClientRect().top + window.scrollY;
      room.size = Math.max(0, ((to - from) / h) * 2 * halfH);
      room.middle = halfH * (1 - (from + to) / h);
    }
    uniforms.uSize.value =
      h * renderer.getPixelRatio() * (small ? 0.03 : 0.0215) * 1.14 ** cuts;
  };
  window.addEventListener("resize", resize);
  resize();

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

  const frame = (now: number) => {
    const dt = Math.min(0.05, Math.max(0, now - before) / 1000);
    // A machine that cannot keep up draws fewer grains rather than fewer frames.
    slow = now - before > 30 ? slow + 1 : Math.max(0, slow - 0.5);
    before = now;
    if (slow > 24 && cuts < 3) {
      cuts++;
      slow = 0;
      geometry.setDrawRange(0, Math.round(n * 0.62 ** cuts));
      if (cuts === 1) renderer.setPixelRatio(1);
      resize();
    }
    if (!still) time += dt;
    const target = place();
    if (Math.abs(target - at) > 1.6) at = target - Math.sign(target - at);
    at += (target - at) * (still ? 1 : 1 - Math.exp(-dt * 5.5));
    if (Math.abs(target - at) < 0.0005) at = target;
    const i = Math.min(scenes.length - 1, Math.floor(at));
    const j = Math.min(scenes.length - 1, i + 1);
    const m = at - i;
    geometry.setAttribute("aFrom", buffers[names[i]]);
    geometry.setAttribute("aTo", buffers[names[j]]);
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
    const face: Record<string, number> = {
      knight: 0.25,
      visor: -0.65,
      market: -0.42,
      wave: -0.35,
      wall: -0.3,
      board: 0.6,
      people: 0.2,
    };
    const goal = isStone
      ? turn
      : (face[near] ?? 0) + Math.sin(time * 0.45) * 0.28;
    const full = Math.PI * 2;
    let diff = (goal - points.rotation.y) % full;
    if (diff > Math.PI) diff -= full;
    if (diff < -Math.PI) diff += full;
    points.rotation.y += diff * (isStone ? 0.12 : 0.045) + lean.x * 0.02;
    uniforms.uTurn.value = points.rotation.y;
    const tilt: Record<string, number> = {
      stone: 0.32,
      board: 0.62,
      visor: 0.24,
      people: 0.26,
      wall: 0.2,
      market: 0.14,
    };
    points.rotation.x +=
      ((tilt[near] ?? 0.04) - lean.y - points.rotation.x) * 0.06;
    const wide = camera.aspect > 1.05;
    const scale = wide
      ? Math.min(1.18, halfW * 0.44)
      : Math.min(0.9, halfW * 0.78);
    // Some shapes are wide and flat, some tall: each fills the same space.
    const fit: Record<string, number> = {
      visor: 1.4,
      market: 0.84,
      wave: 0.86,
      wall: 0.82,
      board: 1.12,
    };
    zoom += ((fit[near] ?? 1) - zoom) * 0.06;
    // On a phone the opening stone fits between the name and the words below it.
    const top = wide ? 0 : Math.max(0, 1 - at);
    points.scale.setScalar(
      (scale + (Math.min(scale, room.size * 0.6) - scale) * top) * zoom,
    );
    points.position.set(
      wide ? halfW * 0.44 : 0,
      wide ? 0 : halfH * 0.38 * (1 - top) + room.middle * top,
      0,
    );
    renderer.render(scene, camera);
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
