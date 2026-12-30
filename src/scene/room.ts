/**
 * One room with a window facing the Arabian Sea, and every curtain and blind Arthouse makes.
 * Everything is built from code, so there are no models or textures to download.
 * The window faces west, as the light does in Kozhikode: soft in the morning, hard after two, gold at six.
 */
import {
  ACESFilmicToneMapping, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, DoubleSide,
  Group, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PCFSoftShadowMap, Path, PerspectiveCamera,
  PlaneGeometry, PointLight, Quaternion, RepeatWrapping, Scene, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace, TorusGeometry,
  Vector2, Vector3, WebGLRenderer, Euler,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Kind } from "../data/kinds";

export type Cover = { open: number; show: number };
export type Shot = { z: number; y: number; look: number; x?: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// Window opening in metres
const WX = 1.5, WY0 = 0.06, WY1 = 2.62;

/* ---------- small painted textures ---------- */
function paint(w: number, h: number, f: (c: CanvasRenderingContext2D) => void, rx = 1, ry = 1, srgb = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!);
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4;
  if (srgb) t.colorSpace = SRGBColorSpace; return t;
}
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const weave = () => paint(128, 128, (c) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 2) for (let x = 0; x < 128; x += 2) { const v = (((x + y) / 2) % 2 ? 150 : 100) + rnd() * 50; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(x, y, 2, 2); }
}, 14, 16, false);
/* ---------- a curtain: two panels whose folds, sway and touch are worked out point by point ---------- */
type Style = "pleat" | "wave" | "eyelet";
const U = 150, V = 20, TOP = 2.86, FLOOR = 0.008, SPAN = 2.06;
class Curtain {
  group = new Group(); private panels: Mesh[] = []; private z = new Float32Array((U + 1) * (V + 1)); private rings?: InstancedMesh; folds: number;
  constructor(public mat: MeshStandardMaterial, private style: Style, depth: number, shadow = true) {
    this.folds = style === "eyelet" ? 8 : style === "pleat" ? 12 : 11; this.group.position.z = depth;
    const idx: number[] = [], uv: number[] = [];
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { uv.push(i / U, 1 - j / V); if (i < U && j < V) { const a = j * (U + 1) + i; idx.push(a, a + U + 1, a + 1, a + 1, a + U + 1, a + U + 2); } }
    for (const s of [-1, 1]) {
      const g = new BufferGeometry(); g.setIndex(s < 0 ? idx.map((_, n) => idx[n - (n % 3) + [0, 2, 1][n % 3]]) : idx); g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
      g.setAttribute("position", new BufferAttribute(new Float32Array(this.z.length * 3), 3)); g.setAttribute("color", new BufferAttribute(new Float32Array(this.z.length * 3), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(this.z.length * 3), 3));
      const m = new Mesh(g, mat); m.userData.s = s; m.frustumCulled = false; m.castShadow = shadow; m.receiveShadow = true; this.panels.push(m); this.group.add(m);
    }
    if (style === "eyelet") { this.rings = new InstancedMesh(new TorusGeometry(0.034, 0.008, 8, 20), metal, this.folds * 4); this.rings.frustumCulled = false; this.group.add(this.rings); }
  }
  update({ open, show }: Cover, t: number, touch: Vector3) {
    const w = mix(SPAN + 0.02, 0.52, open) * mix(0.02, 1, show), a = mix(0.04, 0.085, open) * mix(0.5, 1, show), n = this.folds, z = this.z, h = TOP - FLOOR; let ri = 0;
    this.group.visible = show > 0.004; if (!this.group.visible) return;
    for (const m of this.panels) {
      const s = m.userData.s as number, p = m.geometry.attributes.position.array as Float32Array, N = m.geometry.attributes.normal.array as Float32Array, K = m.geometry.attributes.color.array as Float32Array;
      for (let j = 0; j <= V; j++) {
        const v = j / V, soft = this.style === "pleat" ? mix(0.55, 1.12, Math.min(v * 3, 1)) : mix(0.92, 1.08, v);
        for (let i = 0; i <= U; i++) {
          const u = i / U, k = j * (U + 1) + i, ph = 2 * Math.PI * n * u; let f = Math.sin(ph + Math.sin(v * 2.2 + u * 9) * 0.22 * v);
          if (this.style === "pleat") f = mix(Math.sign(f) * Math.pow(Math.abs(f), 2.4), f, Math.min(v * 4, 1));
          const x = s * (u * w - SPAN), y = TOP - v * h, dx = x - touch.x, dy = y - touch.y;
          z[k] = f * a * soft + (Math.sin(t * 0.8 + u * 4 + s) * 0.018 + Math.sin(t * 1.7 + u * 11) * 0.006) * v * v - touch.z * 0.16 * Math.exp(-(dx * dx + dy * dy * 0.45) / 0.16) * Math.min(v * 5, 1);
          K[k * 3] = K[k * 3 + 1] = K[k * 3 + 2] = mix(this.mat.transparent ? 0.86 : 0.34, 1, smooth(-1, 0.85, f)); p[k * 3] = x; p[k * 3 + 1] = y; p[k * 3 + 2] = z[k];
        }
      }
      const du = (s * w) / U, dv = -h / V;
      for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
        const k = j * (U + 1) + i, i0 = Math.max(i - 1, 0), i1 = Math.min(i + 1, U), j0 = Math.max(j - 1, 0), j1 = Math.min(j + 1, V), r = j * (U + 1);
        const nx = -(z[r + i1] - z[r + i0]) / (du * (i1 - i0)), ny = -(z[j1 * (U + 1) + i] - z[j0 * (U + 1) + i]) / (dv * (j1 - j0)), l = 1 / Math.hypot(nx, ny, 1);
        N[k * 3] = nx * l; N[k * 3 + 1] = ny * l; N[k * 3 + 2] = l;
      }
      m.geometry.attributes.color.needsUpdate = m.geometry.attributes.position.needsUpdate = m.geometry.attributes.normal.needsUpdate = true;
      if (this.rings) for (let i = 0; i < n * 2; i++) { const u = (i + 0.5) / (n * 2); this.rings.setMatrixAt(ri++, M.compose(P.set(s * (u * w - SPAN), TOP - 0.06, 0), Q.setFromEuler(E.set(0, (i % 2 ? 1 : -1) * mix(0.5, 1.2, open), 0)), S.set(1, 1, 1))); }
    }
    if (this.rings) this.rings.instanceMatrix.needsUpdate = true;
  }
}
const M = new Matrix4(), P = new Vector3(), Q = new Quaternion(), E = new Euler(), S = new Vector3();
const metal = new MeshStandardMaterial({ color: 0xc9cdd0, roughness: 0.32, metalness: 0.75 });

