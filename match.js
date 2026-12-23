import {
  R,
  ball,
  advance,
  controlBall,
  frameContact,
  inNet,
  launch,
  rotate,
} from "./ball.js";
import { teams, layout, changeKit, bands } from "./teams.js";
import { cadence, throwing } from "./motion.js";
import { look } from "./looks.js";
import { begin as rejoice, goalTick, overTick, LENGTH } from "./joy.js";
const { abs, min, max, sin, cos, hypot, PI: pi } = Math, tau = 2 * pi;
// Looked up at each call, so tests can fix the outcome.
const r = () => Math.random();
const clamp = (v, l, h) => max(l, min(h, v)),
  dist = (a, b) => hypot(a.x - b.x, a.z - b.z);
const squad = (id) => ({
  ...teams[id],
  list: teams[id].list.slice(),
  out: [],
  shape: layout(teams[id].form),
});
function outfit(t, idx, away) {
  if (!idx)
    return {
      shirt: away ? "#ff7b12" : "#25cc92",
      trim: "#13223f",
      socks: "#13223f",
      shorts: "#13223f",
      light: true,
    };
  return t;
}
const base = () => ({
  x: 0,
  z: 0,
  vx: 0,
  vz: 0,
  rot: 0,
  pace: 0,
  step: 0,
  kick: 0,
  jump: 0,
  dive: 0,
  cool: 0,
  energy: 1,
  cheer: 0,
  sad: 0,
  act: "",
  windup: null,
  touch: 0,
  touchFoot: 1,
  touchDelay: 0,
  turn: 0,
  stride: 0,
  lateral: 0,
  vy: 0,
  slide: 0,
  fall: 0,
  fallDir: 0,
  stumble: 0,
  lunge: 0,
  duel: 0,
  hands: null,
  holding: false,
  floor: 0,
  mood: null,
  show: null,
  knee: 0,
  send: null,
  facing: null,
  wall: false,
  card: "",
});
// Seconds on the ground before a player is back in the game.
export const SLIDE = 1.15, FALL = 2.1, LUNGE = 0.62;
const THROW = 0.52;
// What happens when the score is level, in menu order.
export const RULES = ["Pareggio valido", "Supplementari e rigori", "Subito rigori", "Golden gol", "Silver gol", "Solo rigori", "Chi segna vince"];
const ENDS = [45, 90, 105, 120];
const steady = { lunge: 0, duel: 0, hands: null, holding: false, floor: 0, mood: null, moodEnd: 0, show: null, knee: 0, send: null, joy: undefined };
const down = (p) => p.slide > 0 || p.fall > 0;
// Physical traits follow the footballer, not the shirt slot.
function embody(p, a) {
  const l = look(a.name);
  p.player = a;
  p.number = a.n;
  p.look = l;
  p.skin = l.skin;
  p.hair = l.hair;
  p.scale = l.height / 183;
  p.mass = 0.8 + (l.height - 170) * 0.012 + (a.r[0] === "D" ? 0.08 : 0);
  p.top = 7.75 + (a.v - 80) * 0.035 + l.pace * 0.28;
}
const official = (ref) => ({
  ...base(),
  team: 2,
  idx: 22 + ref,
  ref,
  skin: ["", "#c7875a", "#8e553d", "#e3b18a"][ref],
  hair: ["", "#342726", "#15151b", "#7b624a"][ref],
  scale: ref === 2 ? 0.985 : 1,
  boot: "#161923",
  kit: {
    shirt: "#fff037",
    trim: "#202531",
    shorts: "#141823",
    socks: "#161b2b",
  },
});
const nearest = (list, o, exc) =>
  list.reduce(
    (a, b) => (b !== exc && (!a || dist(b, o) < dist(a, o)) ? b : a),
    null,
  );
