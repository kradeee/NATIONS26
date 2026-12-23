// Real blades of grass around low cameras. They wrap around the lens as it
// moves and take their colour from the painted pitch, stripes and lines too.
import * as T from "three";
const SIDE = 11;
export function blades(scene, map, light) {
  const n = 42000, g = new T.InstancedBufferGeometry(), at = new Float32Array(n * 4), u = { uEye: { value: new T.Vector2() }, uTime: { value: 0 }, uPool: { value: light.pool }, tLawn: { value: map } };
  g.setAttribute("position", new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0, 1, 0], 3));
  for (let i = 0; i < n; i++) at.set([Math.random() * SIDE, Math.random() * SIDE, Math.random() * 6.283, Math.random()], i * 4);
  g.setAttribute("aAt", new T.InstancedBufferAttribute(at, 4));
  g.instanceCount = n;
  const m = new T.MeshBasicMaterial({ color: new T.Color(...light.turf), side: T.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aAt; uniform vec2 uEye; uniform float uTime; flat varying vec3 vBlade; varying float vTip;")
      .replace("#include <begin_vertex>", `
vec2 o=mod(aAt.xy-uEye,${SIDE.toFixed(1)})-${(SIDE / 2).toFixed(1)}+uEye; float far=length(o-uEye), fade=1.-smoothstep(${(SIDE * 0.32).toFixed(2)},${(SIDE * 0.5).toFixed(2)},far);
float inside=step(abs(o.x),58.)*step(abs(o.y),38.), tall=(.016+.017*aAt.w)*fade*inside, wide=.0042+.0011*far;
vec2 lean=vec2(cos(aAt.z*3.),sin(aAt.z*3.))*.55+vec2(sin(uTime*1.4+o.x*2.),0.)*.12;
if(fade<.03) o+=vec2(400.);
vec3 transformed=vec3(o.x+cos(aAt.z)*position.x*wide+lean.x*position.y*tall,position.y*tall,o.y+sin(aAt.z)*position.x*wide+lean.y*position.y*tall);
vBlade=vec3(o,aAt.w); vTip=position.y;`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tLawn; uniform float uPool; flat varying vec3 vBlade; varying float vTip;")
      .replace("#include <map_fragment>", `
diffuseColor.rgb*=textureLod(tLawn,vec2(vBlade.x/136.+.5,.5-vBlade.y/94.),2.).rgb*(.7+.55*clamp(vTip,0.,1.))*(.82+.36*vBlade.z);
{ vec2 p=vec2(vBlade.x,-vBlade.y), e=vec2(abs(p.x)-52.5,abs(p.y)-34.); float out1=length(max(e,0.)), pools=.5+.5*cos(p.x*.1795)*cos(p.y*.185);
float lit=mix(1.13,.30,smoothstep(1.,10.,out1))*(.76+.42*pools)*(1.-.3*smoothstep(18.,58.,length(p*vec2(.86,1.2)))); diffuseColor.rgb*=mix(1.,lit,uPool); }`);
  };
  const o = new T.Mesh(g, m);
  o.frustumCulled = false;
  scene.add(o);
  return (camera, look, t, on) => {
    o.visible = on > 0;
    if (!on) return;
    g.instanceCount = on > 1 ? n : 17000;
    // In front of the lens, where they are seen.
    const dx = look[0] - camera.position.x, dz = look[2] - camera.position.z, l = Math.hypot(dx, dz) || 1;
    u.uEye.value.set(camera.position.x + (dx / l) * 4.4, camera.position.z + (dz / l) * 4.4);
    u.uTime.value = t;
  };
}
