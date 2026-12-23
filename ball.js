// SI units. Rotation is stored in the simulated state so a slow-motion replay
// follows the same panel orientation as the original shot.
export const R = 0.115;
const { min, max, abs, hypot, sin, cos, exp } = Math;
export const ball = (x = 0, z = 0) => ({
  x,
  z,
  y: R,
  vx: 0,
  vy: 0,
  vz: 0,
  side: 0,
  top: 0,
  roll: 1,
  qx: 0,
  qy: 0,
  qz: 0,
  qw: 1,
});
export function rotate(b, dt, dx=b.vx*dt, dz=b.vz*dt) {
  // Angular displacement comes from actual travel. Ground contacts roll
  // through one full revolution for each circumference travelled.
  const wx = (dz * b.roll) / R,
    wy = b.side * dt,
    wz = (-dx * b.roll) / R,
    speed = hypot(wx, wy, wz);
  if (speed < 1e-10) return;
  const h = speed * 0.5,
    f = sin(h) / speed,
    x = wx * f,
    y = wy * f,
    z = wz * f,
    w = cos(h);
  const { qx, qy, qz, qw } = b;
  b.qx = w * qx + x * qw + y * qz - z * qy;
  b.qy = w * qy + y * qw + z * qx - x * qz;
  b.qz = w * qz + z * qw + x * qy - y * qx;
  b.qw = w * qw - x * qx - y * qy - z * qz;
}
export function advance(b, dt, controlled=false) {
  let v = hypot(b.vx, b.vz),
    lift = b.y > R + 0.00001 || b.vy > 0,
    bounce = 0;
  if (lift) {
    // Air drag, weak lateral Magnus acceleration and gravitational drop.
    let angle = b.side * 0.009 * dt,
      drag = exp(-0.009 * v * dt);
    let dx = b.vx,
      dz = b.vz;
    b.vx = (dx * cos(angle) - dz * sin(angle)) * drag;
    b.vz = (dz * cos(angle) + dx * sin(angle)) * drag;
    b.side *= exp(-dt * 0.52);
    // Topspin makes a struck ball dip, backspin holds it up.
    const pull = 9.81 + (b.top || 0) * 0.009 * v;
    b.top = (b.top || 0) * exp(-dt * 0.4);
    b.y += b.vy * dt - 0.5 * pull * dt * dt;
    b.vy -= pull * dt;
    if (b.y <= R) {
      b.y = R;
      bounce = -b.vy;
      b.vy = bounce > 1.18 ? bounce * max(0.42, 0.6 - 0.014 * bounce) : 0;
      let f = 1 - min(0.15, bounce * 0.015);
      b.vx *= f;
      b.vz *= f;
      b.roll += (1 - b.roll) * 0.58;
      // The turf converts part of the spin into a sideways kick.
      const kick = max(-1.4, min(1.4, b.side * 0.018 * min(1, bounce / 4)));
      if (v > 1 && kick) {
        b.vx += (-dz / v) * kick;
        b.vz += (dx / v) * kick;
        b.side *= 0.55;
      }
      b.top *= 0.35;
    }
  } else {
    b.y = R;
    b.vy = 0;
    let factor = v ? max(0, 1 - (dt * (1.55 + 0.012 * v * v)) / v) : 0;
    b.vx *= factor;
    b.vz *= factor;
    b.side *= exp(-5 * dt);
    b.roll += (1 - b.roll) * min(1, 9 * dt);
  }
  const x = b.x, z = b.z;
  b.x += b.vx * dt;
  b.z += b.vz * dt;
  if (controlled) b.roll = 1;
  rotate(b, dt, b.x - x, b.z - z);
  return bounce;
}
// The direction of a rebound depends on the point of contact with the cylinder.
export function frameContact(b) {
  if (abs(abs(b.x) - 52.5) > R + 0.076 || b.y > 2.65 || abs(b.z) > 3.86)
    return false;
  const gx = Math.sign(b.x) * 52.5,
    gz = Math.sign(b.z || 1) * 3.66;
  const crossbar = abs(b.z) <= 3.66 && abs(2.44 - b.y) < abs(abs(b.z) - 3.66);
  let x = b.x - gx,
    y = crossbar ? b.y - 2.44 : max(0, b.y - 2.44),
    z = crossbar ? (abs(b.z) > 3.66 ? b.z - gz : 0) : b.z - gz;
  const d = hypot(x, y, z),
    limit = R + 0.073;
  if (d >= limit || d < 1e-8) return false;
  x /= d;
  y /= d;
  z /= d;
  b.x += x * (limit - d);
  b.y += y * (limit - d);
  b.z += z * (limit - d);
  const vn = b.vx * x + b.vy * y + b.vz * z;
  if (vn >= 0) return false;
  b.vx = 0.92 * b.vx - 1.68 * vn * x;
  b.vy = 0.92 * b.vy - 1.68 * vn * y;
  b.vz = 0.92 * b.vz - 1.68 * vn * z;
  b.side *= 0.5;
  return true;
}
// A running touch accelerates the ball just ahead of the stride. Between
// contacts it moves independently. A braking touch traps the ball sooner.
export function controlBall(b, p, dt, hold) {
  let speed = hypot(p.vx, p.vz),
    fx = sin(p.rot),
    fz = cos(p.rot);
  let forward = (b.x - p.x) * fx + (b.z - p.z) * fz,
    lateral = (b.x - p.x) * fz - (b.z - p.z) * fx;
  let sprint = Math.max(0, Math.min(1, (speed - 5.8) / 2.8));
  let distance = hypot(forward, lateral),
    delta = hypot(b.vx - p.vx, b.vz - p.vz);
  let drifting =
    abs(lateral) > 0.32 ||
    forward < 0.15 ||
    forward > 1.13 + sprint * 0.27 ||
    delta > 3.4;
  let foot = p.touchFoot || 1,
    dir = foot;
  p.touchDelay = (p.touchDelay || 0) - dt;
  let contact = false;
  if (
    (p.touchDelay <= 0 || drifting) &&
    (speed > 0.6 || delta > 0.28 || drifting || forward > 0.59)
  ) {
    const turn = drifting || hold < 0.12;
    const gap = turn ? 0.13 : 0.32 + 0.091 * sprint;
    const desired = speed < 0.6 ? 0.38 : turn ? 0.39 : 0.48 + 0.37 * sprint;
    if (p.touchDelay <= 0 && speed > 1.6) {
      foot = abs(lateral) > 0.19 ? Math.sign(lateral)
        : p.step == null ? -dir : (sin(p.step) < 0 ? 1 : -1);
      p.touchFoot = foot;
      p.touch = 0.999;
      contact = true;
    }
    // Ease the ball across the foot on the first touch, then let it run
    // freely until the next stride catches up.
    let pull = (desired - forward) / gap;
    let vx = p.vx + fx * pull + (fz * (foot * 0.096 - lateral)) / gap;
    let vz = p.vz + fz * pull - (fx * (foot * 0.096 - lateral)) / gap;
    let a = min(1, (turn ? 67 : 88) * dt + 0.23);
    b.vx += (vx - b.vx) * a;
    b.vz += (vz - b.vz) * a;
    if (contact && sprint > 0.5 && b.y <= R + 0.005) b.vy = 0.52 * sprint;
    p.touchDelay = gap;
    if (!turn && speed > 1.8) {
      b.vx += fx * (1.89 + 1.03 * sprint);
      b.vz += fz * (1.89 + 1.03 * sprint);
      p.skid = gap;
    } else p.skid = 0;
  }
  if (speed < 0.6 && distance < 0.61 && !drifting) {
    b.vx *= exp(-18 * dt);
    b.vz *= exp(-18 * dt);
  }
  if (p.skid > 0) {
    let v = hypot(b.vx, b.vz),
      decel = (10.2 + 1.7 * sprint) * dt;
    let f = max(0, 1 - decel / max(v, 0.01));
    b.vx *= f;
    b.vz *= f;
    p.skid -= dt;
  }
  // A turnover can start across the opponent's body. A correction at
  // the feet must never impart shot velocity even if the player turns 180°.
  const cap = min(12.1, max(5.5, speed + 3.2));
  const factor = min(1, cap / max(0.01,hypot(b.vx,b.vz)));
  b.vx *= factor;
  b.vz *= factor;
  advance(b, dt, true);
  return contact;
}
export function inNet(b, side, dt) {
  advance(b, dt);
  const wall = 54.75 - (0.65 * b.y) / 2.44 - R;
  let hit = false;
  if (b.x * side > wall) {
    b.x = side * wall;
    b.vx = -side * abs(b.vx) * 0.125;
    b.vz *= 0.3;
    b.vy *= 0.32;
    hit = true;
  }
  if (abs(b.z) > 3.66 - R) {
    b.z = Math.sign(b.z) * (3.66 - R);
    b.vz *= -0.19;
    b.vx *= 0.66;
  }
  if (b.y > 2.44 - R) {
    b.y = 2.44 - R;
    b.vy = -abs(b.vy) * 0.21;
  }
  if (b.x * side < 52.5 + R) {
    b.x = side * (52.5 + R);
    b.vx = 0;
  }
  return hit;
}

