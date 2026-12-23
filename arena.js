// The stands: stepped terraces, thousands of individual spectators, dugouts,
// giant screens and flags. Everything reacts to what happens on the pitch.
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const tau = Math.PI * 2, { sin, cos, abs, hypot, min, max, floor, random: rand } = Math;
import { bowl, ground, open } from "./grounds.js";
const ROWS = 17, BLOCKS = 28, SEG = 12;
const paint = (w, h, fn) => {
  const a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  const c = a.getContext("2d"), t = new T.CanvasTexture(a);
  fn?.(c, w, h);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return [t, c];
};
function terraces(tier, tint) {
  const ring = ground.tiers[tier], { y: y0, d: d0 } = ring, RISE = ring.rise / ROWS, RUN = ring.run / ROWS, p = [], col = [], idx = [], n = BLOCKS * SEG, c = new T.Color();
  const quad = (a, b, y, d, Y, D, hex, k) => {
    const at = p.length / 3;
    for (const [ang, h, e] of [[a, y, d], [a, Y, D], [b, y, d], [b, Y, D]]) {
      const [x, z] = bowl(ang, e);
      p.push(x, h, z);
      c.set(hex).multiplyScalar(k);
      col.push(c.r, c.g, c.b);
    }
    idx.push(at, at + 1, at + 2, at + 2, at + 1, at + 3);
  };
  for (let r = 0; r < ROWS; r++) {
    // Rows further back sit in the shade of the tier above.
    const y = y0 + r * RISE, d = d0 + r * RUN, k = 1 - 0.55 * (r / ROWS) ** 1.6;
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n, b = ((i + 1) * tau) / n, aisle = i % SEG === 0;
      if (open(ring, (a + b) / 2)) continue;
      const [base, back] = ground.seat((a + b) / 2, floor(i / SEG), tier);
      quad(a, b, y, d, y, d + RUN, aisle ? "#8d97a6" : "#39455c", k);
      if (aisle) quad(a, b, y + RISE, d + RUN - 0.05, y + RISE + 0.004, d + RUN + 0.02, "#e8c33a", k);
      quad(a, b, y, d + RUN, y + RISE, d + RUN, aisle ? "#76808f" : base, k * 0.8);
      // Seat backs give each row its rhythm.
      if (!aisle) quad(a, b, y + 0.12, d + RUN * 0.62, y + 0.5, d + RUN * 0.74, back, k);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return new T.Mesh(g, new T.MeshBasicMaterial({ color: tint, vertexColors: true, side: T.DoubleSide }));
}
// kind: 0 clothes, 1 skin, 2 arms, 3 hair
function person(near) {
  const parts = [];
  const add = (g, kind) => {
    g = g.index ? g.toNonIndexed() : g;
    g.deleteAttribute("uv");
    g.setAttribute("kind", new T.Float32BufferAttribute(new Array(g.attributes.position.count).fill(kind), 1));
    parts.push(g);
  };
  if (near) {
    const torso = new T.CylinderGeometry(0.2, 0.17, 0.62, 6, 1, true).scale(1, 1, 0.62).translate(0, 0.86, 0);
    add(torso, 0);
    add(new T.ConeGeometry(0.2, 0.1, 6, 1, true).scale(1, 1, 0.62).translate(0, 1.22, 0), 0);
    add(new T.CylinderGeometry(0.17, 0.15, 0.5, 5, 1, true).scale(1, 1, 0.7).translate(0, 0.3, 0), 3);
    add(new T.IcosahedronGeometry(0.115, 1).scale(0.88, 1.15, 1).translate(0, 1.4, 0.01), 1);
    add(new T.SphereGeometry(0.124, 6, 3, 0, tau, 0, 1.55).scale(0.92, 1.12, 1).translate(0, 1.42, -0.018), 3);
    for (const s of [-1, 1]) add(new T.CylinderGeometry(0.045, 0.05, 0.56, 4, 1, true).translate(s * 0.25, 0.92, 0.04), 2);
  } else {
    add(new T.PlaneGeometry(0.42, 0.72).translate(0, 0.86, 0), 0);
    add(new T.CircleGeometry(0.13, 6).scale(0.88, 1.15, 1).translate(0, 1.36, 0.02), 1);
    add(new T.CircleGeometry(0.135, 5, 0, Math.PI).translate(0, 1.39, 0.03), 3);
  }
  return mergeGeometries(parts);
}
const uniforms = { uTime: { value: 0 }, uJoy: { value: new T.Vector2() }, uNight: { value: 0 } };
function clothes(tint) {
  const m = new T.MeshBasicMaterial({ color: tint, side: T.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
attribute float kind; attribute vec4 aLook; attribute vec3 aSkin; uniform float uTime; uniform vec2 uJoy; uniform float uNight; varying vec3 vTone; varying float vFlash;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
float seed=aLook.x, joy=mix(uJoy.x,uJoy.y,aLook.y)*aLook.w, beat=uTime*(5.5+seed*2.5)+seed*40.;
if(kind>1.5&&kind<2.5){ float up=max(joy,step(.94,seed)*.9); float h=(transformed.y-1.18);
  transformed.y=mix(transformed.y,1.18-h,up); transformed.x*=1.+up*.35*abs(h)*2.*(.7+.3*sin(beat)); }
transformed.x+=sin(uTime*(.6+seed)+seed*30.)*.025*transformed.y;
transformed.y+=abs(sin(beat))*.24*joy-.30*(1.-joy)*step(seed,.8);
vec3 hairs=mix(vec3(.02,.016,.015),vec3(.16,.08,.03),fract(seed*7.3));
vTone=kind<.5?instanceColor:kind<1.5?aSkin:kind<2.5?mix(instanceColor,aSkin,step(.5,fract(seed*13.))):hairs;
vec3 wn=normalize(mat3(instanceMatrix)*normal); vTone*=aLook.z*(.62+.38*abs(wn.y)+.22*wn.x*sign(wn.x))*(.82+.18*smoothstep(.4,1.3,position.y));
// After dark a few phones and cameras flash, more of them after a goal.
float spark=fract(sin(floor(uTime*7.)*.137+seed*913.7)*4375.5); vFlash=uNight*step(.9988-.004*joy,spark)*step(.5,kind)*step(kind,1.5);`)
      .replace("#include <project_vertex>", `#include <project_vertex>
// Nobody stands up right in front of the television camera.
if(distance(cameraPosition,instanceMatrix[3].xyz)<13.) gl_Position=vec4(2.,2.,2.,1.);`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vTone; varying float vFlash;")
      .replace("#include <color_fragment>", "diffuseColor.rgb=mix(vTone*diffuse,vec3(2.6),vFlash);");
  };
  return m;
}
const skins = ["#e8b794", "#d9a17c", "#c68b62", "#a86d49", "#7c4a30", "#5a3423", "#efc3a2", "#dba684"].map((c) => new T.Color(c));
const casual = ["#1b2438", "#303846", "#e9edf2", "#7b8796", "#8b2f34", "#27583e", "#20314f", "#42546f"].map((c) => new T.Color(c));
function people(group, tier, material) {
  const ring = ground.tiers[tier], { y: y0, d: d0 } = ring, RISE = ring.rise / ROWS, RUN = ring.run / ROWS, spots = Array.from({ length: 8 }, () => []);
  for (let r = 0; r < ROWS - (tier ? 0 : 1); r++) {
    const d = d0 + r * RUN + 0.3, y = y0 + r * RISE, N = 1400;
    let [px, pz] = bowl(0, d), run = 0;
    for (let i = 1; i <= N; i++) {
      const a = (i * tau) / N, [x, z] = bowl(a, d);
      run += hypot(x - px, z - pz);
      px = x;
      pz = z;
      if (run < 0.6) continue;
      run = 0;
      const block = (a / tau) * BLOCKS;
      if (open(ring, a) || (block % 1) * SEG < 1.15 || rand() < 0.05) continue;
      // Visiting supporters share a corner of the ground.
      const away = floor(block) >= 17 && floor(block) <= 20;
      spots[min(7, floor((a / tau) * 8))].push({ x, y, z, away, k: 1 - 0.5 * (r / ROWS) ** 1.6 });
    }
  }
  const geo = person(tier === 0), out = [], o = new T.Object3D();
  for (const list of spots) {
    // Shuffled, so that drawing fewer of them thins the crowd evenly.
    for (let i = list.length - 1; i > 0; i--) {
      const j = floor(rand() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    const g = geo.clone(), m = new T.InstancedMesh(g, material, list.length), look = new Float32Array(list.length * 4), skin = new Float32Array(list.length * 3);
    list.forEach((s, i) => {
      const k = 0.93 + rand() * 0.14;
      o.position.set(s.x, s.y, s.z);
      o.rotation.set(0, Math.atan2(-s.x * 0.75, -s.z), 0);
      o.scale.set(k, k, k);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      look.set([rand(), s.away ? 1 : 0, s.k, 0.55 + rand() * 0.45], i * 4);
      skins[floor(rand() * skins.length)].toArray(skin, i * 3);
      s.pick = rand();
    });
    g.setAttribute("aLook", new T.InstancedBufferAttribute(look, 4));
    g.setAttribute("aSkin", new T.InstancedBufferAttribute(skin, 3));
    m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(list.length * 3).fill(1), 3);
    m.computeBoundingSphere();
    m.userData = { list, total: list.length };
    group.add(m);
    out.push(m);
  }
  return out;
}
function dugout(scene, x) {
  const g = new T.Group(), solid = (geo, color, px, py, pz, o = {}) => {
    const m = new T.Mesh(geo, new T.MeshLambertMaterial({ color, ...o }));
    m.position.set(px, py, pz);
    g.add(m);
    return m;
  };
  const shell = new T.CylinderGeometry(1.5, 1.5, 9, 14, 1, true, 0, Math.PI * 0.62).rotateZ(Math.PI / 2);
  solid(shell, "#9fd2ff", 0, 0.42, 0.35, { transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false }).rotation.x = -0.15 - Math.PI / 2;
  for (const s of [-4.5, -1.5, 1.5, 4.5]) solid(new T.TorusGeometry(1.5, 0.035, 6, 14, Math.PI * 0.62).rotateY(Math.PI / 2), "#dfe8f2", s, 0.42, 0.35).rotation.x = -Math.PI / 2 + 0.2;
  solid(new T.BoxGeometry(9, 0.1, 1.9), "#26334a", 0, 0.05, -0.1);
  for (let i = 0; i < 11; i++) {
    const u = -4.1 + i * 0.82;
    solid(new T.BoxGeometry(0.62, 0.12, 0.55), "#12192a", u, 0.5, -0.35);
    solid(new T.BoxGeometry(0.62, 0.85, 0.1), "#1a2540", u, 0.95, -0.66).rotation.x = -0.14;
  }
  // Substitutes and staff on the bench.
  const seated = [];
  for (let i = 0; i < 9; i++) {
    const u = -4.1 + (i + (i > 4 ? 2 : 0)) * 0.82, coat = i < 6 ? "coat" : "suit";
    const body = new T.CapsuleGeometry(0.19, 0.34, 3, 8);
    solid(body, "#ffffff", u, 0.86, -0.34).userData[coat] = 1;
    solid(new T.SphereGeometry(0.115, 10, 8), "#" + skins[(i * 3) % 8].getHexString(), u, 1.32, -0.3);
    solid(new T.SphereGeometry(0.121, 10, 6, 0, tau, 0, 1.5), "#1b1512", u, 1.34, -0.32);
    for (const s of [-0.09, 0.09]) {
      solid(new T.BoxGeometry(0.14, 0.14, 0.44), "#10182a", u + s, 0.6, -0.08);
      solid(new T.BoxGeometry(0.11, 0.46, 0.12), "#10182a", u + s, 0.34, 0.12);
    }
  }
  g.traverse((o) => o.userData.coat && seated.push(o.material));
  g.position.set(x, 0, -36.1);
  scene.add(g);
  return seated;
}
export function arena(scene, light) {
  const tint = new T.Color(...light.stand), rich = new T.Group(), mesh3 = [], cloth = clothes(tint);
  uniforms.uNight.value = light.lamp === 1 ? 1 : 0;
  scene.add(rich);
  for (let t = 0; t < 3; t++) {
    rich.add(terraces(t, tint));
    mesh3.push(...people(rich, t, cloth));
  }
  const benches = [dugout(scene, -13), dugout(scene, 13)];
  // Fourth official's table and stewards' line stay out of the linesman's way.
  const [boardMap, bc] = paint(1024, 448);
  for (const s of [-1, 1]) {
    const frame = new T.Mesh(new T.BoxGeometry(0.8, 8, 17.6), new T.MeshBasicMaterial({ color: "#0b1220" })), face = new T.Mesh(new T.PlaneGeometry(16.8, 7.35), new T.MeshBasicMaterial({ map: boardMap }));
    frame.position.set(s * ground.screens.x, ground.screens.y, 0);
    face.position.set(s * (ground.screens.x - 0.45), ground.screens.y, 0);
    frame.rotation.z = s * 0.2;
    face.rotation.set(0, (-s * Math.PI) / 2, 0);
    face.rotateX(0.2);
    scene.add(frame, face);
  }
  // Supporters' flags wave above the lower tiers.
  const wave = (map, color = 0xffffff) => {
    const m = new T.MeshBasicMaterial({ map, color, side: T.DoubleSide });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float uTime; varying float vFold;")
        .replace("#include <begin_vertex>", `#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z, w=position.x*3.1-uTime*6.+ph; float amp=.13*position.x;
transformed.z+=sin(w)*amp; transformed.y+=sin(uTime*1.7+ph)*.35*position.x*.5; vFold=cos(w)*min(1.,position.x);`);
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vFold;")
        .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb*=.78+.2*vFold;");
    };
    return m;
  };
  const cloths = [0, 1].map((k) => {
    const [map, c] = paint(192, 128), n = k ? 16 : 64, geo = new T.PlaneGeometry(1.9, 1.25, 10, 3).translate(0.95, 0, 0), m = new T.InstancedMesh(geo, wave(map, tint.clone().lerp(new T.Color(1, 1, 1), 0.35)), n), o = new T.Object3D();
    const poles = new T.InstancedMesh(new T.CylinderGeometry(0.02, 0.025, 2.6, 5).translate(0, -0.65, 0), new T.MeshBasicMaterial({ color: "#d8dde4" }), n);
    for (let i = 0; i < n; i++) {
      const b = k ? 17 + rand() * 3.8 : (21.3 + rand() * 23.4) % BLOCKS, t = rand() < 0.62 ? 0 : 1, r = 2 + floor(rand() * 13);
      const [x, z] = bowl((b / BLOCKS) * tau, ground.tiers[t].d + (r * ground.tiers[t].run) / ROWS + 0.3);
      o.position.set(x, ground.tiers[t].y + (r * ground.tiers[t].rise) / ROWS + 3, z);
      o.rotation.set(0, Math.atan2(-x, -z) + (rand() - 0.5) * 0.9, (rand() - 0.5) * 0.3);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      poles.setMatrixAt(i, o.matrix);
    }
    m.frustumCulled = poles.frustumCulled = false;
    rich.add(m, poles);
    return [map, c];
  });
  // Corner flags.
  const corner = new T.InstancedMesh(new T.PlaneGeometry(0.42, 0.3, 8, 2).translate(0.21, 0, 0), wave(paint(8, 8, (c) => { c.fillStyle = "#ff4a18"; c.fillRect(0, 0, 8, 8); })[0]), 4);
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b], i) => corner.setMatrixAt(i, new T.Matrix4().makeTranslation(52.5 * a, 1.42, 34 * b)));
  corner.frustumCulled = false;
  scene.add(corner);
  const stripes = (c, map, css, w, h, x = 0, y = 0) => {
    // The menu flags are CSS gradients: angle, then colour and stops.
    const vertical = css.startsWith("0deg"), hard = css.replace(/^\d+deg,/, "").split(",").map((s) => s.trim().split(/\s+/));
    let from = 0;
    hard.forEach(([color, a, b], i) => {
      const end = i === hard.length - 1 ? 1 : parseFloat(b || a) / 100;
      c.fillStyle = color;
      if (vertical) c.fillRect(x, y + h * (1 - end), w, h * (end - from) + 1);
      else c.fillRect(x + w * from, y, w * (end - from) + 1, h);
      from = end;
    });
    if (map) map.needsUpdate = true;
  };
  let dressed = "", shown = "", quality = -1;
  const shade = new T.Color();
  function dress(g) {
    const key = g.sides.map((s) => s.code + s.shirt + (s.shirt2 || "")).join();
    if (key === dressed) return;
    dressed = key;
    g.sides.forEach((s, k) => {
      stripes(cloths[k][1], cloths[k][0], s.colors, 192, 128);
      benches[k].forEach((m) => m.color.set(k ? "#d8dde6" : s.shirt));
    });
    const wear = g.sides.map((s) => [s.shirt, s.pattern ? s.shirt2 : s.shirt, s.shirt, "#f3f5f8", s.shirt, s.socks].map((c) => new T.Color(c)));
    for (const m of mesh3) {
      m.userData.list.forEach((s, i) => {
        const u = s.pick * 1.0, set = wear[s.away ? 1 : 0];
        shade.copy(u < 0.68 ? set[floor((u / 0.68) * 6)] : casual[floor(((u - 0.68) / 0.32) * 8)]);
        shade.multiplyScalar(0.72 + ((u * 97) % 1) * 0.28);
        m.setColorAt(i, shade);
      });
      m.instanceColor.needsUpdate = true;
    }
  }
  function board(g) {
    const goal = g.mode === "goal" || g.mode === "replay", foul = g.mode === "foul" && g.offence.card, key = [g.score.join(), g.stamp(), g.pen, g.added, goal, foul].join("|") + dressed;
    if (key === shown) return;
    shown = key;
    const c = bc, t = g.sides;
    c.fillStyle = goal ? "#0c2f7a" : "#071226";
    c.fillRect(0, 0, 1024, 448);
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    if (goal) {
      c.fillStyle = "#cdff0c";
      c.font = "190px Anton, Arial Narrow, Arial";
      c.fillText("GOOOL!", 512, 230);
      c.fillStyle = "#fff";
      c.font = "84px Anton, Arial Narrow, Arial";
      c.fillText(g.scorer.player.name.toUpperCase(), 512, 370, 960);
    } else {
      [140, 884].forEach((x, k) => {
        stripes(c, null, t[k].colors, 170, 112, x - 85, 84);
        c.fillStyle = "#fff";
        c.font = "78px Anton, Arial Narrow, Arial";
        c.fillText(t[k].code, x, 290);
      });
      c.fillStyle = "#fff";
      c.font = "200px Anton, Arial Narrow, Arial";
      c.fillText(g.score.join(" - "), 512, 270);
      c.fillStyle = foul ? (foul === "red" ? "#ff3b46" : "#ffe000") : "#cdff0c";
      c.font = "62px Anton, Arial Narrow, Arial";
      c.fillText(foul ? "CARTELLINO " + (foul === "red" ? "ROSSO" : "GIALLO") : g.pen ? "RIGORI  " + g.pen.join(" - ") : g.stamp() + "'" + (g.added && !g.stamp().includes("+") ? "   +" + g.added : ""), 512, 390);
    }
    boardMap.needsUpdate = true;
  }
  return (g, t, dt, q) => {
    if (q !== quality) {
      quality = q;
      rich.visible = q > 0;
      for (const m of mesh3) m.count = floor(m.userData.total * [0, 0.7, 1][q]);
    }
    dress(g);
    board(g);
    uniforms.uTime.value = t % 1000;
    // Joy for a goal, a murmur when the ball gets close.
    const joy = uniforms.uJoy.value, over = g.mode === "close" && g.winner != null, scored = over || g.mode === "goal" || g.mode === "replay", k = 1 - Math.exp(-dt * 3);
    [0, 1].forEach((team) => {
      const near = g.mode === "play" && g.last === team ? max(0, (g.dir[team] * g.orb.x - 26) / 26) * 0.35 : 0;
      const want = scored ? ((over ? g.winner : g.winnerGoal) === team ? 1 : 0) : g.mode === "intro" ? 0.45 : near;
      joy.setComponent(team, joy.getComponent(team) + (want - joy.getComponent(team)) * k);
    });
    return rich.visible;
  };
}
