// Skinned footballers: geometry and textures from assets/, motion from anim.js.
import * as T from "three";
import bytes from "./assets/players.bin";
import light from "./assets/skin_light.webp";
import dark from "./assets/skin_dark.webp";
import short01 from "./assets/hair_short01.webp";
import short02 from "./assets/hair_short02.webp";
import short04 from "./assets/hair_short04.webp";
import afro01 from "./assets/hair_afro01.webp";
import { unpack } from "./assets.js";
import { Rig, newState } from "./anim.js";
// Skin tone: how much of the darker map to use, plus a tint; then the head shape.
const looks = {
  "#efb78d": { mix: 0, tint: "#fff4ea", head: 0 },
  "#e3b18a": { mix: 0, tint: "#fff0e2", head: 0 },
  "#d99b6f": { mix: 0.1, tint: "#fbe2c6", head: 2 },
  "#c7875a": { mix: 0.22, tint: "#fbdcbc", head: 0 },
  "#ba7451": { mix: 0.5, tint: "#ffe2c4", head: 3 },
  "#824932": { mix: 0.86, tint: "#ffdcc4", head: 1 },
  "#8e553d": { mix: 0.8, tint: "#ffdfc8", head: 3 },
  "#663d2d": { mix: 1, tint: "#e2c3b2", head: 1 },
};
const common = /* glsl */ `
varying vec3 vBind; varying vec3 vBindN; varying float vPart;
float band(float v, float c, float w){ float e=max(fwidth(v),1e-4); return 1.-smoothstep(w-e,w+e,abs(v-c)); }
float over(float v, float c){ float e=max(fwidth(v),1e-4); return smoothstep(c-e,c+e,v); }
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 crease(vec3 pos, vec3 n, float h){
  vec3 sx=dFdx(pos), sy=dFdy(pos), r1=cross(sy,n), r2=cross(n,sx);
  float det=dot(sx,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
  return normalize(abs(det)*n-g);
}`;
function patch(m, uniforms, vertex, color, normal = "", light = "") {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>
attribute float part; varying vec3 vBind; varying vec3 vBindN; varying float vPart;
uniform float uTime, uWind, uBulk;${uniforms.uFace ? "uniform vec4 uFace;" : ""}${uniforms.uGlove ? "uniform float uGloves;" : ""}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
vBind=position; vBindN=normal; vPart=part;\n${vertex}`);
    const names = Object.keys(uniforms).filter((k) => !["uTime", "uWind", "uBulk", "uFace"].includes(k));
    const decl = names.map((k) => {
      const v = uniforms[k].value;
      return `uniform ${v?.isTexture ? "sampler2D" : v?.isColor ? "vec3" : v?.isVector2 ? "vec2" : v?.isVector4 ? "vec4" : "float"} ${k};`;
    }).join("\n");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\n" + decl + common)
      .replace("#include <map_fragment>", color)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + normal)
      .replace("#include <opaque_fragment>", light + "\n#include <opaque_fragment>");
  };
  return m;
}
// Small differences in jaw, nose, chin and cheekbones, shared by skin and hair.
const features = `
{ float y=position.y, x=abs(position.x), z=position.z, headzone=smoothstep(1.555,1.60,y);
  transformed.x*=1.+uFace.x*headzone*smoothstep(1.70,1.61,y);
  transformed.x*=1.+uFace.w*exp(-pow((y-1.665)/.026,2.))*step(.0,z);
  float nose=exp(-pow(x/.017,2.)-pow((y-1.662)/.024,2.))*smoothstep(.09,.125,z);
  transformed.z+=nose*uFace.y; transformed.x*=1.+nose*uFace.y*22.;
  float chin=exp(-pow(x/.036,2.)-pow((y-1.594)/.018,2.))*smoothstep(.05,.09,z);
  transformed.z+=chin*uFace.z; transformed.y-=chin*uFace.z*.7; }`;
const inflate = `transformed+=normal*uBulk;`;
function skinMaterial(u) {
  return patch(new T.MeshStandardMaterial({ roughness: 0.56, metalness: 0 }), u, `
if(part<.5){ transformed+=normal*uBulk*smoothstep(1.58,1.45,position.y);
  float g=uGloves*smoothstep(.485,.50,abs(position.x)); transformed+=normal*g*.0065; }${features}`, `
vec3 skin;
if(vPart>5.5){
  float d=min(distance(vMapUv,vec2(.707,.702)),distance(vMapUv,vec2(.293,.29)));
  skin=mix(vec3(.62,.57,.53),uEye*(.55+.9*smoothstep(.04,.11,d)),1.-smoothstep(.108,.124,d));
  skin*=mix(.03,1.,smoothstep(.036,.046,d)); skin*=mix(1.,.35,smoothstep(.096,.116,d)*(1.-smoothstep(.116,.13,d)));
} else {
  vec3 a=texture2D(map,vMapUv).rgb, b=texture2D(uDark,vMapUv).rgb;
  skin=mix(a,b*1.12,uMix)*uTint;
  vec3 q=vBind; float x=abs(q.x);
  // Hairline runs from the forehead over the ear to the nape.
  float line=mix(1.632,1.690,smoothstep(-.06,.0,q.z)); line=mix(line,1.748,smoothstep(.045,.115,q.z)); line+=.012*smoothstep(.02,.07,x)*step(.05,q.z)-.02*smoothstep(.055,.075,x)*smoothstep(.09,.05,q.z)*step(0.,q.z);
  float scalp=smoothstep(-.006,.012,q.y-line);
  float grain=.86+.14*sin(q.x*2300.)*sin(q.y*2100.+q.z*1900.);
  skin=mix(skin,uHair*.55*grain,scalp*uScalp);
  float jaw=smoothstep(1.655,1.63,q.y+.16*max(0.,.105-q.z))*smoothstep(1.565,1.585,q.y)*smoothstep(.015,.05,q.z);
  float bx=(x-.036)/.021, brow=(1.-smoothstep(.6,1.,abs(bx)))*(1.-smoothstep(.0,.0072,abs(q.y-1.710-.004*(1.-bx*bx)+.003*bx)))*step(.09,q.z);
  skin=mix(skin,uHair*.6,brow*.62);
  float lip=smoothstep(.022,.03,x)+smoothstep(1.618,1.612,q.y)+smoothstep(1.634,1.638,q.y);
  float tache=smoothstep(1.652,1.646,q.y)*smoothstep(1.632,1.637,q.y)*smoothstep(.036,.026,x)*step(.1,q.z);
  skin=mix(skin,mix(skin,uHair*.75,.86)*grain,clamp(max(jaw*clamp(lip,0.,1.),tache),0.,1.)*uBeard);
  skin*=1.-.42*smoothstep(1.60,1.545,q.y)*smoothstep(1.40,1.5,q.y)*step(x,.14);
  if(uGloves>.5){ float g=over(x,.487); skin=mix(skin,mix(uGlove,uGlove2,over(x,.56)),g); }
}
diffuseColor.rgb=skin;`, "", `
{ float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.); outgoingLight+=diffuseColor.rgb*vec3(.20,.085,.05)*(.35+pow(1.-nv,2.5)); }`);
}
function kitMaterial(u) {
  return patch(new T.MeshStandardMaterial({ roughness: 0.84, metalness: 0, side: T.DoubleSide }), u, `
