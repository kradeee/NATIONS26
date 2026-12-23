// Decodes assets/players.bin (see tools/pack.mjs).
import { unzlibSync } from "three/examples/jsm/libs/fflate.module.js";
const types = { Int8Array, Uint8Array, Int16Array, Uint16Array };
export function unpack(bytes) {
  const raw = unzlibSync(bytes),
    size = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true),
    head = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + size))),
    start = 4 + size;
  const plain = ([at, n, type]) => {
    const Type = types[type], w = Type.BYTES_PER_ELEMENT, b = new Uint8Array(n * w);
    for (let k = 0; k < w; k++)
      for (let i = 0; i < n; i++) b[i * w + k] = raw[start + at + k * n + i];
    return new Type(b.buffer);
  };
  const delta = (ref, k, scale = 1) => {
    const d = plain(ref), n = d.length / k, out = new Float32Array(d.length), bits = 32 - 8 * d.BYTES_PER_ELEMENT;
    for (let c = 0; c < k; c++) {
      let v = 0;
      for (let i = 0; i < n; i++) {
        v = ((v + d[c * n + i]) << bits) >> bits;
        out[i * k + c] = v / scale;
      }
    }
    return out;
  };
  const meshes = {}, clips = {}, bones = head.skeleton.bones.length;
  for (const [name, m] of Object.entries(head.meshes)) {
    const p = delta(m.p, 3, 8192);
    meshes[name] = {
      p, normal: delta(m.normal, 3, 127), uv: delta(m.uv, 2, 4096),
      i: Uint8Array.from(delta(m.i, 4)), w: plain(m.w), part: delta(m.part, 1),
      alt: m.alt.map((a) => ({ p: delta(a.p, 3, 8192).map((v, i) => v + p[i]), normal: delta(a.normal, 3, 127) })),
      lod: m.lod.map(plain),
    };
  }
  for (const [name, c] of Object.entries(head.clips))
    clips[name] = { ...c, q: delta(c.q, bones * 4, 16000), p: delta(c.p, 3, 8192) };
  return { meshes, clips, skeleton: head.skeleton };
}
