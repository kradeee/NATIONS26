// Xbox controller, EA Sports FC / FIFA "Classic" layout. This file knows buttons
// and the match, never the page, so it can be tested without a browser.
export const A = 0, B = 1, X = 2, Y = 3, LB = 4, RB = 5, LT = 6, RT = 7, VIEW = 8, MENU = 9, L3 = 10, R3 = 11, UP = 12, DOWN = 13, LEFT = 14, RIGHT = 15;
export const hints = { sprint: "RT", pass: "A", shoot: "B", long: "Y", switch: "LB", press: "RB", tackle: "B", slide: "X" };
// Shown on the settings page, and the promise the code below has to keep.
export const table = [
  ["Movimento", [["Muovi", "LS"], ["Scatto", "RT"], ["Corsa controllata", "RB"], ["Proteggi palla", "LT"], ["Finta", "RS"], ["Allunga il pallone", "RT + RS"]]],
  ["Attacco", [["Passaggio", "A"], ["Passaggio teso", "RB + A"], ["Passa e vai", "LB + A"], ["Lancio / Cross", "X"], ["Cross alto", "LB + X"], ["Cross teso", "LB + RB + X"],
    ["Cross rasoterra", "X + X"], ["Filtrante", "Y"], ["Filtrante alto", "LB + Y"], ["Filtrante teso", "LB + RB + Y"], ["Tiro", "B"], ["Tiro a giro", "RB + B"], ["Pallonetto", "LB + B"],
    ["Tiro potente", "LB + RB + B"], ["Tiro rasoterra", "B + B"], ["Finta di tiro", "B poi A"], ["Chiama l’inserimento", "LB"], ["Chiama l’appoggio", "RB"]]],
  ["Difesa", [["Cambia giocatore", "LB"], ["Cambia con la direzione", "RS"], ["Contrasto", "B"], ["Contrasto duro", "RB + B"], ["Scivolata", "X"], ["Scivolata dura", "RB + X"], ["Contieni", "Tieni A"],
    ["Contieni col compagno", "Tieni RB"], ["Passo laterale", "LT"], ["Passo laterale veloce", "LT + RT"], ["Uscita del portiere", "Tieni Y"]]],
  ["Portiere con palla", [["Lancio con le mani", "A"], ["Lancio lungo automatico", "X"], ["Lancio lungo: forza e direzione", "Tieni B + LS"]]],
  ["Calci piazzati", [["Mira", "LS o RS"], ["Punizione: tiro / passa / lancio", "B / A / X"], ["Angolo: cross / corto", "X / A"], ["Rimessa corta", "A"], ["Rimessa lunga", "Tieni A o X"],
    ["Rigore: tiro", "LS e B"], ["Rigore: tuffo", "RS"]]],
  ["Partita", [["Pausa", "Menu"], ["Telecamera", "View"], ["Attacco / Difesa / Normale", "→ poi → / ← / ↑"], ["Pressing di squadra", "↑ poi ←"], ["Cambi", "↓ poi ↓"]]],
];
const dead = (x, y, edge) => {
  const d = Math.hypot(x, y);
  if (d < edge) return [0, 0, 0];
  const k = Math.min(1, (d - edge) / (0.95 - edge));
  return [x / d, y / d, k];
};
export class Pad {
  constructor() {
    this.on = [];
    this.was = [];
    this.left = [0, 0, 0];
    this.right = [0, 0, 0];
    this.flicked = false;
    this.reset();
  }
  // Forget anything half done, for example when a menu opens.
  reset() {
    this.since = [];
    this.used = new Set();
    this.charging = null;
    this.waiting = null;
    this.combo = null;
    this.toss = null;
  }
  // gp is a browser Gamepad with the standard mapping. Returns true if touched.
  read(gp, now) {
    this.now = now;
    this.was = this.on;
    this.on = Array.from({ length: 17 }, (_, i) => {
      const b = gp.buttons[i];
      // Triggers are analogue: a light rest of the finger does not count.
      return !!b && (i === LT || i === RT ? b.value > 0.25 : b.pressed);
    });
    this.left = dead(gp.axes[0] || 0, gp.axes[1] || 0, 0.18);
    this.right = dead(gp.axes[2] || 0, gp.axes[3] || 0, 0.22);
    this.flick = false;
    if (this.right[2] > 0.6 && !this.flicked) this.flick = this.flicked = true;
    else if (this.right[2] < 0.25) this.flicked = false;
    this.on.forEach((v, i) => {
      if (v && !this.was[i]) {
        this.since[i] = now;
        this.used.delete(i);
      }
    });
    return this.on.some((v, i) => v !== !!this.was[i]) || this.left[2] > 0.3 || this.right[2] > 0.3;
  }
  down(i) {
    return this.on[i] && !this.was[i];
  }
  up(i) {
    return !this.on[i] && !!this.was[i];
  }
  held(i, t = 0) {
    return this.on[i] && this.now - (this.since[i] ?? this.now) >= t;
  }
  // LB and RB act on release only when they were not part of a combination.
  tap(i) {
    return this.up(i) && !this.used.has(i) && this.now - (this.since[i] ?? -9) < 0.35;
  }
  mods() {
    if (this.on[LB]) this.used.add(LB);
    if (this.on[RB]) this.used.add(RB);
    return { lb: this.on[LB], rb: this.on[RB] };
  }
  stick() {
    const [x, z, k] = this.left;
    return { x, z, gait: k ? 0.35 + 0.65 * k : 1 };
  }
  // One frame of a match. Issues commands to g and returns the movement state.
  // out receives what only the page can do: pause, camera, squad, note.
  play(g, out) {
    if (this.down(MENU)) return out("pause"), null;
    if (this.down(VIEW)) out("camera");
    if (["intro", "goal", "replay", "foul", "close"].includes(g.mode)) {
      if (this.down(A)) g.control("skip", { x: 0, z: 0 });
      this.reset();
      return { x: 0, z: 0 };
    }
    if (g.mode === "pens") return this.penalties(g);
    this.tactics(g, out);
    const attack = g.attacking(), m = { ...this.stick(), fast: this.on[RT] };
    if (g.mode === "restart" && g.last === 0) return this.setPiece(g, m);
    if (this.toss) this.toss = null;
    return attack ? this.attack(g, m) : this.defend(g, m);
  }
  attack(g, m) {
    const p = g.selected, owner = g.owner === p, keeper = owner && !p.idx, dir = { x: m.x, z: m.z };
    m.jockey = this.on[LT];
    m.mid = this.on[RB] && !m.fast;
    if (this.waiting) {
      // A second press right after the first changes the shot or the cross.
      const w = this.waiting, again = this.down(w.key);
      if (w.id !== g.possessionId || !owner) this.waiting = null;
      else if (this.down(A) && w.key === B) {
        this.waiting = null;
        g.charge = 0;
        g.control("skill", dir.x || dir.z ? dir : { x: Math.sin(p.rot), z: Math.cos(p.rot) });
      } else if (again || this.now - w.at > w.wait) {
        this.waiting = null;
        if (w.key === B) g.control("shoot", w.dir, { type: again ? "low" : w.type });
        else g.control("pass", w.dir, again ? { ground: true } : w.how);
      }
      return m;
    }
    if (this.charging && (this.charging.id !== g.possessionId || !owner)) this.charging = null;
    if (this.charging) {
      const c = this.charging;
      if (this.down(A) && !keeper) {
        // Fake shot.
        this.charging = null;
        g.charge = 0;
        g.control("skill", dir.x || dir.z ? dir : { x: Math.sin(p.rot), z: Math.cos(p.rot) });
      } else if (!this.on[B] && keeper) {
        // No second press to wait for: the keeper kicks at once.
        this.charging = null;
        g.control("shoot", dir);
      } else if (!this.on[B]) {
        this.charging = null;
        this.waiting = { key: B, at: this.now, wait: 0.13, id: c.id, dir, type: c.type };
      } else {
        const { lb, rb } = this.mods();
        c.type = lb && rb ? "power" : lb ? "chip" : rb ? "finesse" : c.type;
        m.shoot = true;
      }
      return m;
    }
    if (this.down(A)) {
      const { lb, rb } = this.mods();
      g.control("pass", dir, { driven: rb, go: lb });
    } else if (this.down(Y)) {
      const { lb, rb } = this.mods();
      g.control("long", dir, { lob: lb && !rb, driven: lb && rb });
    } else if (this.down(X)) {
      const { lb, rb } = this.mods(), how = { lob: !(lb && rb), high: lb && !rb, driven: lb && rb };
      // Only out wide is there a low cross to wait for.
      const wide = owner && !keeper && g.dir[0] * p.x > 25 && Math.abs(p.z) > 12;
      if (wide) this.waiting = { key: X, at: this.now, wait: 0.16, id: g.possessionId, dir, how };
      else g.control("pass", dir, how);
    } else if (this.down(B) && owner) {
      const { lb, rb } = this.mods();
      this.charging = { id: g.possessionId, type: lb && rb ? "power" : lb ? "chip" : rb ? "finesse" : "" };
      m.shoot = true;
    } else if (this.flick) {
      const d = { x: this.right[0], z: this.right[1] };
      g.control(m.fast ? "knock" : "skill", d);
    } else if (this.tap(LB)) g.call("run");
    else if (this.tap(RB)) g.call("support");
    return m;
  }
  defend(g, m) {
    this.charging = this.waiting = null;
    m.jockey = this.on[LT];
    // Sprinting alone never turns a standing tackle into a slide here.
    if (this.down(LB)) g.control("switch", { x: 0, z: 0 });
    if (this.flick) g.switchTowards(this.right[0], this.right[1]);
    if (this.down(B)) g.control("tackle", m, { standing: true, hard: this.on[RB] });
    if (this.down(X)) g.control("slide", m, { hard: this.on[RB] });
    m.press = m.contain = this.held(A, 0.08);
    m.mates = this.held(RB, 0.15);
    m.rush = this.held(Y, 0.08);
    return m;
  }
  setPiece(g, m) {
    const dir = { x: m.x, z: m.z };
    if (g.fk) {
      // Either stick moves the target; B is held for power.
      const [x, z, k] = this.right[2] > this.left[2] ? this.right : this.left;
      Object.assign(m, { x: x * k, z: z * k, shoot: this.held(B) && this.since[B] != null });
      // A press that began in a menu does not count.
      if (this.up(B) && this.since[B] != null) g.control("shoot", m);
      else if (this.down(A)) g.control("pass", dir, { ground: true });
      else if (this.down(X)) g.control("pass", dir, { lob: true });
      return m;
    }
    if (g.kind === "Rimessa laterale") {
      // A tap throws short, holding throws long.
      for (const k of [A, X]) if (this.down(k)) this.toss = { key: k, at: this.now };
      if (this.down(Y)) g.control("pass", dir);
      const t = this.toss;
      if (t && (!this.on[t.key] || this.now - t.at > 0.5)) {
        this.toss = null;
        g.control(this.now - t.at > 0.25 ? "long" : "pass", dir);
      }
      return m;
    }
    if (g.kind === "Calcio d’angolo") {
      if (this.down(X) || this.down(B)) g.control("pass", dir, { lob: true });
      else if (this.down(A)) g.control("pass", dir, { short: true });
      return m;
    }
    if (g.kind === "Rinvio dal fondo") {
      // The kick may still be loading when the match goes back into play.
      if (this.down(B)) this.charging = { id: g.possessionId + 1, type: "" };
      if (this.charging) {
        if (this.on[B]) m.shoot = true;
        else {
          this.charging = null;
          g.control("shoot", dir);
        }
        return m;
      }
    }
    if (this.down(A)) g.control("pass", dir);
    else if (this.down(X) || this.down(B)) g.control("pass", dir, { lob: true });
    else if (this.down(Y)) g.control("long", dir);
    return m;
  }
  penalties(g) {
    // The goal is seen from behind the taker: left on the stick is left on screen.
    const side = (v) => (Math.abs(v) < 0.35 ? 0 : Math.sign(v));
    if (!g.penTurn) {
      if (this.down(B)) g.penalty(side(this.left[0] * this.left[2]));
    } else if (this.flick) g.penalty(side(this.right[0]));
    return { x: 0, z: 0 };
  }
  // Quick tactics: a first direction opens a group, a second one picks.
  tactics(g, out) {
    const key = [UP, DOWN, LEFT, RIGHT].find((i) => this.down(i));
    if (this.combo && this.now > this.combo.until) this.combo = null;
    if (key == null) return;
    if (!this.combo) {
      this.combo = { key, until: this.now + 2 };
      const text = { [UP]: "Tattiche rapide:  ← pressing di squadra", [RIGHT]: "Mentalità:  → attacco   ← difesa   ↑ normale", [DOWN]: "Cambi:  ↓ apri la formazione" }[key];
      if (text) out("note", text);
      else this.combo = null;
      return;
    }
    const first = this.combo.key;
    this.combo = null;
    if (first === RIGHT && key !== DOWN) {
      g.sides[0].mind = { [UP]: 1, [LEFT]: 0, [RIGHT]: 2 }[key];
      out("note", ["Mentalità difensiva", "Mentalità equilibrata", "Mentalità offensiva"][g.sides[0].mind]);
    } else if (first === UP && key === LEFT) {
      g.teamPress = g.time + 12;
      out("note", "Pressing di squadra");
    } else if (first === DOWN && key === DOWN) out("squad");
  }
}