/* ---------- a blind: a set of slats, bands or folds moved together ---------- */
type Place = (i: number, c: Cover, n: number) => [y: number, x: number, rx: number, ry: number, sy: number, z?: number];
class Blind {
  group = new Group(); private set: InstancedMesh; private extra: ((c: Cover) => void)[] = [];
  constructor(geo: BufferGeometry, public mat: MeshStandardMaterial, private n: number, private place: Place, z: number, colorAt?: (i: number) => number) {
    this.set = new InstancedMesh(geo, mat, n); this.set.castShadow = this.set.receiveShadow = true; this.set.frustumCulled = false; this.group.add(this.set); this.group.position.z = z;
    if (colorAt) for (let i = 0; i < n; i++) this.set.setColorAt(i, new Color(colorAt(i)));
  }
  add(m: Mesh, f?: (c: Cover, m: Mesh) => void) { m.castShadow = true; this.group.add(m); if (f) this.extra.push((c) => f(c, m)); return this; }
  update(c: Cover) {
    this.group.visible = c.show > 0.004; if (!this.group.visible) return;
    for (let i = 0; i < this.n; i++) { const [y, x, rx, ry, sy, z = 0] = this.place(i, c, this.n); this.set.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, 0)), S.set(1, Math.max(sy, 0.0001), 1))); }
    this.set.instanceMatrix.needsUpdate = true; this.extra.forEach((f) => f(c));
  }
}

