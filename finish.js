// The last pass on the picture: bright things bloom, colours get some depth,
// the corners fall off slightly. One extra draw, skipped on "Fluida".
import * as T from "three";
export function finish(renderer, light) {
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new T.Scene(), size = new T.Vector2();
  let wide = null, dim = null;
  const pass = (uniforms, code) => new T.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: "varying vec2 vUv;\n" + code,
  });
  const bright = pass({ tMap: { value: null }, uCut: { value: light.lamp > 0.9 ? 0.72 : 0.96 } }, `
uniform sampler2D tMap; uniform float uCut;
void main(){ vec3 c=min(texture2D(tMap,vUv).rgb,vec3(4.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(uCut,uCut+.35,l),1.); }`);
  const grade = pass({ tMap: { value: null }, tGlow: { value: null }, uNight: { value: light.lamp }, uGlow: { value: light.lamp > 0.9 ? 0.5 : light.lamp ? 0.34 : 0.16 } }, `
uniform sampler2D tMap,tGlow; uniform float uNight,uGlow;
void main(){ vec3 c=texture2D(tMap,vUv).rgb; vec3 g=textureLod(tGlow,vUv,1.).rgb*.3+textureLod(tGlow,vUv,2.5).rgb*.32+textureLod(tGlow,vUv,4.).rgb*.38;
 c+=g*uGlow;
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.09);
 // Cooler shadows, warmer lights, soft shoulder instead of a hard clip.
 c*=mix(vec3(.965,.99,1.045),vec3(1.025,1.005,.97),smoothstep(.02,.55,l)); c=max(c,0.); vec3 hi=max(c-.8,0.); c=min(c,.8)+hi/(1.+hi*1.9);
 vec2 v=vUv-.5; c*=1.-dot(v,v)*mix(.26,.42,uNight);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,smoothstep(0.,1.,gl_FragColor.rgb),.16);
}`);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), grade);
  quad.frustumCulled = false;
  scene.add(quad);
  const render = (main, camera, on) => {
    if (!on) {
      renderer.setRenderTarget(null);
      return renderer.render(main, camera);
    }
    renderer.getDrawingBufferSize(size);
    if (!wide || wide.width !== size.x || wide.height !== size.y) {
      wide?.dispose();
      dim?.dispose();
      wide = new T.WebGLRenderTarget(size.x, size.y, { type: T.HalfFloatType, samples: 4 });
      dim = new T.WebGLRenderTarget(Math.max(1, size.x >> 2), Math.max(1, size.y >> 2), { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, depthBuffer: false });
    }
    renderer.setRenderTarget(wide);
    renderer.render(main, camera);
    bright.uniforms.tMap.value = grade.uniforms.tMap.value = wide.texture;
    grade.uniforms.tGlow.value = dim.texture;
    quad.material = bright;
    renderer.setRenderTarget(dim);
    renderer.render(scene, cam);
    quad.material = grade;
    renderer.setRenderTarget(null);
    renderer.render(scene, cam);
  };
  render.dispose = () => {
    wide?.dispose();
    dim?.dispose();
    for (const m of [bright, grade]) m.dispose();
    quad.geometry.dispose();
  };
  return render;
}
