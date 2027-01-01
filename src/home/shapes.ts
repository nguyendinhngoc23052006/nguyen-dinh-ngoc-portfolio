// What the stone is carved into. Every shape is N points of (x, y, z, tint) in a
// box about two units wide. Two are sampled from real models by
// scripts/carve-shapes.mjs; the rest are drawn here.
import baskets from "../components/trading-baskets.json";

export const FULL = 48000;
export type Shape = Float32Array;
type V = [number, number, number];
const rnd = Math.random;

/** Fills a shape from a weighted list of parts, each returning one point. */
function build(
  n: number,
  parts: [number, () => [number, number, number, number]][],
): Shape {
  const total = parts.reduce((s, [w]) => s + w, 0);
  const out = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    let r = rnd() * total;
    let k = 0;
    while (k < parts.length - 1 && r > parts[k][0]) r -= parts[k++][0];
    out.set(parts[k][1](), i * 4);
  }
  return out;
}

const boxPoint = (c: V, s: V): V => {
  const faces = [s[1] * s[2], s[0] * s[2], s[0] * s[1]];
  let r = rnd() * (faces[0] + faces[1] + faces[2]);
  let axis = 0;
  while (axis < 2 && r > faces[axis]) r -= faces[axis++];
  const p = s.map((d) => (rnd() - 0.5) * d) as V;
  p[axis] = ((rnd() < 0.5 ? -1 : 1) * s[axis]) / 2;
  return [p[0] + c[0], p[1] + c[1], p[2] + c[2]];
};
const box = (
  c: V,
  s: V,
  tint: number,
): [number, () => [number, number, number, number]] => [
  s[0] * s[1] + s[1] * s[2] + s[0] * s[2],
  () => [...boxPoint(c, s), tint],
];
const wire = (
  a: V,
  b: V,
  r: number,
  tint: number,
  weight = 1,
): [number, () => [number, number, number, number]] => [
  Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * r * 7 * weight,
  () => {
    const t = rnd();
    return [
      a[0] + (b[0] - a[0]) * t + (rnd() - 0.5) * r,
      a[1] + (b[1] - a[1]) * t + (rnd() - 0.5) * r,
      a[2] + (b[2] - a[2]) * t + (rnd() - 0.5) * r,
      tint,
    ];
  },
];

/** A brilliant-cut jade. Each facet's own number is its tint, so facets catch
    the light one after another as the stone turns. */
function stone(n: number): Shape {
  const ring = (count: number, r: number, y: number, off: number): V[] =>
    Array.from({ length: count }, (_, i) => {
      const a = ((i + off) / count) * Math.PI * 2;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
  const table = ring(8, 0.56, 0.52, 0);
  const star = ring(8, 0.8, 0.36, 0.5);
  const girdle = ring(16, 1.02, 0.1, 0);
  const lower = ring(8, 0.56, -0.46, 0.5);
  const culet: V = [0, -1.02, 0];
  const f: [V, V, V][] = [];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    const g = 2 * i;
    const at = (k: number) => girdle[k % 16];
    f.push([[0, 0.52, 0], table[i], table[j]]);
    f.push([table[i], star[i], table[j]]);
    f.push([star[i], at(g + 1), at(g)], [star[i], at(g + 2), at(g + 1)]);
    f.push([table[j], star[i], at(g + 2)], [table[j], at(g + 2), star[j]]);
    f.push([lower[i], at(g), at(g + 1)], [lower[i], at(g + 1), at(g + 2)]);
    f.push([lower[i], at(g + 2), lower[j]]);
    f.push([culet, lower[i], lower[j]]);
  }
  return build(
    n,
    f.map(([a, b, c], i) => {
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const area =
        Math.hypot(
          u[1] * v[2] - u[2] * v[1],
          u[2] * v[0] - u[0] * v[2],
          u[0] * v[1] - u[1] * v[0],
        ) / 2;
      const face = ((i * 0.61803) % 1) * 0.98 + 0.01;
      return [
        area,
        () => {
          let s = rnd();
          let t = rnd();
          if (s + t > 1) {
            s = 1 - s;
            t = 1 - t;
          }
          // A third of the points sit on the cut edges, which draws the facets.
          if (rnd() < 0.3) {
            if (rnd() < 0.5) s = 0;
            else t = 1 - s;
          }
          return [
            a[0] + u[0] * s + v[0] * t,
            a[1] + u[1] * s + v[1] * t,
            a[2] + u[2] * s + v[2] * t,
            face,
          ];
        },
      ];
    }),
  );
}

/** An organisation: people as pawns, tier under tier, joined by who reports to whom. */
function people(n: number): Shape {
  const parts: [number, () => [number, number, number, number]][] = [];
  const pawn = (x: number, y: number, z: number, h: number, tint: number) => {
    const r = h * 0.2;
    parts.push([
      h * h * 1.5,
      () => {
        const a = rnd() * Math.PI * 2;
        const pick = rnd();
        if (pick < 0.36) {
          const u = rnd() * 2 - 1;
          const q = Math.sqrt(1 - u * u) * r;
          return [
            x + Math.cos(a) * q,
            y + h * 0.82 + u * r,
            z + Math.sin(a) * q,
            tint,
          ];
        }
        const t = Math.sqrt(rnd());
        const w = r * (1.75 - 1.15 * (1 - t));
        return [
          x + Math.cos(a) * w,
          y + h * 0.62 * (1 - t),
          z + Math.sin(a) * w,
          tint,
        ];
      },
    ]);
  };
  pawn(0, 0.52, 0, 0.5, 1);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const p: V = [Math.cos(a) * 0.52, -0.12, Math.sin(a) * 0.52];
    pawn(p[0], p[1], p[2], 0.38, i === 0 ? 1 : 0);
    parts.push(wire([0, 0.52, 0], [p[0], p[1] + 0.38, p[2]], 0.02, 1));
    for (let j = 0; j < 4; j++) {
      const b = a + (j - 1.5) * 0.4;
      const q: V = [Math.cos(b) * 1.08, -0.82, Math.sin(b) * 1.08];
      pawn(q[0], q[1], q[2], 0.32, j === 1 ? 1 : 0);
      parts.push(wire(p, [q[0], q[1] + 0.32, q[2]], 0.014, 0));
    }
  }
  return build(n, parts);
}

