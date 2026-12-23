// What players do after a goal and after the final whistle. Actions named in
// p.show are captured clips, p.mood is a gesture of the arms (see anim.js).
const { sin, cos, min, max, hypot, abs, PI: pi, atan2 } = Math;
const clamp = (v, a, b) => max(a, min(b, v));
export const STYLES = ["slide", "plane", "cartwheel", "flip", "spin", "dance", "chicken", "ear", "shush", "heart", "sky", "badge"];
// Seconds and metres covered by the captured clips.
const CLIPS = { cartwheel: [2.43, 2.88], spring: [1.07, 4.56], backflip: [1.27, -0.8], jump: [1.57, 0], dance: [4.13, 0], chicken: [2.27, 0] };
export const LENGTH = 6.4;
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
// Everybody has a favourite, used more often than not.
export function choose(p, last, random) {
  const own = STYLES[hash(p.player.name) % STYLES.length];
  let s = random() < 0.55 && own !== last ? own : STYLES[Math.floor(random() * STYLES.length)];
  if (s === last) s = STYLES[(STYLES.indexOf(s) + 5) % STYLES.length];
  return s === "flip" && p.scale > 1.03 ? "slide" : s;
}
export function begin(g, p, random) {
  const s = g.dir[p.team], side = Math.sign(p.z || 1), room = 29 - abs(p.z);
  // Towards the flag, or along the line for whoever is already there.
  const x = s * (room < 7 ? 34 : 44), z = side * 28.5;
  g.joy = { style: choose(p, g.lastJoy, random), x, z, face: atan2(x - p.x, z - p.z), side, act: 0, at: 0, turn: 0 };
  g.lastJoy = g.joy.style;
}
const start = (p, name, mirror = false, loop = false) => (p.show = { name, t: 0, mirror, loop });
// Moves along the way he faces while a clip plays; true when it is over.
function stunt(p, dt) {
  const [long, far] = CLIPS[p.show.name], v = far / long;
  p.show.t += dt;
  p.vx = p.vz = 0;
  p.x = clamp(p.x + sin(p.rot) * v * dt, -51, 51);
  p.z = clamp(p.z + cos(p.rot) * v * dt, -33, 33);
  if (p.show.t < long) return false;
  p.show = null;
  return true;
}
const look = (p, a, dt) => {
  const d = a - p.rot;
  p.rot += atan2(sin(d), cos(d)) * min(1, dt * 7);
};
function scorer(g, p, dt) {
  const j = g.joy, e = g.elapsed, out = j.side > 0 ? 0 : pi, go = (v) => g.walk(p, j.x - p.x, j.z - p.z, min(v, hypot(j.x - p.x, j.z - p.z) * 2), dt);
  const stop = () => g.walk(p, 0, 0, 0, dt), next = () => ((j.act += 1), (j.at = e));
  const since = e - j.at, far = hypot(j.x - p.x, j.z - p.z);
  if (j.act === 0) {
    // First a few strides of pure joy.
    go({ slide: 7.6, flip: 6.4, plane: 6.2 }[j.style] || 5.8);
    p.mood = j.style === "plane" ? "plane" : { ear: "point", shush: "point", sky: "arms", badge: "badge", slide: "wide" }[j.style] || "pump";
    if (e > ({ slide: 1.25, plane: 3, flip: 0.9, cartwheel: 0.9 }[j.style] || 1.45) || far < 1.5) next();
    return;
  }
  if (j.style === "slide") {
    p.mood = since < 2.7 ? "wide" : "fists";
    p.knee = since < 3.1 ? 1 : 0;
    const v = hypot(p.vx, p.vz), n = max(0, v - (since < 0.15 ? 0 : 4.6 * dt));
    if (v > 0.01) {
      p.vx *= n / v;
      p.vz *= n / v;
    }
    p.x = clamp(p.x + p.vx * dt, -51.5, 51.5);
    p.z = clamp(p.z + p.vz * dt, -33.4, 33.4);
  } else if (j.style === "plane") {
    stop();
    look(p, out, dt);
    p.mood = "wide";
  } else if (j.style === "cartwheel" || j.style === "flip") {
    const list = j.style === "flip" ? ["spring", "backflip"] : ["cartwheel"];
    if (j.act <= list.length) {
      if (!p.show) start(p, list[j.act - 1]);
      p.mood = null;
      if (stunt(p, dt)) next();
    } else {
      stop();
      look(p, out, dt);
      p.mood = j.style === "flip" ? "arms" : "fists";
    }
  } else if (j.style === "spin") {
    // Up, half a turn in the air, and a landing with the arms flung down.
    if (j.act === 1) {
      stop();
      look(p, out + pi, dt);
      p.mood = null;
      if (since > 0.45) next();
    } else if (j.act === 2) {
      if (!p.show) start(p, "jump");
      const u = clamp((p.show.t - 0.5) / 0.5, 0, 1);
      p.rot = out + pi + pi * u * u * (3 - 2 * u);
      if (p.show.t > 1.02) p.mood = "wide";
      if (stunt(p, dt)) next();
    } else {
      stop();
      p.mood = "wide";
    }
  } else if (j.style === "dance" || j.style === "chicken") {
    stop();
    p.mood = null;
    look(p, out, dt);
    if (since > 0.35) {
      if (!p.show) start(p, j.style);
      stunt(p, dt);
    }
  } else {
    // A slow walk along the stand, for everybody to see.
    if (since < 2.6) g.walk(p, g.dir[p.team] * 0.2, j.side, 1.1, dt);
    else stop();
    look(p, out, dt);
    p.mood = j.style;
  }
}
export function goalTick(g, dt) {
  const p = g.star, e = g.elapsed, j = g.joy, dance = j.style === "dance" || j.style === "chicken";
  scorer(g, p, dt);
  const mates = g.teams[p.team].filter((a) => a.idx && a !== p && !a.off).sort((a, b) => (a.joy ??= hypot(a.x - p.x, a.z - p.z)) - (b.joy ??= hypot(b.x - p.x, b.z - p.z)));
  // Nobody gets in the way of a somersault or a dance.
  const clear = p.show && !dance ? 3 : p.knee ? 1.5 : dance ? 1.7 : j.act === 0 ? 1.2 : 0.95;
  mates.forEach((a, n) => {
    const d = hypot(p.x - a.x, p.z - a.z), late = 0.12 + ((a.idx * 5) % 7) * 0.09;
    if (dance && n < 3 && j.act > 0) {
      // The first to arrive line up next to him and join in.
      const x = p.x + [1.35, -1.35, 2.7][n], u = x - a.x, v = p.z - a.z, l = hypot(u, v);
      if (l > 0.35) {
        g.walk(a, u, v, min(6.4, l * 3), dt);
        a.mood = null;
        a.show = null;
      } else {
        g.walk(a, 0, 0, 0, dt);
        look(a, p.rot, dt);
        a.show = p.show ? { ...p.show } : null;
      }
      return;
    }
    const ring = n < 6 ? clear : clear + 1.1 + (n % 3) * 0.5, there = d < ring + 0.45;
    g.walk(a, p.x - a.x, p.z - a.z, e < late ? 0 : min(7.5, max(0, d - ring) * 3), dt);
    if (there) {
      look(a, atan2(p.x - a.x, p.z - a.z), dt);
      a.mood = n < 6 && !p.show && !p.knee ? "hug" : ["clap", "fists", "arms"][a.idx % 3];
      // Jump up and down together.
      if (j.act > 0 && a.jump <= 0 && (g.time * 2.3 + (n % 2) * 0.12) % 1 < dt * 2.4) {
        a.jump = 0.001;
        a.vy = 1.9;
      }
    } else a.mood = e < late ? null : ["arms", "point", "fists", "pump"][a.idx % 4];
  });
  for (const a of g.all) {
    if (a === p || a.off || (a.team === p.team && a.idx)) continue;
    const late = 0.15 + ((a.idx * 7) % 5) * 0.12;
    if (a.team === p.team) {
      // The other keeper has the pitch to himself.
      const s = g.dir[a.team];
      if (e < 2.6) g.walk(a, s, 0.1, e < late ? 0 : 5.2, dt);
      else g.walk(a, 0, 0, 0, dt);
      a.mood = e < late ? null : e < 2.6 ? "arms" : "sky";
      a.knee = e > 2.9 && e < 5 ? 1 : 0;
      continue;
    }
    beaten(g, a, e - late, dt);
  }
  g.all.forEach((a) => g.timers(a, dt));
}
// Six ways of taking it badly.
export function beaten(g, a, e, dt) {
  const way = a.idx ? (a.idx * 5 + 1) % 6 : 6;
  a.sad = clamp(e * 1.4, 0, 1);
  if (way === 0 || way === 6) {
    a.knee = e > 0.45 && e < (way ? 3.4 : 4.2) ? 1 : 0;
    a.mood = e < 0.4 ? null : e < 3 ? (way ? "knees" : "face") : "hips";
    g.walk(a, 0, 0, 0, dt);
    return;
  }
  a.mood = e < 0.3 ? null : [0, "head", "hips", "face", "wide", "hips"][way];
  if (way === 4 && e > 1.4) a.mood = "head";
  // Then the long walk back.
  if (e > 1.6 && way !== 2) {
    if (e > 2.4) a.mood = way === 5 ? "hips" : null;
    g.walk(a, -g.dir[a.team] * 0.8 - a.x * 0.02, -a.z * 0.05, 1.05 + way * 0.06, dt);
  } else g.walk(a, 0, 0, 0, dt);
}
// After the final whistle.
export function overTick(g, a, e, dt) {
  if (e < 0.4) return;
  if (a.team === g.winner) {
    a.mood = a === g.star ? "arms" : ["arms", "fists", "hug", "clap", "pump"][a.idx % 5];
    if (a.idx % 2 && hypot(a.vx, a.vz) < 1 && a.jump <= 0 && (g.time * 2.2 + a.idx * 0.13) % 1 < dt * 2.3) {
      a.jump = 0.001;
      a.vy = 2;
    }
  } else {
    a.sad = min(1, a.sad + dt * 1.6);
    const way = a.idx % 4;
    a.mood = ["face", "head", "hips", null][way];
    a.knee = way === 0 && e > 0.8 ? 1 : 0;
  }
}