${inflate}
{ float hem=part<1.5?smoothstep(1.16,.86,position.y)*step(abs(position.x),.26):part<2.5?smoothstep(.86,.62,position.y):0.;
  float sl=part<1.5?smoothstep(.27,.38,abs(position.x)):0.;
  float w=sin(uTime*17.+position.y*23.+position.x*9.)*.6+sin(uTime*26.-position.y*31.+position.z*17.)*.4;
  transformed+=normal*(w*.009+.003)*uWind*max(hem,sl*.7); }`, `
int part=int(vPart+.5); vec3 q=vBind, kit=uShirt; float x=abs(q.x), rough=.84, fold=0.;
if(part==1){
  float s=((x-.194)*.172+(1.441-q.y)*.197)/.0684, seam=((x-.194)*.197-(1.441-q.y)*.172)/.2615;
  float torso=1.-smoothstep(.12,.3,s)*(1.-smoothstep(.10,.13,abs(seam)));
  // Woven stripes or halves, with a plain panel behind the number.
  if(uPattern>.5){
    float second=uPattern>1.5?over(q.x,0.):over(abs(fract(q.x/.104+.25)-.5),.25);
    if(uPattern<1.5){ second=mix(over(abs(fract(seam/.052+.25)-.5),.25),second,torso);
      if(vBindN.z<-.02) second*=1.-step(x,.145)*step(1.085,q.y)*step(q.y,1.42); }
    kit=mix(uShirt,uShirt2,second);
  }
  vec3 cloth=kit;
  kit=mix(kit,cloth*.88,torso*over(x,.148+.05*smoothstep(1.35,1.0,q.y))*step(q.y,1.36));
  kit=mix(kit,uTrim,over(s,uCuff)*(1.-torso));
  float neck=length(vec2(q.x,q.z)); kit=mix(kit,uTrim,over(q.y+.374*q.z,1.537)*step(length(vec2(x,q.z-.03)),.108));
  kit=mix(kit,uTrim,band(q.z,-.004,.006)*step(1.44,q.y+.35*max(0.,x-.17))*step(.0,vBindN.y)*step(.085,neck)*step(s,uCuff));
  kit*=1.-.16*band(q.y,.925,.0016)*step(x,.3);
  // Name and number are printed on the cloth, so they bend with it.
  if(uInk.a>.5){
    bool back=vBindN.z<-.05; vec4 box=back?vec4(0.,1.215,.265,.25):vec4(0.,1.215,.125,.125);
    vec2 g=vec2((q.x-box.x)/box.z*(back?-1.:1.),(q.y-box.y)/box.w)+.5, cell=(uCell+g)/10., dx=dFdx(cell), dy=dFdy(cell);
    if(x<.16&&(back||uFront>.5)&&abs(vBindN.z)>.05&&all(greaterThan(g,vec2(.02)))&&all(lessThan(g,vec2(.98)))) kit=mix(kit,uInk.rgb,textureGrad(uNumbers,cell,dx,dy).a);
    vec2 n=vec2(-q.x/.30,(q.y-1.372)/.075)+.5, c2=(uName+n)/vec2(4.,8.), ex=dFdx(c2), ey=dFdy(c2);
    if(back&&all(greaterThan(n,vec2(.01)))&&all(lessThan(n,vec2(.99)))) kit=mix(kit,uInk.rgb,textureGrad(uNames,c2,ex,ey).a);
  }
  vec2 f=vec2(q.x-.083,q.y-1.345); 
  if(vBindN.z>.2&&uBadge.a>.5&&abs(f.x)<.026&&abs(f.y)<.02){ float k=uBadge.b>.5?-f.y/.04+.5:f.x/.052+.5; kit=k<.333?uFlag1:k<.667?uFlag2:uFlag3; if(abs(f.x)>.0235||abs(f.y)>.0175) kit=uTrim; }
  if(vBindN.z>.2&&uBadge.a<.5&&abs(f.x)<.034&&abs(f.y+.02)<.042) kit=vec3(.012,.02,.035)+.25*band(length(f+vec2(0.,.02)),.018,.003);
  if(uBand>.5&&q.x>0.) kit=mix(kit,vec3(1.,.55,.0),band(s,.45,.1)*(1.-torso));
  // Diagonal drag from the armpits, softer bunching at the waist.
  float ax=sqrt(q.x*q.x+.003); vec3 d=vec3(q.x*7.,(q.y-ax*.9)*21.,q.z*8.), e=vec3(q.x*9.,(q.y+ax*.7)*17.,q.z*10.);
  fold=torso*(.0120*noise(d)*smoothstep(1.0,1.3,q.y)+.0110*noise(e+7.)*smoothstep(1.32,1.0,q.y)+.004*noise(e*2.3));
  fold+=.010*(1.-torso)*noise(vec3(s*8.,seam*5.+q.z*22.,sign(q.x)*2.+q.z*9.));
  kit*=1.-.30*torso*smoothstep(.13,.19,x)*smoothstep(1.24,1.36,q.y)*smoothstep(1.43,1.37,q.y);
} else if(part==2){
  float side=band(q.z,.0,.014)*step(.14,x)*step(q.y,.98); kit=mix(uShorts,uTrim,side);
  kit=mix(kit,uTrim,over(-q.y+.15*(x-.155),-.643+.0));
  if(uInk.a>.5){ vec2 g=vec2((q.x+.165)/.075,(q.y-.74)/.075)+.5, cell=(uCell+g)/10., dx=dFdx(cell), dy=dFdy(cell);
    if(vBindN.z>.1&&all(greaterThan(g,vec2(.03)))&&all(lessThan(g,vec2(.97)))) kit=mix(kit,uShortInk,textureGrad(uNumbers,cell,dx,dy).a); }
  fold=.013*noise(vec3(q.x*19.+q.y*5.,q.y*9.,q.z*17.))+.004*noise(q*vec3(46.,20.,40.));
  kit*=1.-.45*smoothstep(.935,.99,q.y); kit*=1.-.42*smoothstep(.055,.0,x)*smoothstep(.9,.8,q.y);
} else if(part==3){
  kit=mix(uSocks,uTrim,max(band(q.y,.424,.007),band(q.y,.400,.004))); kit*=.93+.07*sin(atan(q.z-.02,x-.17)*46.); rough=.92;
  kit*=1.-.3*smoothstep(.15,.10,q.y);
} else {
  bool plate=part==5||q.y<.004; vec2 f=vec2(x-.2,q.z);
  kit=uBoot; float lace=smoothstep(.028,.02,abs(f.x+.008+.05*q.z))*step(.03,q.z)*step(q.z,.125);
  kit=mix(kit,uBoot*.55+.02,lace); kit=mix(kit,vec3(.9),lace*band(fract(q.z*68.),.5,.17));
  kit=mix(kit,uTrim,band(q.y+q.z*.55,.075,.007)*step(q.z,.07)*step(-.05,q.z)); kit=mix(kit,uTrim,band(q.y+q.z*.55,.098,.004)*step(q.z,.07)*step(-.05,q.z));
  rough=.38; if(plate){ kit=vec3(.018,.022,.03); rough=.6; }
}
if(!gl_FrontFacing) kit*=.38;
diffuseColor.rgb=kit;`, `roughnessFactor=rough; { float px=length(fwidth(vBind)); normal=crease(-vViewPosition,normal,fold*(1.-smoothstep(.004,.014,px))); }`, `
if(part<3){ float nv=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.); outgoingLight+=kit*.16*pow(1.-nv,2.); }`);
}
function hairMaterial(u) {
  return patch(new T.MeshStandardMaterial({ roughness: 0.62, side: T.DoubleSide, alphaTest: 0.42 }), u, features, `