const SKY: [number, string, string][] = [[5.5, "#46598c", "#d99a86"], [6.6, "#7fa3c9", "#f8d9ba"], [9, "#5b9fd4", "#dcedf4"], [14, "#3d8bcb", "#cde6f1"], [16.6, "#5f97c6", "#f5e2b8"], [17.9, "#5a6ba1", "#ff9a52"], [18.7, "#2b3264", "#c45f58"], [19.6, "#0f1738", "#33335c"], [22, "#060a1b", "#121b36"]];
const DEFAULT_COLOR: Partial<Record<Kind, number>> = { pleat: 0xb9aa9c, ripple: 0xbd2c35, motor: 0xbd2c35, eyelet: 0x8d9a94, blackout: 0x858995, sheer: 0xffffff, roman: 0xc9bba9, zebra: 0xcdc2b4, roller: 0x8b9095, venetian: 0xf1f2f2, wooden: 0x9c6a47, vertical: 0xeceae6, pvc: 0xe23d44 };
/** How much daylight each one lets through when shut */
const THROUGH: Record<Kind, number> = { pleat: 0.22, ripple: 0.24, motor: 0.22, eyelet: 0.34, blackout: 0.02, sheer: 0.82, roman: 0.2, zebra: 0.3, roller: 0.03, venetian: 0.14, wooden: 0.08, vertical: 0.24, pvc: 0.62 };

export class Room {
  renderer: WebGLRenderer; scene = new Scene(); cam = new PerspectiveCamera(42, 1, 0.1, 120);
  dark = false; hour = 7; shot: Shot = { z: 5.2, y: 1.55, look: 1.5 }; shift = new Vector2(0, 0);
  private sun = new DirectionalLight(0xffffff, 0); private amb = new HemisphereLight(0xffffff, 0x8a6a55, 1); private glow = new PointLight(0xffffff, 0, 9, 1.6); private lamp = new PointLight(0xffc27d, 0, 8, 1.7);
  private skyMat: ShaderMaterial;
  private made = new Map<Kind, Curtain | Blind>(); covers = new Map<Kind, Cover>(); private tint = new Map<Kind, Color>();
  private touch = new Vector3(0, -9, 0); private aim = new Vector3(0, -9, 0); private drift = new Vector2(); private driftTo = new Vector2(); private bump = weave(); private poles: Record<string, Group> = {};
  private W = 1; private H = 1; private t = 0;

