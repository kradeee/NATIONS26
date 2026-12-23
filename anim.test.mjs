import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { unpack } from "./assets.js";
import { Rig, newState } from "./anim.js";
import { cadence } from "./motion.js";
import { Match } from "./match.js";
const data = unpack(new Uint8Array(fs.readFileSync(new URL("./assets/players.bin", import.meta.url))));
const rig = new Rig(data), dt = 1 / 60, far = { x: 60, y: 0.1, z: 0 };
const man = (o) => ({ x: 0, z: 0, rot: 0, step: 0, idx: 5, team: 0, scale: 1, ...o });
test("Lo scheletro e i pesi della mesh sono coerenti", () => {
  for (const m of Object.values(data.meshes)) {
    for (let i = 0; i < m.w.length; i += 4) assert.equal(m.w[i] + m.w[i + 1] + m.w[i + 2] + m.w[i + 3], 255);
    assert.ok(m.i.every((b) => b < rig.n));
    for (const l of m.lod) assert.ok(l.every((v) => v < m.p.length / 3));
  }
});
test("Il piede d'appoggio resta fermo sull'erba dal passo allo scatto", () => {
  for (const v of [1.6, 3, 4, 6.25, 8.6]) {
    const p = man(), s = newState();
    let old, slip = [], low = 1;
    for (let i = 0; i < 240; i++) {
      p.z += v * dt;
      p.step += cadence(v) * dt;
      rig.pose(s, p, { t: i * dt, dt, ball: far });
      if (i > 60) {
        for (const k of [0, 1]) {
          low = Math.min(low, s.feet[k][1]);
          if (s.feet[k][1] < 0.105 && old[k][1] < 0.105) slip.push(Math.abs(s.feet[k][2] - old[k][2]) / dt / v);
        }
      }
      old = s.feet;
    }
    slip.sort((a, b) => a - b);
    console.log(v, "m/s: scivolamento mediano", slip[slip.length >> 1]?.toFixed(2), "caviglia minima", low.toFixed(3));
    assert.ok(slip[slip.length >> 1] < 0.45);
    assert.ok(low > 0.03);
  }
});
test("Pose finite in una partita, nel tuffo, nell'esultanza e nel replay", () => {
  const g = new Match(0, 1, { level: 2, duration: 1, replay: true }, () => {}, () => {}, true), st = g.people.map(newState), seen = new Set();
  let n = 0;
  const tick = (m) => {
    g.tick(dt, m);
    seen.add(g.mode);
    if (g.mode === "half") g.second();
    if (g.mode === "pens") g.penalty(1);
    g.people.forEach((p, i) => {
      const m = rig.pose(st[i], p, { t: g.time, dt, ball: g.orb, live: true, speed: 20, owner: g.owner });
      assert.ok(m.every(Number.isFinite), g.mode);
      assert.ok(st[i].center[1] > 0.05 && st[i].center[1] < 2.2, g.mode + " " + p.show?.name + " " + st[i].center[1]);
    });
  };
  for (let i = 0; i < 1100; i++) tick({ x: 1, z: 0.1, fast: true });
  g.state("play");
  g.goal(0);
  for (let i = 0; i < 800; i++) tick({ x: 0, z: 0 });
  g.startPens();
  for (let i = 0; i < 260; i++) { tick({ x: 0, z: 0 }); if (st[0].dive || st[11].dive) n++; }
  assert.ok(seen.has("goal") && seen.has("replay") && seen.has("pens") && n > 20);
});
