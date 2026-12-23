import { test } from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.js";
import { ball, R, controlBall } from "./ball.js";
const idle = {x: 0, z: 0};
const dt = 1 / 90;
function start(k = 0) {
  const g = new Match(0, 1, {level: 2, duration: 2}, () => {}, () => {});
  g.kickoff(k);
  g.possess(g.taker);
  g.state("play");
  return g;
}
test("Dopo il contrasto si annullano gli schemi del battitore e i calci tardivi", () => {
  for (const kind of ["Calcio d’inizio", "Rigore", "Calcio d’angolo"]) {
    const g = start();
    g.kind = kind;
    const former = g.owner, next = g.teams[1][7];
    next.x = former.x + 0.9;
    next.z = former.z;
    g.hold = 0.91;
    for (const a of g.all) if (a !== former && a !== next) Object.assign(a, { x: former.x + 14, z: a.idx * 3 - 15 });
    const random = Math.random;
    Math.random = () => 0.6;
    g.tackle(next);
    assert.equal(g.owner, former, "il pallone si vince col piede, non all'istante");
    for (let i = 0; i < 60 && g.owner !== next; i++) {
      g.timers(next, dt);
      next.cool -= dt;
      g.walk(next, 0, 0, 0, dt);
      if (next.lunge) g.lunging(next);
      g.physics(dt);
    }
    Math.random = random;
    assert.equal(g.owner, next);
    assert.ok(former.stumble > 0);
    assert.equal(g.kind, "");
    g.shoot(former, idle);
    g.pass(former, idle, true);
    assert.equal(g.flight, null);
    g.hold = 0.69;
    g.ai(next, dt);
    assert.equal(g.owner, next);
    assert.equal(g.stats[0].shots + g.stats[0].passes + g.stats[1].shots + g.stats[1].passes, 0);
    g.hold = 0.95;
    g.ai(next, dt);
    assert.equal(g.flight.type, "pass");
    assert.ok(g.orb.vy < 1);
    assert.ok(Math.hypot(g.orb.vx, g.orb.vz) < 20.001);
  }
});
test("Dopo il recupero il portatore resta selezionato e il pallone non parte da solo", () => {
  for (const k of [0, 1]) {
    const g = start(1);
    const p = g.teams[0][k];
    p.x = -0.5;
    p.z = 0;
    g.possess(p);
    for(const a of g.teams[1]) a.cool = 10;
    for(let i=0; i<(k ? 120 : 410); i++) {
      g.tick(dt, idle);
      assert.equal(g.owner, p);
      assert.equal(g.selected, p);
      assert.equal(g.flight, null);
    }
    assert.ok(Math.hypot(g.orb.x-p.x, g.orb.z-p.z) < 0.7);
  }
});
test("Portieri frontali in arretramento e in uscita, anche dopo il cambio di campo", () => {
  const g = start();
  for (let half=1; half<=2; half++) {
    if (half===2) g.second();
    for (const k of [0,1]) {
      const keeper = g.teams[k][0], dir = g.dir[k];
      for (const z of [-8, 8, 0]) {
        g.orb = ball(-36*dir, z);
        for(let i=0; i<90; i++) {
          g.walk(keeper, i<45 ? -dir : dir, z/6, 4, dt);
          assert.ok(Math.sin(keeper.rot)*dir > 0.5);
        }
        const toward = Math.sin(keeper.rot)*(g.orb.x-keeper.x)
          + Math.cos(keeper.rot)*(g.orb.z-keeper.z);
        assert.ok(toward > 0);
      }
    }
  }
});
test("La rotazione tra i tocchi corrisponde allo spazio percorso anche in curva", () => {
  const b = ball(0.39);
  const p = {x:0, z:0, step:0};
  for(let i=0;i<420;i++) {
    const v=i<180 ? 6.25 : 8.65;
    p.rot = i/98;
    p.vx = Math.sin(p.rot)*v;
    p.vz = Math.cos(p.rot)*v;
    p.step += dt*12;
    p.x += p.vx*dt;
    p.z += p.vz*dt;
    const old = {...b};
    controlBall(b,p,dt,i*dt);
    const dot = b.qx*old.qx + b.qy*old.qy + b.qz*old.qz + b.qw*old.qw;
    const travel = Math.hypot(b.x-old.x, b.z-old.z);
    const angle = 2*Math.acos(Math.min(1,Math.abs(dot)));
    assert.ok(Math.abs(travel - angle*R) < 1e-6);
    assert.ok(Math.hypot(b.vx,b.vz) <= 12.101);
  }
});
test("Un cambio di direzione a 180 gradi non trasforma il controllo in un lancio", () => {
  const b = ball(-1.95);
  const p = {x:0,z:0,vx:0,vz:0,rot:Math.PI/2};
  for(let i=0;i<120;i++){
    controlBall(b,p,dt,i*dt);
    assert.ok(Math.hypot(b.vx,b.vz) <= 5.51);
  }
  assert.ok(b.x>0 && b.x<0.6);
});
