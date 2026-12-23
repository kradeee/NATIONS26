import test from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.js";
const rest = { x: 0, z: 0 };
const make = () => {
  const g = new Match(0, 1, { level: 1, duration: 10, replay: false, rule: 0 }, () => {}, () => {});
  g.begin();
  g.state("play");
  g.minutes = 10;
  return g;
};
const aside = (g, ...keep) => g.all.forEach((a) => keep.includes(a) || Object.assign(a, { x: a.team ? -40 : -30, z: a.idx * 5 - 27, cool: 0, vx: 0, vz: 0 }));

test("forwards stay off the keeper's toes and out of the line of the shot", () => {
  let near = 0, block = 0, n = 0;
  for (let k = 0; k < 24; k++) {
    const g = make(), p = g.teams[0][5 + (k % 3)];
    for (const a of g.all) {
      const [x, z] = g.sides[a.team].shape[a.idx], s = g.dir[a.team];
      if (a.idx) Object.assign(a, { x: s * (x + 6 * s), z: z * s });
    }
    Object.assign(p, { x: 14, z: ((k % 5) - 2) * 4 });
    Object.assign(g.orb, { x: 14.4, z: p.z });
    g.possess(p);
    g.selected = p;
    // A midfielder carries the ball to the edge of the area.
    for (let i = 0; i < 400 && p.x < 32 && g.owner === p; i++) g.tick(1 / 60, { x: 1, z: -p.z * 0.03, fast: true });
    if (g.owner !== p) continue;
    n++;
    const c = g.teams[0].filter((a) => a.idx && a !== p);
    if (c.some((a) => a.x > 45 && Math.abs(a.z) < 4)) near++;
    if (c.some((a) => a.x > p.x + 1 && Math.abs(a.z - p.z * (1 - (a.x - p.x) / (52.5 - p.x))) < 1)) block++;
  }
  assert.ok(n > 6, "attacks: " + n);
  assert.equal(near, 0);
  assert.ok(block <= n * 0.2, block + " of " + n);
});

test("a shot is never stopped by a team-mate", () => {
  const g = make(), p = g.teams[0][6], c = g.teams[0][9];
  aside(g, p, c);
  Object.assign(g.teams[1][0], { x: 51, z: 3 });
  Object.assign(p, { x: 30, z: 0 });
  Object.assign(c, { x: 40, z: 0 });
  Object.assign(g.orb, { x: 30.4, z: 0, y: 0.11 });
  g.possess(p);
  g.release(p, 52.5, 0, 26, 1.5, "shot", null);
  for (let i = 0; i < 140 && g.orb.x < 44; i++) g.tick(1 / 120, rest);
  assert.ok(g.orb.x >= 44);
  assert.equal(g.flight?.p, p);
});

const save = (speed, z = 0) => {
  const g = make(), k = g.teams[1][0], p = g.teams[0][9];
  aside(g, k, p);
  Object.assign(k, { x: 51, z: 0, cool: 0 });
  Object.assign(p, { x: 34, z: 0 });
  Object.assign(g.orb, { x: 34.4, z: 0, y: 0.11 });
  g.possess(p);
  g.release(p, 52.5, z, speed, 3, "shot", null);
  for (let i = 0; i < 180 && !g.owner && g.mode === "play" && g.flight; i++) g.tick(1 / 120, rest);
  return [g, k, p];
};
test("keepers catch what comes near them and hold it in their hands", () => {
  let held = 0;
  for (let i = 0; i < 40; i++) {
    const [g, k] = save(19);
    if (g.held !== k) continue;
    held++;
    for (let j = 0; j < 90; j++) g.tick(1 / 60, rest);
    if (g.held === k) assert.ok(g.orb.y > 0.9, "at the chest, not at the feet: " + g.orb.y);
  }
  assert.ok(held >= 30, held + " of 40");
});

test("fierce shots are often parried, and to the side", () => {
  let out = 0;
  for (let i = 0; i < 60; i++) {
    const [g, k] = save(37);
    if (g.held !== k && g.mode === "play" && k.cool > 0) {
      out++;
      assert.ok(Math.abs(g.orb.vz) > Math.abs(g.orb.vx) * 0.6);
    }
  }
  assert.ok(out > 15, String(out));
});

test("nobody can take the ball from the keeper's hands", () => {
  const g = make(), k = g.teams[0][0], q = g.teams[1][9];
  aside(g, k, q);
  Object.assign(k, { x: -47, z: 0, dive: 0 });
  Object.assign(q, { x: -46, z: 0 });
  Object.assign(g.orb, { x: -46.8, z: 0 });
  g.claim(k);
  assert.equal(g.held, k);
  for (let i = 0; i < 240; i++) {
    if (i % 20 === 0) g.tackle(q, i % 40 === 0);
    g.tick(1 / 60, rest);
    assert.equal(g.owner, k);
  }
  // He cannot carry it out of the area.
  for (let i = 0; i < 200 && g.held; i++) g.tick(1 / 60, { x: 1, z: 0 });
  assert.ok(k.x < -36);
});

test("from the hands: a throw to a man, a long kick, and no waiting for ever", () => {
  const top = (action) => {
    const g = make(), k = g.teams[0][0];
    aside(g, k);
    Object.assign(k, { x: -47, z: 0 });
    Object.assign(g.teams[0][3], { x: -28, z: 4 });
    Object.assign(g.teams[0][9], { x: 4, z: 0 });
    g.claim(k);
    if (action) g.control(action, { x: 1, z: 0 });
    let y = 0;
    for (let i = 0; i < 620; i++) {
      g.tick(1 / 60, rest);
      y = Math.max(y, g.orb.y);
      if (action && i > 100) break;
    }
    assert.ok(g.held !== k);
    return y;
  };
  assert.ok(top("pass") < 4);
  assert.ok(top("shoot") > 5);
  assert.ok(top(null) > 5);
});