// Distance from p to the segment a-b.
// Where the back line stands for a ball at x, both seen from its own goal at
// -52.5: it holds the edge of the area until the ball gets close to it.
const LINE = [[-52, -46], [-42, -43.5], [-34, -39], [-25, -35.5], [-12, -30], [5, -23], [30, -12], [52, -6]];
export const backLine = (x) => {
  const i = max(1, LINE.findIndex(([b]) => x <= b)), [a, u] = LINE[i - 1], [b, v] = LINE[i];
  return u + (v - u) * clamp((x - a) / (b - a), 0, 1);
};
const offLine = (p, a, b) => {
  const u = b.x - a.x, v = b.z - a.z, t = clamp(((p.x - a.x) * u + (p.z - a.z) * v) / (u * u + v * v || 1), 0, 1);
  return hypot(a.x + u * t - p.x, a.z + v * t - p.z);
};
export class Match {
  constructor(home, away, opts, notify, sound, tournament) {
    this.history = [];
    this.netHit = null;
    this.opts = opts;
    this.notify = notify;
    this.sfx = sound;
    this.cup = tournament;
    this.sides = [squad(home), squad(away)];
    Object.assign(this.sides[1], changeKit(this.sides[0], this.sides[1]));
    for (let t of this.sides) if (t.code === "GER") t.light = true;
    this.teams = this.sides.map((s, team) =>
      s.list.slice(0, 11).map((player, idx) => {
        const p = {
        ...base(),
        team,
        idx,
        yellow: 0,
        off: false,
        kit: outfit(s, idx, team),
        captain: idx == 6,
        badge: bands(s),
        boot: ["#ff572c", "#edff3a", "#f7f8ff", "#111824"][idx % 4],
        };
        embody(p, player);
        return p;
      }),
    );
    this.all = this.teams.flat();
    this.refs = [1, 2, 3].map(official);
    this.people = [...this.all, ...this.refs];
    this.possessionId = 0;
    this.first = r() < 0.5 ? 0 : 1;
    this.half = 1;
    // A knock-out match cannot end level.
    this.rule = opts.rule || (tournament ? 1 : 0);
    this.stoppage = 0;
    this.added = null;
    this.dir = [1, -1];
    this.time = 0;
    this.minutes = 0;
    this.score = [0, 0];
    this.goals = [];
    this.stats = [0, 1].map(() => ({
      shots: 0,
      passes: 0,
      pos: 0,
      fouls: 0,
      corners: 0,
      cards: 0,
    }));
    this.orb = ball();
    this.outfield = this.teams[0].slice(1);
    this.selected = this.teams[0][9];
    this.charge = 0;
    this.last = 0;
    this.resetField();
    this.mode = "intro";
    this.elapsed = 0;
    this.scene(-1);
  }
  state(m) {
    this.mode = m;
    this.elapsed = 0;
    this.charge = 0;
    this.notify(m);
  }
  // Minutes as written on a match report: 45+2, 90+1.
  stamp() {
    const end = ENDS[this.half - 1], now = max(1, Math.ceil(this.minutes));
    return now > end ? end + "+" + (now - end) : String(now);
  }
  clock() {
    const end = ENDS[this.half - 1], t = (v) => String(Math.floor(v)).padStart(2, "0") + ":" + String(Math.floor((v % 1) * 60)).padStart(2, "0");
    return this.minutes >= end && this.added != null ? [t(end), "+" + this.added, t(this.minutes - end)] : [t(this.minutes), "", ""];
  }
  // The clock stops counting while the ball is dead, so stoppage time is worked
  // out from what caused the stops.
  stoppageTime() {
    if (this.opts.recovery === false) return 0;
    return this.half < 3 ? clamp(Math.round(1 + this.stoppage), 1, 9) : clamp(Math.round(0.4 + this.stoppage * 0.7), 1, 4);
  }
  // True once stoppage time has run out too.
  expired() {
    return this.added != null && this.minutes >= ENDS[this.half - 1] + this.added;
  }
  // Short matches run a fast clock: slow it down in stoppage time, or a minute
  // would be over in under three seconds.
  clockRate() {
    const minute = (this.opts.duration * 60) / 45;
    return (this.added != null ? min(1, minute / min(8, 4 + minute * 1.5)) : 1) / minute;
  }
  // A period ends when time is up and the last attack is over.
  timeUp(dt = 0) {
    if (this.minutes < ENDS[this.half - 1]) return false;
    if (this.added == null) {
      this.added = this.stoppageTime();
      if (this.added) this.sfx("board");
    }
    if (!this.expired()) return false;
    const b = this.orb, q = this.owner, f = this.flight, last = (this.final ||= { team: this.last, t: 0, idle: 0 }), s = this.dir[last.team];
    last.t += dt;
    if (f?.type === "shot" && f.age < 2.5) return false;
    // Losing the ball ends the attack, and nothing lasts for ever.
    if (last.t > 40 || (last.t > 25 && s * b.x < 30) || this.held) return true;
    if (q) {
      last.idle = 0;
      return q.team !== last.team || !(s * q.x > 8 || (s * q.x > -8 && s * q.vx > 3.5));
    }
    if (f?.target) return f.target.team !== last.team || s * f.target.x < 8;
    last.idle += dt;
    return s * b.x < 26 || last.idle > 1.6;
  }
  // Ball out with time up: only a set piece that threatens goal is still taken.
  lastBall() {
    if (!this.expired() || this.elapsed < 0.5 || this.toss) return false;
    if (this.kind === "Rigore") return false;
    const team = this.final?.team ?? this.last, near = this.dir[this.last] * this.orb.x > 22;
    return !(this.last === team && near && ["Calcio d’angolo", "Calcio di punizione"].includes(this.kind));
  }
  finishPeriod() {
    const tied = this.score[0] === this.score[1], { half, rule } = this;
    if (half === 1) return this.close("half");
    if (half === 2 && tied && rule) return this.close(rule === 2 ? "pens" : "half");
    if (half === 3 && !(rule === 4 && !tied)) return this.close("half");
    if (half === 4 && tied) return this.close("pens");
    this.close("end");
  }
  // The whistle goes, play dies down, the camera rises and only then the menu.
  close(after) {
    const pens = this.mode === "pens", score = pens ? this.pen : this.score, b = this.orb;
    this.after = after;
    this.winner = after !== "end" || score[0] === score[1] ? null : score[0] > score[1] ? 0 : 1;
    if (pens) {
      // Everybody comes back from the halfway line.
      this.people.forEach((p) => (p.hide = false));
      for (const p of this.all)
        if (p !== this.striker && p !== this.goalie) Object.assign(p, base(), { x: 14 + (p.idx % 3) * 1.2, z: (p.team ? 1 : -1) * (2 + p.idx * 1.1), rot: pi / 2 });
      this.refs.forEach((p, i) => Object.assign(p, { x: 36 - i * 4, z: 9 + i, rot: pi / 2 }));
    }
    this.scene0 = { x: clamp(b.x, -44, 44), z: clamp(b.z, -27, 27) };
    // Whoever has the ball simply leaves it there.
    if (this.owner) {
      b.vx *= 0.7;
      b.vz *= 0.7;
    }
    this.star = this.winner == null ? null : pens ? [this.striker, this.goalie].find((p) => p.team === this.winner) : nearest(this.teams[this.winner].filter((p) => !p.off), b);
    this.owner = this.held = this.flight = this.fk = this.toss = this.shot = null;
    this.all.forEach((p) => {
      p.windup = null;
      p.dive = 0;
      p.wall = p.holding = false;
      p.hands = p.facing = null;
    });
    this.park();
    this.sfx(after === "end" ? "fulltime" : "whistle");
    this.state("close");
  }
  closing(dt) {
    const e = this.elapsed, end = this.after === "end", b = this.orb;
    for (let left = dt; left > 0; left -= 1 / 120) advance(b, min(left, 1 / 120));
    if (abs(b.x) > 56 || abs(b.z) > 37) b.vx = b.vz = 0;
    for (const p of [...this.all, this.refs[0]]) {
      if (p.off) continue;
      this.timers(p, dt);
      p.kick = max(0, p.kick - 3.4 * dt);
      p.jump *= 1 - min(1, 6 * dt);
      p.touch = 0;
      // Nobody stops at the same instant.
      const late = 0.12 + ((p.idx * 7 + (p.team || 0) * 5) % 11) * 0.075;
      let x = 0, z = 0, v = 0;
      if (end && this.winner != null && p.team < 2 && e > late + 0.4) {
        overTick(this, p, e - late, dt);
        if (p.knee) {
          this.walk(p, 0, 0, 0, dt);
          continue;
        }
      }
      if (e > late + 0.75) {
        if (end && this.winner == null && p.team < 2) p.mood = ["clap", "hips", null, null][p.idx % 4];
        if (this.winner != null && this.winner === p.team && this.star !== p) [x, z, v] = [this.star.x - p.x, this.star.z - p.z, 5.2];
        else if (this.winner == null) {
          // Off to the dressing room, or to the middle before penalties.
          const pens = this.after === "pens";
          x = (pens ? (p.team ? 3 : -3) + (p.idx % 3) : ((p.idx % 5) - 2) * 1.6) - p.x;
          z = (pens ? p.idx * 1.1 - 6 : -34) - p.z;
          v = 1.55 + (p.idx % 4) * 0.16;
        } else if (this.winner !== p.team && p.idx % 3) [x, z, v] = [-p.x, -34 - p.z, 1.15];
      }
      if (e <= late + 0.75) {
        // Run out of steam: a few slower and slower steps, not a dead stop.
        const now = hypot(p.vx, p.vz);
        this.walk(p, p.vx, p.vz, max(0, now - (e < late ? 0.02 : 0.09) * now * dt * 60), dt);
        continue;
      }
      const d = hypot(x, z), stop = this.winner === p.team ? 1.4 + (p.idx % 4) * 0.4 : 0.4;
      this.walk(p, x, z, min(v, max(0, d - stop) * 2.2), dt);
    }
    this.contacts();
    if (e > (end ? 7.4 : 5)) this.closed();
  }
  closed() {
    if (this.after === "pens") this.startPens();
    else this.state(this.after);
  }
  golden() {
    return this.rule === 6 || (this.rule === 3 && this.half > 2);
  }
  afterGoal() {
    if (this.golden()) {
      this.close("end");
    } else this.kickoff(1 - this.winnerGoal);
  }
  updateLineup() {
    this.stoppage += 0.3;
    this.teams.forEach((list, k) => {
      let side = this.sides[k];
      side.shape = layout(side.form);
      list.forEach((p, i) => {
        let a = side.list[i];
        if (p.player !== a) p.yellow = 0;
        embody(p, a);
        p.energy = this.energy?.get(a) ?? 1;
      });
    });
  }
  resetField() {
    this.teams.forEach((list, k) => {
      let s = this.dir[k];
      list.forEach((p, i) => {
        let [x, z] = this.sides[k].shape[i];
        Object.assign(p, {
          x: s * (i === 0 ? -49 : -17.5 + x * 0.57),
          z: z * s,
          rot: (s * pi) / 2,
          vx: 0,
          vz: 0,
          pace: 0,
          cheer: 0,
          sad: 0,
          star: false,
          windup: null,
          touch: 0,
          touchFoot: 1,
          touchDelay: 0,
          dive: 0,
          jump: 0,
          kick: 0,
          cool: 0,
          hide: p.off,
          vy: 0,
          slide: 0,
          fall: 0,
          stumble: 0,
          wall: false,
          ...steady,
        });
        if (i === 9) {
          p.x = -s * 10.4;
          p.z = -s * 4;
        }
        if (i === 6) {
          p.x = -s * 16;
          p.z = s * 4;
        }
      });
    });
    this.refs.forEach((a, i) =>
      Object.assign(a, {
        x: i == 0 ? -5 : i == 1 ? -29 : 29,
        z: i == 0 ? 8 : i == 1 ? -34.7 : 34.7,
        rot: i == 1 ? 0 : pi,
        pace: 0,
        step: 0,
        toss: undefined,
        card: "",
        hide: false,
      }),
    );
    this.park();
    this.orb = ball();
    this.owner = null;
    this.flight = null;
  }
  // A player who was sent off waits outside the ground.
  park() {
    for (const p of this.all)
      if (p.off) Object.assign(p, { x: 0, z: 70, vx: 0, vz: 0, pace: 0, hide: true });
  }
  scene(old) {
    let e = this.elapsed;
    if (e < 4.2) return;
    if (e < 7.7) {
      for (let [i, p] of this.refs.entries()) {
        p.x = [0, -1.34, 1.34][i];
        p.z = -6 + (e - 4.2) * 1.48 - (i ? 0.46 : 0);
        p.rot = 0;
        p.step = e * cadence(1.48);
        p.pace = 0.45;
      }
    } else if (e < 12.5) {
      let [a, b, c] = this.refs;
      Object.assign(a, {
        x: 0,
        z: 0,
        pace: 0,
        rot: 0,
        toss:
          0.22 +
          0.7 * max(0, 1 - abs(e - 9.16) * 3) +
          0.18 * max(0, 1 - abs(e - 10.72) * 4),
      });
      Object.assign(b, { x: -0.85, z: -0.68, pace: 0, rot: 0.4 });
      Object.assign(c, { x: 0.85, z: -0.68, pace: 0, rot: -0.4 });
      for (let k of [0, 1]) {
        let p = this.teams[k][6];
        p.x = k ? 1.15 : -1.15;
        p.z = 0.77;
        p.rot = k ? -1.99 : 1.99;
      }
      if (old < 9 && e >= 9) this.sfx("coin");
    } else {
      if (old < 12.5) {
        this.resetField();
        const taker = this.teams[this.first][9];
        taker.x = -0.48 * this.dir[this.first];
        taker.z = -0.048;
      }
      if (e >= 14.5) this.begin();
    }
  }
  begin() {
    if (this.rule === 5 && !this.pen) return this.startPens();
    this.kickoff(this.half % 2 ? this.first : 1 - this.first);
  }
  kickoff(k) {
    this.resetField();
    this.teams[1 - k][9].x = 10 * this.dir[k];
    this.teams[1 - k][9].z = -3;
    const nine = this.teams[k][9];
    this.restart(k, 0, 0, "Calcio d’inizio", nine.off ? null : nine);
  }
  // A gesture that lasts a moment.
  react(p, mood, seconds) {
    p.mood = mood;
    p.moodEnd = this.time + seconds;
  }
  restart(k, x, z, label, taker = null) {
    const missed = this.flight?.type === "shot" && this.flight.age < 4 ? this.flight.p : null;
    this.history = [];
    this.netHit = null;
    this.orb = ball(x, z);
    this.flight = null;
    this.owner = null;
    this.last = k;
    this.kind = label;
    this.stoppage += 0.04;
    this.manual = 0;
    this.fk = null;
    this.toss = null;
    this.held = null;
    this.lost = null;
    this.holder = k;
    this.path = null;
    this.park();
    this.taker = taker || nearest(this.teams[k].slice(1), this.orb);
    let p = this.taker,
      s = this.dir[k],
      b = this.orb,
      corner = label === "Calcio d’angolo";
    if (corner || label === "Rigore") {
      for (let a of this.all)
        if (a.idx && a !== p) {
          a.x =
            s *
            (label === "Rigore"
              ? 28 - a.idx
              : a.idx > 5 || a.team !== k
                ? 38 + (a.idx % 4) * 2 + a.team * 1.3
                : 12);
          a.z = (a.idx - 5) * 2 + (a.team ? 1 : 0);
        }
      let keeper = this.teams[1 - k][0];
      keeper.x = s * 51.75;
      keeper.z = 0;
    }
    p.x = x - 0.61 * s;
    p.z = z;
    p.rot = (s * pi) / 2;
    if (abs(z) > 33) {
      p.z = z - Math.sign(z) * 0.35;
      p.x = x;
      p.rot = z > 0 ? pi : 0;
    }
    for (let a of this.all) {
      a.vy = a.slide = a.fall = a.stumble = 0;
      a.wall = false;
      a.windup = null;
      Object.assign(a, steady);
      a.vx = a.vz = a.pace = a.dive = a.jump = 0;
      a.turn = a.stride = a.lateral = a.skid = a.touch = a.kick = 0;
      if (!a.idx) a.rot = this.dir[a.team] * pi / 2;
      if (a.team !== k && dist(a, b) < 5 && label !== "Rimessa laterale") a.x = clamp(x + s * 6, -51, 51);
    }
    if (label === "Rimessa laterale") {
      // On the line, both hands on the ball.
      this.taker = p = !p.off ? p : this.outfield[0];
      p.z = Math.sign(z) * 33.92;
      p.hands = 0;
      this.carry();
    }
    if (label === "Rigore" || label === "Calcio di punizione") this.setPiece(k, label === "Rigore");
    this.park();
    if (missed && missed !== p && label !== "Calcio d’inizio") this.react(missed, r() < 0.6 ? "head" : "face", 1.9);
    this.selected = k === 0 ? p : this.closestDefender(p);
    this.sfx("whistle");
    this.state("restart");
  }
  carry() {
    const p = this.taker, [y, f] = throwing(p.hands);
    Object.assign(this.orb, {
      x: p.x + sin(p.rot) * f * p.scale, z: p.z + cos(p.rot) * f * p.scale, y: y * p.scale, vx: 0, vy: 0, vz: 0,
    });
  }
  // Waiting for a throw-in or a goal kick: team-mates come short or run into
  // space, rivals pick them up, and the user can walk the selected defender.
  gather(dt, m) {
    const p = this.taker, k = this.last, s = this.dir[k], out = this.kind === "Rimessa laterale";
    const inward = -Math.sign(p.z || 1), free = this.teams[k].filter((a) => a.idx && a !== p && !a.off);
    const spots = out ? [[4.5, 6], [-6, 9], [13, 5], [1, 15]] : [];
    if (!this.runs) this.runs = new Map();
    if (this.runs.at !== p || this.elapsed < dt * 1.5) {
      this.runs = new Map();
      this.runs.at = p;
      const marks = this.teams[1 - k].filter((a) => a.idx && !a.off);
      for (const [x, z] of spots) {
        const spot = { x: clamp(p.x + s * x, -50, 50), z: p.z + inward * z };
        const mate = nearest(free, spot);
        if (!mate) continue;
        free.splice(free.indexOf(mate), 1);
        this.runs.set(mate, spot);
        const rival = nearest(marks, spot);
        marks.splice(marks.indexOf(rival), 1);
        this.runs.set(rival, { x: spot.x + s * 1.9, z: spot.z + inward * 0.9 });
      }
    }
    for (const a of this.all) {
      if (a.off || a === p) continue;
      this.timers(a, dt);
      a.kick = max(0, a.kick - 3.4 * dt);
      a.cool -= dt;
      const spot = this.runs.get(a);
      if (a === this.selected && (m.x || m.z)) this.walk(a, m.x, m.z, 6.2, dt);
      else if (spot) {
        const u = spot.x - a.x, v = spot.z - a.z;
        this.walk(a, u, v, min(6.6, hypot(u, v) * 2), dt);
        if (hypot(u, v) < 0.8) a.rot = Math.atan2(p.x - a.x, p.z - a.z);
      } else this.ai(a, dt);
    }
    this.contacts();
  }
  throwTick(dt, m) {
    const p = this.taker, t = this.toss;
    if (!t) {
      // Turn towards the target while still holding the ball.
      if (this.last === 0 && (m.x || m.z || m.aim)) {
        const at = m.aim, to = at ? Math.atan2(at.x - p.x, at.z - p.z) : Math.atan2(m.x, m.z || 0), front = p.z > 0 ? pi : 0;
        const d = to - front, turn = clamp(Math.atan2(sin(d), cos(d)), -1.1, 1.1), g = front + turn - p.rot;
        p.rot += Math.atan2(sin(g), cos(g)) * min(1, dt * 9);
      }
      if (this.elapsed > (this.last ? 1.5 : 7)) this.toss = { t: 0, m: this.last ? null : { x: m.x, z: m.z }, long: false };
    } else {
      t.t += dt;
      p.hands = min(1, t.t / THROW);
    }
    this.carry();
    if (p.hands < 1) return;
    const { m: move, long } = t, k = p.team;
    p.hands = null;
    this.possess(p);
    this.state("play");
    this.pass(p, move || { x: this.dir[k] * 0.6, z: -Math.sign(p.z) }, long, !move);
  }
  // Direct free kicks within range and penalties: wall, run-up and free aim.
  setPiece(k, pen) {
    const b = this.orb, s = this.dir[k], p = this.taker, d = hypot(52.5 - s * b.x, b.z);
    if (d > 33 || s * b.x > 50) return;
    const side = Math.sign(b.z || 1), fk = (this.fk = {
      pen, z: pen ? -2.4 : side * (d > 25 ? 1 : -1) * 2.6, y: pen ? 0.7 : 1.7, t: null, power: 0.5, path: [],
    });
    p.x = b.x - s * 2.15;
    p.z = b.z - 0.75;
    p.rot = Math.atan2(b.x - p.x, b.z - p.z);
    fk.from = [p.x, p.z];
    const rivals = this.teams[1 - k].filter((a) => a.idx && !a.off),
      mates = this.teams[k].filter((a) => a.idx && !a.off && a !== p);
    if (!pen) {
      // The wall covers the near post, the goalkeeper the rest.
      const n = d < 21 ? 5 : d < 26 ? 4 : d < 30 ? 3 : 2, near = side * 2.3,
        u = [s * 52.5 - b.x, near - b.z], l = hypot(...u), x = b.x + (u[0] / l) * 9.15, z = b.z + (u[1] / l) * 9.15;
      const wall = rivals.slice().sort((a, c) => c.scale - a.scale).slice(0, n);
      wall.forEach((a, i) => {
        const o = (i - (n - 1) / 2) * 0.56;
        a.x = min(51.9, abs(x - (u[1] / l) * o)) * Math.sign(x || s);
        a.z = z + (u[0] / l) * o;
        a.rot = Math.atan2(b.x - a.x, b.z - a.z);
        a.wall = true;
      });
      const line = clamp(s * x + 1.5, 20, 46);
      mates.forEach((a, i) => {
        if (i > 4) {
          a.x = s * (line - 5 - (i % 4) * 4);
          a.z = (i - 5) * 5 - 6;
        } else return;
        if (a.idx > 9) a.x = s * (line - 8);
      });
      const runners = mates.slice(-5), marks = rivals.filter((a) => !a.wall);
      runners.forEach((a, i) => {
        a.x = s * (line - 0.8);
        a.z = -side * (1 + i * 2.6) + side * 2;
        if (hypot(a.x - b.x, a.z - b.z) < 5) a.z -= side * 6;
        const m = marks[i];
        if (m) {
          m.x = a.x + s * 0.9;
          m.z = a.z + side * 0.5;
        }
      });
      const keeper = this.teams[1 - k][0];
      keeper.x = s * 51.6;
      keeper.z = -side * 0.9;
    } else {
      // Everybody else behind the ball and outside the box.
      [...mates, ...rivals].forEach((a, i) => {
        a.x = s * (34.6 - (i % 3) * 1.7);
        a.z = (i - 9) * 1.9;
      });
    }
    for (const a of this.all) if (a.idx && a !== p && !a.wall) a.rot = Math.atan2(b.x - a.x, b.z - a.z);
    this.trace();
  }
  spin(fk = this.fk) {
    if (fk.pen) return [0, 0];
    // Bend around the wall: outwards first, then back to the target.
    const s = this.dir[this.last], out = Math.sign(this.orb.z || 1);
    return [-s * out * 24 * (Math.sign(fk.z) === out ? 1 : -0.55), 15];
  }
  trace() {
    const fk = this.fk, s = this.dir[this.last], [side, top] = this.spin();
    fk.speed = (fk.pen ? 22 : 21) + fk.power * 9;
    fk.path = launch(this.orb, { x: s * 52.5, y: fk.y, z: fk.z }, fk.speed, side, top).path;
  }
  aim(dt, m) {
    const fk = this.fk, s = this.dir[this.last], p = this.taker, b = this.orb;
    if (fk.t === null) {
      if (this.last === 0) {
        const at = m.target, z = at ? clamp(at.z, -4.1, 4.1) : clamp(fk.z + s * m.x * dt * 3.4, -4.1, 4.1),
          y = at ? clamp(at.y, 0.2, 2.7) : clamp(fk.y - m.z * dt * 1.7, 0.2, 2.7);
        if (m.shoot) this.charge = min(1, this.charge + dt * 0.95);
        const power = m.shoot ? this.charge : 0.5;
        if (z !== fk.z || y !== fk.y || power !== fk.power) {
          Object.assign(fk, { z, y, power });
          this.trace();
        }
        if (this.elapsed > 14) this.strike();
      } else if (this.elapsed > 2.3) {
        fk.z = (r() < 0.5 ? -1 : 1) * (2.1 + r() * 0.9);
        fk.y = 0.4 + r() * 1.7;
        this.strike(0.45 + r() * 0.3);
      }
      return;
    }
    fk.t += dt;
    if (fk.t < 0) {
      const u = 1 + fk.t / 0.72, e = u * u * (1.6 - 0.6 * u);
      const x = b.x - s * 0.42, z = b.z - 0.45;
      p.x = fk.from[0] + (x - fk.from[0]) * e;
      p.z = fk.from[1] + (z - fk.from[1]) * e;
      p.rot = Math.atan2(s * 52.5 - p.x, fk.z * 0.5 - p.z);
      p.step += cadence(3) * dt;
      p.windup = fk.t;
      return;
    }
    p.windup = null;
    const [side, top] = this.spin(), wild = max(0, fk.power - 0.85) * 5, k = (fk.pen ? 0.4 : 0.95) + (90 - p.player.v) * 0.03 + wild;
    const goal = { x: s * 52.5, z: fk.z + (r() - 0.5) * k * 1.5, y: max(0.15, fk.y + (r() - 0.4) * k) };
    const shot = launch(b, goal, fk.speed, side, top), pen = fk.pen;
    this.fk = null;
    this.possess(p);
    this.state("play");
    this.stats[p.team].shots++;
    this.release(p, goal.x, goal.z, fk.speed, shot.vy, "shot", null);
    Object.assign(b, { vx: shot.vx, vz: shot.vz, vy: shot.vy, side, top, roll: 0.2 });
    // From the spot there is no time to react: the goalkeeper picks a side.
    if (pen) this.flight.guess = r() < 0.12 ? 0 : r() < 0.5 ? -1 : 1;
    for (const a of this.all) if (a.wall && !a.off) a.vy = 2.35 + r() * 0.4;
  }
  strike(power = max(0.2, this.charge)) {
    const fk = this.fk;
    if (!fk || fk.t !== null) return;
    fk.power = power;
    this.trace();
    fk.t = -0.72;
    this.charge = 0;
  }
  // Who can get there first. Running men are judged by where they will be, so
  // a defender already beaten for pace loses to one in the carrier's path.
  // Resolve near ties in favour of the current player.
  ranking(target = this.owner || this.orb) {
    const loose = target === this.orb && this.mode === "play";
    const cost = (p) => {
      let d;
      if (loose) {
        const i = this.intercept(p);
        d = i.t * 7 + dist(p, this.orb) * 0.15;
      } else {
        const lead = min(0.55, dist(p, target) / 9);
        d = hypot(target.x + (target.vx || 0) * lead - p.x - p.vx * 0.15, target.z + (target.vz || 0) * lead - p.z - p.vz * 0.15);
      }
      return d + (p.off ? 999 : 0) + (down(p) ? 9 : 0) - (p === this.selected ? 0.01 : 0);
    };
    return this.outfield.map((p) => ({ p, d: cost(p) })).sort((a, b) => a.d - b.d);
  }
  closestDefender(target) {
    return this.ranking(target)[0].p;
  }
  // The user's team counts as attacking only with the ball or a pass on its way.
  attacking() {
    if (this.mode !== "play") return this.last === 0;
    return this.owner ? this.owner.team === 0 : this.last === 0 && !!(this.flight && (this.flight.target || this.flight.type === "shot"));
  }
  // Where the rolling or flying ball will be, sampled over the next seconds.
  track() {
    const b = this.orb, now = this.time, c = this.path;
    if (c && now - c.at < 0.05 && now >= c.at && abs(c.vx - b.vx) + abs(c.vz - b.vz) < 0.8 && hypot(c.x - b.x, c.z - b.z) < 1.5) return c;
    const f = { ...b }, list = [[f.x, f.y, f.z]];
    for (let i = 1; i <= 90; i++) {
      advance(f, 1 / 30);
      if (i % 3 === 0) list.push([clamp(f.x, -52.2, 52.2), f.y, clamp(f.z, -33.8, 33.8)]);
    }
    return (this.path = { at: now, x: b.x, z: b.z, vx: b.vx, vz: b.vz, list });
  }
  // Earliest point of that path a player can reach.
  intercept(p) {
    const { list } = this.track(), v = p.top * 0.86;
    let x, z;
    for (let i = 0; i < list.length; i++) {
      x = list[i][0];
      z = list[i][2];
      if (list[i][1] > 1.5) continue;
      if (max(0, hypot(x - p.x - p.vx * 0.2, z - p.z - p.vz * 0.2) - 0.7) / v <= i * 0.1) return { x, z, t: i * 0.1 };
    }
    return { x, z, t: 3 + hypot(x - p.x, z - p.z) / v };
  }
  // Run to meet a free ball. Only slow down when early.
  meet(p, dt, top) {
    const i = this.intercept(p), u = i.x - p.x, v = i.z - p.z, d = hypot(u, v);
    this.walk(p, u, v, d < 0.35 ? d * 5 : min(top, max(d * 5, 3)), dt);
  }
  switchToBall(at) {
    if (this.mode === "restart" && this.last === 1) {
      this.selected = this.closestDefender(this.taker);
      return;
    }
    if (this.mode !== "play" || this.owner?.team === 0) return;
    // Keep an intended receiver under user control during a friendly pass.
    if (!this.owner && this.last === 0 && this.flight?.target) return;
    const now = this.time, old = this.selected;
    // A click close to a player picks that player.
    const clicked = at && nearest(this.outfield.filter((p) => !p.off), at);
    if (clicked && dist(clicked, at) < 2.5) this.selected = clicked;
    else {
      const next = this.following();
      if (!this.cycle || now > this.cycle.until || this.cycle.seen.includes(next)) this.cycle = { seen: [] };
      this.cycle.seen.push(old);
      this.cycle.until = now + 1.3;
      this.selected = next;
    }
    this.manual = now + 1.3;
  }
  // First press: the best placed. Pressing again soon walks through the next ones.
  following() {
    const list = this.ranking(), seen = this.cycle && this.time <= this.cycle.until ? this.cycle.seen : [];
    const top = list.slice(0, 4).filter((a) => a.d < list[0].d + 16 && a.p !== this.selected).map((a) => a.p);
    return top.find((p) => !seen.includes(p)) || top[0] || list[1].p;
  }
  // The player the next press would pick, shown on the pitch.
  upcoming() {
    return this.mode !== "play" || this.attacking() ? null : this.following();
  }
  // The keeper takes the ball in his hands, unless a team-mate passed it back.
  claim(p) {
    const f = this.flight, back = f?.type === "pass" && f.p.team === p.team && f.p !== p && f.p.act !== "head", s = this.dir[p.team];
    const inside = s * p.x < -36.5 && abs(p.z) < 19.5;
    const dived = abs(p.dive) > 0.35;
    this.possess(p);
    if (back || !inside) return;
    this.held = p;
    p.holding = true;
    p.floor = dived ? 1.45 : 0;
    this.sfx("catch");
  }
  // The keeper about to put the ball back into play: in his hands or a goal kick.
  keeping() {
    if (this.held) return this.held;
    if (this.kind !== "Rinvio dal fondo") return null;
    const p = this.mode === "restart" ? this.taker : this.owner;
    return p && !p.idx ? p : null;
  }
  // Shape while a keeper has it. His side opens up: centre backs split at the
  // edge of the area, full backs wide, the rest further up. Rivals drop off.
  resting(p, ours) {
    const [x, z, line] = this.sides[p.team].shape[p.idx], shift = this.orb.z * this.dir[p.team] * 0.12, outer = line === 1 && x > -28;
    if (ours) {
      if (line === 1) return [outer ? -21 : -33, clamp((abs(z) < 10 ? Math.sign(z) * 13 : z * 1.4) + shift, -28, 28)];
      return line === 2 ? [x * 0.5 + 6, z + shift] : [x * 0.8 - 10, z + shift];
    }
    const press = (this.sides[p.team].mind - 1) * 3 + (p.team ? this.opts.level * 1.5 : 1.5);
    return [(line === 1 ? (outer ? -7 : -11) : line === 2 ? 16 + x * 0.05 : 4 + x * 0.3) + press, z * 0.85 + shift];
  }
  // A long ball by the keeper: the stick gives the direction, the power the length.
  longKick(p, move, power) {
    const s = this.dir[p.team], reach = 30 + 45 * clamp((power - 0.3) / 0.7, 0, 1);
    let ux = max(0.3, move.x * s), uz = move.z || 0;
    if (!move.x && !uz) ux = 1;
    const l = hypot(ux, uz);
    let X = p.x + ((s * ux) / l) * reach, Z = p.z + (uz / l) * reach;
    if (move.aim) [X, Z] = [move.aim.x, move.aim.z];
    X = clamp(X, -47, 47);
    Z = clamp(Z, -30, 30);
    const line = max(0, this.teams[1 - p.team].map((a) => s * a.x).sort((a, c) => c - a)[1]);
    const mates = this.teams[p.team].filter((a) => a.idx && !a.off && !down(a) && s * a.x < line), target = nearest(mates, { x: X, z: Z }), near = dist(target, { x: X, z: Z });
    // Close enough to a man, the ball drops where he can get to it.
    if (near < 10) {
      X += (target.x - X) * 0.6;
      Z += (target.z - Z) * 0.6;
    }
    this.charge = 0;
    const d = hypot(X - p.x, Z - p.z);
    if (this.held === p) {
      if (p.send) return;
      this.clearance(p, target, X, Z, d, true);
      p.send.at = { x: X, z: Z };
      return;
    }
    const t = clamp(1.1 + d * 0.026, 1.5, 2.7);
    this.stats[p.team].passes++;
    this.release(p, X, Z, (d / t) * (1 + 0.007 * d), 4.905 * t, "pass", target);
    this.orb.side = this.orb.top = 0;
    p.act = "shot";
    p.cool = 0.9;
  }
  // Where the hands are: at the chest, or stretched out during a dive.
  cradle(p) {
    const b = this.orb, low = clamp(p.floor / 0.5, 0, 1), f = 0.33 * (1 - low * 0.4), k = 1 - low;
    b.x += (clamp(p.x + sin(p.rot) * f, -52.2, 52.2) - b.x) * (low ? 0.12 : 0.35);
    b.z += (p.z + cos(p.rot) * f - b.z) * (low ? 0.12 : 0.35);
    b.y += (0.3 + 0.86 * k * (p.scale || 1) - b.y) * 0.25;
    b.vx = p.vx;
    b.vz = p.vz;
    b.vy = 0;
    b.side = b.top = 0;
  }
  // Out of the hands: rolled or thrown to a man, or kicked long.
  clearance(p, target, x, z, d, long) {
    const b = this.orb;
    if (!p.send) {
      // The ball leaves when the arm or the boot gets there, see sending().
      const kind = long ? "punt" : d < 17 ? "roll" : "throw";
      p.send = { t: 0, T: long ? 0.75 : 0.58, kind, target, long, face: Math.atan2(x - p.x, z - p.z) };
      return;
    }
    const { kind } = p.send;
    this.held = p.send = p.windup = null;
    p.holding = false;
    this.stats[p.team].passes++;
    if (long) {
      b.y = 0.55;
      const t = clamp(1.1 + d * 0.026, 1.5, 2.7);
      this.release(p, x, z, (d / t) * (1 + 0.007 * d), 4.905 * t, "pass", target);
      p.act = "shot";
    } else {
      const low = kind === "roll", v = low ? clamp(6.5 + d * 0.42, 8, 14) : clamp(8.5 + d * 0.42, 10, 21), t = d / v;
      b.y = low ? 0.16 : 1.85;
      this.release(p, x, z, v, low ? 0.1 : (0.2 - b.y + 4.905 * t * t) / t, "pass", target);
      p.act = "";
      p.kick = 0;
    }
    b.side = b.top = 0;
    p.cool = 0.9;
  }
  sending(p, dt) {
    const o = p.send, b = this.orb, t = o.target;
    o.t += dt;
    o.face = Math.atan2((o.at || t).x - p.x, (o.at || t).z - p.z);
    if (o.kind === "punt") {
      p.windup = o.t > o.T - 0.4 ? o.t - o.T : null;
      const u = o.t / o.T;
      if (u > 0.5) {
        // Dropped in front of the kicking foot.
        b.x = p.x + sin(p.rot) * 0.56 - cos(p.rot) * 0.1;
        b.z = p.z + cos(p.rot) * 0.56 + sin(p.rot) * 0.1;
        b.y = 1.05 - 0.55 * ((u - 0.5) * 2) ** 2;
      }
    }
    if (o.t < o.T) return;
    if (o.at) return this.clearance(p, t, o.at.x, o.at.z, hypot(o.at.x - p.x, o.at.z - p.z), true);
    const s = this.dir[p.team], w = o.long ? 3 : 0.6, X = clamp(t.x + s * w + t.vx * 0.5, -51, 51), Z = clamp(t.z + t.vz * 0.5, -33, 33);
    this.clearance(p, t, X, Z, hypot(X - p.x, Z - p.z), o.long);
  }
  // From the restart to open play, keeping a kick that is being loaded.
  takeOver() {
    const charge = this.charge;
    this.possess(this.taker);
    this.charge = charge;
    this.state("play");
  }
  possess(p) {
    if (this.held) Object.assign(this.held, { holding: false, send: null, windup: null });
    this.held = null;
    // A restart belongs to one taker, never to the player winning it back.
    const fromRestart = this.mode === "restart" && this.taker === p;
    if (!fromRestart) this.kind = "";
    this.recovery = !fromRestart && (this.holder ?? this.last) !== p.team;
    if (this.owner && this.owner !== p)
      this.owner.cool = max(this.owner.cool, 0.88);
    this.possessionId++;
    // Losing the ball sets off an immediate hunt to win it back.
    if (!fromRestart && this.holder != null && this.holder !== p.team) this.lost = { team: this.holder, t: this.time };
    this.holder = p.team;
    this.cycle = null;
    this.owner = p;
    this.last = p.team;
    this.hold = 0;
    this.flight = null;
    this.charge = 0;
    this.manual = 0;
    if (p.team === 0) this.selected = p;
    else {
      // Do not take the user off a player who is already well placed.
      const list = this.ranking(p), mine = list.find((a) => a.p === this.selected);
      if (!mine || mine.d - list[0].d > 1.5) this.selected = list[0].p;
    }
    const b = this.orb;
    p.touchDelay = p.skid = 0;
    p.touch = 0;
    b.vx = p.vx + 0.14 * (b.vx - p.vx);
    b.vz = p.vz + 0.14 * (b.vz - p.vz);
    b.vy = b.y > R + 0.06 ? -2.2 : 0;
    b.side *= 0.12;
    b.roll = 1;
  }
  release(p, x, z, speed, vy, type, target) {
    if (this.owner !== p) return;
    let b = this.orb,
      u = x - b.x,
      v = z - b.z,
      d = hypot(u, v) || 1;
    b.vx = (speed * u) / d;
    b.vz = (speed * v) / d;
    b.vy = vy;
    b.roll = vy > 1 ? -0.22 : 0.64;
    b.side =
      type === "shot"
        ? Math.sign(z || 1) * this.dir[p.team] * min(33, d * 1.35)
        : vy > 2
          ? Math.sign(p.z) * 13
          : 0;
    p.touch = 0;
    p.touchFoot = 1;
    this.owner = null;
    this.last = p.team;
    p.kick = 1;
    p.act = type;
    // Keep the planted leg under the body while winding down a kick.
    p.kickAngle = Math.atan2(u, v);
    p.cool = 0.33;
    let s = this.dir[p.team];
    let second = this.teams[1 - p.team]
      .map((a) => a.x * s)
      .sort((a, b) => b - a)[1];
    let off =
      type === "pass" &&
      !["Rimessa laterale", "Calcio d’angolo", "Rinvio dal fondo"].includes(
        this.kind,
      )
        ? this.teams[p.team].filter(
            (a) => a !== p && a.x * s > max(0, b.x * s, second) + 0.28,
          )
        : [];
    this.kind = "";
    this.flight = { p, type, target, off, age: 0, react: 0.08 + r() * 0.1 };
    this.sfx(type === "shot" ? "shoot" : "pass");
    if (!p.team && target) this.selected = target;
  }
  pass(p, move, through = false, ai = false, how = {}) {
    if (this.owner !== p) return;
    const short = ai && this.held !== p && (this.kind === "Calcio d’inizio" ||
      (this.recovery && this.hold < 1.65) || !p.idx);
    if (short) through = false;
    let dx = move.x,
      dz = move.z,
      k = p.team,
      s = this.dir[k],
      corner = this.kind === "Calcio d’angolo";
    if (!dx && !dz) {
      dx = s;
      dz = 0;
    }
    // Aiming at a point: who stands nearest to it matters most.
    const at = move.aim;
    if (at && !corner) {
      const d = hypot(at.x - p.x, at.z - p.z) || 1;
      dx = (at.x - p.x) / d;
      dz = (at.z - p.z) / d;
    }
    let best = -1e9,
      target;
    for (let a of this.teams[k])
      if (a !== p && !a.off && !a.fall) {
        let u = a.x - p.x,
          v = a.z - p.z,
          d = hypot(u, v) || 0.01;
        let alignment = (u * dx + v * dz) / d,
          open = dist(nearest(this.teams[1 - k], a), a);
        let value =
          alignment * 15 -
          abs(d - (this.held === p ? (how.lob || through ? 46 : 19) : how.lob ? 24 : through ? 20 : 12)) * 0.36 +
          (ai ? min(7, open) + u * s * 0.15 + r() * 3 : 0) -
          (a.idx ? 0 : 6);
        // The CPU looks for a free lane, not just for a free man.
        if (ai && this.teams[1 - k].some((c) => {
          const w = ((c.x - p.x) * u + (c.z - p.z) * v) / d;
          return c.idx && w > 0.8 && w < d - 0.5 && abs((c.x - p.x) * v - (c.z - p.z) * u) / d < 0.9 + w * 0.09;
        })) value -= [2, 6, 10][this.opts.level];
        if (at) value = alignment * 6 - hypot(a.x - at.x, a.z - at.z) - (a.idx ? 0 : 6);
        if (this.kind === "Rimessa laterale") value -= max(0, d - (through ? 26 : 17)) * 3;
        if (short) value -= max(0, d - 15) * 2.8 + d * 0.36;
        if (corner) value = how.short ? -d : -hypot(a.x - 42 * s, a.z);
        if (value > best) {
          target = a;
          best = value;
        }
      }
    // Under immediate pressure, keep carrying if no short outlet exists.
    if (short && p.idx && this.recovery && dist(target, p) > 22) {
      return;
    }
    if (this.held === p) {
      if (p.send) return;
      const long = through || !!how.lob, w = long ? 3 : 0.6, X = clamp(target.x + s * w + target.vx * 0.5, -51, 51), Z = clamp(target.z + target.vz * 0.5, -33, 33);
      return this.clearance(p, target, X, Z, hypot(X - p.x, Z - p.z), long || dist(target, p) > 34);
    }
    let d = dist(target, p),
      lead = through ? 5 : 0,
      x = clamp(target.x + s * lead + target.vx * 0.29, -51.8, 51.8),
      z = clamp(target.z + target.vz * 0.3, -33.5, 33.5);
    if (ai && p.idx && !corner && this.kind !== "Calcio d’inizio") {
      // Passes hit in a hurry stray, more so on the easier levels.
      const near = dist(nearest(this.teams[1 - k], p), p), e = d * (0.09 + (near < 3 ? 0.17 : 0)) * [1.3, 0.72, 0.45][this.opts.level];
      x = clamp(x + (r() - 0.5) * 2 * e, -51.8, 51.8);
      z = clamp(z + (r() - 0.5) * 2 * e, -33.5, 33.5);
    }
    let cross = !how.short && !how.driven && !how.ground && (corner || !!how.lob || (!short && d > 26));
    if (this.kind === "Rimessa laterale") {
      // Thrown from above the head to the feet or, long, onto the chest.
      const b = this.orb, reach = min(hypot(x - b.x, z - b.z), through ? 27 : 19), v = clamp(7.5 + reach * 0.4, 9, through ? 17 : 14), t = reach / v;
      this.stats[k].passes++;
      this.release(p, x, z, v, ((through ? 1.1 : 0.45) - b.y + 4.905 * t * t) / t, "pass", target);
      b.side = b.top = 0;
      b.roll = -0.15;
      p.act = "throw";
      p.cool = 0.75;
      return;
    }
    let speed = clamp(12 + d * 0.53, 14, 30) + (through ? 3 : 0);
    if (short) speed = min(speed, 20);
    if (how.driven) speed = min(32, speed + 6);
    // Lifted balls: a high one hangs, a normal one drops onto the run.
    const hang = how.lob && !corner ? clamp(0.6 + d * 0.042, 0.9, 2.2) * (how.high ? 1.35 : 1) : 0;
    if (hang) speed = (d / hang) * (1 + 0.006 * d);
    if (how.go) p.runUntil = this.time + 3;
    this.stats[k].passes++;
    this.release(
      p,
      x,
      z,
      speed,
      hang
        ? 4.905 * hang
        : cross
        ? min(9, (4.85 * Math.expm1(0.009 * d)) / (0.009 * speed))
        : through
          ? how.driven ? 0.3 : 0.69
          : 0.36,
      "pass",
      target,
    );
  }
  shoot(p, move, power = 0.46, type = "") {
    // From the hands the shot button is a goal kick.
    // A tap looks for the best man, holding the button decides how far.
    if (this.held === p && power < 0.3) return this.pass(p, move, false, false, { lob: true });
    if (this.owner !== p) return;
    if (!p.idx && this.dir[p.team] * p.x < 0) return this.longKick(p, move, power < 0.3 ? 0.62 : power);
    let s = this.dir[p.team],
      d = 52.5 - s * p.x;
    const at = move.aim, reach = at ? s * (at.x - p.x) : 0;
    let aim = at && reach > 0.5
      ? clamp(p.z + ((at.z - p.z) * d) / reach, -3.3, 3.3)
      : move.z
      ? Math.sign(move.z) * 2.65
      : (this.teams[1 - p.team][0].z >= 0 ? -1 : 1) * 2.1;
    let error =
      (r() - 0.5) *
      (0.9 +
        max(0, d - 12) * 0.095 +
        (90 - p.player.v) * 0.05 +
        max(0, power - 0.8) * 6);
    let speed = 21 + power * 12,
      flight = Math.expm1(0.009 * hypot(d, p.z - aim)) / (0.009 * speed);
    const bend = Math.sign(aim) * min(33, d * 1.35) * 0.009 * flight * 0.41 * d;
    const rise = 0.22 + power * 1.72 + max(0, power - 0.84) * 3.3;
    this.stats[p.team].shots++;
    if (type && d > 3) {
      // Finesse, chip, low and power shots have their own flight.
      const b = this.orb, k = { finesse: 0.55, chip: 0.7, low: 0.7, power: 1.6 }[type] ?? 1, z = clamp(aim, -3, 3) + error * k;
      const range = hypot(s * 52.5 - b.x, z - b.z);
      this.charge = 0;
      if (type === "chip") {
        const v = clamp(range / 1.25, 8, 19), t = range / v;
        this.release(p, s * 52.5, z, v, 4.905 * t + (1.1 + power * 1.1 - R) / t, "shot", null);
        b.side = 0;
        b.top = -6;
        return;
      }
      const v = { finesse: 17.5 + power * 8, low: 20 + power * 10, power: 27 + power * 9 }[type] ?? speed;
      const y = type === "low" ? 0.22 : max(0.2, 0.3 + power * 1.75 + (r() - 0.5) * k * 0.7);
      // A finesse shot starts outside the post and bends back in.
      const side = type === "finesse" ? -s * Math.sign(z - p.z * 0.2 || 1) * 27 : 0, shot = launch(b, { x: s * 52.5, y, z }, v, side, type === "power" ? 10 : 0);
      this.release(p, s * 52.5, z, v, shot.vy, "shot", null);
      Object.assign(b, { vx: shot.vx, vz: shot.vz, vy: shot.vy, side, top: type === "power" ? 10 : 0 });
      return;
    }
    this.release(
      p,
      s * 52.8,
      aim + error - bend,
      speed,
      clamp(flight * 4.905 + rise / max(0.29, flight), 1.1, 10),
      "shot",
      null,
    );
    this.charge = 0;
  }
  // A quick feint: the ball is dragged to one side and the body follows. A
  // defender already committed in front of it is left standing.
  skill(p, m) {
    if (this.owner !== p || !p.idx || this.time < (p.trick || 0) || !(m.x || m.z)) return false;
    const h = hypot(m.x, m.z), x = m.x / h, z = m.z / h, v = clamp(hypot(p.vx, p.vz) * 0.9, 4.2, 6.4), b = this.orb;
    p.trick = this.time + 0.85;
    this.charge = 0;
    p.vx = p.vx * 0.2 + x * v;
    p.vz = p.vz * 0.2 + z * v;
    b.vx = p.vx + x * 0.9;
    b.vz = p.vz + z * 0.9;
    p.touch = 0.999;
    p.touchDelay = 0.12;
    this.sfx("touch");
    for (const q of this.teams[1 - p.team])
      if (q.idx && dist(p, q) < 1.9 && !down(q) && this.angle(q, p) > -0.2 && r() < (q.lunge ? 0.9 : 0.4)) {
        q.stumble = max(q.stumble, 0.45);
        q.fallDir = Math.atan2(-x, -z);
        q.cool = max(q.cool, 0.5);
      }
    return true;
  }
  // The ball is pushed well ahead to win a foot race.
  knockOn(p, m) {
    if (this.owner !== p || !p.idx || !(m.x || m.z)) return false;
    const h = hypot(m.x, m.z), v = clamp(hypot(p.vx, p.vz) + 4.8, 8.5, 13);
    this.release(p, this.orb.x + (m.x / h) * 9, this.orb.z + (m.z / h) * 9, v, 0.5, "knock", null);
    this.orb.side = 0;
    p.kick = 0.75;
    p.cool = 0.3;
    this.flight = null;
    return true;
  }
  // Runs asked for by the user: forward into space, or short to give an option.
  call(kind) {
    const p = this.owner, s = this.dir[0];
    if (!p || p.team) return null;
    const list = this.outfield.filter((a) => a !== p && !a.off && !down(a));
    const best = list.reduce((a, c) => {
      const score = (q) => (kind === "run" ? dist(q, p) - s * (q.x - p.x) * 1.1 - (q.runUntil > this.time ? -30 : 0) : dist(q, p) + (q.comeUntil > this.time ? 30 : 0));
      return score(c) < score(a) ? c : a;
    });
    best[kind === "run" ? "runUntil" : "comeUntil"] = this.time + (kind === "run" ? 3 : 2.5);
    return best;
  }
  // Right stick while defending: the nearest man in that direction.
  switchTowards(x, z) {
    if (this.mode !== "play" || this.attacking()) return;
    const p = this.selected, h = hypot(x, z) || 1;
    let best = null, low = 1e9;
    for (const a of this.outfield) {
      if (a === p || a.off || down(a)) continue;
      const u = a.x - p.x, v = a.z - p.z, d = hypot(u, v) || 1, along = (u * x + v * z) / (d * h);
      if (along > 0.35 && d * (2.4 - along * 1.6) < low) [best, low] = [a, d * (2.4 - along * 1.6)];
    }
    if (!best) return;
    this.selected = best;
    this.manual = this.time + 1.3;
  }
  // Where the challenge comes from: 1 facing the carrier, -1 from behind.
  angle(p, q) {
    const d = dist(p, q) || 1;
    return ((p.x - q.x) * sin(q.rot) + (p.z - q.z) * cos(q.rot)) / d;
  }
  // How far the ball is from being protected: 0 at the foot, 1 on a loose touch.
  exposed(q = this.owner) {
    return clamp((dist(this.orb, q) - 0.5) / 0.65, 0, 1);
  }
  // Chance of a standing tackle coming off once the boot has reached the ball.
  odds(p, q, behind) {
    let w = p.team ? [0.32, 0.45, 0.62][this.opts.level] : 0.72;
    w += this.exposed(q) * 0.3 + (p.player.v - q.player.v) * 0.012 + (hypot(q.vx, q.vz) > 7 ? 0.08 : 0) + (p.hard ? 0.1 : 0);
    w -= (q.shield ? 0.34 : 0) + (q.trick > this.time + 0.2 ? 0.35 : 0) + (behind ? 0.18 : 0);
    return clamp(w, 0.06, 0.93);
  }
  tackle(p, slide = false) {
    if (this.held || p.cool > 0 || p.team === this.owner?.team || down(p) || p.lunge || !p.idx) return;
    p.hard = false;
    p.kickAngle = Math.atan2(this.orb.x - p.x, this.orb.z - p.z);
    if (slide) {
      const v = clamp(hypot(p.vx, p.vz) + 1.1, 5.6, 9.2);
      // Aim where the ball is going to be, not where it was.
      const lead = min(0.35, dist(p, this.orb) / v), a = Math.atan2(
        this.orb.x + this.orb.vx * lead - p.x, this.orb.z + this.orb.vz * lead - p.z);
      p.rot = a;
      p.vx = v * sin(a);
      p.vz = v * cos(a);
      p.slide = 0.001;
      p.hit = false;
      p.cool = SLIDE + 0.25;
      this.sfx("slide");
      return;
    }
    // Step in: a committed stride with the leg stretched at the ball. What
    // happens is decided when the boot arrives, see lunging().
    const b = this.orb, lead = min(0.2, dist(p, b) / 9), a = Math.atan2(b.x + b.vx * lead - p.x, b.z + b.vz * lead - p.z);
    // Fast enough for the boot to arrive after about 0.16 s, not to run past.
    const v = clamp((dist(p, b) - 0.5) / 0.17, 1.2, 6.8);
    p.rot = a;
    p.vx = v * sin(a);
    p.vz = v * cos(a);
    p.lunge = 0.001;
    p.hit = false;
    p.cool = LUNGE + 0.2;
  }
  lunging(p) {
    if (p.hit || p.lunge < 0.09 || p.lunge > 0.36) return;
    const b = this.orb, q = this.owner, fx = p.x + sin(p.rot) * 0.62, fz = p.z + cos(p.rot) * 0.62;
    if (q && (q.team === p.team || !q.idx)) return;
    // The whole leg can block the ball, from the standing foot to the toe.
    const u = clamp((b.x - p.x) * sin(p.rot) + (b.z - p.z) * cos(p.rot), 0, 0.95);
    if (hypot(b.x - p.x - sin(p.rot) * u, b.z - p.z - cos(p.rot) * u) > 0.36 || b.y > 0.7) {
      // Late: the leg finds the man instead of the ball.
      if (q && p.lunge > 0.2 && hypot(q.x - fx, q.z - fz) < 0.36) {
        p.hit = true;
        const behind = this.angle(p, q) < -0.45;
        if (r() < (behind ? 0.3 : 0.12)) this.foul(p, q, behind ? 0.12 : 0.04);
      }
      return;
    }
    if (q && this.hold < 0.18) return;
    p.hit = true;
    this.sfx("tackle");
    if (!q) return this.poke(p, null);
    p.cool = LUNGE + 0.35;
    const side = this.angle(p, q), behind = side < -0.45;
    if (r() < (behind ? 0.24 : side < 0.3 ? 0.07 : 0.02) * (p.hard ? 1.9 : 1)) return this.foul(p, q, behind ? 0.12 : 0.04);
    // Shielding with the body is what saves the ball from behind.
    if (behind && r() < (q.shield ? 0.85 : 0.5) - (p.hard ? 0.2 : 0)) {
      p.stumble = 0.35;
      p.fallDir = q.rot + pi;
      return;
    }
    if (r() > this.odds(p, q, behind)) {
      // Beaten: he lunged and the ball is no longer there.
      p.stumble = 0.55;
      p.fallDir = p.rot;
      p.cool = p.team ? [2.3, 1.7, 1.25][this.opts.level] : 1.1;
      this.hold = max(this.hold, 0.3);
      return;
    }
    if (side < 0.2 ? r() < 0.4 : r() < 0.16) {
      this.loose(p, q, 3.6);
      return;
    }
    this.poke(p, q);
  }
  // A clean tackle: the ball comes away on the tackler's side and still has to be
  // gathered, while the beaten man is knocked off his stride.
  poke(p, q) {
    const b = this.orb, away = q ? Math.atan2(p.x - q.x, p.z - q.z) : p.rot, turn = Math.atan2(sin(p.rot - away), cos(p.rot - away));
    const a = away + clamp(turn, -1.25, 1.25);
    this.owner = null;
    this.flight = null;
    this.kind = "";
    this.last = p.team;
    if (q) {
      q.cool = max(q.cool, 0.8);
      q.stumble = 0.55;
      q.fallDir = p.rot;
      q.vx *= 0.55;
      q.vz *= 0.55;
    }
    b.vx = p.vx * 0.5 + sin(a) * 2.4;
    b.vz = p.vz * 0.5 + cos(a) * 2.4;
    b.vy = 0.45;
    p.cool = 0.14;
  }
  // The ball is knocked away and belongs to whoever gets there first.
  loose(p, q, v) {
    const b = this.orb, a = p.rot + (r() - 0.5) * 1.3;
    this.owner = null;
    this.flight = null;
    this.kind = "";
    this.last = p.team;
    if (q) {
      q.cool = max(q.cool, 0.7);
      q.stumble = 0.5;
      q.fallDir = p.rot;
    }
    b.vx = sin(a) * v + p.vx * 0.3;
    b.vz = cos(a) * v + p.vz * 0.3;
    b.vy = 0.5 + r() * 0.9;
    p.cool = max(p.cool, 0.25);
    this.sfx("pass");
  }
  knock(p, dir, power = 1) {
    p.fall = 0.001;
    p.fallDir = dir;
    p.slide = 0;
    p.vx = p.vx * 0.6 + sin(dir) * 1.8 * power;
    p.vz = p.vz * 0.6 + cos(dir) * 1.8 * power;
    p.cool = FALL + 0.1;
  }
  // The outstretched boot decides: ball first is clean, legs first is a foul.
  sliding(p) {
    if (p.hit || p.slide < 0.09 || p.slide > 0.72) return;
    const b = this.orb, fx = p.x + sin(p.rot) * 0.8, fz = p.z + cos(p.rot) * 0.8, q = this.owner;
    const ball = hypot(b.x - fx, b.z - fz) < 0.62 && b.y < 0.55;
    const man = this.all.find((a) => a.team !== p.team && !down(a) && !a.off && a.jump < 0.25 &&
      min(hypot(a.x - fx, a.z - fz), dist(a, p)) < 0.46);
    if (ball && (!q || q.team !== p.team)) {
      p.hit = true;
      if (q && !q.idx) return;
      const behind = q && this.angle(p, q) < -0.55;
      if (behind && man === q && r() < 0.6) return this.foul(p, q, 0.4);
      this.loose(p, q, 5 + r() * 2.5);
      if (q && r() < 0.45) this.knock(q, p.rot, 0.8);
    } else if (man) {
      p.hit = true;
      if (man === q || r() < 0.5) return this.foul(p, man, this.angle(p, man) < -0.3 ? 0.5 : 0.22);
      man.stumble = 0.6;
    }
  }
  foul(p, q, risk) {
    this.stats[p.team].fouls++;
    this.stoppage += 0.25;
    this.knock(q, Math.atan2(q.x - p.x, q.z - p.z), 1.2);
    this.owner = null;
    this.flight = null;
    const s = this.dir[q.team], chance = 52.5 - s * q.x < 22 && abs(q.z) < 14 ? 0.15 : 0;
    let card = r() < risk + chance ? "yellow" : "";
    if (card) {
      this.stats[p.team].cards++;
      this.stoppage += 0.4;
      if (++p.yellow > 1) card = "red";
    }
    this.offence = { p, q, x: q.x, z: q.z, pen: s * q.x > 36 && abs(q.z) < 20.16, card };
    this.sfx("whistle");
    this.state("foul");
  }
  resolve() {
    const { p, q, x, z, pen, card } = this.offence, s = this.dir[q.team];
    this.refs[0].card = "";
    if (card === "red") {
      p.off = p.hide = true;
      if (this.selected === p) this.selected = this.outfield.find((a) => !a.off);
    }
    // The best striker of a ball takes whatever is within shooting distance.
    const near = hypot(52.5 - s * x, z) < 33, best = this.teams[q.team].filter((a) => a.idx && !a.off)
      .reduce((a, c) => (c.player.v > a.player.v ? c : a));
    this.restart(q.team, pen ? s * 41.5 : clamp(x, -51, 51), pen ? 0 : clamp(z, -33, 33),
      pen ? "Rigore" : "Calcio di punizione", pen || near ? best : null);
  }
  foulTick(dt) {
    const { p, q, x, z, card } = this.offence, ref = this.refs[0], e = this.elapsed;
    for (const a of this.all) {
      if (a.off) continue;
      this.timers(a, dt);
      if (a === p && !down(a)) this.walk(a, ref.x - a.x, ref.z - a.z, dist(a, ref) > 1.9 && e > 1 ? 1.5 : 0, dt);
      else this.walk(a, a.vx, a.vz, hypot(a.vx, a.vz) * 0.5, dt);
    }
    this.contacts();
    const target = card ? p : q, dx = target.x - ref.x, dz = target.z - ref.z, d = hypot(dx, dz);
    this.walk(ref, dx, dz, min(7, max(0, d - 1.7) * 2.5), dt);
    if (d < 2.6) ref.rot = Math.atan2(dx, dz);
    if (e > 0.5 && e < 2.4 && !down(p)) p.mood = "wide";
    else p.mood = null;
    ref.card = card && e > 1.35 ? (card === "red" && e < 2.2 ? "yellow" : card) : "";
    advance(this.orb, dt);
    if (abs(this.orb.x) > 52.4) this.orb.vx = 0;
    if (e > (card ? 3.3 : 1.9)) this.resolve();
  }
  control(action, m, how = {}) {
    if (this.mode === "intro") {
      this.begin();
      return;
    }
    if (this.mode === "goal" || this.mode === "replay") {
      this.afterGoal();
      return;
    }
    if (this.mode === "close") {
      if (this.elapsed > 0.6) this.closed();
      return;
    }
    if (this.mode === "foul") {
      if (this.elapsed > 1.2) this.resolve();
      return;
    }
    if (action === "switch") return this.switchToBall(m.aim);
    if (this.mode === "restart" && this.last === 0 && this.fk) {
      if (action === "shoot") return this.strike();
      if (this.fk.t !== null || this.fk.pen) return;
    }
    if (this.mode === "restart" && this.last === 0 && this.kind === "Rimessa laterale") {
      if (!this.toss && ["pass", "long", "shoot"].includes(action)) this.toss = { t: 0, m: { ...m }, long: action === "long" };
      return;
    }
    if (this.mode === "restart" && this.last === 0) {
      this.fk = null;
      this.takeOver();
    }
    if (this.mode !== "play") return;
    let p = this.selected;
    if (p === this.owner) {
      if (action === "pass" || action === "long")
        this.pass(p, m, action === "long", false, how);
      if (action === "shoot") this.shoot(p, m, max(0.26, this.charge), how.type);
      if (action === "skill") this.skill(p, m);
      if (action === "knock") this.knockOn(p, m);
    } else {
      if (action === "pass") this.switchToBall(m.aim);
      else if (action === "tackle" || action === "shoot" || action === "slide") {
        this.tackle(p, action === "slide" || (!!m.fast && !how.standing));
        p.hard = !!how.hard;
      }
    }
  }
  walk(p, x, z, v, dt) {
    if (p.off) return;
    const d = hypot(x, z) || 1, now = hypot(p.vx, p.vz);
    if (down(p)) {
      // Sliding on grass: nothing but friction.
      const f = max(0, 1 - ((p.slide ? 6.2 : 7.5) * dt) / max(0.01, now));
      p.vx *= f;
      p.vz *= f;
    } else if (p.lunge && p.lunge < 0.3) {
      // Committed to the challenge: no steering until the foot is back.
      const f = max(0, 1 - ((p.lunge > 0.16 ? 11 : 2) * dt) / max(0.01, now));
      p.vx *= f;
      p.vz *= f;
    } else {
      if (p.stumble > 0) v *= 0.45;
      if (p.lunge) v *= 0.7;
      // Legs push hard from standstill and ever less near top speed. Braking
      // and turning are limited by the grip of the studs.
      const dx = (v * x) / d - p.vx, dz = (v * z) / d - p.vz, need = hypot(dx, dz);
      const faster = now < 0.3 ? 1 : clamp((dx * p.vx + dz * p.vz) / (need * now || 1), 0, 1);
      const push = p.idx ? 15 - 11.4 * min(1, now / (p.top || 8.2)) : 26, grip = p.idx ? 19 : 28;
      const a = min(1, ((faster * push + (1 - faster) * grip) * dt) / (need || 1));
      p.vx += dx * a;
      p.vz += dz * a;
    }
    p.x = clamp(p.x + dt * p.vx, -52.38, 52.38);
    p.z = clamp(p.z + dt * p.vz, -33.92, 33.92);
    let sp = hypot(p.vx, p.vz);
    p.pace = min(1, sp / 6);
    if (down(p) || (p.lunge && p.lunge < 0.3)) return;
    const keeper = p.idx === 0;
    // Keep the goalkeeper square to play even when shuffling or backpedalling.
    let target = p.rot;
    if (p.send) target = p.send.face;
    else if (p.facing != null) target = p.facing;
    else if (p.wall) target = Math.atan2(this.orb.x - p.x, this.orb.z - p.z);
    else if (keeper) {
      const s = this.dir[p.team];
      const ahead = s * (this.orb.x - p.x);
      const side = this.owner === p ? 0 : this.orb.z - p.z;
      target = s * (pi / 2 - clamp(Math.atan2(side, max(1.8, ahead)), -1.02, 1.02));
    } else if (p.kick >= 0.4 && p.kickAngle != null) {
      target = p.kickAngle;
    } else if (sp > 0.35) target = Math.atan2(p.vx, p.vz);
    const diff = target - p.rot;
    const angle = Math.atan2(sin(diff), cos(diff));
    p.rot += angle * (1 - Math.exp(-dt * (keeper ? 14 : 18)));
    p.turn += (clamp(angle * 1.7,-1,1) - p.turn) * min(1,dt*9);
    const square = keeper || p.facing != null;
    p.lateral = square ? clamp((p.vx*cos(p.rot)-p.vz*sin(p.rot))/4, -1, 1) : 0;
    p.stride = p.vx * sin(p.rot) + p.vz * cos(p.rot);
    // Players other than the keeper turn into their run, so they never moonwalk.
    p.step += (dt * (square ? cadence(p.stride, p.lateral * 4) : cadence(sp))) / (p.scale || 1);
  }
  // A free ball within reach is played without needing the exact direction:
  // always when standing still, otherwise when roughly heading for it.
  helped(p, x, z, pressing) {
    const i = this.intercept(p), u = i.x - p.x, v = i.z - p.z, d = hypot(u, v), h = hypot(x, z);
    // Reading a rival's pass takes a moment, whoever gives the orders.
    const f = this.flight;
    if (f?.target?.team === 1 && f.age < 0.3) return false;
    if (pressing) return true;
    if (!h) return d < 9 || this.ranking()[0].p === p;
    return d < 5.5 && (u * x + v * z) / (d * h || 1) > (d < 2 ? -0.1 : 0.45);
  }
  ai(p, dt, closest) {
    let k = p.team,
      s = this.dir[k],
      b = this.orb,
      owns = this.last === k,
      [x, z, line] = this.sides[k].shape[p.idx],
      level = this.opts.level;
    let speed = min(p.top, 5.8 + (p.player.v - 78) * 0.055 + p.look.pace * 0.12 + (k ? (level - 1) * 0.52 : 0));
    if (p.wall) return this.walk(p, 0, 0, 0, dt);
    if (p === this.owner) {
      let d = 52.5 - s * p.x,
        opp = nearest(this.teams[1 - k].slice(1), p),
        pressure = dist(opp, p);
      if (this.held === p) {
        // Up from the ground, a few steps, then the best option.
        const go = p.send || p.floor > 0 || s * p.x > -39 ? 0 : 2.6;
        this.walk(p, s, -p.z * 0.04, go, dt);
        if (this.hold > p.floor + (p.wait ||= 2 + r() * 1.2)) {
          p.wait = 0;
          const free = this.teams[k].some((a) => a.idx && !a.off && dist(a, p) < 30 && dist(nearest(this.teams[1 - k], a), a) > 5);
          this.pass(p, { x: s, z: r() - 0.5 }, false, true, { lob: !free || r() < 0.3 });
        }
        return;
      }
      if (k === 0) return; // A selection change must never let the CPU kick for the user.
      if (this.kind === "Calcio d’inizio" && this.hold > 0.42) {
        this.pass(p, { x: -s, z: 0 }, false, true);
        return;
      }
      if (!p.idx && this.hold > (this.recovery ? 1.06 : 0.72)) {
        this.pass(p, { x: s, z: 0 }, false, true);
        return;
      }
      if (
        p.idx &&
        this.hold > (this.recovery ? 0.91 : 0.42) &&
        ((d < 18 && abs(p.z) < 12) || this.kind === "Rigore")
      ) {
        this.shoot(p, { z: r() > 0.5 ? 1 : -1 }, 0.4 + r() * 0.24);
        return;
      }
      if (p.idx && !this.kind && this.hold > (this.recovery ? 0.91 : 0.5)) {
        // A line that stays high leaves two ways through: a shot from the edge
        // of the area and the ball into the space behind it.
        if (d < 27 && abs(p.z) < 15 && r() < dt * [1, 1.7, 2.4][level]) {
          const clear = !this.teams[1 - k].some((c) => c.idx && !c.off && s * (c.x - p.x) > 0.4 && offLine(c, p, { x: s * 52.5, z: 0 }) < 0.8);
          if (clear) return this.shoot(p, { z: r() > 0.5 ? 1 : -1 }, 0.52 + r() * 0.24);
        }
        const mates = this.teams[k].filter((a) => a.idx && !a.off && a !== p && s * (a.x - p.x) > 3 && dist(a, p) < 30);
        const away = mates.find((a) => a.runUntil > this.time && s * a.vx > 4);
        if (away && r() < dt * [2, 3.5, 5][level]) {
          const g = dist(away, p);
          return this.pass(p, { x: (away.x - p.x) / g, z: (away.z - p.z) / g }, true, true);
        }
        if (!away && d > 20 && d < 52 && r() < dt * [0.6, 1.1, 1.6][level]) {
          const a = mates.filter((a) => this.sides[k].shape[a.idx][2] >= 1.5 && s * a.x < 42).sort((a, c) => s * (c.x - a.x))[0];
          if (a) a.runUntil = this.time + 2.4;
        }
      }
      if (
        this.hold > (this.recovery ? 0.84 : 0.55) &&
        (this.kind === "Calcio d’angolo" ||
          pressure < 3.6 ||
          this.hold > 2.65 ||
          abs(p.z) > 27)
      ) {
        this.pass(
          p,
          { x: s * 0.84, z: -Math.sign(p.z) * 0.54 },
          r() < 0.22,
          true,
        );
        if (!this.owner) return;
      }
      // Into open grass the carrier really goes.
      if (opp.x * s < p.x * s && pressure > 1.6 && p.energy > 0.35) {
        speed = min(p.top, speed + 1.5);
        p.energy -= dt * 0.08;
      }
      this.walk(
        p,
        s,
        -p.z / max(5, d * 0.58) +
          (pressure < 6 ? (opp.z > p.z ? -0.61 : 0.61) : 0),
        p.idx ? speed : 0,
        dt,
      );
      return;
    }
    let dx = x,
      dz = z;
    if (p.idx === 0) {
      let goalDist = b.x * s + 52.5;
      dx = -51.45 + clamp(goalDist * 0.09, 0, 4);
      dz = clamp(b.z * min(0.7, 5 / max(4, goalDist)), -3.15, 3.15) * s;
      const shot = this.flight;
      if (shot?.type === "shot" && !owns && b.vx * s < 0 && shot.age < shot.react && !shot.guess) {
        // Nobody moves before seeing the ball leave the boot.
        dx = p.x * s;
        dz = p.z * s;
      } else if (shot?.type === "shot" && !owns && b.vx * s < 0) {
        let eta = (p.x - b.x) / b.vx;
        if (eta > 0 && eta < 0.75) {
          dz = shot.guess != null ? shot.guess * 2.4 * s : clamp((b.z + eta * b.vz) * s, -3, 3);
          speed = 3.45 + (k ? level : 1) * 0.56;
          if (eta < 0.29) {
            // Straight at him: stay on the feet and take it.
            const far = (dz * s - p.z) * s;
            p.dive = abs(far) < 0.5 && eta > 0.02 ? 0 : clamp(far * 1.4, -1, 1) * 0.98;
            p.jump = clamp(b.y - 0.95, 0, 0.54);
          }
        }
      } else if (!owns && ((goalDist < 7 && abs(b.z) < 5) || (k === 0 && this.rush && goalDist < 34))) {
        dx = b.x * s;
        dz = b.z * s;
        if (this.rush && !k) speed = p.top;
      }
    } else if (this.flight?.target === p && !this.owner) {
      return this.meet(p, dt, min(p.top, speed + 1.2));
    } else if (!this.owner && this.chasers?.[k].includes(p)) {
      return this.meet(p, dt, p.top);
    } else if (this.owner && !owns && this.chasers?.[k].includes(p)) {
      const q = this.owner, n = this.chasers[k].indexOf(p), hunt = this.hunting(k), lead = min(0.75, dist(p, q) / 7.5);
      // First man at the ball, second goal side, third cutting off the way out.
      const goal = Math.atan2(-s * 52.5 - q.x, -q.z), gap = n === 0 ? (dist(p, q) > 3.2 || this.exposed(q) > 0.55 ? 0 : k ? [1.75, 1.4, 1.1][level] : 1.15) : n === 1 ? 2.3 : 3.2, turn = n === 2 ? 1.5 * (p.z > q.z ? 1 : -1) : 0;
      dx = (n === 0 && !gap ? b.x + q.vx * lead : q.x + q.vx * lead + sin(goal + turn) * gap) * s;
      dz = (n === 0 && !gap ? b.z + q.vz * lead : q.z + q.vz * lead + cos(goal + turn) * gap) * s;
      speed = hunt ? p.top : min(p.top, speed + 0.9);
    } else {
      let progress = b.x * s,
        mind = (this.sides[k].mind - 1) * 5;
      dx = x + progress * 0.62 + (owns ? 7 : -6) + mind;
      if (!owns && line === 1) {
        // Full backs a touch higher; anybody the ball has passed runs back.
        dx = min(backLine(progress) + (x + 28) * 0.45 + mind * 0.5, max(-46, progress - 4));
        if (p.x * s - dx > 3) speed = min(p.top, speed + 1.4);
      }
      dz =
        z * (owns ? 1 : 0.79) +
        b.z * s * 0.32 +
        sin(this.time * 1.4 + p.idx) * 1.3;
      if (owns && line === 2) {
        const def = this.teams[1 - k].map((a) => s * a.x).sort((a, b) => b - a)[1];
        dx = min(dx, max(def - 0.7, progress - 1));
      }
      const gk = this.keeping();
      if (gk) {
        [dx, dz] = this.resting(p, gk.team === k);
        if (owns && line > 1) [dx, dz] = this.support(p, dx, dz);
        // Nobody strolls back while the keeper waits.
        if (hypot(dx * s - p.x, dz * s - p.z) > 5) speed = min(p.top, speed + 1.2);
      } else if (owns && line) {
        [dx, dz] = this.support(p, dx, dz);
        // Into the free space with purpose, back into shape at a jog.
        if (progress > 12 && hypot(dx * s - p.x, dz * s - p.z) > 4) speed = min(p.top, speed + 1.1);
      }
      const rival = !owns && !gk && this.marks?.get(p);
      if (rival) {
        // Goal side of the man, close enough to reach him with the pass.
        const g = Math.atan2(-s * 52.5 - rival.x, -rival.z), near = clamp((26 - s * rival.x - 52.5 + 26) / 26, 0.35, 0.85) * (k ? [0.55, 0.8, 1][level] : 0.9);
        dx += ((rival.x + rival.vx * 0.3 + sin(g) * 1.5) * s - dx) * near;
        dz += ((rival.z + rival.vz * 0.3 + cos(g) * 1.5) * s - dz) * near;
        speed = min(p.top, speed + 0.6);
      }
      if (owns && p.runUntil > this.time) {
        // Up to the shoulder of the last defender until the ball is played.
        const def = this.teams[1 - k].map((a) => s * a.x).sort((a, b) => b - a)[1];
        dx = max(p.x * s, min(max(def, progress) - 0.4, p.x * s + 12));
        dz = p.z * s * 0.92;
        speed = p.top;
      } else if (owns && p.comeUntil > this.time && this.owner) {
        const o = this.owner, h = dist(p, o) || 1;
        dx = (o.x + ((p.x - o.x) / h) * 6) * s;
        dz = (o.z + ((p.z - o.z) / h) * 6) * s;
        speed = min(p.top, speed + 1);
      }
      dx = clamp(dx, -47, 47);
      dz = clamp(dz, -30, 30);
    }
    let u = dx * s - p.x,
      v = dz * s - p.z;
    this.walk(p, u, v, min(speed, hypot(u, v) * 2.6), dt);
    if (
      this.owner &&
      !this.held &&
      this.owner.team !== k &&
      this.hold > (p.idx && (this.recovery || this.kind === "Calcio d’inizio") ? 1 : p.idx ? 0.65 : 0.43) &&
      dist(p, this.owner) < (p.idx ? 1.75 : 1.65) &&
      dist(p,b) < (p.idx ? 1.55 : 1.44) &&
      b.y < (p.idx ? 0.9 : 2.05) &&
      p.cool <= 0
    ) {
      if (!p.idx) this.claim(p); else if (r() < dt * (k ? [0.4, 0.9, 1.9][level] : 1.1) * (p === closest ? 1 : 0.35) * (0.6 + 2.6 * this.exposed()) * (this.owner.shield ? 0.35 : 1) * (this.owner.trick > this.time ? 0.2 : 1))
        this.tackle(p);
    }
    // Beaten for pace, a defender goes to ground. Booked players think twice.
    if (this.owner && !this.held && this.owner.team !== k && this.owner.idx && p.idx && p === closest && this.hold > 0.8 && p.cool <= 0 && !down(p)) {
      const d = dist(p, b), v = hypot(this.owner.vx, this.owner.vz);
      if (d > 1.2 && d < 2.9 && v > 4 && this.angle(p, this.owner) > -0.75 && r() < dt * (p.yellow ? 0.25 : k ? [0.4, 0.8, 1.4][level] : 0.9)) this.tackle(p, true);
    }
  }
  // Where to offer help, in attacking coordinates: x towards goal, z to the
  // side. Every man weighs a few places around his role twice a second and
  // goes to the one that is free, reachable by a pass and out of the way.
  support(p, dx, dz) {
    const k = p.team, s = this.dir[k], b = this.orb, bx = b.x * s, bz = b.z * s, [, , line] = this.sides[k].shape[p.idx];
    const now = this.time, seen = p.spot;
    if (seen && now < seen.until && seen.ball === this.last && hypot(seen.bx - bx, seen.bz - bz) < 5) return [seen.x, seen.z];
    const wide = abs(bz) > 15 && bx > 28, side = Math.sign(bz || p.z * s || 1);
    if (bx > 20 && line === 2) {
      // Near the box each forward has his own zone, never the keeper's toes.
      const fw = this.teams[k].filter((a) => a.idx && !a.off && this.sides[k].shape[a.idx][2] === 2 && a !== this.owner).sort((a, c) => a.z * s * side - c.z * s * side);
      const i = fw.indexOf(p), n = fw.length;
      // Cross coming: far post, penalty spot, near post. Otherwise stay split.
      const zones = wide ? [[43, -side * 6], [40.5, side * 0.5], [45, side * 4.5]] : [[41, -side * 11], [42, side * 11], [38, side * 16]];
      [dx, dz] = zones[n === 1 ? (wide ? 1 : 0) : i % 3];
      if (!wide) dx = min(dx, max(bx + 3, 34));
    } else if (bx > 24 && line === 1 && wide) dx = min(dx, 34);
    const foes = this.teams[1 - k].filter((a) => a.idx && !a.off), mates = this.teams[k].filter((a) => a.idx && !a.off && a !== p);
    const limit = max(bx, 0, this.teams[1 - k].map((a) => s * a.x).sort((a, c) => c - a)[1]) - 0.5;
    const from = { x: bx, z: bz }, posts = [{ x: 52.5, z: -3.4 }, { x: 52.5, z: 3.4 }, { x: 52.5, z: 0 }];
    let best = null, low = -1e9;
    for (let i = 0; i < 13; i++) {
      const ring = i ? (i < 7 ? 4 : 8) : 0, a = (i * tau) / 6 + (i > 6 ? 0.5 : 0);
      const c = { x: clamp(min(dx + sin(a) * ring, limit), -47, 46.5), z: clamp(dz + cos(a) * ring, -31, 31) };
      const at = (o) => hypot(o.x * s - c.x, o.z * s - c.z);
      let free = 99, crowd = 0, shut = 0;
      for (const o of foes) {
        free = min(free, at(o));
        const w = { x: o.x * s, z: o.z * s };
        if (offLine(w, from, c) < 1.5 && hypot(w.x - c.x, w.z - c.z) > 1.5) shut = 1;
      }
      for (const o of mates) crowd += max(0, 7 - (o.spot && o !== this.owner ? hypot(o.spot.x - c.x, o.spot.z - c.z) : at(o)));
      let score = min(7, free) * 0.8 - crowd * 0.7 - shut * 2.4 - ring * 0.34;
      if (seen) score -= hypot(seen.x - c.x, seen.z - c.z) * 0.12;
      if (bx > 14 && !wide && c.x > bx) {
        // Keep the line of the shot clear.
        const block = min(...posts.map((o) => offLine(c, from, o)));
        score -= max(0, 3.4 - block) * 5;
      }
      if (c.x > 45.5 && abs(c.z) < 5) score -= 8;
      if (score > low) [best, low] = [c, score];
    }
    p.spot = { ...best, bx, bz, ball: this.last, until: now + 0.4 + (p.idx % 5) * 0.05 };
    return [best.x, best.z];
  }
  // Near their own goal defenders pick up a man instead of guarding grass.
  mark() {
    if (this.marks && this.time < this.marks.until) return;
    this.marks = new Map();
    this.marks.until = this.time + 0.3;
    const k = this.owner ? 1 - this.owner.team : 1 - this.last, s = this.dir[k];
    if (s * this.orb.x > 0 || this.held) return;
    const men = this.teams[k].filter((a) => a.idx && !a.off && this.sides[k].shape[a.idx][2] < 2);
    // The most dangerous rival chooses first.
    const danger = this.teams[1 - k].filter((a) => a.idx && !a.off && a !== this.owner && s * a.x < -18).sort((a, c) => hypot(a.x + s * 52.5, a.z) - hypot(c.x + s * 52.5, c.z));
    for (const o of danger.slice(0, 5)) {
      const p = nearest(men, o);
      if (!p || dist(p, o) > 11) continue;
      men.splice(men.indexOf(p), 1);
      this.marks.set(p, o);
    }
  }
  // For a few seconds after losing the ball the whole area closes in.
  hunting(k) {
    if (k === 0 && (this.mates || this.time < (this.teamPress || 0))) return true;
    return !!this.lost && this.lost.team === k && this.time - this.lost.t < (k ? 3 : 3.5);
  }
  // Who leaves the shape to go for the ball. The user's player never counts, so
  // standing still with him does not leave the ball to the other side.
  assign(user, moving) {
    this.mark();
    this.chasers = [0, 1].map((k) => {
      if (this.owner?.team === k || this.keeping()) return [];
      const list = this.teams[k].filter((a) => a.idx && a !== user && !a.off && !down(a));
      const b = this.orb, q = this.owner;
      if (!q) {
        const f = this.flight;
        if (f?.type === "shot" && f.age < 0.7) return [];
        // A pass of our own belongs to its target.
        if (f?.target?.team === k) return [];
        // Rivals need a moment to read a pass.
        if (f?.target && f.age < 0.35) return this.chasers?.[k] || [];
        const by = list.map((p) => ({ p, t: this.intercept(p).t })).sort((a, c) => a.t - c.t);
        // Leave it to the user when he gets there sooner and is on his way.
        if (user?.team === k && moving && this.intercept(user).t < by[0].t - 0.15) return by.filter((a, i) => !i && a.t < 1.2 && this.hunting(k)).map((a) => a.p);
        return by.filter((a, i) => !i || (i === 1 && !f && a.t < 1.3)).map((a) => a.p);
      }
      const n = this.hunting(k) ? 3 : 2, cost = (p) => hypot(q.x + q.vx * 0.4 - p.x, q.z + q.vz * 0.4 - p.z) - (this.chasers?.[k].includes(p) ? 1 : 0);
      return list.map((p) => ({ p, d: cost(p) })).sort((a, c) => a.d - c.d).filter((a, i) => i < n && (!i || a.d < (n === 3 ? 17 : 10))).map((a) => a.p);
    });
  }
  timers(a, dt) {
    a.stumble = max(0, a.stumble - dt);
    if (a.moodEnd && this.time > a.moodEnd) a.mood = a.moodEnd = 0;
    if (a.slide && (a.slide += dt) > SLIDE) a.slide = 0;
    if (a.fall && (a.fall += dt) > FALL) a.fall = 0;
    if (a.lunge && (a.lunge += dt) > LUNGE) a.lunge = 0;
    a.duel -= a.duel * min(1, dt * 7);
    if (a.vy || (a.idx && a.jump > 0)) {
      a.jump += a.vy * dt - 4.905 * dt * dt;
      a.vy -= 9.81 * dt;
      if (a.jump <= 0) a.jump = a.vy = 0;
    }
  }
  // Bodies have mass: they push, slow each other down and lose balance.
  contacts() {
    for (let i = 0; i < 22; i++)
      for (let j = i + 1; j < 22; j++) {
        const a = this.all[i], c = this.all[j], d = dist(a, c);
        if (d < 1.05 && d > 0.001 && a.team !== c.team && (a === this.owner || c === this.owner) && a.idx && c.idx && !down(a) && !down(c))
          // Shoulder to shoulder: lean into the rival. Positive is to the left.
          for (const [p, o] of [[a, c], [c, a]]) {
            const side = ((o.x - p.x) * cos(p.rot) - (o.z - p.z) * sin(p.rot)) / d;
            if (abs(side) > 0.5 && p.pace > 0.3) p.duel += (side - p.duel) * 0.22;
          }
        if (d >= 0.76 || d < 0.001 || down(a) || down(c) || (a.wall && c.wall)) continue;
        const nx = (a.x - c.x) / d, nz = (a.z - c.z) / d, m = a.mass / (a.mass + c.mass), gap = 0.76 - d;
        a.x += nx * gap * (1 - m);
        a.z += nz * gap * (1 - m);
        c.x -= nx * gap * m;
        c.z -= nz * gap * m;
        const vn = (a.vx - c.vx) * nx + (a.vz - c.vz) * nz;
        if (vn >= 0) continue;
        const hit = -vn * 1.12;
        a.vx += nx * hit * (1 - m);
        a.vz += nz * hit * (1 - m);
        c.vx -= nx * hit * m;
        c.vz -= nz * hit * m;
        if (a.team === c.team || vn > -4.2 || !a.idx || !c.idx) continue;
        const weak = r() < m ? c : a;
        if (weak.stumble > 0) continue;
        weak.stumble = 0.4;
        const rival = weak === a ? c : a;
        weak.fallDir = Math.atan2(weak.x - rival.x, weak.z - rival.z);
        // A strong shoulder can separate the carrier from the ball.
        if (weak === this.owner && this.mode === "play" && this.hold > 0.8 && rival.cool <= 0 && r() < (weak.shield ? 0.05 : 0.16)) this.loose(rival, weak, 2.6);
      }
  }
  // Keep just the last three seconds at 20 Hz. Replaying never advances match time.
  capture() {
    const frame = {
      b: { ...this.orb },
      t: this.time,
      pose: this.people.map((p) => [
        p.x,
        p.z,
        p.rot,
        p.pace,
        p.step,
        p.kick,
        p.jump,
        p.dive,
        p.touch,
        p.touchFoot,
        p.turn,
        p.stride,
        p.lateral,
        p.act,
        p.slide,
        p.fall,
        p.fallDir,
        p.wall,
        p.lunge,
        p.stumble,
        p.duel,
        !!p.holding,
        p.send && { t: p.send.t, T: p.send.T, kind: p.send.kind },
        p.windup,
      ]),
    };
    this.history.push(frame);
    if (this.history.length > 61) this.history.shift();
  }
  playback() {
    const frames = this.history,
      n = frames.length - 1;
    let t = frames[0].t + this.elapsed * 0.76;
    if (t > frames[n].t + 0.48) {
      this.afterGoal();
      return;
    }
    let i = 0;
    while (i < n - 1 && frames[i + 1].t < t) i++;
    let a = frames[i],
      b = frames[i + 1],
      u = clamp((t - a.t) / (b.t - a.t || 1), 0, 1);
    let mix = (x, y) => x + (y - x) * u;
    for (let k of ["x", "y", "z", "vx", "vy", "vz"])
      this.orb[k] = mix(a.b[k], b.b[k]);
    const sign =
      a.b.qx * b.b.qx + a.b.qy * b.b.qy + a.b.qz * b.b.qz + a.b.qw * b.b.qw < 0
        ? -1
        : 1;
    for (let k of ["qx", "qy", "qz", "qw"])
      this.orb[k] = mix(a.b[k], b.b[k] * sign);
    if (t > frames[n].t) {
      Object.assign(this.orb, frames[n].b);
      const duration = t - frames[n].t;
      if (this.owner) this.orb.vx = this.dir[this.winnerGoal] * 5;
      for (let span = duration; span > 0; span -= 0.005)
        inNet(this.orb, this.dir[this.winnerGoal], min(0.005, span));
    }
    this.people.forEach((p, j) => {
      let x = a.pose[j],
        y = b.pose[j],
        d = y[2] - x[2];
      p.x = mix(x[0], y[0]);
      p.z = mix(x[1], y[1]);
      p.rot = x[2] + Math.atan2(sin(d), cos(d)) * u;
      p.pace = mix(x[3], y[3]);
      p.step = mix(x[4], y[4]);
      p.kick = mix(x[5], y[5]);
      p.jump = mix(x[6], y[6]);
      p.dive = mix(x[7], y[7]);
      p.touch = mix(x[8], y[8]);
      p.touchFoot = y[9];
      p.turn = mix(x[10],y[10]);
      p.stride = mix(x[11],y[11]);
      p.lateral = mix(x[12],y[12]);
      p.act = y[13];
      p.slide = y[14] < x[14] ? y[14] : mix(x[14], y[14]);
      p.fall = y[15] < x[15] ? y[15] : mix(x[15], y[15]);
      p.fallDir = y[16];
      p.wall = y[17];
      p.lunge = y[18] < x[18] ? y[18] : mix(x[18], y[18]);
      p.stumble = y[19];
      p.duel = mix(x[20], y[20]);
      p.holding = y[21];
      p.send = y[22];
      p.windup = y[23] ?? null;
      p.cheer = p.sad = p.knee = 0;
      p.mood = p.show = null;
    });
  }
  goal(k) {
    this.capture();
    this.score[k]++;
    this.stoppage += 0.7;
    this.winnerGoal = k;
    if (this.owner) this.orb.vx = this.dir[k] * 5;
    this.scorer = this.flight?.p || this.owner || this.teams[k][9];
    this.goals.push({
      name: this.scorer.player.name + (k !== this.scorer.team ? " (aut.)" : ""),
      minute: this.stamp(),
      team: k,
    });
    this.all.forEach((p) => {
      p.kick = p.touch = p.turn = p.stride = p.lateral = 0;
      p.pace = 0;
      p.dive = 0;
      p.jump = p.vy = p.slide = p.fall = p.stumble = 0;
      Object.assign(p, steady);
      p.wall = false;
    });
    // An own goal is celebrated by the team that profits from it.
    this.star = this.scorer.team === k ? this.scorer : nearest(this.teams[k].slice(1), this.orb);
    this.star.star = true;
    rejoice(this, this.star, r);
    this.sfx("goal");
    this.state("goal");
  }
  physics(dt) {
    let b = this.orb,
      p = this.owner;
    if (p && this.held === p) {
      this.hold += dt;
      p.floor = max(0, p.floor - dt);
      this.cradle(p);
      if (p.send) this.sending(p, dt);
      if (this.hold > 1.3) this.kind = "";
      return;
    }
    if (p) {
      this.hold += dt;
      const touched = controlBall(b, p, dt, this.hold);
      if (touched && p.team === 0 && this.hold > 0.14) this.sfx("touch");
      if (this.hold > 1.3) this.kind = "";
      if (frameContact(b)) {
        this.sfx("post");
        this.owner = null;
        p.cool = 0.28;
      }
    } else {
      let f = this.flight;
      if (f) f.age += dt;
      // Substeps keep a powerful shot from tunnelling through the post.
      for (let span = dt; span > 0; span -= 1 / 270) {
        const hit = advance(b, min(span, 1 / 270));
        if (hit > 2.3) this.sfx("bounce");
        if (frameContact(b)) {
          this.sfx("post");
          this.flight = f = null;
        }
      }
      if (abs(b.x) < 52.55 && abs(b.z) < 34.05) {
        // A struck ball meets the actual body. A slower one can be reached for.
        const quick = f?.type === "shot" && hypot(b.vx, b.vz) > 14;
        let candidates = this.all.filter(
          (a) =>
            a.cool <= 0 && !a.off && !down(a) &&
            // Team-mates get out of the way of a shot.
            !(f?.type === "shot" && a.team === f.p.team && a !== f.p) &&
            dist(a, b) < (a.idx ? (quick ? 0.42 : f?.target && a !== f.target && hypot(b.vx, b.vz) > 7 ? 0.8 : 1) : quick ? (f.guess != null ? 0.75 : 0.72) + abs(a.dive) * 0.8 - max(0, b.y - 1.4) * 0.55 : 1.05 + abs(a.dive) * 0.59) &&
            b.y < (a.idx ? (quick ? 1.8 * a.scale : 1.43) + a.jump : 2.18 + a.jump) && b.y > (a.idx ? a.jump - 0.1 : -1),
        );
        let a = nearest(candidates, b);
        if (!a && !quick && b.y > 1.4 && b.y < 2.45 && (!f || f.age > 0.25)) {
          const up = nearest(this.all.filter((a) => a.idx && a.cool <= 0 && !a.off && !down(a) && !a.wall && dist(a, b) < 0.72), b);
          // A gentle ball coming down is better taken on the chest or the foot,
          // unless a header at goal is on or a rival is close enough to contest.
          const goal = up && 52.5 - this.dir[up.team] * up.x < 15 && abs(up.z) < 11;
          const calm = up && !goal && b.vy < 1 && hypot(b.vx, b.vz) < 14.5 && !this.teams[1 - up.team].some((c) => dist(c, up) < 1.3);
          if (up && !calm && !f?.off.includes(up)) return this.header(up);
        }
        if (a && f?.off.includes(a)) {
          this.restart(1 - a.team, a.x, a.z, "Fuorigioco");
          return;
        }
        if (a) {
          const speed = hypot(b.vx, b.vz);
          // Hands are safe with what comes near the body. Pace, a full stretch
          // and height make the ball harder to hold.
          const hard = (speed - 18) / 26 + abs(a.dive) * 0.22 + max(0, dist(a, b) - 0.35) * 0.3 + (b.y > 1.9 ? 0.15 : 0);
          const spill = !a.idx && r() > clamp(1.12 - hard - (86 - a.player.v) * 0.012, 0.12, 0.97);
          if (
            f?.type === "shot" &&
            a.team !== f.p.team &&
            speed > (a.idx ? 16 : 11) &&
            (a.idx || spill)
          ) {
            // Hard shots rebound off a defender or a diving keeper.
            const side = Math.sign(b.z - a.z || b.vz || 1);
            if (a.idx) {
              // Reflect about the point of the body that was struck.
              const d = dist(a, b) || 1, nx = (b.x - a.x) / d, nz = (b.z - a.z) / d, vn = min(0, b.vx * nx + b.vz * nz);
              b.vx = (b.vx - 1.42 * vn * nx) * 0.55;
              b.vz = (b.vz - 1.42 * vn * nz) * 0.55;
              a.stumble = 0.25;
            } else {
              // Beaten away to the side, not back to the penalty spot.
              b.vx = -0.2 * b.vx;
              b.vz = b.vz * 0.2 + side * max(6, speed * 0.42);
            }
            b.vy = 1.6 + min(2, abs(b.vy) * 0.36);
            b.side = side * 15;
            this.last = a.team;
            this.flight = null;
            a.cool = 0.38;
            this.sfx("pass");
          } else {
            if (!a.idx) this.claim(a);
            else this.possess(a);
            if (a.idx && speed > 9) this.sfx("touch");
          }
        }
      }
    }
    if (abs(b.x) > 52.5 + R) {
      let s = Math.sign(b.x),
        k = this.dir[0] === s ? 0 : 1;
      if (abs(b.z) < 3.66 - R && b.y < 2.44 - R) {
        this.goal(k);
        return;
      }
      if (this.last === k)
        this.restart(
          1 - k,
          s * 47,
          0,
          "Rinvio dal fondo",
          this.teams[1 - k][0],
        );
      else {
        this.stats[k].corners++;
        this.restart(
          k,
          s * 52.25,
          Math.sign(b.z || 1) * 33.8,
          "Calcio d’angolo",
        );
      }
    } else if (abs(b.z) > 34.05)
      this.restart(
        1 - this.last,
        clamp(b.x, -52, 52),
        Math.sign(b.z) * 33.9,
        "Rimessa laterale",
      );
  }
  // Meet a high ball with the head: at goal, to a mate, or simply away.
  header(a) {
    const b = this.orb, s = this.dir[a.team], d = 52.5 - s * a.x, attack = d < 15 && abs(a.z) < 11;
    a.vy = max(a.vy, 1.9);
    a.rot = Math.atan2(s, 0);
    this.possessionId++;
    this.kind = "";
    this.owner = a;
    this.charge = 0;
    const mate = nearest(this.teams[a.team].filter((c) => c.idx && !c.off && c !== a && s * c.x > s * a.x - 6), a);
    const goal = attack
      ? { x: s * 52.6, z: (r() < 0.5 ? -1 : 1) * 2.2 + (r() - 0.5) * 2.6, v: 14 + r() * 3 }
      : mate && s * a.x > -30 ? { x: mate.x, z: mate.z, v: 10 } : { x: a.x + s * 18, z: a.z * 1.5, v: 13 };
    if (attack) this.stats[a.team].shots++;
    this.release(a, goal.x, goal.z, goal.v, attack ? 0.6 - r() * 1.8 : 1.4 + r() * 2, attack ? "shot" : "pass", !attack && s * a.x > -30 ? mate : null);
    b.side = b.top = 0;
    a.act = "head";
    if (this.flight) this.flight.off = [];
  }
  tick(dt, m) {
    let old = this.elapsed;
    this.elapsed += dt;
    this.time += dt;
    if (this.mode === "intro") {
      this.scene(old);
      return;
    }
    if (this.mode === "replay") {
      this.playback();
      return;
    }
    if (this.mode === "pens") {
      this.penTick(dt);
      return;
    }
    if (this.mode === "goal") {
      const p = this.star;
      goalTick(this, dt);
      for (let i = 0; i < 22; i++)
        for (let j = i + 1; j < 22; j++) {
          const a = this.all[i], c = this.all[j], d = dist(a, c);
          if (d < 0.62 && d > 0.001) {
            const push = (0.62 - d) * 0.5 / d;
            if (a !== p) { a.x += (a.x - c.x) * push; a.z += (a.z - c.z) * push; }
            if (c !== p) { c.x -= (a.x - c.x) * push; c.z -= (a.z - c.z) * push; }
          }
        }
      if (inNet(this.orb, this.dir[this.winnerGoal], dt) && !this.netHit) {
        this.netHit = { t: this.elapsed, z: this.orb.z, y: this.orb.y };
        this.sfx("net");
      }
      if (this.elapsed > LENGTH) {
        if (this.opts.replay && this.history.length > 7) {
          for (const a of this.all) Object.assign(a, steady);
          this.state("replay");
          this.playback();
        } else this.afterGoal();
      }
      return;
    }
    if (this.mode === "foul") {
      this.foulTick(dt);
      return;
    }
    if (this.mode === "close") {
      this.closing(dt);
      return;
    }
    if (this.mode === "restart" && this.lastBall()) return this.finishPeriod();
    if (this.mode === "restart" && this.fk) {
      this.aim(dt, m);
      return;
    }
    if (this.mode === "restart" && this.kind === "Rimessa laterale") {
      this.gather(dt, m);
      this.throwTick(dt, m);
      return;
    }
    if (this.mode === "restart") {
      if (this.kind === "Rinvio dal fondo") {
        this.gather(dt, m);
        if (m.shoot && !this.last) this.charge = min(1, this.charge + dt * 1.35);
      }
      if (this.elapsed > (this.last ? 0.92 : 1.65)) {
        this.takeOver();
      }
      return;
    }
    if (this.mode !== "play") return;
    this.minutes += dt * this.clockRate();
    if (this.timeUp(dt)) return this.finishPeriod();
    this.stats[this.last].pos += dt;
    let p = this.selected,
      b = this.orb;
    // Avoid flicker while two players are at almost the same distance.
    // A manual tap always picks the actual nearest, without this margin.
    const threat = this.owner || b;
    // A pass that dies before reaching its man is anybody's ball.
    const f = this.flight;
    if (f?.target && !this.owner && (f.target.fall || f.age > 3 || (f.age > 0.4 && b.y < 0.3 && hypot(b.vx, b.vz) < 2.2))) f.target = null;
    if (!this.attacking()) {
      const list = this.ranking(threat), best = list[0].p, gap = (list.find((a) => a.p === p)?.d ?? 99) - list[0].d;
      if (
        this.time > (this.manual || 0) &&
        ((m.press && gap > 1.6) || down(p) || (this.owner ? dist(p, threat) > 9 && gap > 3.5 : gap > 3))
      ) {
        p = this.selected = best;
      }
    }
    this.mates = !!m.mates;
    this.rush = !!m.rush;
    for (let a of this.all) {
      a.facing = null;
      a.shield = false;
      a.kick = max(0, a.kick - 3.4 * dt);
      a.touch = max(0, (a.touch || 0) - dt * 6.2);
      a.cool -= dt;
      this.timers(a, dt);
      if (!a.idx) a.jump *= 1 - 6 * dt;
      if (a.wall && !this.flight) a.wall = false;
      a.dive *= 1 - 6 * dt;
    }
    const goes = !this.owner && this.intercept(p);
    this.assign(p, goes && (!(m.x || m.z) || m.x * (goes.x - p.x) + m.z * (goes.z - p.z) > 0));
    for (let k of [0, 1]) {
      const closest = this.chasers[k][0];
      for (let a of this.teams[k]) {
        if (a.off) continue;
        if (a.slide) {
          this.sliding(a);
          if (this.mode !== "play") return;
        }
        if (a.lunge) {
          this.lunging(a);
          if (this.mode !== "play") return;
        }
        // With the ball in the rival keeper's hands, nobody stands in his way
        // unless the user steers him there.
        if (a === p && a.idx && !m.x && !m.z && !m.press && this.keeping()?.team === 1) this.ai(a, dt, closest);
        else if (a === p) {
          let { x, z } = m;
          const pressing = m.press && !this.attacking() && p.idx !== 0;
          const receiving = !this.held && !this.owner && this.flight?.target === p;
          if (pressing) {
            // Lead a running carrier slightly, but slow down near his feet.
            const lead = min(0.18, dist(p, threat) * 0.026);
            x = threat.x + threat.vx * lead - p.x;
            z = threat.z + threat.vz * lead - p.z;
            if (m.contain && this.owner) {
              // Hold the line between the carrier and the goal without diving in.
              const g = Math.atan2(-52.5 * this.dir[0] - threat.x, -threat.z);
              x += sin(g) * 1.7;
              z += cos(g) * 1.7;
              p.facing = Math.atan2(threat.x - p.x, threat.z - p.z);
            }
          }
          let fast = (m.fast || pressing) && p.energy > 0.03 && !!(x || z);
          // Tired legs lose the last metres per second; so does running with the ball.
          let speed = fast
            ? (p.top + 0.35) * (0.84 + 0.16 * min(1, p.energy * 2.5)) * (p === this.owner ? 0.95 : 1)
            : (m.mid ? 6.9 : 6.05) + (p.player.v - 80) * 0.03;
          if (m.gait != null) speed *= m.gait;
          if (this.held === p) {
            // Inside the area, on his feet, and not for ever.
            const s = this.dir[0], out = s * p.x > -37.2 && x * s > 0, wide = abs(p.z) > 19 && z * p.z > 0;
            speed = p.floor > 0 || p.send ? 0 : min(speed, 3.6);
            if (out) x = 0;
            if (wide) z = 0;
            if (!x && !z) speed = 0;
            if (this.hold > 8 && !p.send) this.pass(p, { x: s, z: 0 }, false, false, { lob: true });
          }
          if (m.jockey) {
            // Side on: slower, but always square to the ball or shielding it.
            speed = min(speed, m.fast ? 5.4 : 3.5);
            if (p === this.owner) {
              const o = nearest(this.teams[1].slice(1), p);
              p.shield = true;
              if (dist(o, p) < 3) p.facing = Math.atan2(p.x - o.x, p.z - o.z);
            } else p.facing = Math.atan2(threat.x - p.x, threat.z - p.z);
          }
          p.energy = clamp(p.energy + dt * (fast ? -0.064 : 0.031), 0, 1);
          if (m.shoot && p === this.owner)
            this.charge = min(1, this.charge + dt * 1.35);
          if (receiving && this.last === 0) {
            // Go and meet the pass before applying the intended dribble direction.
            this.meet(p, dt, p.top);
          } else if (!this.owner && p.idx && !down(p) && this.helped(p, x, z, pressing)) {
            this.meet(p, dt, fast ? speed : p.top);
          } else {
            this.walk(
              p,
              x,
              z,
              pressing ? min(speed, hypot(x, z) * 6) : speed,
              dt,
            );
            if (
              pressing &&
              !m.contain &&
              this.owner?.team === 1 &&
              this.hold > 0.3 &&
              dist(p, b) < 1.35 &&
              this.owner.idx &&
              this.angle(p, this.owner) > -0.4
            )
              this.tackle(p);
          }
        } else {
          a.energy = min(1, a.energy + dt * 0.022);
          this.ai(a, dt, closest);
        }
        if (this.mode !== "play") return;
      }
    }
    this.contacts();
    let [ref, l, h] = this.refs;
    this.walk(
      ref,
      b.x - 6 - ref.x,
      b.z + (b.z > 0 ? -7 : 7) - ref.z,
      min(6, dist(ref, b) * 0.7),
      dt,
    );
    for (let a of [l, h]) {
      let s = a === l ? -1 : 1,
        dx = clamp(b.x, 6 * s * (s > 0 ? 1 : 8), 6 * s * (s > 0 ? 8 : 1)) - a.x;
      const v = clamp(dx * 1.6, -7, 7);
      a.pace = min(0.9, abs(v) * 0.15);
      a.step += cadence(abs(v)) * dt;
      a.x += v * dt;
      a.rot = a.pace > 0.3 ? (Math.sign(dx) * pi) / 2 : s < 0 ? 0 : pi;
    }
    if (!this.history.length || this.time - this.history.at(-1).t >= 0.05)
      this.capture();
    this.physics(dt);
  }
  second() {
    this.minutes = ENDS[this.half - 1];
    this.half++;
    this.dir = this.half % 2 ? [1, -1] : [-1, 1];
    this.stoppage = 0;
    this.added = this.final = null;
    for (const p of this.all) p.energy = min(1, p.energy + (this.half === 2 ? 0.35 : 0.12));
    this.begin();
  }
  startPens() {
    this.pen = [0, 0];
    this.attempts = [0, 0];
    this.penTurn = 0;
    this.resetPen();
  }
  resetPen() {
    this.shot = null;
    this.orb = ball(41.5, 0);
    this.owner = null;
    this.people.forEach((p) => (p.hide = true));
    let k = this.penTurn;
    const takers = this.teams[k].filter((a) => a.idx && !a.off).reverse();
    this.striker = takers[this.attempts[k] % takers.length];
    this.goalie = this.teams[1 - k][0];
    Object.assign(this.striker, base(), { x: 39.35, z: -1.05, rot: 1.28, hide: false });
    Object.assign(this.goalie, base(), { x: 52.1, rot: -pi / 2, hide: false });
    this.state("pens");
  }
  penalty(side) {
    if (this.shot || this.elapsed < 0.25) return;
    let cpu = Math.floor(r() * 3) - 1;
    this.shot = {
      t: -0.72,
      aim: this.penTurn ? cpu : side,
      save: this.penTurn ? side : cpu,
      done: false,
    };
  }
  penTick(dt) {
    let q = this.shot;
    if (!q) return;
    const before = q.t;
    q.t += dt;
    if (q.t < 0) {
      // Curved run-up; the last instants follow the captured backswing.
      const p = this.striker, u = (q.t + 0.72) / 0.72, e = u * u * (1.6 - 0.6 * u);
      p.x = 39.35 + 1.73 * e;
      p.z = -1.05 + 0.6 * e;
      p.rot = 1.28 + (pi / 2 - 1.28) * e;
      p.step += cadence(3) * dt;
      p.windup = q.t;
      return;
    }
    if (before < 0) {
      this.striker.windup = null;
      this.striker.act = "shot";
      this.sfx("shoot");
    }
    let f = min(1, q.t / 0.55),
      g = this.goalie,
      b = this.orb;
    this.striker.kick = max(0, 1 - q.t * 3);
    g.z = q.save * f * 2.12;
    g.dive = -q.save * f * 1.27;
    g.jump = 0.25 * sin(f * pi);
    const oldX = b.x,
      oldZ = b.z;
    b.x = 41.5 + f * 10.35;
    b.y = R + 1.12 * f + 1.48 * f * (1 - f);
    b.z = f * q.aim * 2.68;
    if (f === 1) {
      if (!q.done) {
        q.done = true;
        this.attempts[this.penTurn]++;
        if (q.aim !== q.save) {
          this.pen[this.penTurn]++;
          this.sfx("goal");
        } else this.sfx("pass");
        this.notify("pens");
      }
      b.x += min(1.7, (q.t - 0.55) * 6) * (q.aim === q.save ? -1 : 1);
      b.y = max(R, b.y - (q.t - 0.55) * 2);
    }
    if (dt > 0) {
      b.vx = (b.x - oldX) / dt;
      b.vz = (b.z - oldZ) / dt;
      b.roll = -0.24;
      rotate(b, dt);
    }
    if (f === 1) {
      if (q.t > 1.85) {
        let [a, c] = this.pen,
          [x, y] = this.attempts;
        if (
          (x <= 5 && y <= 5 && (a > c + 5 - y || c > a + 5 - x)) ||
          (x === y && x >= 5 && a !== c)
        )
          this.close("end");
        else {
          this.penTurn = 1 - this.penTurn;
          this.resetPen();
        }
      }
    }
  }
}
