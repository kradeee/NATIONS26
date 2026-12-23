// Every action has two slots, each holding a keyboard code, a mouse button
// ("Mouse0"...) or a wheel direction ("WheelUp", "WheelDown").
export const actions = {
  up: { name: "Su", group: "Movimento", when: "both", keys: ["ArrowUp", "KeyW"] },
  down: { name: "Giù", group: "Movimento", when: "both", keys: ["ArrowDown", "KeyS"] },
  left: { name: "Sinistra", group: "Movimento", when: "both", keys: ["ArrowLeft", "KeyA"] },
  right: { name: "Destra", group: "Movimento", when: "both", keys: ["ArrowRight", "KeyD"] },
  sprint: { name: "Scatto", group: "Movimento", when: "both", keys: ["ShiftLeft", "ShiftRight"] },
  pass: { name: "Passaggio", group: "Attacco", when: "attack", keys: ["KeyX", "Mouse0"] },
  shoot: { name: "Tiro (tieni per caricare)", group: "Attacco", when: "attack", keys: ["KeyC", "Mouse2"] },
  long: { name: "Filtrante / Cross", group: "Attacco", when: "attack", keys: ["KeyZ", "Mouse1"] },
  switch: { name: "Cambio (tieni per pressare)", group: "Difesa", when: "defend", keys: ["Space", "Mouse0"] },
  press: { name: "Pressing", group: "Difesa", when: "defend", keys: ["KeyE", ""] },
  tackle: { name: "Contrasto", group: "Difesa", when: "defend", keys: ["KeyC", "Mouse2"] },
  slide: { name: "Scivolata", group: "Difesa", when: "defend", keys: ["KeyV", "Mouse1"] },
  camera: { name: "Cambia telecamera", group: "Partita", when: "both", keys: ["KeyT", ""] },
  pause: { name: "Pausa", group: "Partita", when: "both", keys: ["KeyP", ""] },
};
const held = ["up", "down", "left", "right", "sprint", "press"];
export const names = Object.keys(actions);
export const defaults = () => Object.fromEntries(names.map((n) => [n, [...actions[n].keys]]));
const fixed = {
  Space: "Spazio", Enter: "Invio", Tab: "Tab", Backspace: "Backspace", Delete: "Canc", Insert: "Ins", Home: "Inizio", End: "Fine",
  PageUp: "Pag ↑", PageDown: "Pag ↓", CapsLock: "Bloc Maiusc", ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→",
  ShiftLeft: "Shift sx", ShiftRight: "Shift dx", ControlLeft: "Ctrl sx", ControlRight: "Ctrl dx", AltLeft: "Alt", AltRight: "Alt Gr",
  MetaLeft: "Win / Cmd sx", MetaRight: "Win / Cmd dx", ContextMenu: "Menu", NumpadEnter: "Num Invio", NumpadAdd: "Num +", NumpadSubtract: "Num −",
  NumpadMultiply: "Num ×", NumpadDivide: "Num ÷", NumpadDecimal: "Num ,", Mouse0: "Mouse sx", Mouse1: "Mouse centro", Mouse2: "Mouse dx",
  Mouse3: "Mouse 4", Mouse4: "Mouse 5", WheelUp: "Rotella ↑", WheelDown: "Rotella ↓", IntlBackslash: "<", Escape: "Esc", "": "—",
};
// Printed characters differ between keyboards, so ask the browser when it knows.
let layoutMap = null;
export function useLayout(map) {
  layoutMap = map;
}
export function label(code = "") {
  if (code in fixed && code !== "IntlBackslash") return fixed[code];
  const typed = layoutMap?.get(code);
  if (typed?.trim()) return typed.toUpperCase();
  return fixed[code] || code.replace(/^Key|^Digit/, "").replace(/^Numpad/, "Num ").replace(/^Mouse(\d+)/, (_, n) => "Mouse " + (+n + 1));
}
export const first = (map, name) => label(map[name].find(Boolean) || "");
// Escape always pauses and goes back, so there is a way out of any setup.
export const allowed = (code, name) => !!code && code !== "Escape" && code !== "Unidentified" && !(code.startsWith("Wheel") && held.includes(name));
const overlap = (a, b) => {
  const x = actions[a].when, y = actions[b].when;
  return x === y || x === "both" || y === "both";
};
export function bindings(saved) {
  const map = defaults();
  if (!saved || typeof saved !== "object") return map;
  // Up to version 0.6 there was a single key for five actions.
  if (typeof saved.pass === "string") {
    const old = { pass: ["pass"], shoot: ["shoot", "tackle"], long: ["long"], switch: ["switch"], sprint: ["sprint"] };
    for (const [from, to] of Object.entries(old)) if (allowed(saved[from], to[0])) for (const n of to) bind(map, n, 0, saved[from]);
    return map;
  }
  for (const n of names) if (Array.isArray(saved[n])) map[n] = [0, 1].map((i) => (allowed(saved[n][i], n) ? saved[n][i] : ""));
  const clash = names.some((a, i) => map[a].some((c, s) => c && (map[a].indexOf(c) !== s || names.slice(i + 1).some((b) => overlap(a, b) && map[b].includes(c)))));
  return clash || names.slice(0, 5).some((n) => !map[n].some(Boolean)) ? defaults() : map;
}
export const matches = (map, name, code) => code === "Touch" + name || map[name].includes(code);
// The same key can attack and defend. Which one applies depends on possession.
export function command(map, code, attack) {
  if (!code) return;
  const side = attack ? "attack" : "defend", list = names.filter((n) => matches(map, n, code));
  const now = list.find((n) => actions[n].when === "both" || actions[n].when === side);
  if (now || attack) return now;
  return { pass: "switch", shoot: "tackle", long: "slide" }[list[0]];
}
// Returns the action that gave up its key, true when there was none, or false.
export function bind(map, name, slot, code) {
  if (!allowed(code, name) || !(name in map)) return false;
  const old = map[name][slot];
  if (old === code) return true;
  let result = true;
  if (map[name][1 - slot] === code) map[name][1 - slot] = old;
  for (const other of names) {
    if (other === name || !overlap(name, other)) continue;
    const i = map[other].indexOf(code);
    if (i < 0) continue;
    // Hand over the old key, unless it would collide or make no sense there.
    const free = allowed(old, other) && names.every((n) => n === other || n === name || !overlap(n, other) || !map[n].includes(old)) && !map[other].includes(old);
    map[other][i] = free && result === true ? old : "";
    result = other;
  }
  map[name][slot] = code;
  return result;
}
export function clearSlot(map, name, slot) {
  if (!map[name][1 - slot]) return false;
  map[name][slot] = "";
  return true;
}