// Finds the launch that carries a spinning ball to a point, by flying it.
export function launch(from, to, speed, side = 0, top = 0) {
  const dx = to.x - from.x, dz = to.z - from.z, d = hypot(dx, dz);
  let yaw = Math.atan2(dz, dx), up = Math.asin(min(0.7, (9.81 * d) / (2 * speed * speed))) + (to.y - R) / d, path;
  const dir = Math.sign(dx) || 1;
  for (let n = 0; n < 14; n++) {
    const b = { ...ball(from.x, from.z), side, top };
    b.vx = speed * cos(up) * cos(yaw);
    b.vz = speed * cos(up) * sin(yaw);
    b.vy = speed * sin(up);
    path = [];
    let old = b;
    for (let i = 0; i < 400 && (to.x - b.x) * dir > 0; i++) {
      old = { ...b };
      // Stay in the air while searching, even when the guess is too low.
      if (b.y < 0.5 && b.vy < 0) b.y += 20;
      advance(b, 1 / 120);
      if (b.y > 15) b.y -= 20;
      path.push([b.x, b.y, b.z]);
      if (b.vx * dir < 1) break;
    }
    const u = b.x === old.x ? 1 : (to.x - old.x) / (b.x - old.x);
    const z = old.z + (b.z - old.z) * u, y = old.y + (b.y - old.y) * u;
    if (abs(z - to.z) + abs(y - to.y) < 0.02) break;
    yaw -= ((z - to.z) / d) * dir * 0.9;
    up = max(-0.05, min(0.95, up - ((y - to.y) / d) * 0.8));
  }
  return { vx: speed * cos(up) * cos(yaw), vz: speed * cos(up) * sin(yaw), vy: speed * sin(up), path };
}
