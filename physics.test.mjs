import { test } from "node:test";
import assert from "node:assert/strict";
import { Match, SLIDE, FALL } from "./match.js";
import { ball, advance, launch } from "./ball.js";
import { teams, realms, changeKit, contrast } from "./teams.js";
import { look, tones, recognised } from "./looks.js";
const dt = 1 / 90, idle = { x: 0, z: 0 };
function start(a = 0, b = 1) {
  const g = new Match(a, b, { level: 1, duration: 9 }, () => {}, () => {});
  g.begin();
  g.state("play");
  for (const p of g.all) Object.assign(p, { x: -40, z: -30 + p.idx * 2.5 + p.team, vx: 0, vz: 0 });
  return g;
}
const always = (v, fn) => {
  const old = Math.random;
  Math.random = () => v;
  try { return fn(); } finally { Math.random = old; }
};
test("La carnagione è del giocatore: stabile tra partite, cambi e nazionali", () => {
  for (const t of teams) for (const a of t.list) {
    assert.ok(Object.values(tones).includes(look(a.name).skin));
    assert.deepEqual(look(a.name), look(a.name));
  }
  assert.ok(new Set(teams.flatMap((t) => t.list).map((a) => a.name).filter((n) => !recognised(n))).size <= 10);
  for (let i = 0; i < 5; i++) {
    const g = new Match(1, 2, { level: 1, duration: 1 }, () => {}, () => {});
    for (const p of g.all) assert.equal(p.skin, look(p.player.name).skin);
    const l = g.sides[0].list;
    [l[3], l[15]] = [l[15], l[3]];
    g.updateLineup();
    assert.equal(g.teams[0][3].skin, look(l[3].name).skin);
  }
});
test("Lo scatto cresce per gradi e chi è veloce arriva più in alto", () => {
  const g = start(1, 0), run = (p, t) => {
    Object.assign(p, { x: -45, z: 0, vx: 0, vz: 0 });
    let last = 0;
    for (let i = 0; i < t * 90; i++) {
      g.walk(p, 1, 0, p.top, dt);
      assert.ok(p.vx >= last - 1e-9);
      last = p.vx;
    }
    return p.vx;
  };
  const by = (n) => g.all.find((p) => p.player.name === n);
  const quick = by("Mbappé"), slow = by("Upamecano");
  assert.ok(run(quick, 0.25) < 4.2);
  assert.ok(run(quick, 3) > run(slow, 3) + 0.5);
  g.walk(quick, -1, 0, quick.top, dt);
  assert.ok(quick.vx > 7, "nessuna inversione istantanea");
});
test("Una scivolata sul pallone è pulita, da dietro sulle gambe è fallo", () => {
  const scene = (side) => {
    const g = start(), q = g.teams[1][9], p = g.teams[0][4];
    Object.assign(q, { x: 0, z: 0, rot: Math.PI / 2 });
    g.possess(q);
    g.hold = 1;
    Object.assign(g.orb, { x: 0.6, z: 0, vx: 0, vz: 0 });
    Object.assign(p, { x: side > 0 ? 2.3 : -1.5, z: 0 });
    return { g, p, q };
  };
  const clean = scene(1);
  always(0.99, () => {
    clean.g.tackle(clean.p, true);
    for (let i = 0; i < 50 && clean.g.owner; i++) { clean.g.timers(clean.p, dt); clean.g.walk(clean.p, 0, 0, 0, dt); clean.g.sliding(clean.p); }
  });
  assert.equal(clean.g.mode, "play");
  assert.equal(clean.g.owner, null);
  assert.equal(clean.g.stats[0].fouls, 0);
  const { g, p, q } = scene(-1);
  always(0.01, () => {
    g.tackle(p, true);
    for (let i = 0; i < 50 && g.mode === "play"; i++) { g.timers(p, dt); g.walk(p, 0, 0, 0, dt); g.sliding(p); }
  });
  assert.equal(g.mode, "foul");
  assert.deepEqual([q.fall > 0, p.yellow, g.offence.card, g.offence.q.idx], [true, 1, "yellow", 9]);
  for (let i = 0; i < 90 * 4 && g.mode === "foul"; i++) g.tick(dt, idle);
  assert.equal(g.mode, "restart");
  assert.equal(g.last, 1);
  assert.ok(SLIDE < FALL);
});
test("Doppia ammonizione: l'espulso esce e non rientra", () => {
  const g = start(), p = g.teams[0][4], q = g.teams[1][9];
  p.yellow = 1;
  Object.assign(q, { x: 5, z: 5 });
  always(0, () => g.foul(p, q, 1));
  assert.equal(g.offence.card, "red");
  g.resolve();
  assert.ok(p.off && p.hide);
  g.kickoff(0);
  for (let i = 0; i < 900; i++) {
    g.tick(dt, { x: 1, z: 0, press: true });
    assert.ok(p.off && p.z === 70 && g.selected !== p && g.owner !== p);
  }
});
test("Punizione: barriera a 9,15 m, mira libera e traiettoria che la segue", () => {
  for (const [x, z] of [[33, 6], [28, -9], [24, 2]]) {
    const g = start();
    g.restart(0, x, z, "Calcio di punizione", g.teams[0][9]);
    const wall = g.all.filter((p) => p.wall);
    assert.ok(wall.length >= 2);
    for (const p of wall) assert.ok(Math.abs(Math.hypot(p.x - x, p.z - z) - 9.15) < 0.2 && p.team === 1);
    for (const p of g.teams[1]) assert.ok(Math.hypot(p.x - x, p.z - z) > 5);
    const before = g.fk.z;
    for (let i = 0; i < 30; i++) g.tick(dt, { x: 1, z: 0 });
    assert.ok(g.fk.z > before + 0.5);
    const end = g.fk.path.at(-1);
    assert.ok(Math.abs(end[2] - g.fk.z) < 0.25 && Math.abs(end[1] - g.fk.y) < 0.3);
    g.control("shoot", idle);
    for (let i = 0; i < 90 && g.mode === "restart"; i++) g.tick(dt, idle);
    assert.equal(g.mode, "play");
    assert.equal(g.flight.type, "shot");
    assert.ok(g.orb.vx > 10);
  }
});
test("Il lancio calcolato colpisce il bersaglio con ogni effetto", () => {
  for (const [x, z, tz, ty, v, side, top] of [[30, 8, 2.8, 2, 24, 25, 16], [-26, 4, 3, 2.1, 21, 20, 20], [41.5, 0, 3, 0.4, 26, 0, 0]]) {
    const goal = Math.sign(x) * 52.5, b = { ...ball(x, z), side, top };
    const { vx, vy, vz } = launch(b, { x: goal, y: ty, z: tz }, v, side, top);
    Object.assign(b, { vx, vy, vz });
    while (Math.abs(b.x) < 52.5) advance(b, 1 / 270);
    assert.ok(Math.hypot(b.z - tz, b.y - ty) < 0.12);
  }
});
test("Uno scontro conserva la quantità di moto e sposta di più chi pesa meno", () => {
  const g = start(), a = g.teams[0][3], c = g.teams[0][4];
  Object.assign(a, { x: 0, z: 0, vx: 3, vz: 0, mass: 1.2 });
  Object.assign(c, { x: 0.6, z: 0, vx: -1, vz: 0, mass: 0.8 });
  const before = a.mass * a.vx + c.mass * c.vx;
  g.contacts();
  assert.ok(Math.abs(a.mass * a.vx + c.mass * c.vx - before) < 1e-9);
  assert.ok(Math.abs(c.vx + 1) > Math.abs(a.vx - 3));
});
test("Un pallone alto si gioca di testa", () => {
  const g = start(), p = g.teams[0][9];
  Object.assign(p, { x: 44, z: 0 });
  Object.assign(g.orb, { x: 44.1, z: 0.1, y: 1.9, vx: 2, vz: -5, vy: 0 });
  g.flight = null;
  g.owner = null;
  g.physics(dt);
  assert.equal(p.act, "head");
  assert.equal(g.flight.type, "shot");
  assert.ok(g.orb.vx > 5);
});

