// Everything beyond the stadium: sky, plaza, car parks, streets, a city with
// lit windows, trees, traffic, people on their way in and hills on the horizon.
// Patterns are computed in the shaders, so nothing has to be downloaded.
import * as T from "three";
import { bowl, ground } from "./grounds.js";
const { sin, cos, abs, hypot, floor, max, min, PI: pi } = Math, tau = pi * 2;
const HASH = `
float oh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float on(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(oh(i),oh(i+vec2(1,0)),f.x),mix(oh(i+vec2(0,1)),oh(i+vec2(1,1)),f.x),f.y); }
float ofbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*on(p); p=p*2.03+17.3; a*=.5; } return s; }`;
// The same city every time, whatever Math.random does elsewhere.
const dice = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const HALF = [215, 190], CELL = 84;
// Distance to the nearest street along one axis.
const street = (a, r) => {
  const c = a > r ? CELL : (r * 2) / 6, o = a > r ? a - r : a;
  return abs(((((o + c / 2) % c) + c) % c) - c / 2);
};
export function outside(scene, light) {
  const uniforms = { uTime: { value: 0 }, uNight: { value: light.lamp }, uSun: { value: new T.Vector3(...light.sun[2]).normalize() } };
  const tone = new T.Color(...light.stand), glowing = light.lamp > 0.3, all = new T.Group(), random = dice(26 + ground.square);
  const near = new T.Color(light.fog[0]);
  scene.add(all);
  const shaded = (o, vertex, fragment) => {
    const m = new T.MeshBasicMaterial(o);
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime; uniform vec3 uSun; varying vec3 vAt,vFace,vSize; varying float vDice;" + (vertex[0] || ""))
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n" + vertex[1]);
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uTime,uNight; uniform vec3 uSun; varying vec3 vAt,vFace,vSize; varying float vDice;" + HASH)
        .replace("#include <color_fragment>", "#include <color_fragment>\n" + fragment);
    };
    // Same base material, different code: three.js has to be told.
    m.customProgramCacheKey = () => fragment + vertex.join();
    return m;
  };
  const WORLD = "vAt=(modelMatrix*vec4(transformed,1.)).xyz; vFace=normal; vSize=vec3(1.); vDice=0.;";
  const PLACED = "vec4 oAt=instanceMatrix*vec4(transformed,1.); vAt=oAt.xyz; vec3 oScale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vFace=normalize(mat3(instanceMatrix)*(normal/(oScale*oScale))); vSize=oScale; vDice=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);";
  const add = (g, m, n) => {
    const o = n ? new T.InstancedMesh(g, m, n) : new T.Mesh(g, m);
    if (n) o.frustumCulled = false;
    all.add(o);
    return o;
  };
  // Sky: gradient, drifting clouds, the sun or the moon and the stars.
  const c = light.sky.map((s) => new T.Color(s)), v3 = (k) => `vec3(${[k.r, k.g, k.b].map((v) => v.toFixed(4))})`;
  const sky = new T.Mesh(new T.SphereGeometry(980, 40, 28), shaded({ side: T.BackSide, fog: false, depthWrite: false }, ["", WORLD.replace("(modelMatrix*vec4(transformed,1.)).xyz", "normalize(position)")], `
vec3 d=normalize(vAt); float h=d.y;
vec3 k=mix(${v3(c[2])},${v3(c[1])},smoothstep(-.02,.26,h)); k=mix(k,${v3(c[0])},smoothstep(.2,.85,h));
float s=max(0.,dot(d,normalize(uSun*vec3(1.,${light.lamp > 0 && light.lamp < 1 ? ".32" : "1."},1.))));
if(uNight<.9){ k+=vec3(1.,.72,.42)*(pow(s,900.)*3.+pow(s,24.)*.22+pow(s,5.)*.1); }
else {
  vec2 q=vec2(atan(d.x,d.z)*90.,h*150.), i=floor(q); float r=oh(i);
  k+=vec3(.8,.88,1.)*step(.982,r)*smoothstep(.45,.05,length(fract(q)-.5-(vec2(oh(i+3.),oh(i+7.))-.5)*.5))*(.35+.65*oh(i+11.))*smoothstep(.03,.25,h);
  float m=dot(d,normalize(vec3(-.55,.42,-.72))); k+=vec3(.9,.95,1.)*(smoothstep(.99962,.99975,m)*(.75+.25*on(d.xy*160.))+pow(max(m,0.),260.)*.16);
  k+=vec3(.16,.11,.06)*exp(-max(h,0.)*11.); // The glow of the city.
}
if(h>.015){ vec2 q=d.xz/(h+.12)*1.15+uTime*vec2(.0035,.0012); float n=ofbm(q+ofbm(q*1.7)*.55), a=smoothstep(.5,.8,n)*smoothstep(.015,.2,h), up=ofbm(q+uSun.xz*.12);
  vec3 lit=mix(vec3(1.02),vec3(.66,.72,.8),smoothstep(.4,.75,up)); lit=mix(lit,mix(vec3(1.1,.62,.42),vec3(.42,.26,.38),smoothstep(.4,.72,up)),step(.01,uNight)); lit=mix(lit,vec3(.045,.055,.09),step(.9,uNight));
  k=mix(k,lit,a*.86); }
diffuseColor.rgb=k;`));
  // Drawn last: only the pixels nothing else covers are worth computing.
  sky.renderOrder = 9;
  scene.add(sky);
  // The ground: plaza, car parks, lawns, avenue, blocks.
  const land = add(new T.CircleGeometry(960, 64).rotateX(-pi / 2), shaded({ color: tone }, ["", WORLD], `
vec2 p=vAt.xz, a=abs(p), R=vec2(215.,190.); float px=length(fwidth(p)), soft=1.-smoothstep(.15,1.2,px), e=length(p/vec2(152.,130.));
vec2 cell=mix(R/3.,vec2(84.),step(R,a)), q=abs(mod(mix(a,a-R,step(R,a))+cell*.5,cell)-cell*.5); float box=max(a.x-R.x,a.y-R.y), n=ofbm(p*.045), fine=on(p*2.4)*soft;
vec3 g=mix(vec3(.10,.19,.07),vec3(.17,.26,.09),n)*(.86+.28*fine), asphalt=vec3(.075,.08,.09)*(.9+.25*n+.12*fine), stone=vec3(.36,.355,.34);
if(e<1.){ float r=length(p), t=atan(p.y,p.x); vec2 tile=abs(fract(p/3.)-.5); g=stone*(.82+.26*n+.1*fine); g*=1.-.3*soft*step(.485,max(tile.x,tile.y)); g=mix(g,vec3(.22,.24,.28),.55*step(.88,abs(sin(t*28.)))*step(e,.97)); g=mix(g,vec3(.5,.49,.46),step(.975,e)); }
else if(box<-9.){ // Car parks on the short sides, lawns with paths on the long ones.
  if(a.x>158.&&a.x<203.&&a.y<160.){ g=asphalt; float bay=mod(a.x-158.,15.); g=mix(g,vec3(.62),soft*step(bay,10.2)*step(.2,bay)*(1.-step(.09,abs(mod(p.y,2.8)-1.4)))); g=mix(g,vec3(.62),soft*(1.-step(.1,abs(bay-5.1)))); }
  else { float path=min(abs(sin(p.x*.021+p.y*.034))*24.,min(a.x*1.,abs(a.x-abs(a.y-128.)*1.2-60.))); g=mix(g,stone*.85,1.-smoothstep(2.2,2.7,path)); }
}
else { float d=box<9.?abs(box):min(q.x,q.y); bool main=box<9.; float w=main?8.:4.6; if(!main) { g=mix(vec3(.17,.17,.165),g,step(.52,oh(floor((p+R)/84.)+3.)))*(.85+.3*n); g=mix(stone*.8,g,step(w+2.6,d)); }
  if(d<w){ g=asphalt; float along=main?(a.x-R.x>a.y-R.y?p.y:p.x):(q.x<q.y?p.y:p.x); float mark=main?min(abs(d-4.),abs(d-7.6)+step(7.,d)*0.):d; g=mix(g,vec3(.7),soft*step(mark,.12)*(main&&d>7.?1.:step(.5,fract(along/7.)))); } }
// Street lamps paint pools of light at night.
vec2 lp=abs(mod(p,28.)-14.); float lamps=exp(-dot(lp,lp)*.012);
diffuseColor.rgb*=g*2.1; diffuseColor.rgb+=g*vec3(1.35,.95,.55)*uNight*(e<1.?.75:.55)*lamps*2.2; diffuseColor.rgb+=stone*vec3(.5,.7,1.)*uNight*smoothstep(1.,.5,e)*.35;`));
  land.position.y = -0.5;
  // Where buildings, parks and trees go.
  const homes = [], trees = [], milano = !!ground.roof;
  const tree = (x, z, s) => trees.push([x, z, s * (0.8 + random() * 0.5)]);
  const lines = (r, axis) => {
    const out = [];
    for (let v = r; v < 640; v += CELL) out.push(v + CELL / 2, -v - CELL / 2);
    for (let v = -r + r / 6 + r / 6; v < r; v += r / 3) out.push(v - 0);
    return out.map((v) => [v, abs(v) > r ? CELL : r / 3]);
  };
  for (const [x, w] of lines(HALF[0])) for (const [z, d] of lines(HALF[1])) {
    if (abs(x) < HALF[0] && abs(z) < HALF[1]) continue;
    const far = hypot(x, z);
    if (far > 690) continue;
    // One block in five is a garden.
    if (random() < 0.2) {
      for (let i = 0; i < 16; i++) tree(x + (random() - 0.5) * (w - 22), z + (random() - 0.5) * (d - 22), 1.1);
      continue;
    }
    // The business district sits behind the far stand.
    const centre = hypot(x - 130, z + 400) < (milano ? 150 : 230), W = (w - 18) / 2, D = (d - 18) / 2;
    if (!centre && random() < 0.4) {
      // Blocks of flats around a courtyard.
      const h = 13 + random() * 13, k = random();
      for (const s of [-1, 1]) {
        homes.push([x, z + s * (D - 6), W * 2, 12, h + random() * 4, k, 0]);
        if (random() < 0.75) homes.push([x + s * (W - 6), z, 12, D * 2 - 24, h + random() * 4, k, 0]);
      }
      for (let i = 0; i < 4; i++) tree(x + (random() - 0.5) * 18, z + (random() - 0.5) * 16, 0.9);
      continue;
    }
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      if (random() < 0.12) {
        tree(x + (i * W) / 2, z + (j * D) / 2, 1.3);
        continue;
      }
      const tall = centre && random() < 0.55, h = tall ? 60 + random() ** 1.6 * 110 : centre ? 22 + random() * 30 : 9 + random() ** 2 * 30;
      const a = W * (tall ? 0.6 : 0.72 + random() * 0.24), b = D * (tall ? 0.6 : 0.72 + random() * 0.24), X = x + (i * W) / 2 + i * 1.5, Z = z + (j * D) / 2 + j * 1.5;
      homes.push([X, Z, a, b, h, random(), tall ? 1 : 0]);
      // Setbacks and plant rooms break up the boxes.
      if (tall) homes.push([X, Z, a * 0.72, b * 0.72, h * (1.1 + random() * 0.12), random(), 1]);
      else if (random() < 0.6) homes.push([X + (random() - 0.5) * a * 0.4, Z, a * 0.28, b * 0.3, h + 2.6, 0.99, 2]);
    }
  }
  const o = new T.Object3D(), shade = new T.Color();
  const walls = ["#c8b89a", "#b98f6d", "#d8cfbf", "#a9a7a2", "#c3a28a", "#8d7768", "#d9c08f", "#b5b9bd"], glass = ["#5b7f9d", "#486a80", "#7597a8", "#3f566b"];
  const city = add(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), shaded({ color: tone }, ["", PLACED], `
{ bool top=vFace.y>.5; vec3 f=abs(vFace); float u=f.x>f.z?vAt.z:vAt.x, y=vAt.y+.5, px=length(fwidth(vAt)); float sunny=.62+.5*max(0.,dot(vFace,uSun))+.1*f.x;
bool office=vSize.y>42.||diffuseColor.b>diffuseColor.r; vec2 g=vec2(u/(office?2.1:3.3),y/(office?3.5:3.2)), i=floor(g), w=fract(g); float r=oh(i+vDice*91.), edge=1.-smoothstep(.25,1.4,px);
float hole=office?step(.07,w.x)*step(.16,w.y):step(.3,w.x)*step(w.x,.72)*step(.26,w.y)*step(w.y,.8);
vec3 wall=diffuseColor.rgb*sunny*(1.-.62*step(.9,uNight)), pane=(1.-.6*step(.9,uNight))*mix(vec3(.10,.14,.19),vec3(.42,.55,.68),(.25+.6*r)*(1.-uNight*.9))*mix(vec3(1.),wall*2.,office?.55:.0);
float on=step(office?.55:.6,oh(i*1.7+vDice*37.))*uNight; vec3 warm=mix(vec3(1.,.72,.38),vec3(.72,.86,1.),step(office?.35:.85,r));
if(top) diffuseColor.rgb=wall*(.8+.3*on2(vAt.xz)); else { vec3 near=mix(wall,pane,hole); near=mix(near,warm*(.55+.75*r),hole*on*.95); vec3 away=mix(wall,pane,office?.75:.24)+warm*uNight*(office?.3:.1)*step(.35,oh(floor(g*.6)+vDice*17.)); diffuseColor.rgb=mix(away,near,edge);
  if(!office&&y<3.6){ float shop=step(.08,fract(u/5.))*step(y,3.); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.12,.13,.15),vec3(1.,.8,.5)*(.4+.6*oh(vec2(floor(u/5.),vDice))),uNight*.8),shop); } diffuseColor.rgb*=.72+.28*smoothstep(0.,9.,y); } }`.replace("on2(vAt.xz)", "oh(floor(vAt.xz*.4))")), homes.length);
  homes.forEach(([x, z, w, d, h, k, kind], i) => {
    o.position.set(x, -0.5, z);
    o.scale.set(w, h, d);
    o.rotation.set(0, 0, 0);
    o.updateMatrix();
    city.setMatrixAt(i, o.matrix);
    city.setColorAt(i, shade.set(kind === 1 ? glass[floor(k * 4)] : kind === 2 ? "#8b8e90" : walls[floor(k * 8)]));
  });
  // Trees: along the avenue, in the lawns, around the car parks.
  for (let v = -205; v <= 205; v += 12) for (const s of [-1, 1]) {
    tree(v, s * 178.5, 1);
    if (abs(v) < 186) tree(s * 206, v * 0.9, 0.95);
    tree(v * 1.03, s * 201.5, 1);
  }
  for (let i = 0; i < 260; i++) {
    const x = (random() - 0.5) * 300, z = (random() < 0.5 ? -1 : 1) * (112 + random() * 60);
    if (hypot(x / 156, z / 134) > 1 && abs(x) < 152) tree(x, z, 0.8 + random() * 0.7);
  }
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * tau;
    if (abs(sin(a * 4)) > 0.35) tree(cos(a) * 141, sin(a) * 121, 0.8);
  }
  const crown = new T.IcosahedronGeometry(1, 2), at = crown.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const [x, y, z] = [at.getX(i), at.getY(i), at.getZ(i)], k = 1 + 0.17 * sin(x * 5 + y * 3) * cos(z * 6 - y * 4) + 0.09 * sin(y * 11 + x * 7);
    at.setXYZ(i, x * k, y * k * 1.12, z * k);
  }
  const TREE = "transformed.xz+=vec2(sin(uTime*1.3+instanceMatrix[3].x),cos(uTime*1.1+instanceMatrix[3].z))*.03*max(0.,transformed.y+1.);";
  const leaves = add(crown, shaded({ color: tone }, ["", TREE + PLACED], `
{ float n=on(vAt.xz*1.9+vAt.y*2.3)*.6+on(vAt.xz*5.1-vAt.y*4.)*.4; diffuseColor.rgb*=(.5+.62*max(0.,dot(normalize(vFace),uSun))+.18*vFace.y)*(.62+.76*n); diffuseColor.rgb+=vec3(.10,.075,.03)*uNight*max(0.,-vFace.y+.35)*n; }`), trees.length);
  const trunks = add(new T.CylinderGeometry(0.12, 0.2, 1, 6).translate(0, 0.5, 0), new T.MeshBasicMaterial({ color: new T.Color("#54412f").multiply(tone) }), trees.length);
  const greens = ["#4d7a34", "#3e6b2f", "#5f8a3a", "#6d8f3c", "#39603a"];
  trees.forEach(([x, z, s], i) => {
    o.rotation.set(0, random() * tau, 0);
    o.position.set(x, -0.5 + 5.1 * s, z);
    o.scale.set(2.5 * s, 3.1 * s, 2.5 * s);
    o.updateMatrix();
    leaves.setMatrixAt(i, o.matrix);
    leaves.setColorAt(i, shade.set(greens[floor(random() * 5)]));
    o.position.y = -0.5;
    o.scale.set(s * 1.3, 3.4 * s, s * 1.3);
    o.updateMatrix();
    trunks.setMatrixAt(i, o.matrix);
  });
  // Cars, parked and on the move. The body is a box pinched into a cabin.
  const body = new T.BoxGeometry(1.8, 1.4, 4.3, 1, 2, 6).translate(0, 0.95, 0), bp = body.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const y = bp.getY(i), z = bp.getZ(i);
    if (y > 1.5) {
      bp.setX(i, bp.getX(i) * 0.78);
      bp.setY(i, abs(z) > 2 ? 0.95 : abs(z) > 1.4 ? (z > 0 ? 1 : 1.12) : 1.62);
      bp.setZ(i, abs(z) > 1.4 ? z : z * 0.92 - 0.2);
    }
  }
  body.computeVertexNormals();
  const parked = [];
  for (const s of [-1, 1]) for (const f of [-1, 1]) for (let r = 0; r < 3; r++) for (const h of [2.6, 7.7]) for (let v = 2.8; v < 156; v += 2.8)
    if (random() < 0.8) parked.push([s * (158 + r * 15 + h), f * v, s * (h < 5 ? pi / 2 : -pi / 2)]);
  const COUNT = 120, carShader = `
{ float y=vAt.y+.5; float cabin=step(1.02,y)*step(y,1.5); vec3 wheel=vec3(.025); diffuseColor.rgb*=.5+.5*max(0.,dot(normalize(vFace),uSun))+.22*max(0.,vFace.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.07,.09)*(1.+vFace.y),cabin); if(y<.45) diffuseColor.rgb=wheel; }`;
  const cars = add(body, shaded({ color: tone, side: T.DoubleSide }, ["", PLACED], carShader), parked.length + COUNT);
  const paints = ["#d9dcdf", "#1d2125", "#8e959b", "#a3201f", "#24508f", "#e8e8e6", "#3c4247", "#c9b27a"];
  o.scale.set(1, 1, 1);
  parked.forEach(([x, z, a], i) => {
    o.position.set(x, -0.5, z);
    o.rotation.set(0, a, 0);
    o.updateMatrix();
    cars.setMatrixAt(i, o.matrix);
  });
  for (let i = 0; i < parked.length + COUNT; i++) cars.setColorAt(i, shade.set(paints[floor(random() * 8)]));
  // Two lanes each way around the avenue; a lap is a rounded rectangle.
  const moving = Array.from({ length: COUNT }, (_, i) => ({ s: random() * 1620, v: 9 + random() * 5, way: i % 2 ? 1 : -1, lane: i % 4 < 2 ? 2 : 5.9 }));
  const lap = (s, off) => {
    const X = HALF[0] + off, Z = HALF[1] + off, sides = [2 * X, 2 * Z, 2 * X, 2 * Z], total = 4 * (X + Z);
    s = ((s % total) + total) % total;
    let k = 0;
    while (s > sides[k]) s -= sides[k++];
    return k === 0 ? [-X + s, -Z, pi / 2] : k === 1 ? [X, -Z + s, 0] : k === 2 ? [X - s, Z, -pi / 2] : [-X, Z - s, pi];
  };
  // Lamps and headlights as soft points.
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const dc = dot.getContext("2d"), dg = dc.createRadialGradient(32, 32, 0, 32, 32, 32);
  dg.addColorStop(0, "#fff");
  dg.addColorStop(0.2, "#ffffffaa");
  dg.addColorStop(1, "#ffffff00");
  dc.fillStyle = dg;
  dc.fillRect(0, 0, 64, 64);
  const dotMap = new T.CanvasTexture(dot);
  const points = (n, size) => {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const p = new T.Points(g, new T.PointsMaterial({ size, map: dotMap, vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false, opacity: light.lamp }));
    p.frustumCulled = false;
    all.add(p);
    return p;
  };
  let beams = null;
  const posts = [];
  for (let x = -14 - 28 * 7; x <= 210; x += 28) for (let z = -14 - 28 * 6; z <= 185; z += 28) if (hypot(x / 122, z / 104) > 1) posts.push([x, z]);
  for (let v = -14 - 28 * 13; v <= 380; v += 28) for (const s of [-1, 1]) posts.push([v, s * 200.5], [s * 225.5, v]);
  const poles = add(new T.CylinderGeometry(0.07, 0.11, 8, 5).translate(0, 4, 0), new T.MeshBasicMaterial({ color: new T.Color("#6b737b").multiply(tone) }), posts.length);
  posts.forEach(([x, z], i) => poles.setMatrixAt(i, o.matrix.makeTranslation(x, -0.5, z)));
  if (glowing) {
    const p = points(posts.length, 9), a = p.geometry.attributes;
    posts.forEach(([x, z], i) => {
      a.position.setXYZ(i, x, 7.6, z);
      a.color.setXYZ(i, 1, 0.74, 0.42);
    });
    beams = points(COUNT * 2, 4.5);
  }
  // People walking to the gates.
  const N = 700, folk = add(new T.CapsuleGeometry(0.24, 1.15, 2, 6).translate(0, 0.86, 0), shaded({ color: tone }, ["", "transformed.y+=abs(sin(uTime*6.+instanceMatrix[3].x*3.))*.05;" + PLACED], `
{ float y=vAt.y+.5; diffuseColor.rgb*=.6+.5*max(0.,dot(normalize(vFace),uSun)); if(y>1.38) diffuseColor.rgb=vec3(.62,.42,.3)*(.4+.6*(1.-uNight*.6)); else if(y<.75) diffuseColor.rgb*=.3; }`), N);
  const walkers = Array.from({ length: N }, () => {
    const gate = floor(random() * 20), a = (gate / 20) * tau + (random() - 0.5) * 0.16;
    return { a, u: random(), v: 0.006 + random() * 0.006, w: (random() - 0.5) * 9 };
  });
  walkers.forEach((_, i) => folk.setColorAt(i, shade.set(["#1f56a8", "#d33a3c", "#e9e9e6", "#23272c", "#d9a62e", "#3a7d4a", "#7a4aa0", "#8d99a6"][floor(random() * 8)])));
  // Hills on the horizon; behind Milan, the Alps with snow on them.
  const hp = [], hc = [], hi = [], H = 160;
  for (let layer = 0; layer < 2; layer++)
    for (let i = 0; i <= H; i++) {
      const a = (i / H) * tau, r = 930 - layer * 90, north = max(0, -sin(a - 0.2)), peak = milano ? 20 + north * 120 : 34;
      const h = max(6, (abs(sin(a * 7 + layer * 2)) * 0.35 + abs(sin(a * 17 + layer)) * 0.3 + abs(sin(a * 41 + 2)) * 0.2 + 0.25) * peak * (layer ? 0.5 : 1)), at = hp.length / 3;
      const base = near.clone().lerp(new T.Color(layer ? "#3d5a48" : "#5c7390").multiply(tone), layer ? 0.42 : 0.3), snow = milano && !layer && h > 62 ? near.clone().lerp(new T.Color("#ffffff").multiply(tone), 0.62) : base;
      hp.push(cos(a) * r, -2, sin(a) * r, cos(a) * r, h * 0.55, sin(a) * r, cos(a) * r, h, sin(a) * r);
      for (const k of [near, base, snow]) hc.push(k.r, k.g, k.b);
      if (i) hi.push(at - 3, at - 2, at, at, at - 2, at + 1, at - 2, at - 1, at + 1, at + 1, at - 1, at + 2);
    }
  const hills = new T.BufferGeometry();
  hills.setAttribute("position", new T.Float32BufferAttribute(hp, 3));
  hills.setAttribute("color", new T.Float32BufferAttribute(hc, 3));
  hills.setIndex(hi);
  add(hills, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false }));
  if (!milano) shell(add, shaded, PLACED, WORLD, tone, o, shade);
  for (const m of all.children) if (!m.material.transparent) m.renderOrder = m === land ? 8 : 7;
  let last = -1;
  // Traffic and people cost nothing while the camera is inside the ground.
  return (t, out, eye) => {
    sky.position.set(...eye);
    // Stands and roof hide the city from every camera inside the ground.
    all.visible = out;
    uniforms.uTime.value = t;
    if (!out && last >= 0) return;
    last = t;
    const lit = beams?.geometry.attributes;
    moving.forEach((m, i) => {
      const [x, z, a] = lap(m.s + m.way * m.v * t, m.way * m.lane), face = a + (m.way > 0 ? 0 : pi);
      o.position.set(x, -0.5, z);
      o.rotation.set(0, face, 0);
      o.scale.set(1, 1, 1);
      o.updateMatrix();
      cars.setMatrixAt(parked.length + i, o.matrix);
      if (lit) for (const s of [0, 1]) {
        const k = s ? -2.3 : 2.4;
        lit.position.setXYZ(i * 2 + s, x + sin(face) * k, 0.25, z + cos(face) * k);
        if (s) lit.color.setXYZ(i * 2 + s, 0.75, 0.05, 0.03);
        else lit.color.setXYZ(i * 2 + s, 0.95, 0.93, 0.8);
      }
    });
    if (lit) lit.position.needsUpdate = lit.color.needsUpdate = true;
    cars.instanceMatrix.needsUpdate = true;
    walkers.forEach((w, i) => {
      const u = (w.u + t * w.v) % 1, r = 1.28 - u * 0.5, x = cos(w.a) * 128 * r - sin(w.a) * w.w * (1 - u * 0.7), z = sin(w.a) * 108 * r + cos(w.a) * w.w * (1 - u * 0.7);
      o.position.set(x, -0.5, z);
      o.rotation.set(0, Math.atan2(-cos(w.a), -sin(w.a)), 0);
      const k = 0.92 + ((i * 37) % 17) * 0.01;
      o.scale.set(k, k, k);
      o.updateMatrix();
      folk.setMatrixAt(i, o.matrix);
    });
    folk.instanceMatrix.needsUpdate = true;
  };
}
// Arena Europa from outside: a glass ring behind tilted blades of white metal.
function shell(add, shaded, PLACED, WORLD, tone, o, shade) {
  const p = [], uv = [], idx = [], n = 240;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * tau;
    for (const [y, d] of [[-0.5, 40], [5.4, 40], [5.4, 44], [34.4, 42.5]]) {
      const [x, z] = bowl(a, d);
      p.push(x, y, z);
      uv.push(i / n, y);
    }
    if (i) for (let k = 0; k < 3; k++) {
      const b = i * 4 + k, c = b - 4;
      idx.push(c, c + 1, b, b, c + 1, b + 1);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  add(g, shaded({ color: tone, side: T.DoubleSide }, ["varying vec2 vWall;", WORLD + "vWall=uv;"], `
{ vec2 w=vec2(vAt.x*.0+atan(vAt.z,vAt.x)*96.,vAt.y); vec2 g=abs(fract(vec2(w.x*.5,w.y*.29))-.5); float bars=step(.46,max(g.x,g.y)), floorLight=step(.55,oh(floor(vec2(w.x*.5,w.y*.29))));
if(w.y<5.3){ float gate=step(.35,fract(w.x/6.)); diffuseColor.rgb*=mix(vec3(.5,.52,.55),vec3(.09,.12,.17),gate); diffuseColor.rgb+=vec3(1.,.82,.55)*gate*(.06+.62*uNight)*smoothstep(-1.,4.,w.y); }
else { diffuseColor.rgb*=mix(vec3(.16,.30,.52),vec3(.46,.55,.66),bars)*(.8+.4*oh(floor(w*.5))); diffuseColor.rgb+=mix(vec3(.10,.32,.85),vec3(.5,.75,1.),floorLight)*uNight*(1.-bars)*(.25+.45*floorLight); } }`));
  const N = 168, blades = add(new T.BoxGeometry(0.35, 1, 2.6).translate(0, 0.5, 0), shaded({ color: tone }, ["", PLACED], `
{ float y=vAt.y; diffuseColor.rgb*=.62+.45*max(0.,dot(normalize(vFace),uSun))+.12*abs(vFace.x); float wave=.5+.5*sin(atan(vAt.z,vAt.x)*6.+y*.13-uTime*.8); diffuseColor.rgb+=mix(vec3(.03,.20,.75),vec3(.30,.75,1.),wave)*uNight*(.25+.6*wave)*smoothstep(4.,34.,y); }`), N);
  for (let i = 0; i < N; i++) {
    const a = ((i + 0.5) / N) * tau, [x, z] = bowl(a, 45.6), [u, v] = bowl(a + 0.01, 45.6);
    o.position.set(x, 4.6, z);
    o.rotation.set(0, Math.atan2(u - x, v - z) + pi / 2, 0);
    o.rotateZ(i % 2 ? 0.16 : -0.16);
    o.scale.set(1, 31.5 + 2 * sin(a * 4), 1);
    o.updateMatrix();
    blades.setMatrixAt(i, o.matrix);
    blades.setColorAt(i, shade.set(i % 2 ? "#eef3f8" : "#b9cbe0"));
  }
  // The name over the main entrances.
  const board = document.createElement("canvas");
  board.width = 1024;
  board.height = 128;
  const c = board.getContext("2d");
  c.fillStyle = "#0b1f49";
  c.fillRect(0, 0, 1024, 128);
  c.fillStyle = "#f4f9ff";
  c.font = "900 86px Orbitron, Arial";
  c.textAlign = "center";
  c.fillText("ARENA EUROPA", 512, 95, 960);
  const map = new T.CanvasTexture(board);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  for (const [x, z, a] of [[0, 90.5, 0], [0, -90.5, pi], [109.5, 0, pi / 2], [-109.5, 0, -pi / 2]]) {
    const m = add(new T.BoxGeometry(46, 5.8, 1), new T.MeshBasicMaterial({ map, color: tone.clone().lerp(new T.Color(1, 1, 1), 0.6) }));
    m.position.set(x, 9.4, z);
    m.rotation.y = a;
  }
}