/** The trading chart in three dimensions: a grey range of what holding made of
    each basket, and above it, in amber, what the bot made. */
function market(n: number): Shape {
  const y = (v: number) =>
    ((Math.log(Math.max(v, 0.05)) - Math.log(0.05)) /
      (Math.log(4.4) - Math.log(0.05))) *
      1.7 -
    0.85;
  const at = () => {
    const i = Math.floor(rnd() * baskets.length);
    return {
      x: (i / (baskets.length - 1)) * 2.5 - 1.25,
      hold: baskets[i][0],
      bot: baskets[i][1],
      i,
    };
  };
  return build(n, [
    [
      0.5,
      () => {
        const b = at();
        const z = (rnd() - 0.5) * 0.9;
        const top = y(b.hold) - Math.abs(z) * 0.35;
        return [b.x, rnd() < 0.45 ? top : -0.85 + (top + 0.85) * rnd(), z, 0];
      },
    ],
    [
      0.5,
      () => {
        const b = at();
        const z = (((b.i * 0.618) % 1) - 0.5) * 0.8;
        const a = rnd() * Math.PI * 2;
        const u = rnd() * 2 - 1;
        const q = Math.sqrt(1 - u * u) * 0.021;
        if (rnd() < 0.2)
          return [b.x, y(b.hold) + (y(b.bot) - y(b.hold)) * rnd(), z, 1];
        return [
          b.x + Math.cos(a) * q,
          y(b.bot) + u * 0.021,
          z + Math.sin(a) * q,
          1,
        ];
      },
    ],
  ]);
}

/** A sound wave wrapped into rings. The shader lifts it with the real sound. */
function wave(n: number): Shape {
  return build(n, [
    [
      1,
      () => {
        const x = Math.floor(rnd() * 64) / 63;
        const a = rnd() * Math.PI * 2;
        const envelope = Math.sin(x * Math.PI);
        const r =
          0.05 +
          envelope *
            (0.2 + 0.32 * Math.abs(Math.sin(x * 21) * Math.cos(x * 8.3 + 1)));
        return [
          x * 2.6 - 1.3,
          Math.cos(a) * r,
          Math.sin(a) * r,
          envelope > 0.55 && rnd() < 0.6 ? 1 : 0,
        ];
      },
    ],
  ]);
}

