import { Match } from "./match.js";
import { teams } from "./teams.js";
import assert from "node:assert";
const opts = { level: 1, duration: 1, replay: true };
const noop = () => {};
for (let t of teams) {
  console.log(t.name, t.list.length, new Set(t.list.map((a) => a.n)).size);
}
for (let i = 0; i < 8; i++) {
  let g = new Match(...(i < 4 ? [i, (i + 1) % 4] : [i, i === 7 ? 11 : i + 4]), opts, noop, noop, true);
  let trace = {},
    m = { x: 0, z: 0 },
    max = 31000;
  while (g.mode !== "end" && max--) {
    if (g.mode === "half") g.second();
    if (g.mode === "pens") g.penalty(0);
    if (g.mode === "restart") trace[g.kind] = (trace[g.kind] || 0) + 1;
    if (i % 2 === 0) {
      let q = g.selected,
        b = g.orb,
        d = g.dir[0];
      if (q === g.owner) {
        m = { x: d, z: -Math.sign(q.z) * 0.2, fast: true };
        if (q.x * d > 35) g.control("shoot", m);
      } else {
        let x = b.x - q.x,
          z = b.z - q.z,
          h = Math.hypot(x, z) || 1;
        m = { x: x / h, z: z / h, fast: true };
        if (h < 1.6) g.control("tackle", m);
      }
    }
    g.tick(1 / 60, m);
    assert.ok(g.people.every((p) => Number.isFinite(p.x + p.z)));
  }
  console.log(
    i,
    g.mode,
    g.score,
    g.stats.map((t) => [t.passes, t.shots]),
    g.pen,
    trace,
  );
  assert.equal(g.mode, "end");
}