test("Club: rose complete, numeri unici e maglie sempre distinguibili", () => {
  const clubs = realms[1].ids.map((i) => teams[i]);
  assert.ok(clubs.some((t) => t.name === "Cagliari") && clubs.length === 8);
  for (const t of clubs) {
    assert.equal(new Set(t.list.map((p) => p.n)).size, t.list.length);
    assert.equal(t.list[0].r, "POR");
    assert.ok(t.list.slice(1, 11).every((p) => p.r !== "POR") && t.list.length >= 23);
    assert.ok(t.list.every((p) => p.n < 100 && p.v > 60 && p.name));
  }
  for (const a of teams) for (const b of teams) if (a !== b) assert.ok(contrast(a, { ...b, ...changeKit(a, b) }) > 0.5, a.name + b.name);
});
test("Nel secondo tempo la mira della punizione segue ancora lo schermo", () => {
  const g = start();
  g.second();
  g.restart(0, -30, 5, "Calcio di punizione", g.teams[0][9]);
  const z = g.fk.z;
  for (let i = 0; i < 20; i++) g.tick(dt, { x: 1, z: 0 });
  assert.ok(g.fk.z < z);
});
test("Rimessa laterale: si batte con le mani e un compagno la riceve", () => {
  let kept = 0;
  for (let n = 0; n < 12; n++) {
    const g = new Match(4, 5, { level: 1, duration: 9 }, () => {}, () => {}), side = n % 2 ? 1 : -1;
    g.begin();
    g.restart(0, -10 + n * 2, side * 33.9, "Rimessa laterale");
    for (let i = 0; i < 130; i++) {
      g.tick(dt, idle);
      assert.equal(g.mode, "restart", "aspetta il comando");
    }
    assert.ok(g.orb.y > 1 && Math.hypot(g.orb.x - g.taker.x, g.orb.z - g.taker.z) < 0.6);
    const taker = g.taker;
    g.control("pass", { x: 0.3, z: -side });
    for (let i = 0; i < 80 && g.mode === "restart"; i++) g.tick(dt, idle);
    assert.equal(g.mode, "play");
    assert.ok(g.orb.y > 1.6 && taker.act === "throw" && g.owner === null);
    for (let i = 0; i < 250 && !g.owner && g.mode === "play"; i++) g.tick(dt, idle);
    if (g.owner?.team === 0 && g.owner !== taker) kept++;
  }
  assert.ok(kept >= 8, "compagni raggiunti " + kept);
});
test("Pallone fermo vicino: il giocatore lo raccoglie anche senza comandi", () => {
  const g = start(), p = g.teams[0][6];
  Object.assign(p, { x: 0, z: 0 });
  g.owner = g.flight = null;
  g.last = 1;
  g.selected = p;
  Object.assign(g.orb, { x: 3, z: 2, vx: 0, vz: 0, vy: 0 });
  let t = 0;
  while (!g.owner && t < 3) { g.tick(dt, idle); t += dt; }
  assert.equal(g.owner, p);
  assert.ok(t < 1.4);
});
test("Persa la palla, i compagni vicini la inseguono subito", () => {
  const g = new Match(4, 5, { level: 1, duration: 9 }, () => {}, () => {});
  g.kickoff(0);
  g.possess(g.taker);
  g.state("play");
  const q = g.teams[1][9];
  Object.assign(q, { x: 0, z: 0 });
  [5, 6, 7, 8].forEach((n, i) => Object.assign(g.teams[0][n], { x: -5, z: i * 4 - 6 }));
  g.possess(q);
  g.tick(dt, idle);
  assert.ok(g.hunting(0));
  assert.ok(g.chasers[0].length === 3);
  assert.ok(!g.chasers[0].includes(g.selected));
});
