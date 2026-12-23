import test from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.js";
import { Pad, A, B, X, Y, LB, RB, LT, RT, MENU, VIEW, UP, DOWN, LEFT, RIGHT } from "./gamepad.js";
// A fake controller driving a real match, with every command written down.
function rig(setup) {
  const g = new Match(0, 1, { level: 1, duration: 2, replay: false }, () => {}, () => {});
  g.begin();
  g.state("play");
  setup?.(g);
  const log = [], real = g.control.bind(g), call = g.call.bind(g), pad = new Pad(), out = [];
  g.control = (a, m, how = {}) => (log.push([a, how]), real(a, m, how));
  g.call = (k) => (log.push(["call", k]), call(k));
  let now = 1, m = null;
  const hw = { buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
  const step = (n = 1) => {
    for (; n--; ) {
      now += 1 / 60;
      pad.read(hw, now);
      m = pad.play(g, (...a) => out.push(a)) || { x: 0, z: 0 };
      g.tick(1 / 60, m);
    }
    return m;
  };
  const press = (...b) => b.forEach((i) => (hw.buttons[i] = { pressed: true, value: 1 }));
  const lift = (...b) => b.forEach((i) => (hw.buttons[i] = { pressed: false, value: 0 }));
  const tap = (...b) => {
    press(...b);
    step(3);
    lift(...b);
    step(1);
  };
  step(1);
  return { g, log, out, pad, hw, step, press, lift, tap, last: () => log.at(-1) };
}
const clear = (g) => g.all.forEach((p) => Object.assign(p, { x: p.team ? 40 : -20, z: p.idx * 5 - 27, vx: 0, vz: 0, cool: 0 }));
const attack = (x = 10, z = 0) => (g) => {
  clear(g);
  const p = g.teams[0][9];
  Object.assign(p, { x, z, rot: Math.PI / 2 });
  Object.assign(g.teams[0][8], { x: x + 8, z: 6 });
  Object.assign(g.teams[0][10], { x: x + 14, z: -5 });
  Object.assign(g.orb, { x: x + 0.4, z, y: 0.11, vx: 0, vz: 0, vy: 0 });
  g.possess(p);
  g.selected = p;
};
const defend = (g) => {
  clear(g);
  const q = g.teams[1][9];
  Object.assign(q, { x: 0, z: 0 });
  Object.assign(g.orb, { x: -0.4, z: 0, vx: 0, vz: 0 });
  g.possess(q);
  g.hold = -99;
  Object.assign(g.teams[0][5], { x: -6, z: 0 });
  Object.assign(g.teams[0][6], { x: -9, z: 8 });
  g.selected = g.teams[0][5];
};

test("passes: A, RB+A, LB+A, X, LB+X, Y, LB+Y, LB+RB+Y", () => {
  for (const [keys, name, want] of [
    [[A], "pass", {}], [[RB, A], "pass", { driven: true }], [[LB, A], "pass", { go: true }],
    [[X], "pass", { lob: true }], [[LB, X], "pass", { lob: true, high: true }], [[LB, RB, X], "pass", { driven: true }],
    [[Y], "long", {}], [[LB, Y], "long", { lob: true }], [[LB, RB, Y], "long", { driven: true }],
  ]) {
    const r = rig(attack());
    r.tap(...keys);
    const got = r.log.find((l) => l[0] === name);
    assert.ok(got, keys + " did nothing");
    for (const k of ["driven", "go", "lob", "high"]) assert.equal(!!got[1][k], !!want[k], keys + " " + k);
    assert.equal(r.g.owner, null);
    assert.equal(r.log.filter((l) => l[0] === "call").length, 0, "a combination is not a tap");
  }
});

test("lobbed balls fly, driven ones stay low", () => {
  const top = (keys) => {
    const r = rig(attack());
    r.tap(...keys);
    let y = 0;
    for (let i = 0; i < 90; i++) {
      r.step();
      y = Math.max(y, r.g.orb.y);
    }
    return y;
  };
  assert.ok(top([X]) > 1.4);
  assert.ok(top([LB, X]) > top([X]));
  assert.ok(top([RB, A]) < 0.9);
});

test("shots: B, RB+B finesse, LB+B chip, LB+RB+B power, B+B low", () => {
  for (const [keys, type, twice] of [[[B], ""], [[RB, B], "finesse"], [[LB, B], "chip"], [[LB, RB, B], "power"], [[B], "low", true]]) {
    const r = rig(attack(32));
    r.press(...keys);
    r.step(18);
    assert.ok(r.g.charge > 0.2, "power builds up");
    r.lift(...keys);
    r.step(2);
    if (twice) r.press(B);
    r.step(12);
    const s = r.log.find((l) => l[0] === "shoot");
    assert.equal(s?.[1].type, type, keys + (twice ? " twice" : ""));
    assert.equal(r.log.filter((l) => l[0] === "shoot").length, 1);
    assert.equal(r.g.stats[0].shots, 1);
  }
});

test("a chip clears the keeper, a finesse shot bends", () => {
  const chip = rig(attack(34));
  chip.press(LB, B);
  chip.step(14);
  chip.lift(LB, B);
  let y = 0;
  for (let i = 0; i < 70; i++) {
    chip.step();
    y = Math.max(y, chip.g.orb.y);
  }
  assert.ok(y > 2.6, "height " + y);
  const curl = rig(attack(32, 9));
  curl.press(RB, B);
  curl.step(16);
  curl.lift(RB, B);
  curl.step(10);
  assert.ok(Math.abs(curl.g.orb.side) > 8);
});

test("B then A is a fake shot, the right stick a skill move", () => {
  const r = rig(attack(20));
  r.press(B);
  r.step(8);
  r.press(A);
  r.step(2);
  r.lift(A, B);
  r.step(20);
  assert.equal(r.log[0][0], "skill");
  assert.ok(!r.log.some((l) => l[0] === "shoot" || l[0] === "pass"));
  assert.equal(r.g.owner, r.g.teams[0][9]);
  const s = rig(attack());
  s.hw.axes[3] = -1;
  s.step(20);
  assert.equal(s.log.filter((l) => l[0] === "skill").length, 1, "one flick, one move");
});

test("LB sends a team-mate forward, RB calls one short", () => {
  const r = rig(attack());
  r.tap(LB);
  assert.deepEqual(r.last(), ["call", "run"]);
  assert.ok(r.g.outfield.some((p) => p.runUntil > r.g.time));
  r.tap(RB);
  assert.deepEqual(r.last(), ["call", "support"]);
});

test("LT shields: slower and between the ball and the man", () => {
  const r = rig(attack());
  Object.assign(r.g.teams[1][5], { x: 11.6, z: 0 });
  // Nobody tackles meanwhile: this is about the shielding alone.
  r.g.teams[1].forEach((a) => (a.cool = 10));
  r.press(LT);
  r.hw.axes[1] = 1;
  r.step(30);
  const p = r.g.selected;
  assert.ok(p.shield && p.facing != null);
  assert.ok(Math.hypot(p.vx, p.vz) < 3.9);
});

test("defence: B tackles standing even while sprinting, X slides, RB makes them hard", () => {
  for (const [keys, name, hard] of [[[B], "tackle", false], [[RT, B], "tackle", false], [[RB, B], "tackle", true], [[X], "slide", false], [[RB, X], "slide", true]]) {
    const r = rig(defend), p = r.g.selected;
    r.tap(...keys);
    const l = r.log.find((l) => l[0] === name);
    assert.ok(l, keys + " did nothing");
    assert.equal(!!l[1].hard, hard);
    assert.equal(p.slide > 0, name === "slide", keys + " slide");
  }
});

test("hold A contains, RB sends a team-mate, Y the keeper, LT walks sideways", () => {
  const r = rig(defend);
  r.press(A);
  assert.ok(r.step(20).contain);
  const p = r.g.teams[0][5];
  assert.ok(p.facing != null);
  r.step(40);
  assert.ok(!r.log.some((l) => l[0] === "pass" || l[0] === "tackle"));
  const s = rig(defend);
  s.press(RB);
  s.step(20);
  assert.ok(s.g.mates && s.g.hunting(0));
  const k = rig((g) => {
    defend(g);
    Object.assign(g.teams[1][9], { x: -25, z: 0 });
    g.orb.x = -25.4;
    Object.assign(g.teams[0][0], { x: -50, z: 0 });
  });
  const from = k.g.teams[0][0].x;
  k.press(Y);
  k.step(60);
  assert.ok(k.g.teams[0][0].x > from + 3, "the keeper came out");
  const j = rig(defend);
  j.press(LT);
  j.hw.axes[1] = 1;
  j.step(20);
  assert.ok(j.g.selected.facing != null);
});

test("LB and the right stick change player", () => {
  const r = rig(defend), was = r.g.selected;
  r.tap(LB);
  assert.notEqual(r.g.selected, was);
  const s = rig(defend);
  // Downwards on the pitch there is only number six.
  s.hw.axes[2] = -0.4;
  s.hw.axes[3] = 0.9;
  s.step(3);
  assert.equal(s.g.selected, s.g.teams[0][6]);
});

test("the stick is analogue and has a dead zone", () => {
  const speed = (v) => {
    const r = rig(attack());
    r.hw.axes[0] = v;
    r.step(60);
    return Math.hypot(r.g.teams[0][9].vx, r.g.teams[0][9].vz);
  };
  assert.ok(speed(0.1) < 0.3);
  assert.ok(speed(0.5) > 1.5);
  assert.ok(speed(0.5) < speed(1) - 1);
});

test("throw-ins: tap A short, hold A long", () => {
  for (const [frames, name] of [[4, "pass"], [36, "long"]]) {
    const r = rig((g) => g.restart(0, 5, -33.9, "Rimessa laterale"));
    r.step(70);
    r.press(A);
    r.step(frames);
    r.lift(A);
    r.step(3);
    assert.equal(r.log[0]?.[0], name);
    assert.equal(r.log.length, 1);
  }
});

test("free kicks: the stick aims, B charges and shoots", () => {
  const r = rig((g) => g.restart(0, 30, 5, "Calcio di punizione"));
  r.step(60);
  const z = r.g.fk.z;
  r.hw.axes[0] = 1;
  r.step(20);
  assert.ok(Math.abs(r.g.fk.z - z) > 0.4);
  r.hw.axes[0] = 0;
  r.press(B);
  r.step(20);
  r.lift(B);
  r.step(1);
  assert.deepEqual(r.log.map((l) => l[0]), ["shoot"]);
});

test("corners: X crosses, A plays it short", () => {
  for (const [key, near] of [[X, false], [A, true]]) {
    const r = rig((g) => g.restart(0, 52, 33.5, "Calcio d’angolo"));
    r.step(90);
    r.tap(key);
    assert.equal(r.log[0][0], "pass");
    assert.equal(!!r.log[0][1].short, near);
    let y = 0;
    for (let i = 0; i < 60; i++) {
      r.step();
      y = Math.max(y, r.g.orb.y);
    }
    assert.equal(y > 1.2, !near, "height " + y);
  }
});

test("penalties: left stick and B to shoot, right stick to dive", () => {
  const r = rig((g) => g.startPens());
  r.step(20);
  r.hw.axes[0] = -1;
  r.step(2);
  r.press(B);
  r.step(2);
  assert.equal(r.g.shot.aim, -1);
  r.lift(B);
  r.hw.axes[0] = 0;
  for (let i = 0; i < 400 && r.g.penTurn === 0; i++) r.step();
  r.step(20);
  r.hw.axes[2] = 1;
  r.step(2);
  assert.equal(r.g.shot.save, 1);
});

test("Menu pauses, View changes camera, the D-pad sets the approach", () => {
  const r = rig(attack());
  r.tap(VIEW);
  assert.deepEqual(r.out.at(-1), ["camera"]);
  r.tap(RIGHT);
  r.tap(RIGHT);
  assert.equal(r.g.sides[0].mind, 2);
  r.tap(RIGHT);
  r.tap(LEFT);
  assert.equal(r.g.sides[0].mind, 0);
  r.tap(UP);
  r.tap(LEFT);
  assert.ok(r.g.teamPress > r.g.time);
  r.tap(DOWN);
  r.tap(DOWN);
  assert.deepEqual(r.out.at(-1), ["squad"]);
  r.press(MENU);
  r.step(1);
  assert.deepEqual(r.out.at(-1), ["pause"]);
});

test("a button still held from a menu does nothing in the match", () => {
  const r = rig((g) => g.restart(0, 30, 5, "Calcio di punizione"));
  r.step(60);
  r.press(B);
  r.step(1);
  r.pad.reset();
  r.lift(B);
  r.step(3);
  assert.equal(r.log.length, 0);
});

test("the keeper loads a long ball with B, also from a goal kick", () => {
  const far = (frames) => {
    const k = rig((g) => {
      for (const a of g.all) if (a.idx) Object.assign(a, { x: a.team ? 25 : -20 + a.idx * 3, z: a.idx * 5 - 27 });
      Object.assign(g.teams[0][0], { x: -46, z: 0 });
      g.claim(g.teams[0][0]);
    });
    k.press(B);
    k.step(frames);
    assert.ok(k.g.charge > 0.3);
    k.lift(B);
    k.step(60);
    assert.equal(k.g.held, null);
    return Math.hypot(k.g.orb.vx, k.g.orb.vz);
  };
  assert.ok(far(50) > far(18) + 2);
  for (const wait of [20, 85]) {
    const k = rig((g) => g.restart(0, -47, 0, "Rinvio dal fondo", g.teams[0][0]));
    k.step(wait);
    k.press(B);
    k.step(40);
    assert.ok(k.g.charge > 0.5, "carica " + k.g.charge);
    k.lift(B);
    k.step(20);
    assert.ok(k.g.orb.y > 2 && k.g.orb.vx > 10, "parte");
  }
});
