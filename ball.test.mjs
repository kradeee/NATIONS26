import test from "node:test";
import assert from "node:assert/strict";
import { ball, R, advance, controlBall, frameContact, inNet } from "./ball.js";
import { football } from "./models.js";
import { Match } from "./match.js";
const near = (a, b, tol = 0.001) =>
  assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);
test("Rotolamento, frenata e arresto senza inversioni", () => {
  let b = ball();
  b.vx = 9.2;
  let x = 0;
  for (let i = 0; i < 800; i++) {
    let before = b.vx;
    advance(b, 1 / 90);
    assert.ok(b.x >= x && b.vx <= before && b.y >= R);
    near(Math.hypot(b.qx, b.qy, b.qz, b.qw), 1);
    x = b.x;
  }
  assert.equal(b.vx, 0);
  assert.ok(b.x > 10 && b.x < 28);
  assert.notEqual(b.qz, 0);
});
test("Il primo rimbalzo assorbe energia e la rotazione curva il tiro", () => {
  let b = ball();
  b.vx = 24;
  b.vy = 5;
  b.side = 26;
  let rebounds = [];
  for (let i = 0; i < 300; i++) {
    let k = advance(b, 1 / 90);
    if (k) rebounds.push(k);
    assert.ok(b.y >= R);
  }
  assert.ok(rebounds.length >= 3 && rebounds[1] < rebounds[0]);
  assert.ok(b.z > 1);
  near(b.y, R);
});
test("Palo, traversa e rete cambiano la velocità", () => {
  for (let side of [-1, 1]) {
    let b = ball(side * 52.4, 3.66);
    b.vx = 28 * side;
    assert.ok(frameContact(b));
    assert.ok(side * b.vx < 0);
    b = ball(side * 52.4, 0);
    b.vx = 28 * side;
    b.y = 2.36;
    assert.ok(frameContact(b));
    assert.ok(b.vy < 0);
    b = ball(side * 52.65, 0);
    b.vx = 29 * side;
    let hit = false;
    for (let i = 0; i < 90; i++) {
      if (inNet(b, side, 1 / 90)) hit = true;
      assert.ok(b.x * side <= 54.75);
    }
    assert.ok(hit);
  }
});
test("Il pallone si allunga in velocità e si arresta dopo la frenata", () => {
  function dribble(v) {
    let p = { x: 0, z: 0, vx: v, vz: 0, rot: Math.PI / 2 },
      b = ball(0.44),
      gaps = [];
    for (let i = 0; i < 270; i++) {
      p.x += v / 90;
      controlBall(b, p, 1 / 90, i / 90);
      if (i > 130) gaps.push(b.x - p.x);
    }
    p.vx = 0;
    for (let i = 0; i < 140; i++) controlBall(b, p, 1 / 90, i / 90 + 3);
    assert.ok(Math.abs(b.x - p.x) < 0.61);
    near(b.vx, 0);
    return [Math.min(...gaps), Math.max(...gaps)];
  }
  let jog = dribble(6.25),
    sprint = dribble(8.65);
  assert.ok(
    jog[1] - jog[0] > 0.06 &&
      sprint[0] > jog[1] &&
      sprint[1] - sprint[0] > 0.14,
  );
});
test("Tiro, gol e replay mantengono orientamento e punteggio", () => {
  let g = new Match(
    0,
    1,
    { duration: 2, level: 1, replay: true },
    () => {},
    () => {},
    false,
  );
  g.begin();
  g.state("play");
  g.all.forEach((p) => {
    p.z = 29;
    p.cool = 50;
  });
  let striker = g.teams[0][9];
  striker.x = 36;
  striker.z = 0;
  g.orb = ball(36.5);
  g.possess(striker);
  g.shoot(striker, { x: 1, z: 0 }, 0.49);
  let seen = false;
  for (let i = 0; i < 900; i++) {
    g.tick(1 / 90, { x: 0, z: 0 });
    assert.ok(Number.isFinite(g.orb.qx + g.orb.qw + g.orb.y));
    if (g.mode === "replay") seen = true;
    if (g.mode === "restart") break;
  }
  assert.ok(seen);
  assert.deepEqual(g.score, [1, 0]);
});
test("Pannelli e articolazioni hanno dimensioni finite", () => {
  let m = football(),
    pos = m.geometry.attributes.position;
  assert.ok(m.geometry.index.count / 3 > 18000);
  for (let i = 0; i < pos.count; i++)
    near(Math.hypot(pos.getX(i), pos.getY(i), pos.getZ(i)), R, 0.004);
});
