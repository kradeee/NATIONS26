import { throwing } from "./motion.js";
// Turns the simulated state of a player into a pose. Captured clips supply the
// motion; inverse kinematics adapts feet and hands to pitch, ball and goal.
// Body space: x to the player's left, y up, z forward.
const { sin, cos, min, max, abs, sqrt, hypot, PI: pi, sign, exp, atan2, floor } = Math;
const clamp = (v, a, b) => max(a, min(b, v));
const ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  len = (a) => hypot(a[0], a[1], a[2]),
  lerp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)],
  unit = (a) => {
    const l = len(a) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
const mul = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];
const turn = (q, v) => {
  const [x, y, z, w] = q, a = 2 * (y * v[2] - z * v[1]), b = 2 * (z * v[0] - x * v[2]), c = 2 * (x * v[1] - y * v[0]);
  return [v[0] + w * a + y * c - z * b, v[1] + w * b + z * a - x * c, v[2] + w * c + x * b - y * a];
};
const spin = (x, y, z, a) => {
  const s = sin(a / 2);
  return [x * s, y * s, z * s, cos(a / 2)];
};
const arc = (a, b) => {
  a = unit(a);
  b = unit(b);
  const q = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], 1 + dot(a, b)];
  const l = hypot(...q);
  return l < 1e-6 ? [1, 0, 0, 0] : q.map((v) => v / l);
};
const slerp = (a, b, t) => {
  const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -t : t, u = 1 - t;
  const x = a[0] * u + b[0] * s, y = a[1] * u + b[1] * s, z = a[2] * u + b[2] * s, w = a[3] * u + b[3] * s, l = sqrt(x * x + y * y + z * z + w * w);
  return [x / l, y / l, z / l, w / l];
};
// Where the hands go for each gesture: [left, right] as [x, y, z], then elbow poles.
const gesture = (name, t, seed) => {
  const s = sin(t * 7 + seed * 9), pair = (x, y, z, ...e) => [[x, y, z], [-x, y, z], e, [-e[0], e[1], e[2]]];
  if (name === "plane") return [[0.74, 1.4 + 0.2 * sin(t * 2.1), 0.02], [-0.74, 1.4 - 0.2 * sin(t * 2.1), 0.02], [0, -0.3, -1], [0, -0.3, -1]];
  if (name === "wide") return pair(0.64, 1.3 + 0.04 * s, 0.24, 0.3, -0.7, -0.6);
  if (name === "sky") return pair(0.24, 2.02, 0.16, 1, 0, 0.1);
  if (name === "ear") return [[0.6, 1.16, 0.12], [-0.13, 1.66, 0.08], [0.6, -0.4, -0.8], [-1, 0.1, 0.1]];
  if (name === "shush") return [[0.34, 1.02, 0.1], [-0.015, 1.57, 0.23], [0.8, 0, -0.8], [-0.8, -0.7, 0.2]];
  if (name === "heart") return pair(0.055, 1.4, 0.36, 1, -0.15, 0.1);
  if (name === "badge") return [[0.1, 1.33, 0.19 + 0.05 * max(0, s)], [-0.52, 1.5, 0.3], [0.8, -0.6, 0.1], [-0.4, -0.8, -0.2]];
  if (name === "clap") return pair(0.05 + 0.11 * abs(s), 1.3, 0.36, 1, -0.5, 0);
  if (name === "head") return pair(0.09, 1.77, 0.0, 1, 0.35, 0.3);
  if (name === "face") return pair(0.055, 1.62, 0.17, 0.8, -0.6, 0.3);
  if (name === "hips") return pair(0.215, 1.05, 0.03, 1, 0, -0.45);
  if (name === "hug") return pair(0.3, 1.4, 0.42, 0.9, -0.2, 0);
  if (name === "arms") return pair(0.33, 1.95 + 0.06 * s, 0.1, 1, 0, -0.1);
  if (name === "pump") return [[0.3, 1.12, 0.28], [-0.27, 1.42 + 0.2 * max(0, s), 0.34], [0.9, -0.3, -0.5], [-0.6, -0.9, 0]];
  if (name === "point") return [[0.3, 1.08, 0.12], [-0.3, 1.5, 0.62], [0.9, 0, -0.6], [-0.3, -0.9, 0]];
  if (name === "fists") return pair(0.3, 1.36 + 0.09 * s, 0.34, 0.7, -0.8, -0.2);
  if (name === "knees") return pair(0.17, 0.62, 0.32, 0.8, 0, -0.4);
  return null;
};
const quatLog = (q) => {
  const s = q[3] < 0 ? -1 : 1, l = hypot(q[0], q[1], q[2]), a = 2 * atan2(l, q[3] * s) * s;
  return l < 1e-7 ? [0, 0, 0] : [(q[0] * a) / l, (q[1] * a) / l, (q[2] * a) / l];
};
const quatExp = (v) => {
  const a = len(v);
  return a < 1e-7 ? [0, 0, 0, 1] : spin(v[0] / a, v[1] / a, v[2] / a, a);
};
export const newState = () => ({ q: null, gw: 0, gn: null, gp: null, show: 0, knee: 0, halt: 0, send: 0, v: [0, 0], a: [0, 0], kick: null, last: null, dive: null, was: 0, ready: 0, gaze: [0, 0], cheer: 0, sad: 0, tall: 0, bored: 0, wall: 0, nod: 0, grip: 0, throw: 0, foot: 0, duel: 0 });
export class Rig {
  constructor({ clips, skeleton }) {
    this.clips = clips;
    this.names = skeleton.bones;
    this.parent = skeleton.parent;
    this.rest = skeleton.joints;
    this.n = this.names.length;
    this.id = Object.fromEntries(this.names.map((b, i) => [b, i]));
    this.swap = this.names.map((b) => (/[LR]$/.test(b) ? this.id[b.slice(0, -1) + (b.endsWith("L") ? "R" : "L")] : this.id[b]));
    this.off = this.rest.map((j, i) => (i ? sub(j, this.rest[this.parent[i]]) : j));
    this.palm = { L: sub(skeleton.hand.L, this.rest[this.id.handL]), R: sub(skeleton.hand.R, this.rest[this.id.handR]) };
    // Soft joints: arms and trunk follow the motion with some weight of their own.
    this.soft = [["spine", 9], ["chest", 7.5], ["neck", 8], ["clavL", 8], ["clavR", 8], ["armL", 5.6], ["armR", 5.6], ["foreL", 5], ["foreR", 5], ["handL", 4.6], ["handR", 4.6]].map(([b, f]) => [this.id[b], f * 2 * pi]);
    this.axis = { L: unit(this.off[this.id.handL]), R: unit(this.off[this.id.handR]) };
    this.sole = this.rest[this.id.footL][1] - skeleton.sole;
  }
  // Sample a clip at u in [0,1) for loops, or in seconds for one-shot motion.
  sample(name, u, mirror = false, once = false) {
    const c = this.clips[name];
    let f = once ? clamp((u / c.dur) * c.n, 0, c.n - 1.001) : (u - floor(u)) * c.n;
    const i = floor(f), j = once ? i + 1 : (i + 1) % c.n, t = f - i, q = [];
    const k = this.n * 4;
    for (let b = 0; b < this.n; b++) {
      const m = (mirror ? this.swap[b] : b) * 4, x = i * k + m, y = j * k + m;
      const v = slerp([c.q[x], c.q[x + 1], c.q[x + 2], c.q[x + 3]], [c.q[y], c.q[y + 1], c.q[y + 2], c.q[y + 3]], t);
      q.push(mirror ? [v[0], -v[1], -v[2], v[3]] : v);
    }
    const p = [0, 1, 2].map((a) => mix(c.p[i * 3 + a], c.p[j * 3 + a], t));
    if (mirror) p[0] = -p[0];
    return { q, p };
  }
  blend(a, b, t) {
    if (t <= 0) return a;
    if (t >= 1) return b;
    return { q: a.q.map((v, i) => slerp(v, b.q[i], t)), p: lerp(a.p, b.p, t) };
  }
  gait(v, phase) {
    const g = [["walk", 1.83], ["jog", 2.96], ["run", 3.76], ["sprint", 8.6]];
    let i = 0;
    while (i < 2 && v > g[i + 1][1]) i++;
    return this.blend(this.sample(g[i][0], phase), this.sample(g[i + 1][0], phase), clamp((v - g[i][1]) / (g[i + 1][1] - g[i][1]), 0, 1));
  }
  // Chase the target pose with lightly damped springs, joint by joint.
  loosen(st, q, dt) {
    if (!st.q || dt <= 0 || dt > 0.12) {
      if (!st.q || dt > 0.12) st.q = this.soft.map(([b]) => ({ q: q[b], w: [0, 0, 0] }));
      else this.soft.forEach(([b], i) => (q[b] = st.q[i].q));
      return;
    }
    const n = max(1, Math.ceil(dt / 0.009)), h = dt / n;
    this.soft.forEach(([b, f], i) => {
      const s = st.q[i], from = s.goal || q[b];
      for (let k = 1; k <= n; k++) {
        const aim = n > 1 ? slerp(from, q[b], k / n) : q[b], e = quatLog(mul(aim, [-s.q[0], -s.q[1], -s.q[2], s.q[3]]));
        for (let c = 0; c < 3; c++) s.w[c] += (f * f * e[c] - 2 * 0.62 * f * s.w[c]) * h;
        s.q = mul(quatExp([s.w[0] * h, s.w[1] * h, s.w[2] * h]), s.q);
        const l = hypot(...s.q);
        s.q = s.q.map((v) => v / l);
      }
      s.goal = q[b];
      q[b] = s.q;
    });
  }
  // Two-segment limb. The middle joint bends towards the pole.
  limb(R, P, a, b, c, goal, pole) {
    const A = P[a], l1 = len(this.off[b]), l2 = len(this.off[c]);
    let d = sub(goal, A), D = len(d);
    const reach = (l1 + l2) * 0.998;
    if (D > reach) {
      goal = add(A, d, reach / D);
      d = sub(goal, A);
      D = reach;
    }
    D = max(D, abs(l1 - l2) + 0.02);
    const n = unit(d), x = (l1 * l1 - l2 * l2 + D * D) / (2 * D);
    let side = add(pole, n, -dot(pole, n));
    side = len(side) < 1e-4 ? [0, 0, 1] : unit(side);
    const mid = add(add(A, n, x), side, sqrt(max(0, l1 * l1 - x * x)));
    R[a] = mul(arc(sub(P[b], A), sub(mid, A)), R[a]);
    R[b] = mul(arc(sub(P[c], P[b]), sub(goal, mid)), R[b]);
    P[b] = mid;
    P[c] = goal;
  }
  pose(st, p, c) {
    const { id } = this, { t, dt, ball } = c, owner = c.owner === p, scale = p.scale || 1, keeper = p.idx === 0;
    const sr = sin(p.rot), cr = cos(p.rot);
    // --- speed and acceleration come from the displayed path, so scripted
    // scenes and slow-motion replays move exactly like live play.
    if (st.last && dt > 0) {
      let vx = (p.x - st.last[0]) / dt, vz = (p.z - st.last[1]) / dt;
      if (hypot(vx, vz) > 16) {
        vx = vz = 0;
        Object.assign(st, newState());
      }
      const k = 1 - exp(-dt * 14), old = [...st.v];
      st.v = [mix(st.v[0], vx, k), mix(st.v[1], vz, k)];
      const h = 1 - exp(-dt * 7);
      st.a = st.a.map((a, i) => mix(a, clamp((st.v[i] - old[i]) / dt, -14, 14), h));
    }
    st.last = [p.x, p.z];
    const fwd = (st.v[0] * sr + st.v[1] * cr) / scale, lat = (st.v[0] * cr - st.v[1] * sr) / scale, v = hypot(fwd, lat);
    const af = st.a[0] * sr + st.a[1] * cr, al = st.a[0] * cr - st.a[1] * sr;
    const bx = ball.x - p.x, bz = ball.z - p.z;
    const near = [(bx * cr - bz * sr) / scale, ball.y / scale, (bx * sr + bz * cr) / scale], gap = hypot(bx, bz);
    const phase = ((p.step || 0) + pi / 2) / (2 * pi), seed = ((p.idx || 0) * 0.37 + (p.team || 0) * 0.61) % 1;
    const chase = (k, name, goal) => (st[name] = mix(st[name], goal, dt > 0 ? 1 - exp(-dt * k) : 1));
    // --- base motion
    const alert = p.ref ? 0 : p.holding ? chase(5, "ready", 0) : chase(4, "ready", c.live ? (keeper ? ease(34, 16, gap) : 0.75 * ease(15, 6, gap)) : 0);
    const bored = chase(1.5, "bored", !p.ref && (p.idx || 0) % 3 === 2 && (gap > 26 || p.sad > 0.5) ? 1 : 0);
    let pose = this.blend(this.blend(this.sample("idle", t / 3.1 + seed, p.idx % 2 === 1), this.sample("rest", t / 4 + seed), bored), this.sample("wait", t / 4 + seed, p.idx % 3 === 1), alert);
    const moving = ease(0.22, 1.15, v);
    if (moving > 0) {
      let go = this.gait(max(abs(fwd), v * 0.55), phase);
      const shuffle = ease(0.55, 0.85, abs(lat) / (v || 1)) * (keeper || p.facing != null ? 1 : 0);
      if (shuffle) go = this.blend(go, this.sample("slide", phase, lat < 0), shuffle);
      pose = this.blend(pose, go, moving);
    }
    // --- strikes start at the instant of contact and follow through
    const kick = p.kick || 0;
    if (p.act === "head" && kick > 0.8 && kick > st.was + 0.2) st.nod = 0.001;
    else if (p.act === "throw" && kick > 0.8 && kick > st.was + 0.2) st.throw = 0.001;
    else if (kick > 0.8 && kick > st.was + 0.2 && !st.dive) {
      const type = p.act || "pass", left = near[0] > 0.1 || (near[0] > -0.03 && seed > 0.82);
      st.kick = { t: 0, type, left, clip: type === "shot" ? (seed > 0.5 ? "shot" : "volley") : "pass" };
    }
    st.was = kick;
    let strike = 0;
    if (p.windup != null) {
      const k = this.clips.shot;
      pose = this.blend(pose, this.sample("shot", clamp(k.at + p.windup, 0, k.at), false, true), ease(-0.4, -0.28, p.windup));
      st.kick = { t: 0, type: "shot", left: false, clip: "shot" };
    } else if (st.kick) {
      const k = st.kick, long = k.type === "shot" ? 0.62 : k.type === "pass" ? 0.42 : 0.36, clip = this.clips[k.clip];
      k.t += dt;
      strike = ease(-0.05, 0.03, k.t) * ease(long, long * 0.45, k.t) * (k.type === "shot" ? 1 : k.type === "pass" ? 0.86 : 0.7);
      pose = this.blend(pose, this.sample(k.clip, clip.at + 0.03 + k.t, k.left, true), strike);
      if (k.t > long) st.kick = null;
    }
    // --- hard braking: sit back on the heels
    if (!st.halt && moving > 0.4 && v > 2.4 && af < -7.5 && !keeper && !p.lunge && !p.slide && !p.fall) st.halt = 0.001;
    if (st.halt) {
      st.halt += dt;
      const w = ease(0, 0.12, st.halt) * ease(0.75, 0.4, st.halt) * 0.6 * (1 - strike);
      pose = this.blend(pose, this.sample("stop", 0.12 + st.halt * 0.8, seed > 0.5, true), w);
      if (st.halt > 0.75) st.halt = 0;
    }
    // Beaten players trudge.
    if ((p.sad || 0) > 0.5 && v < 2.2) pose = this.blend(pose, this.sample("mope", phase), 0.75 * moving);
    // --- a captured action: somersaults, dances, jumps
    const act = p.show && this.clips[p.show.name] ? p.show : null;
    st.show = 0;
    if (act) {
      const long = this.clips[act.name].dur, end = act.loop ? 1e9 : long;
      st.show = ease(0, 0.14, act.t) * ease(end, end - 0.22, act.t);
      pose = this.blend(pose, act.loop ? this.sample(act.name, act.t / long, act.mirror) : this.sample(act.name, act.t, act.mirror, true), st.show);
    }
    const stunt = act ? st.show : 0;
    // --- everybody carries his arms in his own way
    pose = { q: [...pose.q], p: pose.p };
    const own = (n) => ((seed * (13 + n * 7.3) + (p.number || 0) * 0.137 * n) % 1) * 2 - 1, free = 1 - stunt;
    for (const [s, k] of [["L", 1], ["R", -1]]) {
      const arm = id["arm" + s], fore = id["fore" + s], hand = id["hand" + s], roll = (0.7 - 0.38 * moving) * free * (1 - strike * 0.5);
      // Elbows closer to the ribs, thumbs forward instead of palms.
      pose.q[arm] = mul(spin(0, 0, 1, -k * (0.10 + 0.05 * own(1)) * free * (1 - 0.6 * alert)), pose.q[arm]);
      pose.q[arm] = mul(pose.q[arm], spin(1, 0, 0, 0.07 * own(2) * moving * free));
      pose.q[fore] = mul(pose.q[fore], spin(...this.axis[s], k * roll * 0.45));
      pose.q[hand] = mul(pose.q[hand], spin(...this.axis[s], k * roll * 0.55));
      pose.q[fore] = mul(spin(1, 0, 0, -(0.1 * (1 - moving) + 0.13 * own(3) * moving + 0.07 * moving) * free), pose.q[fore]);
    }
    this.loosen(st, pose.q, dt);
    // --- upper body
    const extra = {}, q0 = [0, 0, 0, 1];
    let facing = atan2(near[0], near[2]);
    if (abs(facing) > 2.3) facing = sign(facing) * max(0, 4.6 - 2 * abs(facing)) * 0.5;
    const sad = chase(3, "sad", p.sad || 0), cheer = chase(8, "cheer", p.cheer || 0);
    const look = c.gaze === false || p.mood ? 0 : (1 - stunt) * (1 - cheer) * (1 - sad) * (1 - 0.6 * strike);
    const pitch = clamp(atan2(1.6 - near[1], max(0.6, gap)), -0.5, 0.62) * (gap < 9 ? 1 : 0.3);
    const g = 1 - exp(-dt * 7);
    st.gaze = [mix(st.gaze[0], clamp(facing, -1.25, 1.25) * look, g), mix(st.gaze[1], (pitch * 0.62 - 0.1) * look + sad * 0.55 - cheer * 0.16, g)];
    const tired = 1 - (p.energy ?? 1), breath = sin(t * (2.3 + 2.6 * tired) + seed * 9) * (1 + 1.8 * tired);
    const run = ease(3, 8, v) * (1 - stunt), send = p.send, su = send ? send.t / send.T : 0, spinUp = send?.kind === "throw" ? -0.55 * ease(0, 0.5, su) + 1.0 * ease(0.55, 1, su) : 0;
    const stoop = send?.kind === "roll" ? 0.62 * ease(0.1, 0.7, su) : 0;
    extra[id.chest] = mul(spin(0, 1, 0, st.gaze[0] * 0.16 + (p.turn || 0) * 0.1 + spinUp), spin(1, 0, 0, stoop + (0.035 + 0.05 * own(4)) * run + 0.012 * breath + 0.1 * alert * (1 - moving) + 0.05 * sad));
    extra[id.neck] = spin(0, 1, 0, st.gaze[0] * 0.3);
    // The head keeps its own attitude: runners hold it level while the trunk works.
    let headGoal = mul(spin(0, 1, 0, st.gaze[0] * 0.82), spin(1, 0, 0, st.gaze[1]));
    if (st.nod) {
      // Arch back, then snap the trunk and the forehead through the ball.
      st.nod += dt;
      const n = st.nod, bend = -0.32 * ease(0, 0.05, n) * ease(0.12, 0.06, n) + 0.55 * ease(0.06, 0.14, n) * ease(0.6, 0.25, n);
      extra[id.chest] = mul(extra[id.chest], spin(1, 0, 0, bend));
      headGoal = mul(headGoal, spin(1, 0, 0, bend));
      if (n > 0.6) st.nod = 0;
    }
    // Throw-in: bend back with the ball behind the head, then whip forward.
    const held = p.hands;
    if (st.throw && (st.throw += dt) > 0.4) st.throw = 0;
    if (held != null || st.throw) {
      const u = held ?? 1, bend = -0.42 * ease(0.05, 0.55, u) + 0.72 * ease(0.62, 1, u);
      extra[id.chest] = mul(extra[id.chest], spin(1, 0, 0, bend * (st.throw ? ease(0.4, 0.1, st.throw) : 1)));
    }
    // --- forward kinematics
    const R = [], P = [], root = [...pose.p];
    const dribble = owner ? 1 : 0;
    const low = keeper ? 0.055 * alert * (1 - moving) : 0.02 * alert + 0.022 * dribble * moving;
    const kneel = st.dive ? 0 : ease(1.5, 5, hypot(af, al)) * 0.045 * moving;
    const drop = low + kneel - 0.024 * (1 - moving) * (1 - alert) * (1 - strike);
    root[1] -= drop + (stoop ? 0.26 * ease(0.1, 0.7, su) : 0);
    const fk = (from = 0) => {
      for (let i = from; i < this.n; i++) {
        const u = this.parent[i];
        R[i] = u < 0 ? pose.q[i] : mul(R[u], pose.q[i]);
        P[i] = u < 0 ? root : add(P[u], turn(R[u], this.off[i]));
        if (extra[i]) R[i] = mul(extra[i], R[i]);
        if (i === id.head) R[i] = slerp(R[i], headGoal, 0.72 * (1 - stunt));
      }
    };
    fk();
    // --- legs
    const reach = [0, 0];
    if (p.touch > 0 || (owner && p.touchDelay < 0.13 && v > 1.2)) {
      const next = abs(near[0]) > 0.19 ? sign(near[0]) : sin(p.step) < 0 ? 1 : -1;
      const f = p.touch > 0 ? p.touchFoot : next;
      reach[f > 0 ? 0 : 1] = p.touch > 0 ? ease(0, 0.8, p.touch) : ease(0.13, 0.01, p.touchDelay);
    }
    for (const [k, s] of [[0, "L"], [1, "R"]]) {
      const a = id["thigh" + s], b = id["shin" + s], f = id["foot" + s], toe = id["toe" + s];
      let goal = [P[f][0], P[f][1], P[f][2]];
      goal[1] += drop;
      if (reach[k] && !st.dive && !strike) {
        // Meet the ball with the instep, never further than a natural reach.
        const want = [near[0] * 0.85, 0.12, near[2] - 0.2], d = sub(want, goal), l = len(d);
        goal = add(goal, d, reach[k] * 0.85 * min(1, 0.42 / (l || 1)));
      }
      // The lowest point of the boot decides whether it has to come up.
      // Bend the boot at the ball of the foot when the heel lifts off.
      const down = -turn(R[f], [0, 0, 1])[1], flex = max(0, down) * ease(0.32, 0.1, goal[1]) * 0.75;
      R[toe] = flex > 0.02 ? mul(R[f], spin(1, 0, 0, -flex)) : R[f];
      const heel = turn(R[f], [0, -this.sole, -0.06])[1], ball0 = add(sub(P[toe], P[f]), turn(R[toe], [0, -0.045, 0.03]))[1];
      const under = goal[1] + min(heel, ball0);
      if (under < 0) goal[1] -= under;
      const pole = add(sub(P[b], P[a]), [0, 0, 0.12]);
      this.limb(R, P, a, b, f, goal, pole);
      P[toe] = add(P[f], turn(R[f], this.off[toe]));
    }
    // --- arms with a job to do
    const hand = (s, goal, w, pole) => {
      if (w <= 0.001) return;
      const k = s > 0 ? "L" : "R", a = id["arm" + k], b = id["fore" + k], h = id["hand" + k];
      const elbow = lerp(unit(sub(P[b], lerp(P[a], P[h], 0.5))), pole, w);
      const rel = mul([-R[b][0], -R[b][1], -R[b][2], R[b][3]], R[h]);
      this.limb(R, P, a, b, h, lerp(P[h], goal, w), elbow);
      R[h] = mul(R[b], rel);
    };
    const settle = (1 - ease(0.05, 0.35, cheer)) * (1 - strike);
    const wall = chase(9, "wall", p.wall ? 1 : 0), air = !keeper && p.jump > 0.02 ? ease(0, 0.18, p.jump) : 0;
    if (wall > 0.01) for (const s of [1, -1]) hand(s, [s * 0.055, 0.88, 0.25], wall, [s, 0.1, 0.05]);
    if (air && !p.wall) for (const s of [1, -1]) hand(s, [s * 0.52, 1.36, 0.1], air * 0.85, [s, -0.2, -0.5]);
    if (p.stumble > 0) for (const s of [1, -1]) hand(s, [s * 0.62, 1.28, 0.12 - s * 0.1], ease(0, 0.25, p.stumble) * 0.8, [s * 0.3, -0.3, -1]);
    if (held != null || st.throw) {
      const [y, f] = throwing(held ?? 1), w = st.throw ? ease(0.4, 0.08, st.throw) : 1;
      for (const s of [1, -1]) hand(s, [s * 0.125, y - 0.02, f - 0.05], w, [s * 0.7, -0.4, held > 0.3 ? 0.5 : -0.5]);
    }
    const duel = chase(12, "duel", p.duel || 0);
    if (abs(duel) > 0.05 && !p.lunge) {
      // Feel for the rival with one arm, balance with the other.
      const s = sign(duel), w = min(1, abs(duel) * 1.3) * moving;
      hand(s, [s * 0.5, 1.12, 0.06], w * 0.75, [s * 0.5, 0.2, -1]);
      hand(-s, [-s * 0.55, 1.22, 0.05], w * 0.45, [-s, -0.2, -0.6]);
    }
    if (p.holding && !st.dive) {
      const w = chase(14, "grip", 1), cx = P[id.chest][0], cz = P[id.chest][2], cy = P[id.chest][1] - 0.04;
      if (send?.kind === "throw") {
        // One hand takes the ball back past the ear, the other points the way.
        const back = ease(0.05, 0.5, su), out = ease(0.55, 1, su);
        const at = lerp(lerp([-0.16 + cx, 1.28, 0.34 + cz], [-0.5, 1.62, -0.3], back), [-0.2, 1.86, 0.46], out);
        hand(-1, at, w, [-0.8, -0.2 + 0.5 * back, -0.6]);
        hand(1, lerp([0.12 + cx, 1.2, 0.34 + cz], lerp([0.3, 1.5, 0.56], [0.36, 1.1, 0.05], out), back), w, [0.8, -0.5, 0]);
      } else if (send?.kind === "roll") {
        const back = ease(0.05, 0.5, su), out = ease(0.52, 1, su), y = P[id.hips][1];
        hand(-1, lerp(lerp([-0.14 + cx, 1.2, 0.34 + cz], [-0.34, y - 0.02, -0.42], back), [-0.2, 0.24, 0.62], out), w, [-0.5, 0, -1]);
        hand(1, lerp([0.12 + cx, 1.18, 0.34 + cz], [0.4, y + 0.1, 0.1], back), w, [1, 0, -0.3]);
      } else if (send?.kind === "punt") {
        const give = ease(0.1, 0.45, su), gone = ease(0.5, 0.9, su);
        for (const s of [1, -1]) hand(s, lerp(lerp([s * 0.12 + cx, 1.16, 0.36 + cz], [s * 0.125, 1.02, 0.52], give), [s * 0.6, 1.22, -0.05 * s], gone), w * (1 - 0.3 * gone), [s, -0.5, -0.4]);
      } else {
        // Hugged: one forearm under the ball, the other hand over it.
        const sway = 0.012 * breath;
        hand(1, [0.12 + cx, cy + sway, 0.31 + cz], w, [0.9, -0.75, -0.1]);
        hand(-1, [-0.12 + cx, cy + 0.05 + sway, 0.31 + cz], w, [-1, -0.6, -0.1]);
      }
    } else st.grip = 0;
    // --- gestures ease from one to the next
    const mood = p.mood ? gesture(p.mood, t, seed) : null;
    chase(7, "gw", mood ? 1 - stunt : 0);
    if (mood) {
      const k = st.gn && dt > 0 ? 1 - exp(-dt * 11) : 1;
      st.gn = st.gn ? st.gn.map((o, i) => lerp(o, mood[i], k)) : mood;
    } else if (st.gw < 0.02) st.gn = null;
    if (st.gn && st.gw > 0.01) {
      const sunk = 0.95 - P[id.hips][1];
      for (const [i, s] of [[0, 1], [1, -1]]) hand(s, [st.gn[i][0], st.gn[i][1] - (p.mood === "knees" ? 0 : sunk), st.gn[i][2] + P[id.chest][2] * 0.5], st.gw * 0.97, st.gn[i + 2]);
    }
    if (p.card) hand(-1, [-0.24, 2.02, 0.2], 1, [-1, 0, -0.1]);
    const chest = P[id.chest];
    if (keeper && !st.dive && !p.holding) {
      // Hands track an incoming ball inside the reach of a standing save.
      const save = c.live && near[2] > -0.2 && near[2] < 2.4 && abs(near[0]) < 1.1 && !owner && c.speed > 7 ? ease(2.4, 0.9, near[2]) : 0;
      st.tall = mix(st.tall, save, 1 - exp(-dt * 22));
      const w = alert * settle * 0.85;
      for (const s of [1, -1]) {
        hand(s, [s * 0.34 + chest[0], 1.0 + 0.03 * breath, 0.36 + chest[2]], w, [s * 0.8, -0.5, -0.5]);
        hand(s, [near[0] + s * 0.11, clamp(near[1], 0.35, 2.35), clamp(near[2], 0.3, 0.6)], st.tall, [s, -0.4, -0.3]);
      }
    }
    if (cheer > 0.01 && !p.ref && !p.mood && !stunt) {
      const style = p.star ? 0 : 1 + ((p.idx || 0) % 3), wave = sin(t * 8 + seed * 9);
      for (const s of [1, -1]) {
        if (style === 0) hand(s, [s * 0.74, 1.47 + s * 0.1 * sin(t * 3), 0.05], cheer * 0.95, [0, -0.3, -1]);
        else if (style === 1) hand(s, [s * 0.3, 1.98 + 0.05 * wave, 0.12], cheer, [s, 0, -0.2]);
        else if (s > 0 === (p.idx % 2 > 0) || style === 3) hand(s, [s * 0.26, 1.72 + 0.12 * wave, 0.24], cheer, [s, -0.3, 0]);
      }
    }
    if (sad > 0.01 && !p.mood) {
      const style = (p.idx || 0) % 3;
      for (const s of [1, -1]) {
        if (style === 0) hand(s, [s * 0.09, 1.76, 0.0], sad * (1 - moving), [s, 0.35, 0.3]);
        else if (style === 1) hand(s, [s * 0.215, 1.05, 0.03], sad * (1 - moving), [s, 0, -0.45]);
      }
    }
    if (p.toss !== undefined) hand(-1, [-0.2, 1.08 + p.toss * 0.22, 0.34], 1, [-0.5, -1, -0.2]);
    // --- whole-body lean, dive and placement
    let tilt = spin(0, 0, 1, clamp(-al * 0.045, -0.3, 0.3) * moving);
    tilt = mul(tilt, spin(1, 0, 0, clamp(af * 0.03, -0.24, 0.3) + (keeper ? 0.05 * alert : 0)));
    let base = [0, 0, 0];
    if (abs(p.dive || 0) > 0.22 && !st.dive && keeper) st.dive = { t: 0, s: sign(p.dive), h: clamp(near[1], 0.25, 1.9) };
    if (st.dive) {
      const d = st.dive;
      d.t += dt;
      const go = ease(0, 0.3, d.t), up = ease(0.95, 1.65, d.t), w = go * (1 - up), s = -d.s;
      // Push off, fly, land on the side, then roll back up through a crouch.
      const air = sin(pi * clamp(d.t / 0.42, 0, 1)) * (0.12 + 0.3 * d.h);
      const hips = P[0], lying = mix(0.27, 0.2, ease(0.35, 0.5, d.t));
      for (const k of [1, -1]) {
        const o = k === s ? 0.05 : 0.16;
        hand(k, [hips[0] + s * 0.1 + k * o, hips[1] + 1.02, hips[2] + 0.2], ease(0.02, 0.2, d.t) * (1 - up), [k, 0, -0.2]);
        const a = id[k > 0 ? "thighL" : "thighR"], b = a + 1, f = a + 2, upper = k !== s;
        const goal = lerp(P[f], add(hips, upper ? [k * 0.16, -0.58, 0.32] : [k * 0.06, -0.84, -0.14]), w);
        this.limb(R, P, a, b, f, goal, [0, 0, 1]);
        P[f + 1] = add(P[f], turn(R[f], this.off[f + 1]));
      }
      const angle = -s * 1.46 * w;
      tilt = spin(0, 0, 1, angle);
      const pivot = turn(tilt, hips);
      const y = mix(hips[1], lying + air, w) - 0.32 * sin(pi * up);
      base = [s * 0.42 * w - pivot[0], y - pivot[1], 0];
      if (d.t > 1.65) st.dive = null;
    }
    // Body-space offset that ends up at the given spot once the trunk is tilted.
    const placed = (o, back) => add(P[0], turn([-back[0], -back[1], -back[2], back[3]], o));
    const leg = (k, goal, w, pole) => {
      const a = id[k > 0 ? "thighL" : "thighR"], f = a + 2;
      this.limb(R, P, a, a + 1, f, lerp(P[f], goal, w), pole);
      P[f + 1] = add(P[f], turn(R[f], this.off[f + 1]));
    };
    if (abs(duel) > 0.05) tilt = mul(spin(0, 0, 1, -0.2 * duel * moving), tilt);
    if (p.stumble > 0 && !p.fall && !p.slide) {
      // Knocked off balance in the direction of the blow.
      const w = ease(0, 0.2, p.stumble) * 0.34, rel = (p.fallDir || 0) - p.rot;
      tilt = mul(mul(spin(1, 0, 0, cos(rel) * w), spin(0, 0, 1, -sin(rel) * w)), tilt);
    }
    if (p.lunge > 0) {
      // Standing tackle: sink on the back leg and stretch the other to the ball.
      const n = p.lunge, w = ease(0, 0.12, n) * (1 - ease(0.34, 0.6, n));
      if (n < 0.05 || !st.foot) st.foot = near[0] >= 0 ? 1 : -1;
      const k = st.foot, height = mix(P[0][1], 0.71, w);
      tilt = mul(spin(0, 0, 1, k * 0.16 * w), spin(1, 0, 0, -0.2 * w));
      const x = clamp(near[0], -0.3, 0.3) * 0.7 + k * 0.05;
      const swing = 0.1 * sin(pi * clamp(n / 0.16, 0, 1));
      // Lead boot heel first with the toe up, back boot on its studs.
      const back = [-tilt[0], -tilt[1], -tilt[2], tilt[3]];
      for (const [side, pitch] of [[k, -0.32], [-k, 0.55]]) {
        const f = id[side > 0 ? "footL" : "footR"];
        R[f] = slerp(R[f], mul(back, mul(spin(0, 1, 0, side * 0.2), spin(1, 0, 0, pitch))), w);
        R[f + 1] = slerp(R[f + 1], mul(back, spin(1, 0, 0, side === k ? pitch : 0.05)), w);
      }
      leg(k, placed([x, 0.11 + swing - height, 0.64], tilt), w, [k * 0.2, 0.3, 1]);
      leg(-k, placed([-k * 0.2, 0.1 - height, -0.3], tilt), w, [-k * 0.35, 0, 1]);
      hand(k, placed([k * 0.52, 0.42, -0.25], tilt), w * 0.9, [k * 0.4, 0, -1]);
      hand(-k, placed([-k * 0.5, 0.5, 0.28], tilt), w * 0.9, [-k, -0.3, 0]);
      const pivot = turn(tilt, P[0]);
      base = [-pivot[0] * w, height - pivot[1], -pivot[2] * w];
    } else st.foot = 0;
    chase(9, "knee", p.knee ? 1 : 0);
    if (st.knee > 0.01 && !p.slide) {
      // Down on both knees, sliding or not, chest out.
      const w = st.knee, lean = -0.3 * clamp(v / 5, 0, 1) - 0.06;
      tilt = mul(spin(1, 0, 0, lean * w), tilt);
      const back = [-tilt[0], -tilt[1], -tilt[2], tilt[3]];
      for (const k of [1, -1]) {
        const f = id[k > 0 ? "footL" : "footR"], sole = mul(back, mul(spin(0, 1, 0, k * 0.12), spin(1, 0, 0, 1.35)));
        R[f] = slerp(R[f], sole, w);
        R[f + 1] = slerp(R[f + 1], sole, w);
        leg(k, placed([k * 0.15, -0.39, -0.4], tilt), w, turn(back, [k * 0.25, -0.5, 1]));
      }
      const pivot = turn(tilt, P[0]);
      base = [-pivot[0] * w, mix(P[0][1], 0.5, w) - pivot[1], -pivot[2] * w];
    }
    if (p.slide > 0) {
      // Slide tackle: hips to the ground, leading leg out, the other one folded.
      const n = p.slide, w = ease(0, 0.17, n) * (1 - ease(0.74, 1.12, n)), lead = seed > 0.5 ? 1 : -1;
      tilt = mul(spin(0, 0, 1, lead * 0.28 * w), spin(1, 0, 0, -0.98 * w));
      const poleOut = turn([-tilt[0], -tilt[1], -tilt[2], tilt[3]], [-lead * 0.7, 0.55, 0.6]);
      leg(lead, placed([lead * 0.06, -0.07, 0.86], tilt), w, [0, 0, 1]);
      leg(-lead, placed([-lead * 0.24, -0.06, 0.34], tilt), w, poleOut);
      hand(-lead, placed([-lead * 0.42, -0.1, -0.42], tilt), w, [-lead, 0, -0.6]);
      hand(lead, placed([lead * 0.56, 0.62, 0.06], tilt), w * 0.9, [lead, -0.4, -0.3]);
      const pivot = turn(tilt, P[0]);
      base = [-pivot[0] * w, mix(P[0][1], 0.125, w) - pivot[1], -pivot[2] * w];
    }
    if (p.fall > 0) {
      // Tripped: pitch over the lost foot, land on the forearms, roll, get up.
      const n = p.fall, go = ease(0, 0.42, n), up = ease(1.35, 2.05, n), w = go * (1 - up);
      const rel = p.fallDir - p.rot, side = sin(rel) >= 0 ? 1 : -1, fore = cos(rel) > -0.5 ? 1 : -1;
      const roll = side * (0.35 * go + 1.15 * ease(0.42, 0.95, n)) * (1 - up);
      tilt = mul(spin(1, 0, 0, fore * 1.46 * w), spin(0, 1, 0, roll));
      const hips = P[0], tuck = sin(pi * clamp((n - 0.1) / 1.2, 0, 1)) * 0.2;
      for (const k of [1, -1]) {
        leg(k, add(hips, [k * 0.13, -0.8 + tuck + (k === side ? 0.16 : 0), (k === side ? 0.3 : -0.1) + tuck * 0.5]), w, [0, 0, 1]);
        // Arms break the fall, then one hand goes to the sore shin.
        const sore = ease(0.8, 1.1, n) * (k === side ? 1 : 0);
        hand(k, lerp(add(hips, [k * 0.3, 0.72, 0.36]), add(hips, [k * 0.1, -0.12, 0.4]), sore), ease(0.02, 0.2, n) * (1 - up), [k, -0.2, -0.3]);
      }
      const pivot = turn(tilt, hips), y = mix(hips[1], 0.19, ease(0.08, 0.42, n) * (1 - up)) + 0.1 * sin(pi * clamp(n / 0.4, 0, 1)) - 0.1 * sin(pi * up);
      base = [-pivot[0] * w, y - pivot[1], -pivot[2] * w];
    }
    const yaw = spin(0, 1, 0, p.rot), world = mul(yaw, tilt);
    const o = add([p.x, st.dive || p.fall || p.slide ? 0 : p.jump || 0, p.z], turn(yaw, base), scale);
    const out = (st.m ||= new Float32Array(this.n * 16));
    for (let i = 0; i < this.n; i++) {
      const [x, y, z, w] = mul(world, R[i]), j = i * 16, r = this.rest[i], h = add(o, turn(world, P[i]), scale);
      const m = [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y), 2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x), 2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)];
      for (let k = 0; k < 3; k++) {
        out[j + k * 4] = m[k * 3] * scale;
        out[j + k * 4 + 1] = m[k * 3 + 1] * scale;
        out[j + k * 4 + 2] = m[k * 3 + 2] * scale;
        out[j + k * 4 + 3] = 0;
        out[j + 12 + k] = h[k] - scale * (m[k] * r[0] + m[3 + k] * r[1] + m[6 + k] * r[2]);
      }
      out[j + 15] = 1;
    }
    const spot = (s) => add(o, turn(world, add(P[id["hand" + s]], turn(R[id["hand" + s]], this.palm[s]))), scale);
    st.hands = { L: spot("L"), R: spot("R") };
    st.handTurn = mul(world, R[id.handR]);
    st.feet = [P[id.footL], P[id.footR]].map((f) => add(o, turn(world, f), scale));
    st.center = add(o, turn(world, P[0]), scale);
    return out;
  }
}
