import * as T from "three";
import { R } from "./ball.js";
const { sin, cos, PI: pi, abs, max, min, hypot } = Math;
const vec = (...a) => new T.Vector3(...a);
const attr = (a, n) => new T.Float32BufferAttribute(a, n);
// Truncate an icosahedron at 1/3 of each edge. Each original vertex becomes
// a pentagon and each face becomes a hexagon. Round the stitched panel edges.
export function football() {
  let source = new T.IcosahedronGeometry(1, 0),
    points = [],
    polys = [],
    edges = [];
  const index = (p) => {
    let i = points.findIndex((q) => q.distanceToSquared(p) < 1e-8);
    if (i < 0) {
      i = points.length;
      points.push(p);
      edges.push(new Set());
    }
    return i;
  };
  const cut = (i, j) =>
    points[i]
      .clone()
      .lerp(points[j], 1 / 3)
      .normalize();
  for (let n = 0; n < source.attributes.position.count; n += 3) {
    let face = [0, 1, 2].map((j) =>
      index(vec().fromBufferAttribute(source.attributes.position, n + j)),
    );
    let ring = [];
    for (let i = 0; i < 3; i++) {
      let a = face[i],
        b = face[(i + 1) % 3];
      edges[a].add(b);
      edges[b].add(a);
      ring.push(cut(a, b), cut(b, a));
    }
    polys.push(ring);
  }
  points.forEach((v, i) => {
    let ref = vec(0, 1, 0).cross(v).normalize(),
      perp = v.clone().cross(ref);
    const angle = (p) => Math.atan2(p.dot(perp), p.dot(ref));
    polys.push(
      [...edges[i]].map((j) => cut(i, j)).sort((a, b) => angle(a) - angle(b)),
    );
  });
  source.dispose();
  const pos = [],
    colors = [],
    norm = [],
    ix = [];
  for (let poly of polys) {
    let center = poly.reduce((a, p) => a.add(p), vec()).normalize();
    // Asymmetric panels make the spin legible even with the broadcast camera.
    const pole = center.dot(vec(0.32,0.79,0.52).normalize());
    let ink = new T.Color(poly.length === 5
      ? pole > 0.43 ? "#ff521a" : "#07132a"
      : pole < -0.75 ? "#0367cc" : "#fffdf4");
    let radii = [0, 0.29, 0.58, 0.82, 0.91, 0.959, 0.983, 0.997, 1];
    const count = poly.length * 8,
      offset = pos.length / 3;
    radii.forEach((u, k) => {
      for (let i = 0; i < count; i++) {
        let j = i >> 3,
          edge = poly[j]
            .clone()
            .lerp(poly[(j + 1) % poly.length], (i % 8) / 8)
            .normalize();
        let v = center.clone().lerp(edge, u).normalize();
        let lip = max(0, (u - 0.938) / 0.062);
        let n = v
          .clone()
          .addScaledVector(edge.clone().sub(center), lip * 2.7)
          .normalize();
        norm.push(...n.toArray());
        pos.push(...v.multiplyScalar(R * (1 - 0.021 * lip * lip)).toArray());
        const stripe =
          poly.length === 5 && k === 2 ? new T.Color(pole > 0.43 ? "#ffae25" : "#17589a")
          : poly.length === 6 && k === 3 && pole < -0.75 ? new T.Color("#091937") : ink;
        colors.push(
          ...stripe
            .clone()
            .multiplyScalar(1 - 0.8 * lip * lip)
            .toArray(),
        );
        const a = offset + k * count + i,
          b = offset + k * count + ((i + 1) % count);
        if (k) ix.push(a - count, a, b);
        if (k > 1) ix.push(a - count, b, b - count);
      }
    });
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", attr(pos, 3));
  g.setAttribute("normal", attr(norm, 3));
  g.setAttribute("color", attr(colors, 3));
  g.setIndex(ix);
  return new T.Mesh(
    g,
    new T.MeshStandardMaterial({
      roughness: 0.48,
      vertexColors: true,
      side: T.DoubleSide,
    }),
  );
}
// A small patch of geometry for the low, pre-kickoff camera only.
export function kickoffTurf() {
  let positions = [],
    colors = [];
  const c = new T.Color();
  let seed = 37421;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 48500; i++) {
    const x = (rand() - 0.5) * 3.1,
      z = (rand() - 0.62) * 4.2;
    const h = (0.009 + 0.022 * rand()) * min(1, Math.hypot(x, z) * 11);
    const w = 0.001 + rand() * 0.0015;
    const white = abs(x) < 0.066 || hypot(x, z) < 0.198;
    c.set(white ? "#f1f5de" : rand() < 0.5 ? "#519e37" : "#428837");
    const light = 0.63 + 0.6 * rand();
    for (let f of [0.51, 0.75, 1.58])
      colors.push(c.r * f * light, c.g * f * light, c.b * f * light);
    positions.push(
      x - w,
      0,
      z,
      x + w,
      0,
      z,
      x + (rand() - 0.5) * h,
      h,
      z - h * 0.3,
    );
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", attr(positions, 3));
  g.setAttribute("color", attr(colors, 3));
  return new T.Mesh(
    g,
    new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
  );
}