/** Your machines on one side, the platform on the other, a wall between. */
function wall(n: number): Shape {
  const parts: [number, () => [number, number, number, number]][] = [
    [
      1.5,
      () => {
        const a = rnd() * Math.PI * 2;
        const u = rnd() * 2 - 1;
        const q = Math.sqrt(1 - u * u) * 0.4;
        return [-0.92 + Math.cos(a) * q, u * 0.4, Math.sin(a) * q, 1];
      },
    ],
    [
      1.3,
      () => [
        -0.18 + (rnd() - 0.5) * 0.02,
        Math.round((rnd() * 2 - 1) * 14) / 14,
        (rnd() * 2 - 1) * 0.8,
        0,
      ],
    ],
    [
      0.7,
      () => [
        -0.18 + (rnd() - 0.5) * 0.02,
        rnd() * 2 - 1,
        Math.round((rnd() * 2 - 1) * 9) * (0.8 / 9),
        0,
      ],
    ],
  ];
  for (const [y, z] of [
    [0.62, 0.3],
    [0.05, -0.25],
    [-0.55, 0.28],
  ]) {
    parts.push(box([0.8, y, z], [0.72, 0.42, 0.42], 0));
    for (let i = 0; i < 3; i++)
      parts.push(box([0.62 + i * 0.16, y, z + 0.215], [0.1, 0.24, 0.02], 1));
    parts.push(wire([-0.55, y * 0.3, z * 0.4], [0.44, y, z], 0.018, 1, 1.6));
  }
  return build(n, parts);
}

/** A bare circuit board: module, USB port, pins and traces. */
function board(n: number): Shape {
  const parts = [
    box([0, 0, 0], [1.7, 0.05, 1.1], 0),
    box([-0.15, 0.1, 0], [0.72, 0.14, 0.62], 1),
    box([0.82, 0.1, 0], [0.3, 0.16, 0.34], 1),
    box([0.42, 0.06, -0.3], [0.16, 0.07, 0.12], 1),
    box([0.42, 0.06, 0.3], [0.16, 0.07, 0.12], 1),
    box([-0.68, 0.05, 0], [0.18, 0.04, 0.5], 0),
  ];
  for (let i = 0; i < 12; i++)
    for (const z of [-0.5, 0.5]) {
      const x = -0.75 + i * 0.13;
      parts.push(box([x, -0.14, z], [0.035, 0.34, 0.035], 1));
      parts.push(
        wire(
          [x, 0.035, z],
          [-0.45 + i * 0.055, 0.035, Math.sign(z) * 0.31],
          0.014,
          1,
          2,
        ),
      );
    }
  return build(n, parts);
}

const drawn: Record<string, (n: number) => Shape> = {
  stone,
  people,
  market,
  wave,
  wall,
  board,
};
const sampled = ["knight", "visor"];

/** The first n points of a sampled shape. The points are in random order, so a
    phone reads the start of the file and stops there. */
async function read(name: string, n: number): Promise<Shape> {
  const res = await fetch(`/media/${name}.bin`);
  if (!res.ok || !res.body) throw new Error(`${name}.bin: ${res.status}`);
  const have = Math.min(n, FULL);
  const want = have * 8;
  const bytes = new Uint8Array(want);
  const reader = res.body.getReader();
  let got = 0;
  while (got < want) {
    const { done, value } = await reader.read();
    if (done) throw new Error(`${name}.bin is short`);
    bytes.set(value.subarray(0, want - got), got);
    got += value.length;
  }
  reader.cancel().catch(() => {});
  const file = new Int16Array(bytes.buffer);
  // More grains than the file holds: the rest sit a hair beside a real one.
  const out = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const k = (i % have) * 4;
    const j = i < have ? 0 : 0.006;
    out[i * 4] = file[k] / 16000 + (rnd() - 0.5) * j;
    out[i * 4 + 1] = file[k + 1] / 16000 + (rnd() - 0.5) * j;
    out[i * 4 + 2] = file[k + 2] / 16000 + (rnd() - 0.5) * j;
    out[i * 4 + 3] = file[k + 3] / 16000;
  }
  return out;
}

/** One shape. The sampled two start as the plain stone and call `ready` with
    their own points once their file is here, so nothing waits for them. */
export function carve(
  name: string,
  n: number,
  ready: (points: Shape) => void,
): Shape {
  if (!sampled.includes(name)) return drawn[name](n);
  // A failed download leaves the stone where the model would have been.
  read(name, n).then(ready, () => {});
  return drawn.stone(n);
}
