import {
  football,
  kickoffTurf,
} from "./models.js";
import { squad } from "./human.js";
import { arena } from "./arena.js";
import { outside } from "./outside.js";
import { finish } from "./finish.js";
import { blades } from "./lawn.js";
import { pace } from "./pace.js";
import { bowl, ground, open, times, use } from "./grounds.js";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const pi = Math.PI,
  tau = 2 * pi,
  sin = Math.sin,
  cos = Math.cos,
  rand = Math.random;
const vec = (...a) => new T.Vector3(...a),
  mesh = (p, g, m, x = 0, y = 0, z = 0) => {
    let o = new T.Mesh(g, m);
    p.add(o);
    o.position.set(x, y, z);
    return o;
  };
const canvas = (w, h, fn) => {
  let a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  fn(a.getContext("2d"), w, h);
  let t = new T.CanvasTexture(a);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
const mat = (color, opt = {}) => new T.MeshBasicMaterial({ color, ...opt });
let lawn;
function grass() {
  // Painting the pitch is slow and it is the same everywhere: do it once.
  return (lawn ||= canvas(4096, 2831, (c, w, h) => {
    c.fillStyle = "#377b40";
    c.fillRect(0, 0, w, h);
    c.translate(w / 2, h / 2);
    c.scale(4096 / 136, 4096 / 136);
    for (let i = -13; i < 13; i++) {
      c.fillStyle = i % 2 ? "#ffffff0d" : "#001a150c";
      c.fillRect(i * 5.25, -48, 5.25, 96);
    }
    for (let i = -12; i < 12; i++) {
      c.fillStyle = i % 2 ? "#cfff2b06" : "#002b3808";
      c.fillRect(-68, i * 4, 136, 4);
    }
    let data = c.getImageData(0, 0, w, h),
      a = data.data;
    for (let i = 0; i < a.length; i += 4) {
      let n = (rand() - 0.5) * 33;
      a[i] += n;
      a[i + 1] += n;
      a[i + 2] += n;
    }
    c.putImageData(data, 0, 0);
    for (let i = 0; i < 32000; i++) {
      const x = rand() * 136 - 68,
        y = rand() * 94 - 47;
      c.fillStyle = i % 2 ? "#c3ee7330" : "#003d2633";
      c.fillRect(x, y, 0.032, 0.03 + rand() * 0.1);
    }
    let shade = c.createRadialGradient(0, 0, 12, 0, 0, 68);
    shade.addColorStop(0, "#baff650a");
    shade.addColorStop(0.8, "#001c240f");
    shade.addColorStop(1, "#00102366");
    c.fillStyle = shade;
    c.fillRect(-68, -47, 136, 94);
    c.strokeStyle = c.fillStyle = "#f8ffefed";
    c.lineWidth = 0.135;
    const arc = (x, z, r, a = 0, b = tau, fill = false) => {
      c.beginPath();
      c.arc(x, z, r, a, b);
      fill ? c.fill() : c.stroke();
    };
    c.strokeRect(-52.5, -34, 105, 68);
    c.fillRect(-0.07, -34, 0.14, 68);
    arc(0, 0, 9.15);
    arc(0, 0, 0.2, 0, tau, true);
    for (let s of [-1, 1]) {
      c.save();
      c.scale(s, 1);
      c.strokeRect(-52.5, -20.16, 16.5, 40.32);
      c.strokeRect(-52.5, -9.16, 5.5, 18.32);
      arc(-41.5, 0, 0.2, 0, tau, true);
      arc(-41.5, 0, 9.15, -0.926, 0.926);
      arc(-52.5, -34, 1, 0, pi / 2);
      arc(-52.5, 34, 1, -pi / 2, 0);
      c.restore();
    }
  }));
}
function crowd() {
  return canvas(2048, 768, (c, w, h) => {
    c.fillStyle = "#0c172d";
    c.fillRect(0, 0, w, h);
    for (let j = 0; j < 20; j++) {
      let y = j * 39 + 6;
      c.fillStyle = "#ffffff12";
      c.fillRect(0, y + 25, w, 3);
      for (let i = 0; i < 87; i++) {
        let x = i * 24 + rand() * 6,
          Y = y + rand() * 11;
        if (i % 43 < 3) {
          c.fillStyle = "#5e6572";
          c.fillRect(i * 24, y + 17, 24, 16);
          continue;
        }
        let r = rand();
        c.fillStyle =
          r < 0.34
            ? "#1856a3"
            : r < 0.6
              ? "#101b38"
              : r < 0.76
                ? "#99adbf"
                : r < 0.85
                  ? "#d85c52"
                  : r < 0.96
                    ? "#d1d8da"
                    : "#f0ab54";
        c.beginPath();
        c.roundRect(x - 11, Y, 22, 32, 7);
        c.fill();
        if (rand() < 0.18) {
          c.fillRect(x - 13, Y - 12, 5, 26);
          c.fillRect(x + 8, Y - 16, 5, 29);
        }
        c.fillStyle = rand() < 0.4 ? "#8f5a46" : "#d0a589";
        c.beginPath();
        c.ellipse(x, Y - 4, 6, 9, 0, 0, tau);
        c.fill();
        c.fillStyle = "#241e22";
        c.fillRect(x - 6, Y - 13, 12, 6);
        c.fillStyle = "rgba(0,8,25," + rand() * 0.63 + ")";
        c.fillRect(x - 12, Y - 13, 25, 42);
      }
    }
    let g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#020b22ce");
    g.addColorStop(1, "#08214a30");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}
function ribbon(s, bg, fg) {
  return canvas(2048, 128, (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = fg;
    c.font = "italic 900 78px Arial";
    c.textAlign = "center";
    c.fillText(s, w / 2, 92, w - 80);
    c.fillStyle = "#0711224a";
    for (let i = 0; i < h; i += 4) c.fillRect(0, i, w, 1);
  });
}
// Roof, girders and towers of the ground modelled on San Siro.
function milan(scene, { beam, bar, LAMP, spots, ring, shade, tinted }) {
  const RED = 0xc4262c, top = ground.roof, lit = shade.clone().lerp(new T.Color(1, 1, 1), 0.3);
  const put = (g, color, o) => mesh(scene, g, mat(new T.Color(color).multiply(lit), o));
  // A box girder of red tubes between two points at the same height.
  const girder = (x, z, X, Z, y, h, n) => {
    const l = Math.hypot(X - x, Z - z), nx = (-(Z - z) / l) * 1.7, nz = ((X - x) / l) * 1.7, at = (i, s) => [x + ((X - x) * i) / n + nx * s, z + ((Z - z) * i) / n + nz * s];
    for (const s of [-1, 1]) {
      const [a, b] = at(0, s), [c, d] = at(n, s);
      for (const e of [0, h]) beam(a, y + e, b, c, y + e, d, 0.42, RED);
      for (let i = 0; i < n; i++) {
        const [p, q] = at(i, s), [u, v] = at(i + 1, s);
        beam(p, y + (i % 2 ? h : 0), q, u, y + (i % 2 ? 0 : h), v, 0.24, RED);
        beam(p, y, q, p, y + h, q, 0.2, RED);
      }
    }
    for (let i = 0; i <= n; i++) {
      const [p, q] = at(i, -1), [u, v] = at(i, 1);
      for (const e of [0, h]) beam(p, y + e, q, u, y + e, v, 0.16, RED);
    }
  };
  for (const s of [-1, 1]) {
    girder(-108, s * 55.5, 108, s * 55.5, top - 3, 7, 36);
    girder(s * 74.5, -55.5, s * 74.5, 55.5, top - 2.5, 5.5, 18);
  }
  // Translucent sheets above the stands, on dark ribs.
  ring(top + 1, 41, top + 0.6, 9, new T.Color(0x9db7b2).multiply(shade)).material.setValues({ transparent: true, opacity: 0.62, depthWrite: false });
  ring(top, 9, top + 1.4, 9, tinted(0x5b6468));
  for (let i = 0; i < 72; i++) {
    const a = (i * tau) / 72, [x, z] = bowl(a, 9), [u, v] = bowl(a, 41);
    beam(x, top + 0.3, z, u, top + 0.7, v, 0.16, 0x59646b);
  }
  // Rows of floodlights along the inner edge.
  const row = (x, z, X, Z, n) => {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, a = x + (X - x) * u, b = z + (Z - z) * u, k = Math.hypot(X - x, Z - z);
      for (const e of [-1.5, -0.5, 0.5, 1.5]) for (const f of [0, 1.1]) bar(a + ((X - x) / k) * e, ground.lamps + f, b + ((Z - z) / k) * e, a + ((X - x) / k) * e, ground.lamps + f + 0.75, b + ((Z - z) / k) * e, 0.4, LAMP);
      spots.push([a * 0.985, ground.lamps + 0.7, b * 0.985]);
    }
  };
  for (const s of [-1, 1]) {
    row(-62, s * 50.6, 62, s * 50.6, 16);
    row(s * 69.8, -40, s * 69.8, 40, 8);
  }
  // Outside: ramps wrap the ring in slanting concrete bands, towers stand
  // around it and the four at the corners carry the girders.
  const bands = canvas(1024, 512, (c, w, h) => {
    c.fillStyle = "#262b31";
    c.fillRect(0, 0, w, h);
    for (let i = -3; i < 16; i++) {
      const y = i * 38;
      c.fillStyle = "#b9b5aa";
      c.beginPath();
      c.moveTo(0, y + 38);
      c.lineTo(w, y);
      c.lineTo(w, y + 21);
      c.lineTo(0, y + 59);
      c.fill();
      c.fillStyle = "#8d897f";
      c.beginPath();
      c.moveTo(0, y + 55);
      c.lineTo(w, y + 17);
      c.lineTo(w, y + 21);
      c.lineTo(0, y + 59);
      c.fill();
    }
  });
  bands.wrapT = T.RepeatWrapping;
  ring(-0.4, 38.5, top - 3, 38.5, lit, bands, 14);
  const spiral = canvas(512, 1024, (c, w, h) => {
    c.fillStyle = "#c9c5ba";
    c.fillRect(0, 0, w, h);
    for (let i = -1; i < 9; i++) {
      c.fillStyle = "#3a3f45";
      c.beginPath();
      c.moveTo(0, i * 128 + 128);
      c.lineTo(w, i * 128);
      c.lineTo(w, i * 128 + 44);
      c.lineTo(0, i * 128 + 172);
      c.fill();
    }
  });
  const tower = (x, z, r, h) => {
    const m = put(new T.CylinderGeometry(r, r, h, 28, 1, true), 0xffffff, { map: spiral });
    m.position.set(x, h / 2 - 0.4, z);
    const cap = put(new T.CylinderGeometry(r * 1.06, r * 1.06, 1.6, 28), 0xaaa69c);
    cap.position.set(x, h, z);
  };
  for (const s of [-1, 1]) for (const f of [-1, 1]) tower(s * 108, f * 55.5, 6.4, top + 5);
  for (const [x, z] of [[-62, 1], [0, 1], [62, 1], [-62, -1], [-21, -1], [21, -1], [62, -1]]) tower(x, z * 85, 5, top - 5);
}
function venue(scene, light) {
  const shade = new T.Color(...light.stand), night = light.lamp === 1;
  const tinted = (hex) => new T.Color(hex).multiply(shade);
  const field = mesh(
    scene,
    new T.PlaneGeometry(136, 94),
    mat(new T.Color(...light.turf), { map: grass() }),
  );
  // Blades of grass, visible only where the camera is close enough.
  field.material.onBeforeCompile = (s) => {
    s.uniforms.uPool = { value: light.pool };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vTurf;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvTurf=position.xy;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 vTurf; uniform float uPool;
float gh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float gn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
{ float px=length(fwidth(vTurf)), wear=gn(vTurf*.35)*.6+gn(vTurf*1.3)*.4;
  float fine=1.-smoothstep(.006,.03,px), mid=1.-smoothstep(.03,.14,px);
  float blades=gn(vTurf*vec2(95.,38.)+gn(vTurf*9.)*4.)*.6+gn(vTurf*vec2(150.,60.).yx)*.4;
  diffuseColor.rgb*=1.+(blades-.5)*.75*fine+(gn(vTurf*11.)-.5)*.22*mid+(wear-.5)*.13;
  float mouth=smoothstep(3.2,.4,length((vec2(abs(vTurf.x)-51.4,vTurf.y))*vec2(1.,.42)))*step(abs(vTurf.x),52.4);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.19,.07),mouth*.34*wear);
  // Floodlights: overlapping pools on the pitch, darkness past the boards, and
  // the glow of the advertising boards on the grass next to them.
  vec2 e=vec2(abs(vTurf.x)-52.5,abs(vTurf.y)-34.); float out1=length(max(e,0.));
  float pools=.5+.5*cos(vTurf.x*.1795)*cos(vTurf.y*.185);
  float lit=mix(1.13,.30,smoothstep(1.,10.,out1))*(.76+.42*pools)*(1.-.3*smoothstep(18.,58.,length(vTurf*vec2(.86,1.2))));
  diffuseColor.rgb*=mix(1.,lit,uPool);
  float near=max(smoothstep(4.5,8.2,e.x),smoothstep(2.6,6.2,e.y));
  diffuseColor.rgb+=vec3(.05,.10,.16)*near*uPool; }`);
  };
  field.rotation.x = -pi / 2;
  let flat = new Map();
  function bar(x, y, z, a, b, c, r, color = 0xffffff) {
    const start = vec(x, y, z),
      end = vec(a, b, c),
      d = end.clone().sub(start),
      mid = start.add(end).multiplyScalar(0.5);
    let geo = new T.CylinderGeometry(r, r, d.length(), 18);
    geo.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(vec(0, 1, 0), d.normalize()),
    );
    geo.translate(mid.x, mid.y, mid.z);
    if (!flat.has(color)) flat.set(color, []);
    flat.get(color).push(geo);
  }
  let net = [];
  const line = (...p) => net.push(...p);
  for (let s of [-1, 1]) {
    let x = 52.5 * s;
    for (let f of [-1, 1]) {
      let z = f * 3.66;
      bar(x, 0, z, x, 2.44, z, 0.073);
      bar(x, 2.44, z, x + s * 1.6, 2.44, z, 0.035);
      bar(x + s * 1.6, 2.44, z, x + 2.25 * s, 0, z, 0.035);
      for (let j = 0; j <= 14; j++) {
        let t = j / 14;
        line(x, 2.44 * t, z, x + s * (2.25 - 0.65 * t), 2.44 * t, z);
        line(x + 1.6 * s * t, 2.44, z, x + 2.25 * s * t, 0, z);
      }
      bar(x, 0, 34 * f, x, 1.58, 34 * f, 0.033, 0xffdf39);
    }
    bar(x, 2.44, -3.66, x, 2.44, 3.66, 0.073);
    for (let j = 0; j <= 42; j++) {
      let z = -3.66 + (j * 7.32) / 42;
      line(
        x,
        2.44,
        z,
        x + s * 1.6,
        2.44,
        z,
        x + s * 1.6,
        2.44,
        z,
        x + s * 2.25,
        0,
        z,
      );
    }
    for (let j = 0; j <= 14; j++) {
      let t = j / 14;
      for (let [u, h] of [
        [2.25 - 0.65 * t, 2.44 * t],
        [1.6 * t, 2.44],
      ])
        line(x + s * u, h, -3.66, x + s * u, h, 3.66);
    }
  }
  // Split each net string into short spans so a ball can deform the mesh locally.
  const dense = [];
  for (let i = 0; i < net.length; i += 6) {
    const length = Math.hypot(
        net[i + 3] - net[i],
        net[i + 4] - net[i + 1],
        net[i + 5] - net[i + 2],
      ),
      n = Math.ceil(length / 0.18);
    for (let j = 0; j < n; j++)
      for (let u of [j / n, (j + 1) / n])
        for (let k = 0; k < 3; k++)
          dense.push(net[i + k] + (net[i + k + 3] - net[i + k]) * u);
  }
  net = dense;
  let ng = new T.BufferGeometry();
  ng.setAttribute("position", new T.Float32BufferAttribute(net, 3));
  scene.add(
    new T.LineSegments(
      ng,
      new T.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.43,
      }),
    ),
  );
  function ring(y, d, Y, D, color, map, reps = 1, skip) {
    let p = [],
      uv = [],
      idx = [],
      g = new T.BufferGeometry();
    for (let i = 0; i <= 192; i++) {
      let angle = (tau * i) / 192,
        [x, z] = bowl(angle, d),
        [u, v] = bowl(angle, D);
      p.push(x, y, z, u, Y, v);
      uv.push((reps * i) / 192, 0, (reps * i) / 192, 1);
      let k = i * 2;
      if (i && !(skip && open(skip, (tau * (i - 0.5)) / 192))) idx.push(k - 2, k - 1, k, k, k - 1, k + 1);
    }
    if (map) map.wrapS = T.RepeatWrapping;
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    return mesh(scene, g, mat(color, { map: map || null, side: T.DoubleSide }));
  }
  ring(-0.4, 0, 2, 0, tinted(0x151f32));
  const led = ring(
    0,
    -1.7,
    1.13,
    -1.5,
    0xffffff,
    ribbon(
      "NATIONS 26     ///     CALCIO     ///     NATIONS 26",
      "#0a1a39",
      "#cdff0c",
    ),
    18,
  );
  // Seen from behind, the boards are a plain dark panel.
  led.material.onBeforeCompile = (m) => {
    m.fragmentShader = m.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\nif(gl_FrontFacing) diffuseColor.rgb=vec3(.012,.018,.035);");
  };
  const plain = [];
  let fans = crowd();
  ground.tiers.forEach((t, i) => {
    const top = t.y + t.rise, end = t.d + t.run, next = ground.tiers[i + 1] || { y: top + 1.7, d: end - 1 };
    plain.push(ring(t.y, t.d, top, end, shade, fans, 20 + i * 4, t));
    // The fascia keeps some light of its own.
    ring(top, end, next.y, next.d, new T.Color(0x9cbded).multiply(shade.clone().lerp(new T.Color(1, 1, 1), night ? 0.45 : 0)), ribbon(ground.fascia, ...ground.band), 16, t);
    ring(top - 0.05, end - 0.2, top + 0.14, end - 0.2, 0x72b5ff, null, 1, t);
  });
  if (!ground.roof) {
    // Roof panels: solar cells outside, clear sheets towards the pitch.
    ring(35, 42, 37, 8, tinted(0xffffff), canvas(128, 256, (c, w, h) => {
      c.fillStyle = "#1a2740";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let k = 0; k < 7; k++) {
        c.fillStyle = k < 2 ? "#7d97b4" : (i + k) % 2 ? "#20365f" : "#1b2f55";
        c.fillRect(i * 32 + 2, k * 32 + 18, 28, 28);
      }
      c.fillStyle = "#c9d6e6";
      c.fillRect(0, 0, 5, h);
      c.fillRect(0, h - 10, w, 10);
      c.fillRect(0, 0, w, 7);
    }), 48);
    ring(37, 8, 38.2, 8, tinted(0x48739a));
  }
  const glow = canvas(128, 128, (c) => {
    let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#f8ffff");
    g.addColorStop(0.13, "#bee9ff99");
    g.addColorStop(0.5, "#72bfff23");
    g.addColorStop(1, "#335fff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const lightmat = new T.SpriteMaterial({
    map: glow,
    transparent: true,
    opacity: 0.12 + 0.88 * light.lamp,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  const LAMP = 0xfffffe, steel = new Set();
  const spots = [];
  const beam = (...p) => {
    steel.add(p.at(-1));
    bar(...p);
  };
  if (ground.roof) milan(scene, { beam, bar, LAMP, spots, ring, shade, tinted });
  else
    for (let i = 0; i < 96; i++) {
      let a = (i * tau) / 96,
        [x, z] = bowl(a, 9),
        [u, v] = bowl(a, 41),
        [e, f] = bowl(a + tau / 96, 9);
      beam(x, 36.8, z, u, 34.2, v, 0.2, 0x324766);
      beam(x, 35.6, z, e, 35.6, f, 0.12, 0x496486);
      beam(x, 35.6, z, e, 37.1, f, 0.11, 0x496486);
      if (i % 3 == 2) continue;
      for (let j = 0; j < 5; j++) {
        let t = j / 5,
          [w, h] = bowl(a + (t * tau) / 96, 8);
        bar(w, 34.4, h, w, 35.4, h, 0.32, LAMP);
      }
      spots.push([x * 0.96, 34.7, z * 0.96]);
    }
  for (const p of spots) {
    let sp = new T.Sprite(lightmat);
    sp.position.set(...p);
    sp.scale.set(21, 19, 1).multiplyScalar(night ? 1.25 : 1);
    scene.add(sp);
  }
  // Shafts of light from the roof down to the grass, seen against the stands.
  if (light.beam) {
    const p = [], c = [], idx = [];
    spots.forEach(([x, y, z], i) => {
      if (i % 2) return;
      const k = 0.5, X = x * k, Z = z * k, l = Math.hypot(X - x, Z - z) || 1, nx = -(Z - z) / l, nz = (X - x) / l, at = p.length / 3;
      for (const [u, w, a] of [[0, 0.7, 1], [0.22, 2.4, 0.4], [0.46, 4.6, 0]])
        for (const e of [-1, 0, 1]) {
          p.push(x + (X - x) * u + nx * w * e, y * (1 - u), z + (Z - z) * u + nz * w * e);
          const b = e ? 0 : a * 0.2 * light.beam;
          c.push(b * 0.8, b * 0.92, b);
        }
      for (const r of [0, 3]) for (const e of [0, 1]) idx.push(at + r + e, at + r + e + 3, at + r + e + 1, at + r + e + 1, at + r + e + 3, at + r + e + 4);
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    g.setIndex(idx);
    const m = mesh(scene, g, mat(0xffffff, { vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false }));
    m.renderOrder = 3;
  }
  for (let [color, geos] of flat) {
    mesh(scene, mergeGeometries(geos), mat(color === LAMP ? new T.Color(0xffffff).multiplyScalar(0.55 + 0.45 * light.lamp) : steel.has(color) ? tinted(color) : color));
    geos.forEach((g) => g.dispose());
  }
  scene.fog = new T.FogExp2(...light.fog);
  scene.add(new T.HemisphereLight(...light.hemi));
  let sun = new T.DirectionalLight(light.sun[0], light.sun[1]);
  sun.position.set(...light.sun[2]);
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 2.5;
  scene.add(sun, sun.target);
  let back = new T.DirectionalLight(...light.back);
  back.position.set(13, 10, -16);
  scene.add(back);
  let deformed = false;
  const live = arena(scene, light), around = outside(scene, light), leaves = blades(scene, field.material.map, light);
  const stands = (g, t, dt, q, out, eye) => {
    around(t, out, eye);
    scene.fog.density = light.fog[1] * (out ? 0.42 : 1);
    const rich = live(g, t, dt, q);
    plain.forEach((m) => (m.visible = !rich));
    led.material.map.offset.x = (t * 0.035) % 1;
  };
  stands.leaves = leaves;
  return [sun, function ripple(g) {
    let replay = g.mode === "replay",
      hit = g.netHit;
    let age = hit
      ? replay
        ? g.elapsed * 0.76 - (g.history.at(-1).t - g.history[0].t) - hit.t
        : g.elapsed - hit.t
      : -1;
    let active = (replay || g.mode === "goal") && age >= 0 && age < 1.1;
    if (!active && !deformed) return;
    const attr = ng.attributes.position;
    if (!active) attr.array.set(net);
    else {
      let sign = g.dir[g.winnerGoal];
      for (let i = 0; i < net.length; i += 3) {
        let depth = sign * net[i] - 52.5;
        if (depth < 0.05) continue;
        let dist = Math.hypot(net[i + 1] - hit.y, net[i + 2] - hit.z);
        let t = age - dist * 0.041;
        let flex =
          t > 0
            ? Math.exp(-t * 4.8 - dist * 1.1) *
              Math.sin(t * 21) *
              Math.min(1, depth * 0.69)
            : 0;
        attr.array[i] = net[i] + sign * 0.72 * flex;
      }
    }
    deformed = active;
    attr.needsUpdate = true;
  }, stands];
}
function figures(scene, sun, light) {
  const crew = squad(scene), unit = new T.Object3D(), white = new T.Color("white");
  const shadow = canvas(128, 128, (c) => {
    let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#000812cc");
    g.addColorStop(0.5, "#00081266");
    g.addColorStop(1, "#00081200");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const dark = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-pi / 2),
    mat(0xffffff, { transparent: true, map: shadow, depthWrite: false, opacity: 0.6 }),
    200,
  );
  // Under floodlights every player casts one more faint shadow per corner.
  const star = new T.InstancedMesh(dark.geometry, mat(0xffffff, { transparent: true, map: shadow, depthWrite: false, opacity: 0.3 }), 120);
  star.count = 0;
  star.frustumCulled = false;
  star.renderOrder = 2;
  scene.add(star);
  const corners = [[1, -1], [-1, 1], [1, 1], [-1, -1]].map(([a, b]) => [a * 68, b * 50]);
  dark.frustumCulled = false;
  dark.instanceMatrix.setUsage(T.DynamicDrawUsage);
  dark.renderOrder = 2;
  scene.add(dark);
  // The pitch is unlit, so a transparent sheet collects the real shadows.
  const sheet = mesh(scene, new T.PlaneGeometry(134, 92).rotateX(-pi / 2), new T.ShadowMaterial({ color: "#00140f", opacity: light.shadow }), 0, 0.012, 0);
  sheet.receiveShadow = true;
  sheet.renderOrder = 1;
  sheet.material.depthWrite = false;
  function blob(x, y, z, w, d, r = 0) {
    if (dark.count >= 200) return;
    unit.position.set(x, y, z);
    unit.rotation.set(0, r, 0);
    unit.scale.set(w, 1, d);
    unit.updateMatrix();
    dark.setMatrixAt(dark.count++, unit.matrix);
  }
  const centre = vec(), offset = vec(...light.sun[2]);
  return (players, t, dt, ball, camera, q, height, look, reach, info) => {
    dark.count = star.count = 0;
    const real = q > 0;
    sun.castShadow = real;
    sheet.visible = real;
    if (real) {
      // Follow the action in whole texels, or the edges would shimmer.
      const size = Math.max(5, Math.min(34, reach)), cam = sun.shadow.camera, step = size / 128;
      if (cam.right !== size) {
        cam.left = cam.bottom = -size;
        cam.right = cam.top = size;
        cam.updateProjectionMatrix();
      }
      centre.set(Math.round(look[0] / step) * step, 0, Math.round(look[2] / step) * step);
      sun.target.position.copy(centre);
      sun.position.copy(centre).add(offset);
      sun.target.updateMatrixWorld();
    }
    crew.draw(players, t, dt, ball, camera, q, height, info, (p, s) => {
      const [x, y, z] = s.center;
      const spread = 1 + Math.max(0, y - 0.9);
      blob(x, 0.016, z, (real ? 0.8 : 1.1) * spread, (real ? 0.8 : 0.9) * spread);
      if (light.lamp === 1)
        for (let i = 0; i < (real ? 3 : 4) && star.count < 120; i++) {
          const [cx, cz] = corners[i], dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz), l = 1.1 + d * 0.026;
          unit.position.set(x + (dx / d) * l * 0.5, 0.015, z + (dz / d) * l * 0.5);
          unit.rotation.set(0, Math.atan2(-dz, dx), 0);
          unit.scale.set(l * 1.35, 1, 0.72);
          unit.updateMatrix();
          star.setMatrixAt(star.count++, unit.matrix);
        }
      else if (!real) blob(x + 0.49, 0.014, z - 0.31, 1.9, 0.6, 0.55);
      for (const f of s.feet) if (f[1] < 0.3) blob(f[0], 0.018, f[2], 0.36, 0.46, p.rot);
    });
    const size = 0.36 + Math.min(0.6, ball.y * 0.14);
    blob(ball.x, 0.022, ball.z, size, size);
    dark.instanceMatrix.needsUpdate = star.instanceMatrix.needsUpdate = true;
  };
}
let renderer;
export function createView(canvasEl, { stadium = 0, time = 0 } = {}) {
  use(stadium);
  const light = times[time] || times[0], home = ground;
  renderer ||= new T.WebGLRenderer({
    canvas: canvasEl,
    antialias: true,
    powerPreference: "high-performance",
    alpha: false,
  });
  let scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.06, 1400);
  const [sun, ripple, stands] = venue(scene, light);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const paint = finish(renderer, light);
  let turf;
  let draw = figures(scene, sun, light),
    ball = football(),
    coin = new T.Group();
  ball.castShadow = true;
  scene.add(ball, coin);
  mesh(
    coin,
    new T.CylinderGeometry(0.076, 0.076, 0.014, 40),
    new T.MeshStandardMaterial({
      color: "#ffbe24",
      metalness: 0.4,
      roughness: 0.32,
    }),
  );
  for (let s of [-1, 1]) {
    let face = canvas(128, 128, (c) => {
      c.fillStyle = s == 1 ? "#ffde52" : "#fdb635";
      c.fillRect(0, 0, 128, 128);
      c.strokeStyle = "#97571b";
      c.lineWidth = 5;
      c.beginPath();
      c.arc(64, 64, 58, 0, tau);
      c.stroke();
      c.fillStyle = "#92591a";
      c.font = "bold 69px Arial";
      c.textAlign = "center";
      c.fillText(s == 1 ? "T" : "C", 64, 89);
    });
    mesh(
      coin,
      new T.CircleGeometry(0.076, 40),
      mat("white", { map: face }),
      0,
      s * 0.008,
      0,
    ).rotation.x = (-s * pi) / 2;
  }
  const marker = mesh(scene, new T.ConeGeometry(0.205, 0.31, 4), mat(0xcdff00));
  marker.rotation.x = pi;
  // Whoever the switch key would pick next.
  const second = mesh(scene, new T.ConeGeometry(0.13, 0.2, 4), mat(0xffffff));
  second.rotation.x = pi;
  const halo = mesh(
    scene,
    new T.RingGeometry(0.48, 0.53, 40),
    mat(0xd0ff10, { transparent: true, opacity: 0.84 }),
  );
  halo.rotation.x = -pi / 2;
  // Free kicks: predicted flight and a target on the goal line.
  const dots = new T.InstancedMesh(new T.SphereGeometry(0.07, 10, 8), mat(0xffffff, { transparent: true, opacity: 0.85 }), 26);
  dots.frustumCulled = false;
  const target = new T.Mesh(new T.RingGeometry(0.2, 0.27, 32), mat(0xcdff00, { side: T.DoubleSide, transparent: true, depthTest: false }));
  target.rotation.y = pi / 2;
  scene.add(dots, target);
  const spot = new T.Matrix4();
  const speed = pace();
  let level = -1, clock = 0;
  let size = "",
    center = vec(),
    prev = "",
    leave = null,
    hold = null,
    lastLook = [0, 0, 0];
  const resize = (q) => {
    if (level !== q) speed.reset();
    level = q;
    let k = [innerWidth, innerHeight, q, speed.scale].join();
    if (size == k) return;
    size = k;
    renderer.setPixelRatio(Math.min(devicePixelRatio, [0.75, 1.25, 2][q]) * speed.scale);
    renderer.setSize(innerWidth, innerHeight, false);
    // The full pass is for Ultra; here the browser adds the contrast for free.
    canvasEl.style.filter = q === 1 ? "contrast(1.05) saturate(1.07)" : "";
    camera.aspect = innerWidth / innerHeight;
  };
  function render(g, dt, opts) {
    const now = performance.now();
    speed.add(now - clock);
    clock = now;
    resize(opts.quality);
    let { people, orb, selected, mode, time: t, elapsed: e } = g;
    let shot = mode === "intro",
      pen = mode === "pens",
      look,
      eye,
      fov = 38,
      zoom = Math.max(1, 1.38 / camera.aspect);
    coin.visible = false;
    const macro = shot && e >= 12.5 && e < 14.5;
    if (macro && !turf) {
      turf = kickoffTurf();
      scene.add(turf);
    }
    if (turf) turf.visible = macro;

    marker.visible = halo.visible =
      !shot && !pen && !["goal", "replay", "close"].includes(mode);
    ball.position.set(
      orb.x,
      orb.y,
      orb.z + (shot && e >= 4.2 && e < 12.5 ? 1.32 : 0),
    );
    ball.quaternion.set(orb.qx, orb.qy, orb.qz, orb.qw).normalize();
    const sizeFactor =
      shot || pen || mode === "goal" || g.held ? 1 : opts.cam === 3 ? 1.06 : 1.26;
    ball.scale.setScalar(sizeFactor);
    ball.position.y += (sizeFactor - 1) * 0.115;
    ripple(g);
    if (shot && e < 2.5) {
      // Arriving from outside, over the city.
      const u = e / 2.5, a = 0.5 + u * 0.36, k = 246 - 62 * u;
      eye = [sin(a) * k, 44 + u * 40, cos(a) * k];
      look = [0, 20 - u * 14, 0];
      fov = 50;
    } else if (shot && e < 4.2) {
      let a = e * 0.19 - 0.8;
      eye = [sin(a) * 58, 32 - e * 3.2, cos(a) * 49];
      look = [0, 5 - e, 0];
      fov = 62;
    } else if (shot && e < 7.7) {
      eye = [2.6 - (e - 4.2) * 0.7, 1.18, people[22].z + 5.25 * zoom];
      look = [0, 1.06, people[22].z];
      fov = 36;
    } else if (shot && e < 12.5) {
      let u = Math.min(1, Math.max(0, (e - 9) / 1.8)),
        h = 1.255 + u * (1 - u) * 5.35;
      coin.visible = e < 11.95;
      coin.position.set(-0.335, h, 0.429);
      coin.rotation.x = pi * (u * 10 + g.first * u) + 0.37;
      let c = Math.sin(Math.max(0, Math.min(1, (e - 8.55) / 3.3)) * pi);
      eye = [
        -0.89 + 0.68 * c + 0.12 * (e - 8),
        1.62 + 0.72 * c,
        (4.55 - 2.95 * c) * zoom,
      ];
      look = [-0.21, h - 0.12, 0.36];
      fov = 34;
    } else if (macro) {
      const f = g.dir[g.first],
        u = (e - 12.5) / 2;
      eye = [
        f * (0.57 - 0.56 * u),
        0.147 + 0.108 * u,
        (1.02 + 0.31 * u) * zoom,
      ];
      look = [-0.16 * f, 0.15 + 0.046 * u, 0];
      fov = 31;
    } else if (mode === "replay") {
      let s = g.dir[g.winnerGoal],
        dx = 52.5 - s * orb.x;
      eye = [s * 59, 5 + Math.min(7, dx * 0.32), s * 11.5];
      look = [orb.x * 0.8 + 52.5 * s * 0.2, 1.1, orb.z * 0.82];
      fov = 49;
    } else if (pen) {
      eye = [28, 4.4, 1.35];
      look = [51, 1.05, 0];
      fov = 28;
    } else {
      let range = [0.74, 1, 1.32, 0.56][opts.cam] * Math.min(1.7, zoom);
      let x = Math.max(
          -46,
          Math.min(46, orb.x * 0.94 + (g.owner?.vx ?? orb.vx) * 0.26),
        ),
        z = orb.z * 0.95 + (g.owner?.vz ?? orb.vz) * 0.16;
      let target = vec(x, 0, z);
      if (prev !== mode && !(prev === "restart" && mode === "play"))
        center.copy(target);
      center.lerp(target, 1 - Math.exp(-dt * 5));
      let a = shot ? Math.min(1, (14.5 - e) / 2) : 0;
      eye = [
        center.x * 0.87,
        17.5 * range + a * 11,
        center.z + 21 * range + a * 13,
      ];
      look = [center.x, 0, center.z];
      fov = 40;
      if (opts.cam === 3 && !shot) {
        center.x = Math.min(orb.x + 3.4, Math.max(orb.x - 3.4, center.x));
        center.z = Math.min(orb.z + 2.5, Math.max(orb.z - 2.5, center.z));
        eye = [center.x * 0.98, 5.25, center.z + 10.2 * zoom];
        look = [center.x, 0.73, center.z];
        fov = 47;
      }
      if (mode === "goal") {
        // Three shots: running with him, the celebration from the stand side,
        // then a slow climb around the pile.
        const p = g.star, j = g.joy, a = e < 2.3 ? j.face : (j.side > 0 ? 0 : pi) + g.dir[p.team] * -0.3 + (e < 4.7 ? 0 : (e - 4.7) * 0.22), w = Math.max(0, e - 4.7);
        const far = e < 2.3 ? 5.6 : e < 4.7 ? 6.2 - (e - 2.3) * 0.3 : 6.6 + w * 1.3, d = [sin(a), cos(a)], s = e < 2.3 ? 1.5 : 0;
        const focus = [p.x, 1.05 + 0.35 * (e < 2.3), p.z];
        if (prev !== mode) hold = null;
        // Follow him softly: flips and turns must not shake the camera.
        hold = hold && e >= 0.05 && (e < 2.3) === (hold.e < 2.3) && (e < 4.7) === (hold.e < 4.7) ? { e, at: hold.at.map((v, i) => v + (focus[i] - v) * (1 - Math.exp(-dt * 9))) } : { e, at: focus };
        eye = [hold.at[0] + (d[0] * far - d[1] * s) * zoom, 1.35 + w * 1.9, hold.at[2] + (d[1] * far + d[0] * s) * zoom];
        look = [hold.at[0], 1.02, hold.at[2]];
        fov = e < 2.3 ? 27 : e < 4.7 ? 28 : 34;
      }
    }
    if (mode === "close") {
      // One take: ease down to the grass, circle slowly, then climb above it all.
      const c = g.scene0, end = g.after === "end" ? 7.2 : 5, soft = (a, b) => { const u = Math.max(0, Math.min(1, (e - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
      if (prev !== mode || !leave) {
        // Shoot from the side where nobody stands right in front of the lens.
        const spot = (a) => [c.x + sin(a) * 8.5 * zoom, c.z + cos(a) * 10 * zoom];
        const room = (a) => { const [x, z] = spot(a); return Math.abs(z) > 38 || Math.abs(x) > 57 ? -1 : Math.min(5, ...g.people.map((p) => Math.hypot(p.x - x, p.z - z))); };
        const turn = [0.5, -0.4, 1.1, -1, 1.7, -1.7].reduce((a, b) => (room(b) > room(a) + 0.3 ? b : a));
        leave = { eye: camera.position.toArray(), look: [...lastLook], fov: camera.fov, turn };
      }
      const down = soft(0.25, 1.9), up = soft(g.after === "end" ? 2.9 : 2, end), a = leave.turn - e * 0.09;
      const at = g.star ? [g.star.x, 1.2, g.star.z] : [c.x, 1.2, c.z - 2];
      const low = [c.x + sin(a) * 8.5 * zoom, 1.35, Math.max(-39, Math.min(39, c.z + cos(a) * 10 * zoom))];
      // After the last match out through the roof, over the city.
      const high = g.after === "end" ? [c.x * 0.3, 92, 165] : [c.x * 0.55, 25, Math.min(56, c.z * 0.5 + 33)];
      const mix3 = (p, q, u) => p.map((v, i) => v + (q[i] - v) * u);
      const near = mix3(leave.eye, low, down), over = g.after === "end";
      eye = mix3(near, high, up);
      // Straight up through the opening first, backwards only above the roof.
      if (over) eye[2] = near[2] + (high[2] - near[2]) * up ** 3.6;
      look = mix3(mix3(leave.look, at, down), over ? [c.x * 0.3, 0, -34] : [c.x * 0.4, 0, c.z * 0.3 - 4], up);
      fov = leave.fov + (42 - leave.fov) * down + 8 * up;
    } else leave = null;
    lastLook = look;
    const fk = mode === "restart" ? g.fk : null, mine = fk && g.last === 0 && fk.t === null;
    dots.visible = target.visible = !!mine;
    if (fk) {
      // Behind the taker, slightly to the side, with the goal in the frame.
      const s = g.dir[g.last], gx = s * 52.5 - orb.x, gz = -orb.z * 0.8, l = Math.hypot(gx, gz), a = gx / l, b = gz / l;
      eye = [orb.x - a * 7.4 * zoom - b * 1.5, 2.75, orb.z - b * 7.4 * zoom + a * 1.5];
      look = [orb.x + a * 12, 1.2, orb.z + b * 12];
      fov = 40;
      marker.visible = halo.visible = false;
      if (mine) {
        const n = Math.floor(fk.path.length * (fk.pen ? 0.5 : 0.72));
        for (let i = 0; i < 26; i++) {
          const q = fk.path[Math.floor(((i + 1) / 26) * n)] || fk.path[0], k = 1 - i / 34;
          dots.setMatrixAt(i, spot.makeScale(k, k, k).setPosition(...q));
        }
        dots.instanceMatrix.needsUpdate = true;
        target.position.set(s * 52.4, fk.y, fk.z);
      }
    }
    if (mode === "foul") {
      const { p, q, card } = g.offence, o = card && e > 1.1 ? people[22] : q, w = card && e > 1.1 ? 5.6 : 7.5;
      const c = card && e > 1.1 ? [(o.x + p.x) / 2, 1.25, (o.z + p.z) / 2] : [(o.x + p.x) / 2, 0.75, (o.z + p.z) / 2];
      const dx = p.x - o.x, dz = p.z - o.z, l = Math.hypot(dx, dz) || 1, f = -dz / l || 0, h = dx / l || 1, flip = h < 0 ? -1 : 1;
      eye = [c[0] + f * flip * w * zoom, card && e > 1.1 ? 1.75 : 2.3, c[2] + h * flip * w * zoom];
      look = c;
      fov = 34;
      marker.visible = halo.visible = false;
    }
    // Close cameras stay on the grass, never inside the boards or the stands.
    if (fk || ["foul", "goal", "replay"].includes(mode)) {
      eye[0] = Math.max(-58.6, Math.min(58.6, eye[0]));
      eye[2] = Math.max(-39.6, Math.min(39.6, eye[2]));
    }
    if (shot && e >= 12.5) coin.visible = false;
    marker.scale.setScalar(opts.cam === 3 ? 0.64 : 1);
    marker.position.set(selected.x, opts.cam === 3 ? 2.16 : 2.4, selected.z);
    halo.position.set(selected.x, 0.024, selected.z);
    const next = marker.visible && g.upcoming();
    second.visible = !!next;
    if (next) second.position.set(next.x, 2.3, next.z);
    camera.position.set(...eye);
    camera.fov = fov;
    const out = (shot && e < 2.5) || eye[1] > 32;
    camera.near = out ? 2 : 0.06;
    stands(g, t, dt, opts.quality, out, eye);
    stands.leaves(camera, look, t, eye[1] < 3.4 && !macro ? opts.quality : 0);
    camera.updateProjectionMatrix();
    camera.lookAt(...look);
    const range = Math.hypot(eye[0] - look[0], eye[1] - look[1], eye[2] - look[2]);
    draw(people, t, mode === "replay" ? dt * 0.76 : dt, ball.position, camera, opts.quality, renderer.domElement.height, look,
      range * Math.tan((fov * pi) / 360) * camera.aspect * 1.15 + 2, {
        live: mode === "play" || mode === "restart" || mode === "foul" || mode === "replay" || pen,
        owner: mode === "play" ? g.owner : null,
        speed: Math.hypot(orb.vx, orb.vz),
        gaze: !(shot && e < 7.7),
      });
    if (coin.visible && people[22].palm) {
      const hand=people[22].palm;
      const flight = Math.max(0,1-Math.abs(e-9.9)/0.9);
      coin.position.lerp(vec(hand.x,hand.y+0.04,hand.z),1-Math.min(1,flight*4));
    }
    if (g.held?.grip && g.held.holding) {
      // At the chest behind both gloves, then in the throwing hand.
      const h = g.held, [l, r] = h.grip, one = h.send && h.send.kind !== "punt", u = h.send ? h.send.t / h.send.T : 0;
      const w = one ? Math.min(1, u * 3.5) : 0, fx = sin(h.rot), fz = cos(h.rot), low = l[1] < 0.7 && !h.send;
      if (!(h.send?.kind === "punt" && u > 0.5)) {
        const a = low ? 0.03 : h.send?.kind === "punt" ? 0.02 : -0.05, mid = [0, 1, 2].map((i) => (l[i] + r[i]) / 2 + (r[i] - (l[i] + r[i]) / 2) * w);
        ball.position.set(mid[0] + fx * (a + 0.13 * w), Math.max(0.12, mid[1] + 0.03 * w), mid[2] + fz * (a + 0.13 * w));
      }
    }
    paint(scene, camera, opts.quality > 1);
    prev = mode;
  }
  // Where the mouse points: on the grass, or on the goal line for set pieces.
  const ray = new T.Raycaster(), lawnPlane = new T.Plane(vec(0, 1, 0), 0), hit = vec();
  const cast = (nx, ny, plane) => {
    ray.setFromCamera({ x: nx * 2 - 1, y: 1 - ny * 2 }, camera);
    return ray.ray.intersectPlane(plane, hit) ? { x: hit.x, y: hit.y, z: hit.z } : null;
  };
  render.point = (nx, ny) => cast(nx, ny, lawnPlane);
  render.goal = (nx, ny, x) => cast(nx, ny, new T.Plane(vec(1, 0, 0), -x));
  render.camera = camera;
  render.place = stadium + "/" + time;
  // Everything but the renderer and the painted pitch is rebuilt elsewhere.
  render.dispose = () => {
    scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.isInstancedMesh) o.dispose();
      for (const m of [o.material].flat()) if (m) {
        if (m.map && m.map !== lawn) m.map.dispose();
        m.dispose();
      }
    });
    sun.shadow.map?.dispose();
    paint.dispose();
  };
  return render;
}