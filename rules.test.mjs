import test from "node:test";
import assert from "node:assert/strict";
import { Match, RULES } from "./match.js";
const rest = { x: 0, z: 0 };
const make = (rule, cup = false, extra = {}) => {
  const seen = [], g = new Match(0, 1, { level: 1, duration: 1, replay: false, rule, ...extra }, (m) => seen.push(m), () => {}, cup);
  g.begin();
  g.seen = seen;
  return g;
};
// Jump to the end of the current period, with the ball in a harmless place.
const finish = (g) => {
  const end = [45, 90, 105, 120][g.half - 1];
  g.state("play");
  g.minutes = end + (g.added ?? 0) + 1.5;
  g.added ??= 0;
  g.owner = null;
  g.flight = null;
  g.orb.x = g.orb.z = 0;
  g.tick(1 / 60, rest);
  settle(g);
};
// The whistle, the players leaving and the rising camera, before the menu.
const settle = (g) => {
  for (let i = 0; i < 600 && g.mode === "close"; i++) g.tick(1 / 60, rest);
};
const R = Object.fromEntries(["draw", "extra", "pens", "golden", "silver", "only", "first"].map((k, i) => [k, i]));

test("every format is offered", () => assert.equal(RULES.length, 7));

test("stoppage time is added, shown and played", () => {
  const g = make(R.draw);
  g.stoppage = 2.2;
  g.state("play");
  g.owner = null;
  g.flight = null;
  Object.assign(g.orb, { x: 0, z: 0, vx: 0, vz: 0 });
  g.minutes = 45.001;
  g.tick(1 / 60, rest);
  assert.equal(g.added, 3);
  assert.equal(g.mode, "play");
  assert.deepEqual(g.clock().slice(0, 2), ["45:00", "+3"]);
  g.minutes = 46.4;
  assert.equal(g.stamp(), "45+2");
  let n = 0;
  while (g.mode !== "close" && g.minutes < 52 && n++ < 9000) {
    // Nobody close to scoring, and a chance foul does not stop the clock.
    if (!["play", "close"].includes(g.mode)) g.state("play");
    if (Math.abs(g.orb.x) > 15) g.orb.x = 0;
    g.tick(1 / 60, rest);
  }
  assert.equal(g.mode, "close");
  assert.ok(g.minutes >= 48, "ended at " + g.minutes);
  settle(g);
  g.second();
  assert.equal(g.minutes, 45);
  assert.equal(g.added, null);
});

test("stops in play make stoppage time longer, within limits", () => {
  const g = make(R.draw);
  const quiet = g.stoppageTime();
  for (let i = 0; i < 3; i++) g.goal(0);
  assert.ok(g.stoppageTime() > quiet);
  g.stoppage = 80;
  assert.equal(g.stoppageTime(), 9);
  assert.equal(make(R.draw, false, { recovery: false }).stoppageTime(), 0);
});

test("a draw stands, except in the tournament", () => {
  const g = make(R.draw);
  finish(g);
  assert.equal(g.mode, "half");
  g.second();
  finish(g);
  assert.equal(g.mode, "end");
  const c = make(R.draw, true);
  finish(c);
  c.second();
  finish(c);
  assert.equal(c.mode, "half");
});

test("extra time: ends change, thirty minutes, then penalties", () => {
  const g = make(R.extra);
  finish(g);
  g.second();
  finish(g);
  assert.equal(g.mode, "half");
  g.second();
  assert.deepEqual([g.half, g.minutes, g.dir], [3, 90, [1, -1]]);
  assert.equal(g.last, g.first);
  finish(g);
  g.second();
  assert.deepEqual([g.half, g.minutes, g.dir], [4, 105, [-1, 1]]);
  finish(g);
  assert.equal(g.mode, "pens");
});

test("a winner after ninety minutes ends any format", () => {
  for (const rule of [0, 1, 2, 3, 4]) {
    const g = make(rule);
    finish(g);
    g.second();
    g.score = [1, 0];
    finish(g);
    assert.equal(g.mode, "end", RULES[rule]);
  }
});

test("straight to penalties", () => {
  const g = make(R.pens);
  finish(g);
  g.second();
  finish(g);
  assert.equal(g.mode, "pens");
});

const score = (g) => {
  g.goal(0);
  for (let i = 0; i < 400 && g.mode === "goal"; i++) g.tick(1 / 60, rest);
  settle(g);
};
test("golden goal counts only in extra time", () => {
  const g = make(R.golden);
  g.state("play");
  score(g);
  assert.equal(g.mode, "restart");
  g.score = [1, 1];
  g.half = 3;
  g.minutes = 97;
  g.state("play");
  score(g);
  assert.equal(g.mode, "end");
  assert.deepEqual(g.score, [2, 1]);
});

