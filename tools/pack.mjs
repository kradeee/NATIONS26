// Quantises the meshes, builds the levels of detail and writes assets/players.bin.
// node tools/pack.mjs <out dir>
import fs from "node:fs";
import zlib from "node:zlib";
import { MeshoptSimplifier } from "meshoptimizer";
await MeshoptSimplifier.ready;
const dir = process.argv[2] + "/";
const read = (f) => JSON.parse(fs.readFileSync(dir + f + ".json"));
const chunks = [], head = { meshes: {}, clips: {} };
let size = 0;
function push(arr) {
  // Byte planes compress far better than interleaved 16-bit values.
  const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), w = arr.BYTES_PER_ELEMENT;
  const out = Buffer.alloc(b.length), n = arr.length;
  for (let i = 0; i < n; i++) for (let k = 0; k < w; k++) out[k * n + i] = b[i * w + k];
  const ref = [size, n, arr.constructor.name];
  chunks.push(out);
  size += out.length;
  return ref;
}
// Store components separately, each as a difference from the previous vertex.
const delta = (rows, k, scale, Type) => {
  const n = rows.length, out = new Type(n * k);
  for (let c = 0; c < k; c++) {
    let old = 0;
    for (let i = 0; i < n; i++) {
      const v = Math.round(rows[i][c] * scale);
      out[c * n + i] = v - old;
      old = v;
    }
  }
  return push(out);
};
const POS = 8192, UV = 4096;
const budget = { skin: [9500, 3000, 800], kit: [13000, 4600, 1300], keeper: [13000, 4600, 1300], hair: [9999, 1100, 420] };
for (const name of ["skin", "kit", "keeper", "hair_short01", "hair_short02", "hair_short04", "hair_afro01"]) {
  const m = read(name), n = m.p.length;
  const pos = new Float32Array(m.p.flat()), extra = new Float32Array(n * 5);
  m.n.forEach((v, i) => extra.set([...v, ...m.uv[i]], i * 5));
  const full = new Uint32Array(m.tri.flat());
  const lods = budget[name.split("_")[0]].map((t) => {
    if (full.length / 3 <= t) return full;
    const [ix] = MeshoptSimplifier.simplifyWithAttributes(full, pos, 3, extra, 5, [0.35, 0.35, 0.35, 0.3, 0.3], null, t * 3, 0.08, []);
    return ix;
  });
  // Renumber so that the coarser levels use the first vertices.
  const map = new Int32Array(n).fill(-1), order = [];
  for (const ix of [...lods].reverse()) for (const v of ix) if (map[v] < 0) { map[v] = order.length; order.push(v); }
  const pick = (a) => order.map((i) => a[i]);
  const p = pick(m.p);
  head.meshes[name] = {
    n: order.length,
    p: delta(p, 3, POS, Int16Array),
    normal: delta(pick(m.n), 3, 127, Int8Array),
    uv: delta(pick(m.uv), 2, UV, Int16Array),
    i: delta(pick(m.i), 4, 1, Int8Array),
    w: push(Uint8Array.from(pick(m.w).flat())),
    part: delta(pick(m.part).map((v) => [v]), 1, 1, Int8Array),
    alt: m.alt.map((a) => ({
      p: delta(pick(a.p).map((v, i) => v.map((x, k) => Math.round(x * POS) / POS - Math.round(p[i][k] * POS) / POS)), 3, POS, Int16Array),
      normal: delta(pick(a.n), 3, 127, Int8Array),
    })),
    lod: lods.map((ix) => push(Uint16Array.from(ix, (v) => map[v]))),
  };
  console.log(name, order.length, "verts; tris", lods.map((l) => l.length / 3).join(" / "));
}
const clips = read("clips");
for (const [k, c] of Object.entries(clips)) {
  const bones = c.q[0].length;
  // Keep neighbouring quaternions in the same hemisphere.
  for (let b = 0; b < bones; b++) for (let i = 1; i < c.n; i++) {
    const x = c.q[i - 1][b], y = c.q[i][b];
    if (x[0] * y[0] + x[1] * y[1] + x[2] * y[2] + x[3] * y[3] < 0) c.q[i][b] = y.map((v) => -v);
  }
  head.clips[k] = { n: c.n, dur: c.dur, at: c.at, stride: c.stride, speed: c.speed, q: delta(c.q.map((f) => f.flat()), bones * 4, 16000, Int16Array), p: delta(c.p, 3, POS, Int16Array) };
}
head.skeleton = read("skeleton");
const json = Buffer.from(JSON.stringify(head)), len = Buffer.alloc(4);
len.writeUInt32LE(json.length);
const z = zlib.deflateSync(Buffer.concat([len, json, ...chunks]), { level: 9 });
fs.writeFileSync("assets/players.bin", z);
for (const f of fs.readdirSync(dir)) if (f.endsWith(".webp")) fs.copyFileSync(dir + f, "assets/" + f);
console.log("players.bin", (z.length / 1024).toFixed(0), "KB of", ((size + json.length) / 1024).toFixed(0));