test("a back-pass has to be played with the feet", () => {
  const g = make(), k = g.teams[0][0], p = g.teams[0][3];
  aside(g, k, p);
  Object.assign(k, { x: -48, z: 0 });
  Object.assign(p, { x: -34, z: 0 });
  Object.assign(g.orb, { x: -34.4, z: 0 });
  g.possess(p);
  g.release(p, -48, 0, 15, 0.2, "pass", k);
  for (let i = 0; i < 180 && !g.owner; i++) g.tick(1 / 60, rest);
  assert.equal(g.owner, k);
  assert.equal(g.held, null);
});

test("centre backs hold the edge of the area, not the goal posts", () => {
  // Rivals carry the ball forward and nobody tackles: where do they stand?
  let near = 0, seen = 0, sum = 0;
  for (let n = 0; n < 14; n++) {
    const g = make(), p = g.teams[0][5 + (n % 3)], shape = g.sides[1].shape;
    for (const a of g.all) if (a.idx) {
      const [x, z] = g.sides[a.team].shape[a.idx], s = g.dir[a.team];
      Object.assign(a, { x: s * (x + 6), z: z * s });
    }
    Object.assign(p, { x: -4, z: ((n % 5) - 2) * 8 });
    Object.assign(g.orb, { x: -3.6, z: p.z, vx: 0, vz: 0 });
    g.possess(p);
    g.selected = p;
    const back = g.teams[1].filter((a) => a.idx && shape[a.idx][2] === 1).sort((a, b) => Math.abs(shape[a.idx][1]) - Math.abs(shape[b.idx][1])).slice(0, 2);
    for (let f = 0; f < 700 && g.owner === p && g.mode === "play" && p.x < 32; f++) {
      for (const a of g.teams[1]) a.cool = 0.5;
      g.tick(1 / 60, { x: 0.7, z: 0 });
      if (p.x < 24) continue;
      for (const a of back) if (!g.chasers[1].includes(a)) {
        seen++;
        sum += 52.5 - a.x;
        near += 52.5 - a.x < 9;
      }
    }
  }
  assert.ok(seen > 200, "osservazioni: " + seen);
  assert.ok(sum / seen > 14, "distanza media dalla porta: " + (sum / seen).toFixed(1));
  assert.ok(near / seen < 0.05, "sotto porta: " + (near / seen).toFixed(2));
});

// The ball ends up in the keeper's hands after an attack: everybody is close.
function caught(team, wait = 150) {
  const g = make(), k = g.teams[team][0], s = g.dir[team];
  for (const a of g.all) if (a.idx) Object.assign(a, { x: s * (-46 + (a.idx % 5) * 3), z: (a.idx - 5) * 3 + a.team, cool: 0 });
  Object.assign(k, { x: -47 * s, z: 0 });
  Object.assign(g.orb, { x: -46.6 * s, z: 0 });
  g.claim(k);
  if (team) k.wait = 9;
  for (let i = 0; i < wait; i++) g.tick(1 / 60, rest);
  assert.equal(g.held, k);
  return { g, k, s };
}

test("with the ball in the keeper's hands rivals drop off and his side opens up", () => {
  for (const team of [0, 1]) {
    const { g, s } = caught(team, 260), mine = g.teams[team].filter((a) => a.idx), theirs = g.teams[1 - team].filter((a) => a.idx);
    for (const a of theirs) assert.ok(s * a.x > -36, `squadra ${team}: avversario in area, x ${(s * a.x).toFixed(1)}`);
    for (const a of mine) assert.ok(s * a.x > -40, `squadra ${team}: compagno accanto al portiere, x ${(s * a.x).toFixed(1)}`);
    const back = mine.filter((a) => g.sides[team].shape[a.idx][2] === 1).map((a) => a.z);
    assert.ok(Math.max(...back) - Math.min(...back) > 34, "difesa larga");
    const free = mine.filter((a) => Math.min(...theirs.map((o) => Math.hypot(o.x - a.x, o.z - a.z))) > 6);
    assert.ok(free.length >= 3, "compagni liberi: " + free.length);
  }
});

test("the keeper's long ball goes where and as far as it is asked", () => {
  const land = (charge, z, feet) => {
    const { g, k } = caught(0, 200);
    if (feet) {
      g.possess(k);
      Object.assign(g.orb, { x: k.x + 0.4, z: k.z, y: 0.11 });
    }
    const x0 = k.x, shots = g.stats[0].shots;
    g.charge = charge;
    g.control("shoot", { x: z ? 0.8 : 1, z });
    let y = 0;
    for (let i = 0; i < 300; i++) {
      g.tick(1 / 60, rest);
      y = Math.max(y, g.orb.y);
      if (y > 4 && g.orb.y < 2) break;
    }
    assert.ok(y > 4, "alto " + y);
    assert.equal(g.stats[0].shots, shots, "non è un tiro");
    return { d: g.orb.x - x0, z: g.orb.z };
  };
  const short = land(0.35, 0), long = land(1, 0);
  assert.ok(short.d > 20 && short.d < 45, "corto " + short.d);
  assert.ok(long.d > 58, "lungo " + long.d);
  assert.ok(land(0.8, -0.6).z < -10 && land(0.8, 0.6).z > 10);
  assert.ok(land(0.9, 0, true).d > 45, "anche con i piedi");
});