test("golden goal also ends the match after a replay or a skipped replay", () => {
  for (const skip of [false, true]) {
    const g = make(R.first, false, { replay: true });
    g.state("play");
    for (let i = 0; i < 90; i++) g.tick(1 / 60, rest);
    g.state("play");
    g.goal(1);
    for (let i = 0; i < 2500 && g.mode !== "end"; i++) {
      if (skip && i === 30) g.control("skip", rest);
      if (skip && g.mode === "replay") g.control("skip", rest);
      g.tick(1 / 60, rest);
      assert.notEqual(g.mode, "restart");
    }
    assert.equal(g.mode, "end");
  }
});

test("silver goal: whoever leads at the break of extra time wins", () => {
  const g = make(R.silver);
  g.half = 3;
  g.score = [2, 1];
  finish(g);
  assert.equal(g.mode, "end");
  const h = make(R.silver);
  h.half = 3;
  finish(h);
  assert.equal(h.mode, "half");
});

test("penalties only: no match, always a winner", () => {
  for (let k = 0; k < 20; k++) {
    const g = make(R.only);
    assert.equal(g.mode, "pens");
    for (let i = 0; i < 60000 && ["pens", "close"].includes(g.mode); i++) {
      if (!g.shot) g.penalty((i % 3) - 1);
      g.tick(1 / 30, rest);
    }
    assert.equal(g.mode, "end");
    assert.notEqual(g.pen[0], g.pen[1]);
  }
});

// Time is up while somebody attacks.
const late = (x, vx = 5) => {
  const g = make(R.draw, false, { duration: 2 });
  g.state("play");
  const p = g.teams[0][9];
  for (const a of g.all) if (a !== p) Object.assign(a, { x: -30, z: a.idx * 4 - 20 });
  Object.assign(p, { x, z: 0, vx });
  Object.assign(g.orb, { x: x + 0.4, z: 0, vx, vz: 0 });
  g.possess(p);
  g.added = 1;
  g.minutes = 46.001;
  return [g, p];
};
test("the last attack is allowed to finish", () => {
  const [g, p] = late(20);
  for (let i = 0; i < 90; i++) {
    g.tick(1 / 60, { x: 1, z: 0 });
    assert.equal(g.mode, "play");
  }
  // Losing the ball ends it.
  const q = g.teams[1][4];
  Object.assign(q, { x: p.x, z: 1 });
  g.possess(q);
  g.tick(1 / 60, rest);
  assert.equal(g.mode, "close");
});

test("no advantage while passing it around at the back", () => {
  const [g] = late(-20, 0);
  g.tick(1 / 60, rest);
  assert.equal(g.mode, "close");
});

test("with time up a corner is taken, a goal kick is not", () => {
  for (const [kind, x, taken] of [["Calcio d’angolo", 52, true], ["Rinvio dal fondo", -47, false]]) {
    const [g] = late(30);
    g.tick(1 / 60, { x: 1, z: 0 });
    g.restart(0, x, kind === "Rinvio dal fondo" ? 0 : 33.8, kind);
    for (let i = 0; i < 60; i++) g.tick(1 / 60, rest);
    assert.equal(g.mode === "close", !taken, kind);
  }
});

test("a minute of stoppage time can be played even in short matches", () => {
  for (const duration of [1, 2, 3, 5, 10]) {
    const g = make(R.draw, false, { duration });
    g.added = 1;
    assert.ok(1 / g.clockRate() >= 5.9, duration + " minutes");
  }
});

test("after the whistle the ball rolls on, players slow down one by one, then the menu", () => {
  const [g, p] = late(-20, 0);
  for (const a of g.all) a.vx = 6;
  g.orb.vx = 5;
  g.tick(1 / 60, rest);
  assert.equal(g.mode, "close");
  assert.equal(g.owner, null);
  const from = g.orb.x, speeds = [];
  for (let i = 0; i < 24; i++) g.tick(1 / 60, rest);
  assert.ok(g.orb.x > from + 0.5, "the ball is left rolling");
  assert.ok(g.all.some((a) => Math.hypot(a.vx, a.vz) > 0.8), "nobody freezes");
  assert.ok(!g.seen.includes("half"));
  let t = g.elapsed;
  for (let i = 0; i < 600 && g.mode === "close"; i++) {
    g.tick(1 / 60, rest);
    if (g.mode === "close") t = g.elapsed;
  }
  assert.ok(t > 4 && t < 7);
  assert.equal(g.mode, "half");
  const [h] = late(-20, 0);
  h.tick(1 / 60, rest);
  for (let i = 0; i < 45; i++) h.tick(1 / 60, rest);
  h.control("skip", rest);
  assert.equal(h.mode, "half");
});
