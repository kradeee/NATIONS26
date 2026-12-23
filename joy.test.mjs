import test from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.js";
import { STYLES, LENGTH } from "./joy.js";
const rest = { x: 0, z: 0 };
const make = (opts = {}) => {
  const g = new Match(4, 5, { level: 1, duration: 9, replay: false, rule: 0, ...opts }, () => {}, () => {});
  g.begin();
  g.state("play");
  return g;
};
const score = (g, style) => {
  const p = g.teams[0][9];
  Object.assign(p, { x: 42 * g.dir[0], z: 6 });
  g.last = 0;
  g.possess(p);
  g.goal(0);
  g.joy.style = style;
  return p;
};
test("every celebration runs its course on the pitch and leaves nothing behind", () => {
  for (const style of STYLES) {
    const g = make(), p = score(g, style), seen = new Set();
    for (let i = 0; g.mode === "goal" && i < 900; i++) {
      g.tick(1 / 60, rest);
      for (const a of g.all) {
        assert.ok([a.x, a.z, a.rot, a.jump].every(Number.isFinite), style);
        assert.ok(Math.abs(a.x) < 56 && Math.abs(a.z) < 37, style + " esce dal campo");
      }
      if (p.mood) seen.add(p.mood);
      if (p.show) seen.add(p.show.name);
      if (p.knee) seen.add("knee");
    }
    assert.ok(seen.size >= 1, style);
    assert.equal(g.mode, "restart");
    for (const a of g.all) assert.ok(!a.mood && !a.show && !a.knee && !a.sad, style + " non si azzera");
  }
});
test("team-mates come to celebrate, the beaten side does not", () => {
  const g = make(), p = score(g, "badge");
  g.teams[0].forEach((a, i) => i && a !== p && Object.assign(a, { x: 20, z: i * 2 - 10 }));
  while (g.elapsed < LENGTH - 0.5) g.tick(1 / 60, rest);
  const near = (k) => g.teams[k].filter((a) => a !== p && Math.hypot(a.x - p.x, a.z - p.z) < 3).length;
  assert.ok(near(0) >= 4, "compagni vicini: " + near(0));
  assert.ok(near(1) <= 1);
  assert.ok(g.teams[1].some((a) => a.mood) || g.teams[1].every((a) => a.sad > 0.9));
});
test("a replay follows the celebration without carrying its gestures", () => {
  const g = make({ replay: true });
  for (let i = 0; i < 90; i++) g.tick(1 / 60, rest);
  score(g, "flip");
  while (g.mode === "goal") g.tick(1 / 60, rest);
  assert.equal(g.mode, "replay");
  g.tick(1 / 60, rest);
  assert.ok(g.all.every((a) => !a.mood && !a.show && !a.knee));
});
test("the keeper winds up before the ball leaves his hands", () => {
  const g = make(), k = g.teams[0][0];
  for (const a of g.all) if (a !== k) Object.assign(a, { x: a.team ? 20 : -25, z: a.idx * 5 - 27 });
  Object.assign(k, { x: -47, z: 0 });
  g.claim(k);
  g.control("pass", { x: 1, z: 0 });
  assert.equal(g.held, k);
  assert.ok(k.send && k.send.T > 0.4);
  for (let i = 0; i < 20; i++) g.tick(1 / 60, rest);
  assert.equal(g.held, k, "parte troppo presto");
  for (let i = 0; i < 25; i++) g.tick(1 / 60, rest);
  assert.ok(!g.held && !k.send && !k.holding && g.orb.x > -46);
});
test("a rival close by does not mean losing the ball, shielding it helps", () => {
  // Median time on the ball with a rival within two metres.
  const keep = (level, shield) => {
    const times = [];
    for (let n = 0; n < 60; n++) {
      const g = make({ level }), p = g.teams[0][8], q = g.teams[1][5];
      for (const a of g.all) if (a !== p && a !== q) Object.assign(a, { x: -45, z: a.idx * 5 - 27, off: a.idx > 0 });
      Object.assign(p, { x: 0, z: 0, rot: Math.PI / 2 });
      Object.assign(q, { x: 2.2, z: 0.3, cool: 0 });
      Object.assign(g.orb, { x: 0.4, y: 0.11, z: 0, vx: 0, vz: 0 });
      g.possess(p);
      g.selected = p;
      let t = 0;
      while (t < 12 && g.owner === p && g.mode === "play") {
        g.tick(1 / 60, shield ? { x: 0, z: 0, jockey: true } : rest);
        t += 1 / 60;
      }
      times.push(t);
    }
    return times.sort((a, b) => a - b)[30];
  };
  const easy = keep(0), normal = keep(1), safe = keep(1, true);
  assert.ok(normal > 1.4, "Normale, fermo: " + normal.toFixed(2));
  assert.ok(easy > normal * 0.9, "Esordiente: " + easy.toFixed(2));
  assert.ok(safe > normal, "Protetta: " + safe.toFixed(2) + " contro " + normal.toFixed(2));
});