vec4 h=texture2D(map,vMapUv); diffuseColor.a=h.a; diffuseColor.rgb=uHair*(.22+1.55*h.r*h.r); if(!gl_FrontFacing) diffuseColor.rgb*=.4;`);
}
class Bones extends T.Skeleton {
  constructor(n) {
    super(Array.from({ length: n }, () => new T.Bone()));
  }
  // anim.js writes the matrices; three only has to upload them.
  update() {
    if (this.boneTexture) this.boneTexture.needsUpdate = true;
  }
}
const canvas = (w, h) => {
  const a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  const t = new T.CanvasTexture(a);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return [a.getContext("2d"), t];
};
export function squad(scene) {
  const data = unpack(bytes), rig = new Rig(data), blank = new T.Color("#fff");
  const load = (src) => {
    const t = new T.TextureLoader().load(src);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const maps = { light: load(light), dark: load(dark), short01: load(short01), short02: load(short02), short04: load(short04), afro01: load(afro01) };
  const geometries = {};
  function geometry(name, face) {
    const key = name + face;
    if (geometries[key]) return geometries[key];
    const m = data.meshes[name], base = (geometries[name] ||= {
      uv: new T.BufferAttribute(m.uv, 2), part: new T.BufferAttribute(m.part, 1),
      skinIndex: new T.BufferAttribute(m.i, 4), skinWeight: new T.BufferAttribute(m.w, 4, true),
      lod: m.lod.map((a) => new T.BufferAttribute(a, 1)),
    });
    const src = face ? m.alt[face - 1] : m, position = new T.BufferAttribute(src.p, 3), normal = new T.BufferAttribute(src.normal, 3);
    return (geometries[key] = base.lod.map((ix) => {
      const g = new T.BufferGeometry();
      for (const k of ["uv", "part", "skinIndex", "skinWeight"]) g.setAttribute(k, base[k]);
      g.setAttribute("position", position);
      g.setAttribute("normal", normal);
      g.setIndex(ix);
      g.boundingSphere = new T.Sphere(new T.Vector3(0, 1, 0), 3);
      return g;
    }));
  }
  const [nc, numbers] = canvas(2048, 2048);
  nc.fillStyle = "#fff";
  nc.textAlign = "center";
  nc.textBaseline = "middle";
  nc.font = "184px Anton, 'Arial Narrow', Arial";
  const drawNumbers = () => {
    nc.clearRect(0, 0, 2048, 2048);
    for (let i = 0; i < 100; i++) nc.fillText(i, ((i % 10) + 0.5) * 204.8, (Math.floor(i / 10) + 0.523) * 204.8, 189);
    numbers.needsUpdate = true;
  };
  drawNumbers();
  const [wc, names] = canvas(2048, 1024), written = [];
  const drawName = (j, text) => {
    const u = j % 4, v = Math.floor(j / 4);
    wc.clearRect(u * 512, v * 128, 512, 128);
    wc.fillStyle = "#fff";
    wc.font = "88px Anton, 'Arial Narrow', Arial";
    wc.textAlign = "center";
    wc.textBaseline = "middle";
    wc.fillText(text.toUpperCase(), u * 512 + 256, v * 128 + 68, 490);
    names.needsUpdate = true;
    written[j] = text;
  };
  document.fonts?.load("80px Anton").then(() => {
    drawNumbers();
    written.forEach((t, j) => t && drawName(j, t));
  }).catch(() => {});
  const V = (v) => ({ value: v }), C = (v) => ({ value: new T.Color(v) });
  const time = V(0), actors = [];
  function actor() {
    const u = { uTime: time, uWind: V(0), uBulk: V(0) };
    const skin = { ...u, uDark: V(maps.dark), uMix: V(0), uTint: C("#fff"), uHair: C("#222"), uScalp: V(0), uBeard: V(0), uEye: C("#40210f"), uFace: V(new T.Vector4()), uGloves: V(0), uGlove: C("#e8f4ff"), uGlove2: C("#19c3ff") };
    const kit = { ...u, uShirt: C("#fff"), uShirt2: C("#fff"), uPattern: V(0), uFront: V(1), uTrim: C("#fff"), uShorts: C("#fff"), uSocks: C("#fff"), uBoot: C("#fff"), uInk: V(new T.Vector4()), uShortInk: C("#fff"), uCell: V(new T.Vector2()), uName: V(new T.Vector2()), uNumbers: V(numbers), uNames: V(names), uBadge: V(new T.Vector4()), uFlag1: C("#fff"), uFlag2: C("#fff"), uFlag3: C("#fff"), uBand: V(0), uCuff: V(0.635) };
    const hair = { ...u, uHair: skin.uHair, uFace: skin.uFace };
    const bones = new Bones(rig.n), meshes = [skinMaterial(skin), kitMaterial(kit), hairMaterial(hair)].map((m, i) => {
      if (i !== 1) m.map = i ? maps.short02 : maps.light;
      const o = new T.SkinnedMesh(geometry("kit", 0)[2], m);
      o.bind(bones, new T.Matrix4());
      o.frustumCulled = false;
      o.receiveShadow = i < 2;
      o.castShadow = true;
      o.visible = false;
      scene.add(o);
      return o;
    });
    bones.computeBoneTexture();
    return { u, skin, kit, bones, meshes, state: newState(), key: "" };
  }
  function dress(a, p) {
    const k = p.kit, look = looks[p.skin] || looks["#d99b6f"], j = (p.team || 0) * 11 + (p.idx || 0);
    const key = [p.skin, p.hair, p.look?.cut, k.shirt, k.shirt2, p.number, p.player?.name, p.boot].join();
    if (a.key === key) return;
    a.key = key;
    // Haircut and beard belong to the footballer. Referees have none on file.
    a.cut = p.look ? p.look.cut : ["short04", "buzz", "short02"][(p.ref || 1) - 1];
    a.face = look.head;
    a.keeper = p.idx === 0;
    a.u.uBulk.value = p.mass ? (p.mass - 0.95) * 0.022 : 0.001;
    const s = a.skin, c = a.kit;
    s.uMix.value = look.mix;
    s.uTint.value.set(look.tint);
    s.uHair.value.set(p.hair);
    s.uScalp.value = a.cut === "buzz" ? 0.8 : 0.96;
    s.uBeard.value = Math.sqrt(p.look ? p.look.beard : 0.2) * 0.95;
    // Always the same features for the same name.
    let seed = 7;
    for (const ch of p.player?.name || "ref" + p.ref) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const part = (n) => (((seed >>> (n * 7)) % 101) / 50 - 1);
    s.uFace.value.set(part(0) * 0.085, part(1) * 0.0055 + 0.001, part(2) * 0.007, part(3) * 0.05);
    s.uEye.value.set(look.mix < 0.05 && j % 3 === 0 ? "#39607c" : "#3b1c0c");
    s.uGloves.value = a.keeper ? 1 : 0;
    for (const [n, v] of [["uShirt", k.shirt], ["uShirt2", k.shirt2 || k.shirt], ["uTrim", k.trim], ["uShorts", k.shorts], ["uSocks", k.socks], ["uBoot", p.boot || "#161923"]]) c[n].value.set(v);
    c.uPattern.value = k.shirt2 ? k.pattern || 0 : 0;
    c.uFront.value = k.pattern === 1 && k.light ? 0 : 1;
    const ink = new T.Color(k.light ? "#101928" : "#ffffff"), n = p.number || 0;
    c.uInk.value.set(ink.r, ink.g, ink.b, p.ref ? 0 : 1);
    const sc = c.uShorts.value;
    c.uShortInk.value.set(sc.r * 0.3 + sc.g * 0.6 + sc.b * 0.1 > 0.4 ? "#101928" : "#ffffff");
    c.uCell.value.set(n % 10, 9 - Math.floor(n / 10));
    const f = p.badge || [["#fff", "#fff", "#fff"], 0];
    c.uBadge.value.set(0, 0, f[1], p.ref ? 0 : 1);
    f[0].forEach((v, i) => c["uFlag" + (i + 1)].value.set(v));
    c.uBand.value = p.captain ? 1 : 0;
    c.uCuff.value = a.keeper ? 1.9 : 0.635;
    if (!p.ref) {
      c.uName.value.set(j % 4, 7 - Math.floor(j / 4));
      if (written[j] !== p.player.name) drawName(j, p.player.name);
    }
    const hm = a.meshes[2].material;
    if (a.cut !== "buzz") hm.map = maps[a.cut];
  }
  // Assistant referees carry a flag.
  const pole = new T.CylinderGeometry(0.007, 0.007, 0.62, 8).translate(0, -0.27, 0),
    cloth = new T.PlaneGeometry(0.34, 0.3, 6, 4).translate(0.17, -0.42, 0);
  const banners = [0, 1].map(() => {
    const g = new T.Group();
    g.add(new T.Mesh(pole, new T.MeshStandardMaterial({ color: "#20283a" })), new T.Mesh(cloth, new T.MeshStandardMaterial({ color: "#ff5a22", side: T.DoubleSide, roughness: 0.8 })));
    g.visible = false;
    g.traverse((o) => (o.castShadow = true));
    scene.add(g);
    return g;
  });
  const card = new T.Mesh(new T.PlaneGeometry(0.085, 0.12).translate(0, 0.07, 0), new T.MeshBasicMaterial({ side: T.DoubleSide }));
  card.visible = false;
  scene.add(card);
  const clip = new T.Frustum(), vp = new T.Matrix4(), ball3 = new T.Sphere(new T.Vector3(), 2.2);
  return {
    rig, maps, actors,
    draw(players, t, dt, ball, camera, quality, height, info, each) {
      time.value = t % 1000;
      camera.updateMatrixWorld();
      clip.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      banners[0].visible = banners[1].visible = card.visible = false;
      players.forEach((p, i) => {
        const a = (actors[i] ||= actor());
        ball3.center.set(p.x, 1, p.z);
        // Bodies just outside the picture can still cast a shadow into it.
        const seen = !p.hide && clip.intersectsSphere(ball3);
        a.meshes.forEach((m) => (m.visible = seen));
        const m = rig.pose(a.state, p, { ...info, t, dt, ball });
        if (!seen) return;
        dress(a, p);
        a.bones.boneMatrices.set(m);
        a.u.uWind.value = Math.min(1, 0.12 + Math.hypot(...a.state.v) * 0.12);
        const px = (1.8 * height) / (2 * camera.position.distanceTo(ball3.center) * Math.tan((camera.fov * Math.PI) / 360));
        const lod = px > [900, 300, 210][quality] ? 0 : px > [150, 62, 40][quality] ? 1 : 2;
        a.meshes[0].geometry = geometry("skin", a.face)[lod];
        a.meshes[1].geometry = geometry(a.keeper ? "keeper" : "kit", 0)[lod];
        if (a.cut === "buzz") a.meshes[2].visible = false;
        else a.meshes[2].geometry = geometry("hair_" + a.cut, a.face)[lod];
        if (p.ref > 1) {
          const g = banners[p.ref - 2], h = a.state.hands.R;
          g.visible = true;
          g.position.set(...h);
          g.rotation.set(0.25, p.rot + Math.PI / 2, 0.12 + 0.1 * Math.sin(t * 5), "YXZ");
        }
        if (p.card) {
          card.visible = true;
          card.material.color.set(p.card === "red" ? "#f0142a" : "#ffe000");
          card.position.set(...a.state.hands.R);
          card.quaternion.copy(camera.quaternion);
        }
        // The ball sits between the keeper's gloves.
        if (p.holding) p.grip = ["L", "R"].map((k) => a.state.hands[k]);
        if (p.toss !== undefined) p.palm = new T.Vector3(...a.state.hands.R);
        each(p, a.state);
      });
    },
  };
}