  constructor(canvas: HTMLCanvasElement, dpr = 1.6) {
    const r = (this.renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true }));
    r.setPixelRatio(Math.min(devicePixelRatio, dpr)); r.shadowMap.enabled = true; r.shadowMap.type = PCFSoftShadowMap; r.toneMapping = ACESFilmicToneMapping;
    this.skyMat = new ShaderMaterial({
      uniforms: { top: { value: new Color() }, hor: { value: new Color() }, sun: { value: new Vector2() }, night: { value: 0 }, t: { value: 0 } },
      vertexShader: "varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 p;uniform vec3 top,hor;uniform vec2 sun;uniform float night,t;
      float h(vec2 a){return fract(sin(dot(a,vec2(12.9,78.2)))*43758.5);}
      float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      vec3 sky(vec2 q){float e=max(q.y,0.);vec3 c=mix(hor,top,1.-exp(-e*.085));float d=distance(q,sun);
        float cl=smoothstep(.5,.85,n(vec2(q.x*.09+t*.01,q.y*.42))*.65+n(vec2(q.x*.25,q.y*1.1))*.35)*smoothstep(0.,5.,e);c=mix(c,mix(hor,vec3(1.),.45),cl*.55*(1.-night*.8));
        vec3 warm=mix(vec3(1.,.97,.86),vec3(1.,.72,.36),smoothstep(12.,1.,sun.y));c+=warm*(smoothstep(2.1,1.75,d)+.42*exp(-d*.16))*(1.-night)*step(-3.,sun.y);
        c+=vec3(step(.9975,h(floor(q*5.))))*night*smoothstep(2.,8.,e);return c;}
      void main(){vec2 q=vec2(p.x,p.y-1.4);vec3 c;if(q.y>0.)c=sky(q);else{float dep=-q.y;float w=n(vec2(p.x*1.5/(dep*.1+.3),dep*5.5+t*.8))-.5;
        c=mix(sky(vec2(q.x+w*3.,dep*1.4+w*2.)),mix(top*.42,vec3(.02,.16,.2),.5),smoothstep(0.,9.,dep)*.75+.12);
        c+=vec3(1.,.8,.5)*pow(max(0.,w+.45),6.)*exp(-abs(q.x-sun.x)*(.5-.03*dep))*(1.-night)*smoothstep(26.,3.,sun.y)*smoothstep(9.,2.,dep)*1.5;}
        gl_FragColor=vec4(c,1.);}`,
    });
    const sky = new Mesh(new PlaneGeometry(150, 80), this.skyMat); sky.position.set(0, 8, -40); this.scene.add(sky);
    this.build();
    this.scene.add(this.sun, this.sun.target, this.amb, this.glow, this.lamp);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); Object.assign(this.sun.shadow.camera, { left: -7, right: 7, top: 8, bottom: -8, near: 1, far: 30 }); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.02; this.sun.shadow.radius = 3;
    this.glow.position.set(0, 1.7, 1.1);
  }

  private build() {
    const add = (g: BufferGeometry, m: MeshStandardMaterial, x = 0, y = 0, z = 0, cast = false, to: Group | Scene = this.scene) => { const o = new Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; to.add(o); return o; };
    const std = (color: number, roughness = 0.9, o = {}) => new MeshStandardMaterial({ color, roughness, dithering: true, ...o });
    const wall = std(0xf6f4f2, 0.98, { side: DoubleSide }), frame = std(0x2b2a2b, 0.45, { metalness: 0.3 }), white = std(0xffffff, 0.6);
    // Window wall with its opening; it also keeps the sun out everywhere else
    const sh = new Shape([new Vector2(-9, -1), new Vector2(9, -1), new Vector2(9, 16), new Vector2(-9, 16)]); sh.holes.push(new Path([new Vector2(-WX, WY0), new Vector2(-WX, WY1), new Vector2(WX, WY1), new Vector2(WX, WY0)]));
    add(new ShapeGeometry(sh), wall, 0, 0, 0, true); add(new ShapeGeometry(sh), wall, 0, 0, -0.12, true);
    const fl = add(new PlaneGeometry(30, 24), std(0xdedad6, 0.62), 0, 0, 12); fl.rotation.x = -Math.PI / 2;
    // Frame, mullions and sill
    const bar = (w: number, h: number, x: number, y: number, d = 0.1) => add(new BoxGeometry(w, h, d), frame, x, y, -0.06, true);
    bar(WX * 2 + 0.04, 0.04, 0, WY1); bar(WX * 2 + 0.04, 0.04, 0, WY0); for (const s of [-1, 1]) { bar(0.04, WY1 - WY0, s * WX, (WY0 + WY1) / 2); bar(0.028, WY1 - WY0, s * 0.5, (WY0 + WY1) / 2, 0.05); }
    this.lamp.position.set(0, 1.1, 3.1);
    // Track, pelmet recess and rod
    const pole = (n: string) => { const g = new Group(); g.visible = false; this.scene.add(g); return (this.poles[n] = g); };
    const tr = pole("track"); add(new BoxGeometry(4.2, 0.022, 0.2), white, 0, 2.88, 0.28, true, tr);
    const mo = pole("motor"); add(new RoundedBoxGeometry(0.05, 0.24, 0.05, 4, 0.02), white, 2.03, 2.75, 0.24, true, mo);
    const rod = pole("rod"); const ro = add(new CylinderGeometry(0.018, 0.018, 4.5, 16), metal, 0, TOP - 0.06, 0.3, true, rod); ro.rotation.z = Math.PI / 2; for (const s of [-1, 1]) add(new SphereGeometry(0.042, 20, 14), metal, s * 2.26, TOP - 0.06, 0.3, true, rod);
  }

  private make(k: Kind) {
    const base = new Color(DEFAULT_COLOR[k]), m = (o = {}) => new MeshStandardMaterial({ color: base, roughness: 0.95, side: DoubleSide, bumpMap: this.bump, bumpScale: 0.8, ...o });
    const BW = WX * 2 + 0.16, T = WY1 + 0.12, B = 0.03, FH = T - B, rail = (h = 0.075, c = 0xf2efec) => { const x = new Mesh(new RoundedBoxGeometry(BW + 0.04, h, 0.09, 3, 0.02), new MeshStandardMaterial({ color: c, roughness: 0.5 })); x.position.set(0, T + h / 2 - 0.01, 0); return x; };
    const drop = (h: number, c = 0xe9e5e2) => new Mesh(new RoundedBoxGeometry(BW, h, 0.03, 3, 0.012), new MeshStandardMaterial({ color: c, roughness: 0.55 }));
    switch (k) {
      case "pleat": case "blackout": return new Curtain(m({ vertexColors: true }), "pleat", 0.3);
      case "ripple": case "motor": return new Curtain(m({ vertexColors: true }), "wave", 0.34);
      case "eyelet": return new Curtain(m({ vertexColors: true }), "eyelet", 0.3);
      case "sheer": return new Curtain(m({ vertexColors: true, transparent: true, opacity: 0.6, depthWrite: false, bumpMap: null }), "wave", 0.2, false);
      case "roman": return new Blind(new BoxGeometry(BW, 1, 0.02), m(), 14, (i, c) => { // seven folds, each a front and a tuck
        const h = FH * mix(1, 0.24, c.open) * mix(0.06, 1, c.show), f = h / 7, j = i >> 1, tuck = i % 2; const lean = mix(0.05, 0.42, c.open);
        return tuck ? [T - (j + 0.94) * f, 0, 1.2, 0, 0.05, 0.05] : [T - (j + 0.5) * f, 0, -lean * 0.5, 0, f * 1.04, 0.03 + 0.012 * j * c.open]; }, 0.1).add(rail(0.05));
      case "zebra": return new Blind(new BoxGeometry(BW, 1, 0.006), m({ roughness: 0.8 }), 26, (i, c) => {
        const N = 13, per = (FH + 0.1) / N, layer = i >= N ? 1 : 0, off = layer ? mix(per * 0.5, 0, c.open) : 0, y0 = (i % N) * per + off, end = FH * c.show, a = Math.min(y0, end), b = Math.min(y0 + per * 0.56, end);
        return [T - (a + b) / 2, 0, 0, 0, b - a, layer ? -0.02 : 0.02]; }, 0.12).add(rail(0.1)).add(drop(0.035), (c, x) => { x.position.y = T - FH * c.show; }).add(new Mesh(new PlaneGeometry(BW, 1), new MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, side: DoubleSide, depthWrite: false })), (c, x) => { x.castShadow = false; x.scale.y = Math.max(FH * c.show, 0.001); x.position.y = T - (FH * c.show) / 2; });
      case "roller": return new Blind(new BoxGeometry(BW, 1, 0.008), m({ roughness: 0.8 }), 1, (_, c) => { const h = FH * mix(1, 0.08, c.open) * mix(0.03, 1, c.show); return [T - h / 2, 0, 0, 0, h]; }, 0.1).add(rail(0.1)).add(drop(0.035), (c, x) => { x.position.y = T - FH * mix(1, 0.08, c.open) * mix(0.03, 1, c.show); });
      case "venetian": case "wooden": { const wd = k === "wooden", n = wd ? 37 : 50, d = wd ? 0.07 : 0.053;
        const b = new Blind(new BoxGeometry(BW - 0.04, 1, d), m({ roughness: wd ? 0.55 : 0.35, bumpMap: null, metalness: wd ? 0 : 0.15 }), n, (i, c) => { const h = FH * mix(0.12, 1, c.show); return [T - 0.03 - ((i + 0.5) / n) * h, 0, mix(1.4, 0.12, c.open), 0, wd ? 0.0045 : 0.0022]; }, 0.1).add(rail(wd ? 0.09 : 0.06, wd ? 0x8d5d3d : 0xe6e8e8));
        for (const x of [-0.95, 0, 0.95]) b.add(new Mesh(new BoxGeometry(wd ? 0.028 : 0.006, 1, 0.004), m({ bumpMap: null })), (c, q) => { const h = FH * mix(0.12, 1, c.show); q.position.set(x, T - h / 2, d / 2); q.scale.y = h; }); return b; }
      case "vertical": return new Blind(new BoxGeometry(0.128, 1, 0.003), m({ roughness: 0.8 }), 27, (i, c, n) => { const w = BW * mix(0.12, 1, c.show); return [(T + 0.06) / 2 + 0.02, -BW / 2 + ((i + 0.5) / n) * w, 0, mix(0.12, 1.42, c.open), T - 0.1]; }, 0.16).add(rail(0.06));
      case "pvc": return new Blind(new BoxGeometry(0.2, 1, 0.006), m({ color: 0xffffff, bumpMap: null, roughness: 0.4, transparent: true, opacity: 0.9 }), 17, (i, c, n) => { const h = 2.75 * mix(1, 0.12, c.open) * mix(0.03, 1, c.show); return [2.95 - h / 2, (i - (n - 1) / 2) * 0.2, 0, 0, h]; }, -0.5, (i) => (i % 2 ? 0xffffff : 0xe23d44)).add(new Mesh(new CylinderGeometry(0.03, 0.03, 3.5, 14), metal), (c, x) => { x.rotation.z = Math.PI / 2; x.position.y = 2.95 - 2.75 * mix(1, 0.12, c.open) * mix(0.03, 1, c.show); });
    }
  }

  color(k: Kind, hex?: string) { this.tint.set(k, new Color(hex ?? DEFAULT_COLOR[k])); }
  /** Pointer in -1..1 across the canvas; strength 0 when it leaves */
  point(x: number, y: number, on: number) { this.driftTo.set(on ? x : 0, on ? y : 0); const v = P.set(x, y, 0.5).unproject(this.cam).sub(this.cam.position); const k = (0.32 - this.cam.position.z) / v.z; this.aim.set(this.cam.position.x + v.x * k, this.cam.position.y + v.y * k, on); }
  resize(w: number, h: number) { this.W = w; this.H = h; this.renderer.setSize(w, h, false); }
  quality(d: number) { this.renderer.setPixelRatio(d); this.resize(this.W, this.H); }

  render(dt: number) {
    this.t += dt; const h = this.hour, ease = 1 - Math.exp(-dt * 7);
    this.touch.lerp(this.aim, ease); if (this.touch.y < -3) this.touch.copy(this.aim); this.drift.lerp(this.driftTo, 1 - Math.exp(-dt * 2.5));
    // Sky
    let i = 0; while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++; const q = clamp((h - SKY[i][0]) / (SKY[i + 1][0] - SKY[i][0])), u = this.skyMat.uniforms;
    const srgb = (o: Color, a: string, b: string) => { o.set(a).convertLinearToSRGB().lerp(C.set(b).convertLinearToSRGB(), q); }; srgb(u.top.value, SKY[i][1], SKY[i + 1][1]); srgb(u.hor.value, SKY[i][2], SKY[i + 1][2]);
    const day = smooth(5.2, 7.6, h) * (1 - smooth(17.4, 19.3, h)), el = ((18.25 - h) * 15 * Math.PI) / 180; u.night.value = smooth(18.8, 20.2, h); u.t.value = this.t; u.sun.value.set(h > 13 ? 3 + (18.2 - h) * 2.2 : 40, h > 13 ? Math.tan(Math.min(el, 1.3)) * 40 : 60);
    // Coverings and the daylight they let in
    let through = 1; const used = { track: 0, motor: 0, rod: 0 };
    for (const [k, c] of this.covers) {
      if (c.show < 0.004 && !this.made.has(k)) continue; let o = this.made.get(k); if (!o) { o = this.make(k)!; this.made.set(k, o); this.scene.add(o.group); }
      o.update(c, this.t, this.touch); const tint = this.tint.get(k); if (tint) o.mat.color.lerp(tint, ease);
      const slats = k === "zebra" || k === "venetian" || k === "wooden" || k === "vertical", shut = c.show * (1 - c.open * (slats ? 0.75 : 0.85)); through *= 1 - shut * (1 - THROUGH[k]);
      if (c.show > 0.01) { if (k === "eyelet") used.rod = 1; else if (o instanceof Curtain) used.track = 1; if (k === "motor") used.motor = 1; }
      o.mat.emissive.copy(o.mat.color); o.mat.emissiveIntensity = k === "blackout" || k === "roller" || k === "wooden" ? 0 : (k === "sheer" ? 0.42 : 0.05) * day * (1 + 0.8 * smooth(14, 16, h));
    }
    for (const n in used) this.poles[n].visible = !!used[n as keyof typeof used];
    // Light
    const direct = smooth(13, 14.2, h) * (1 - smooth(17.7, 18.25, h)), warm = smooth(15, 18, h), night = smooth(17.6, 19.2, h), sheer = 1 - 0.5 * (this.covers.get("sheer")?.show ?? 0);
    this.sun.color.setRGB(1, mix(0.94, 0.6, warm), mix(0.84, 0.28, warm)); this.sun.intensity = direct * 6.5 * sheer; const ang = Math.max(Math.min(el, 1.05), 0.05); this.sun.position.set(3.2, Math.sin(ang) * 14 + 1, -Math.cos(ang) * 14); this.sun.target.position.set(-0.2, 1, 1.6);
    C.copy(u.hor.value).convertSRGBToLinear(); this.amb.color.copy(C).lerp(WHITE, mix(0.86, 0.6, warm)); this.amb.groundColor.setRGB(0.8, 0.76, 0.73); this.amb.intensity = 0.12 + day * (0.31 + through * 4.2) + night * 0.34; this.glow.color.copy(C).lerp(WHITE, 0.35); this.glow.intensity = day * through * 3.6;
    this.lamp.intensity = night * 3; this.dark = day * (0.34 + through * 0.66) < 0.52;
    this.renderer.toneMappingExposure = mix(1.16, 1.1, night);
    // Camera: on tall screens step back until the window fits
    const a = this.W / this.H, s = this.shot, need = a < 1 ? mix(s.z, 1.92 / (Math.tan((21 * Math.PI) / 180) * a), smooth(1.9, 4.6, s.z)) : 0; this.cam.aspect = a; this.cam.position.set((s.x ?? 0) + this.drift.x * 0.12, s.y + this.drift.y * 0.04, Math.max(s.z, need)); this.cam.lookAt(0, s.look, 0);
    if (this.shift.x || this.shift.y) this.cam.setViewOffset(this.W, this.H, -this.shift.x * this.W, -this.shift.y * this.H, this.W, this.H); else this.cam.clearViewOffset(); this.cam.updateProjectionMatrix();
    this.renderer.render(this.scene, this.cam);
  }
}
const C = new Color(), WHITE = new Color(1, 1, 1);
