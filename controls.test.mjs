import assert from "node:assert/strict";
import { test } from "node:test";
import { Match } from "./match.js";
import { actions, names, defaults, bindings, bind, clearSlot, command } from "./controls.js";

const idle = { x: 0, z: 0 };
function fixture() {
  const match = new Match(
    0,
    1,
    { level: 1, duration: 2 },
    () => {},
    () => {},
    false,
  );
  match.begin();
  match.state("play");
  const [ours, theirs] = match.teams;
  for (const p of ours) {
    p.x = -30;
    p.z = 2 * p.idx;
  }
  for (const p of theirs) {
    p.x = 30;
    p.z = 2 * p.idx;
  }
  ours[0].x = -0.1;
  const carrier = theirs[9];
  carrier.x = 0;
  carrier.z = 0;
  ours[2].x = -1;
  ours[2].z = 0;
  ours[3].x = 1.1;
  ours[3].z = 0;
  match.possess(carrier);
  match.orb.x = 0.585;
  match.orb.z = 0;
  return { match, ours, theirs, carrier };
}
test("Cambio sul portatore anche se il pallone è più vicino a un altro e il portiere è a un passo", () => {
  const { match, ours } = fixture();
  for (let n = 1; n < 11; n++) {
    match.selected = ours[n];
    match.cycle = null;
    match.control("switch", idle);
    assert.equal(match.selected, n === 2 ? ours[3] : ours[2]);
  }
});
test("Premere ancora cambio scorre i più vicini senza mai restare fermo", () => {
  const { match, ours } = fixture();
  Object.assign(ours[4], { x: 4, z: 3 });
  match.selected = ours[8];
  match.cycle = null;
  const seen = [];
  for (let i = 0; i < 3; i++) {
    const next = match.upcoming();
    match.control("switch", idle);
    assert.equal(match.selected, next, "la freccia bianca indica il prossimo");
    seen.push(match.selected);
  }
  assert.deepEqual(seen.slice(0, 2), [ours[2], ours[3]]);
  assert.equal(new Set(seen).size, 3);
  match.time += 2;
  match.control("switch", idle);
  assert.equal(match.selected, ours[2], "dopo una pausa riparte dal più vicino");
  match.control("switch", { x: 0, z: 0, aim: { x: ours[10].x + 1, z: ours[10].z } });
  assert.equal(match.selected, ours[10], "un clic su un compagno sceglie lui");
});
test("Su palla vagante i comandi di difesa funzionano subito", () => {
  const { match, ours } = fixture();
  match.possess(ours[5]);
  assert.ok(match.attacking());
  match.loose(ours[5], null, 3);
  assert.equal(match.last, 0);
  assert.ok(!match.attacking());
});
test("Parità, passaggio avversario, palla libera e inversione di campo", () => {
  const { match, ours, theirs } = fixture();
  ours[3].x = 1;
  match.selected = ours[3];
  assert.equal(match.closestDefender(), ours[3]);
  match.owner = null;
  match.orb.x = -1;
  match.control("switch", idle);
  assert.equal(match.selected, ours[2]);
  theirs[7].x = 3;
  theirs[7].z = 0;
  match.dir = [-1, 1];
  match.possess(theirs[7]);
  assert.equal(match.selected, ours[3]);
  match.restart(1, -2, 0, "Calcio di punizione", theirs[7]);
  match.selected = ours[8];
  match.control("switch", idle);
  assert.equal(match.selected, match.closestDefender(theirs[7]));
});
test("Cambio durante un passaggio proprio non interrompe la ricezione", () => {
  const { match, ours } = fixture();
  match.possess(ours[2]);
  match.control("switch", idle);
  assert.equal(match.selected, ours[2]);
  match.control("pass", { x: 1, z: 0 });
  let receiver = match.flight.target;
  match.control("switch", idle);
  assert.equal(match.selected, receiver);
});
test("Pressione prolungata avvicina al portatore e recupera spesso il pallone", () => {
  let wins = 0, lunges = 0;
  for (let n = 0; n < 40; n++) {
    const { match, ours } = fixture();
    ours[0].x = -50;
    ours[3].x = 16;
    ours[2].x = -3;
    match.selected = ours[2];
    let won = false, lunged = false;
    for (let i = 0; i < 270 && !won && match.mode === "play"; i++) {
      match.tick(1 / 90, { ...idle, press: true });
      lunged ||= ours[2].lunge > 0;
      won = match.last === 0;
    }
    wins += won;
    lunges += lunged;
  }
  assert.ok(lunges >= 28, "affonda il contrasto: " + lunges);
  // A tackle can fail, but pressing has to pay.
  assert.ok(wins >= 14, "palloni vinti: " + wins);
});
test("Tasti predefiniti: lo stesso tasto cambia azione con il possesso", () => {
  const kb = bindings();
  for (const [code, attack, cmd] of [
    ["KeyX", true, "pass"], ["KeyX", false, "switch"], ["KeyC", true, "shoot"], ["KeyC", false, "tackle"],
    ["KeyZ", true, "long"], ["KeyV", false, "slide"], ["Space", false, "switch"], ["Space", true, undefined],
    ["Mouse0", true, "pass"], ["Mouse0", false, "switch"], ["Mouse2", true, "shoot"], ["Mouse2", false, "tackle"],
    ["ArrowUp", true, "up"], ["KeyW", false, "up"], ["ShiftRight", true, "sprint"], ["Touchshoot", false, "tackle"], ["Touchswitch", false, "switch"],
    ["F9", true, undefined], ["", true, undefined],
  ]) assert.equal(command(kb, code, attack), cmd, code + attack);
});
test("Ogni tasto, pulsante e rotella è assegnabile; i conflitti si scambiano", () => {
  for (const code of ["KeyW", "Enter", "Tab", "F5", "Numpad0", "ControlLeft", "AltRight", "IntlBackslash", "Quote", "ArrowUp", "Mouse3", "WheelUp"]) {
    const kb = defaults();
    assert.ok(bind(kb, "pass", 0, code), code);
    assert.equal(command(kb, code, true), "pass", code);
    assert.deepEqual(bindings(JSON.parse(JSON.stringify(kb))), kb);
  }
  const kb = defaults();
  assert.equal(bind(kb, "pass", 0, "KeyC"), "shoot");
  assert.equal(command(kb, "KeyX", true), "shoot");
  assert.equal(command(kb, "KeyC", true), "pass");
  assert.equal(command(kb, "KeyC", false), "tackle", "in difesa non cambia nulla");
  assert.equal(bind(kb, "pass", 0, "Escape"), false);
  assert.equal(bind(kb, "sprint", 0, "WheelUp"), false);
  assert.ok(clearSlot(kb, "pass", 1));
  assert.equal(clearSlot(kb, "pass", 0), false);
});
test("Assegnazioni casuali ripetute non creano mai doppioni", () => {
  const codes = ["KeyA", "KeyB", "KeyC", "KeyX", "ArrowUp", "ArrowLeft", "Space", "Mouse0", "Mouse1", "Mouse2", "ShiftLeft", "F1", "KeyE", "KeyV"];
  const kb = defaults(), pick = (a) => a[Math.floor(Math.random() * a.length)];
  for (let i = 0; i < 4000; i++) {
    const n = pick(names), code = pick(codes);
    bind(kb, n, i % 2, code);
    for (const attack of [true, false]) for (const c of codes) {
      const side = attack ? "attack" : "defend";
      const list = names.filter((a) => kb[a].includes(c) && ["both", side].includes(actions[a].when));
      assert.ok(list.length < 2, c + list);
    }
    for (const a of names) assert.ok(!kb[a][0] || kb[a][0] !== kb[a][1]);
  }
});
test("I tasti salvati con la versione precedente restano validi", () => {
  const kb = bindings({ pass: "KeyF", shoot: "KeyG", long: "KeyH", switch: "KeyR", sprint: "ShiftLeft" });
  for (const [code, attack, cmd] of [["KeyF", true, "pass"], ["KeyG", true, "shoot"], ["KeyG", false, "tackle"], ["KeyH", true, "long"], ["KeyR", false, "switch"]])
    assert.equal(command(kb, code, attack), cmd);
});
test("Passaggio e tiro col mouse vanno verso il punto indicato", () => {
  const { match, ours } = fixture();
  match.possess(ours[2]);
  const mate = ours[7];
  Object.assign(ours[2], { x: 20, z: 0 });
  Object.assign(mate, { x: 25, z: 12 });
  Object.assign(ours[8], { x: 32, z: 0 });
  match.control("pass", { x: 0, z: 0, aim: { x: 25.5, z: 12.5 } });
  assert.equal(match.flight.target, mate);
  for (const z of [-3, 3]) {
    match.possess(ours[2]);
    Object.assign(match.orb, { x: 40, z: 0 });
    Object.assign(ours[2], { x: 39.5, z: 0 });
    match.shoot(ours[2], { x: 0, z: 0, aim: { x: 52.5, z } }, 0.5);
    assert.equal(Math.sign(match.orb.vz), Math.sign(z));
  }
});
