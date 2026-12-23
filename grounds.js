// The stadiums and the times of day. Plain numbers only: stadium.js and
// arena.js turn them into geometry and light.
const tau = Math.PI * 2, { cos, sin, abs } = Math;
export const grounds = [
  {
    name: "Arena Europa",
    square: 8,
    tiers: [
      { y: 1.6, d: 0, rise: 9.3, run: 14 },
      { y: 12.6, d: 13, rise: 9.3, run: 14 },
      { y: 23.6, d: 26, rise: 9.3, run: 14 },
    ],
    fascia: "///    NATIONS   26       •       ARENA  EUROPA    ///",
    band: ["#0d2b63", "#e8f4ff"],
    seat: (a, block, tier) => ((block + tier) % 7 === 3 ? ["#c9d4e6", "#dce6f4"] : ["#1f56a8", "#2b6bc8"]),
    screens: { x: 71.7, y: 31 },
    lamps: 34.7,
  },
  {
    // After the ground in Milan: three steep rings, the third on three sides
    // only, stands in four colours, eleven towers and red roof girders.
    name: "San Siro",
    square: 13,
    tiers: [
      { y: 1.6, d: 0, rise: 7.4, run: 14.5 },
      { y: 11.8, d: 12.5, rise: 10, run: 13 },
      { y: 25.6, d: 22.5, rise: 13.6, run: 15, open: true },
    ],
    fascia: "SAN SIRO     •     MILANO     •     SAN SIRO     •     MILANO",
    band: ["#8f1d1f", "#fff3e6"],
    seat: (a) => {
      const x = cos(a), z = sin(a);
      return abs(z) > abs(x) * 0.82 ? (z < 0 ? ["#a8262b", "#cf3a3c"] : ["#c2601b", "#e8812c"]) : x > 0 ? ["#1c7a43", "#2b9c58"] : ["#1d4fa3", "#2f6fd0"];
    },
    screens: { x: 73.5, y: 38.5 },
    lamps: 43.2,
    roof: 46,
  },
];
export let ground = grounds[0];
export const use = (i) => (ground = grounds[i] || grounds[0]);
// Outline of the stands at distance d from the front row.
export const bowl = (a, d) => {
  const n = ground.square, i = cos(a), j = sin(a), l = (abs(i) ** n + abs(j) ** n) ** (-1 / n);
  return [(61.5 + d) * l * i, (42.5 + d) * l * j];
};
// The third ring stops on the side of the main camera.
export const open = (tier, a) => !!tier.open && sin(a) > 0 && sin(a) > abs(cos(a)) * 0.74;
// How high the stands are above a point: used to prove they hide no grass.
export const heightAt = (x, z) => {
  let lo = -61, hi = 90;
  const n = ground.square;
  for (let i = 0; i < 34; i++) {
    const d = (lo + hi) / 2;
    if (d <= -42.4 || (abs(x) / (61.5 + d)) ** n + (abs(z) / (42.5 + d)) ** n > 1) lo = d;
    else hi = d;
  }
  if (lo < -1.7) return -1;
  if (lo < 0) return 1.13;
  const t = ground.tiers.filter((t) => lo >= t.d && !open(t, Math.atan2(z / 42.5, x / 61.5))).at(-1);
  return t.y + Math.min(1, (lo - t.d) / t.run) * t.rise;
};
// sky: top to horizon. turf and stand multiply unlit colours. pool is how much
// the light falls off outside the pitch. lamp is the strength of the floodlights.
export const times = [
  {
    name: "Giorno", sky: ["#2f74c9", "#6fa9e6", "#cfe5f7"], fog: [0xb4d0ec, 0.0032],
    hemi: [0xfffaff, 0x86909c, 1.65], sun: [0xfff6ea, 2.05, [-15, 26, 10]], back: [0xa6ceff, 2], shadow: 0.46,
    turf: [1.06, 1.06, 1], stand: [1, 1, 1], pool: 0, lamp: 0, beam: 0,
  },
  {
    name: "Tramonto", sky: ["#27305f", "#a4577a", "#ffb067"], fog: [0xc98a78, 0.0036],
    hemi: [0xffdccb, 0x7a6f86, 1.25], sun: [0xffb476, 2.5, [-25, 15, 7]], back: [0xc99bd8, 1.7], shadow: 0.42,
    turf: [1.04, 0.86, 0.72], stand: [0.86, 0.64, 0.58], pool: 0.18, lamp: 0.55, beam: 0.25,
  },
  {
    name: "Notte", sky: ["#01030a", "#040a1c", "#101d3a"], fog: [0x050a18, 0.0042],
    hemi: [0xdbe8ff, 0x3f5a52, 1.12], sun: [0xf2f7ff, 2.45, [-13, 24, 12]], back: [0xd6e6ff, 2.9], shadow: 0.36,
    turf: [0.7, 0.88, 0.96], stand: [0.22, 0.26, 0.4], pool: 1, lamp: 1, beam: 1,
  },
];
