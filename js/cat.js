// Pocket Cat nhiều lớp: vỏ trước, bo mạch, sáu lớp môn học, vỏ sau, pin và bốn tấm ốp.
import * as T from '../vendor/three.min.js'
import { courses } from './courses.js'
import { box, slab, puck, gear, Parts } from './shapes.js'

const { PI, sin, cos, tan } = Math
const K = { cream: '#efe0c4', sand: '#cdb894', ink: '#1a2c36', slate: '#3d586b', teal: '#3f8189', coral: '#ee6a50', mint: '#5fe6c3', yellow: '#f2bd3a', white: '#fff3dc' }

const decal = (w, h, size, paint) => {
  const c = document.createElement('canvas'); c.width = size; c.height = Math.round(size * h / w); paint(c.getContext('2d'), c.width, c.height)
  const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8
  return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }))
}
const letter = (s, w, size, color, h = w) => decal(w, h, size, (c, W, H) => {
  c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${H * .95}px "Bai Jamjuree"`; c.fillText(s, W / 2, H * .55)
})

// ---------- Sáu lớp môn học ----------
// Mỗi lớp: khung tối, tấm màu của môn và một chi tiết gợi nội dung môn đó.
function moduleParts(i) {
  const p = new Parts(), c = courses[i].color, w = 3.3 - (i % 2) * .14, h = 3.78 - (i % 2) * .14
  p.add(slab(box(w, h, .46), .1, .04), K.ink, 0, 0, -.05).add(slab(box(w - .1, h - .1, .42), .1, .04), c, 0, 0, .03)
  for (const s of [-1, 1]) for (const y of [-1, 1]) p.add(puck(.07, .05, .02), K.ink, s * (w / 2 - .26), y * (h / 2 - .26), .1)
  const top = .11
  if (i === 0) { // đồng hồ và bánh răng
    p.add(puck(1.2, .06, .02), K.ink, 0, .2, top).add(puck(1.08, .06, .02), K.cream, 0, .2, top + .03)
    for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * PI; p.add(slab(box(.05, k % 3 ? .12 : .22, .02), .03, .01), K.ink, sin(a) * .9, .2 + cos(a) * .9, top + .07, -a) }
    p.add(slab(box(.07, .7, .03), .03, .01), K.coral, .2, .45, top + .09, -.7).add(slab(box(.09, .5, .03), .03, .01), K.ink, -.14, .4, top + .08, .6).add(puck(.1, .1, .03), K.coral, 0, .2, top + .08)
    p.add(slab(gear(12, .36, .46), .08, .02), K.teal, -.95, -1.3, top).add(slab(gear(9, .25, .34), .08, .02), K.coral, -.18, -1.42, top).add(slab(gear(14, .4, .5), .08, .02), K.slate, .85, -1.28, top)
  } else if (i === 1) { // 18 chốt tròn, to nhỏ như gợn nước
    for (let r = 0; r < 6; r++) for (let k = 0; k < 5; k++) { const x = (k - 2) * .56, y = (r - 2.5) * .56, d = Math.hypot(x, y); p.add(puck(.23 - d * .075, .12, .04), d < .7 ? K.coral : d < 1.2 ? K.white : K.ink, x, y, top) }
  } else if (i === 2) { // các chồng xu cao dần
    for (let k = 0; k < 8; k++) { const a = k / 8 * 2 * PI + .3, n = 1 + Math.floor(k / 3); for (let j = 0; j < n; j++) p.add(puck(.27, .055, .015), j % 2 ? K.yellow : '#ffd766', cos(a) * 1.02, sin(a) * 1.12, top + j * .055) }
    p.add(puck(.56, .08, .03), K.ink, 0, 0, top).add(puck(.46, .1, .03), K.yellow, 0, 0, top + .03)
  } else if (i === 3) { // ống kính máy ảnh
    for (const [r, col, z] of [[1.25, K.ink, 0], [1.08, K.slate, .03], [.92, K.ink, .05], [.6, K.teal, .06], [.4, '#0b1a21', .07]]) p.add(puck(r, .09, .03), col, 0, .15, top + z)
    p.add(puck(.12, .06, .025), K.white, -.28, .42, top + .13)
    for (let k = 0; k < 3; k++) p.add(slab(box(.36, .3, .06), .1, .03), [K.coral, K.mint, '#5aa2ff'][k], (k - 1) * .5, -1.45, top)
  } else if (i === 4) { // bàn cờ và đường đi đã học
    const path = new Set(['0,0', '0,1', '1,1', '2,1', '2,2', '2,3', '3,3', '4,3', '4,4'])
    for (let y = 0; y < 6; y++) for (let x = 0; x < 5; x++) { const on = path.has(x + ',' + y); p.add(slab(box(.46, .46, .07), on ? .14 : .08, .03), on ? K.coral : (x * 3 + y * 5) % 7 === 0 ? K.ink : K.white, (x - 2) * .54, (y - 2.5) * .54, top) }
  } else { // phiếu trả lời
    p.add(slab(box(2, 2.5, .1), .06, .02), K.ink, .08, -.06, top).add(slab(box(2, 2.5, .1), .06, .02), K.white, 0, 0, top + .04)
    for (let r = 0; r < 5; r++) { for (let k = 0; k < 4; k++) p.add(puck(.1, .04, .015), k === (r * 3 + 1) % 4 ? K.coral : K.sand, -.1 + k * .28, .9 - r * .42, top + .08); p.add(slab(box(.34, .08, .03), .03, .01), K.ink, -.62, .9 - r * .42, top + .08) }
  }
  return p
}

export const LAYERS = 10 // 0 vỏ trước, 1 bo mạch, 2..7 môn học, 8 vỏ sau, 9 pin
export const CLOSED = [0, -.36, -.62, -.9, -1.18, -1.46, -1.74, -2.02, -2.42, -2.86]
export const RING = 2.86

export class Stage {
  constructor(canvas, screenCanvas) {
    const r = this.renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1
    this.scene = new T.Scene(); this.camera = new T.PerspectiveCamera(24, 1, 1, 80); this.ray = new T.Raycaster()
    this.#light()
    // fit: co giãn theo khung nhìn. root: vị trí, góc xoay. inner: dời tâm xoay dọc theo chồng lớp.
    this.fit = new T.Group(); this.root = new T.Group(); this.inner = new T.Group()
    this.scene.add(this.fit); this.fit.add(this.root); this.root.add(this.inner)
    const mat = this.mat = new T.MeshPhongMaterial({ vertexColors: true, shininess: 46, specular: '#2b2b2b', emissive: '#000' })
    this.layers = Array.from({ length: LAYERS }, () => { const g = new T.Group(); this.inner.add(g); return g })
    this.#front(this.layers[0], mat, screenCanvas)
    this.#board(this.layers[1], mat)
    for (let i = 0; i < 6; i++) this.layers[i + 2].add(moduleParts(i).mesh(mat))
    this.#back(mat); this.#panels(mat); this.#ring(); this.#backdrop()
  }
  #light() {
    // Hai nguồn sáng và một đèn viền: đủ khối, không cần bản đồ môi trường tốn GPU
    const sky = new T.HemisphereLight('#fff6e8', '#5d6a78', 2.1); this.scene.add(sky)
    const rim = new T.DirectionalLight('#bfe4ff', .9); rim.position.set(7, 2, -6); this.scene.add(rim)
    const key = new T.DirectionalLight('#fff0d8', 2.3); key.position.set(-5, 8, 10); key.castShadow = true
    key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 2.5; key.shadow.bias = -.0005; key.shadow.normalBias = .03
    Object.assign(key.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 1, far: 30 }); this.scene.add(key)
    this.lamps = { sky, rim, key }
  }
  #front(g, mat, screenCanvas) {
    const z = .25, p = new Parts()
    p.add(slab(box(3.5, 4, .52), .5, .2), K.cream)
    for (const s of [-1, 1]) {
      const tri = k => { const q = [[-.5 * k, -.5 * k, .06], [.5 * k, -.5 * k, .06], [.17 * k, .52 * k, .17 * k]]; return s > 0 ? q : q.map(([x, y, r]) => [-x, y, r]).reverse() }
      p.add(slab(tri(1.1), .42, .12), K.cream, s * 1.16, 2.2, -.02, -s * .13).add(slab(tri(.64), .1, .04), K.coral, s * 1.17, 2.13, .175, -s * .13)
      p.add(slab(box(.14, .8, .06), .28, .06), K.coral, s * 1.76, .7, -.02)
    }
    p.add(slab(box(3.04, 2.34, .32), .16, .06), K.ink, 0, .6, z).add(slab(box(2.84, 2.14, .26), .04, .015), K.slate, 0, .6, z + .075)
    p.add(puck(.62, .05, .02), K.sand, -.98, -1.2, z)
    for (const [x, y] of [[1.22, -1.01], [.56, -1.33]]) p.add(puck(.355, .06, .025), K.ink, x, y, z)
    for (const x of [-.2, .16]) p.add(slab(box(.3, .1, .05), .08, .03), K.slate, x, -1.72, z, .3)
    for (let k = 0; k < 5; k++) p.add(slab(box(.07, .3, .035), .03, .01), K.ink, .86 + k * .15, -1.72, z - .008, -.42)
    g.add(p.mesh(mat))
    const tex = this.screenTex = new T.CanvasTexture(screenCanvas); Object.assign(tex, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, colorSpace: T.NoColorSpace })
    this.screen = new T.Mesh(new T.PlaneGeometry(2.72, 2.04), new T.ShaderMaterial({
      uniforms: { map: { value: tex }, lit: { value: 1 } }, transparent: true, toneMapped: false,
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D map;uniform float lit;varying vec2 vUv;void main(){
        vec3 c=texture2D(map,vUv).rgb+vec3(.035)*lit*smoothstep(.5,.0,abs(vUv.x*.8+.1-(1.-vUv.y)*.5-.12));
        c+=(vec3(.0902,.0902,.0824)-vec3(.0392,.102,.1333))*(1.-lit); // màn hình tắt trùng màu nền trang
        vec2 d=abs(vUv-.5)*vec2(2.72,2.04)-vec2(1.36,1.02)+.2;float a=length(max(d,0.))-.2;
        gl_FragColor=vec4(c,1.-smoothstep(-fwidth(a),0.,a));}` }))
    this.screen.position.set(0, .6, z + .1); g.add(this.screen)
    // D-pad và nút A, B là khối riêng để lún xuống khi bấm
    const a = .17, b = .5, r = .05, cross = [[-a, -b, r], [a, -b, r], [a, -a, .03], [b, -a, r], [b, a, r], [a, a, .03], [a, b, r], [-a, b, r], [-a, a, .03], [-b, a, r], [-b, -a, r], [-a, -a, .03]]
    const q = new Parts().add(slab(cross, .22, .05), K.ink)
    for (const [x, y, t] of [[-.35, 0, PI / 2], [.35, 0, -PI / 2], [0, .35, 0], [0, -.35, PI]]) q.add(slab([[-.065, -.045, .015], [.065, -.045, .015], [0, .065, .015]], .02, .008), K.slate, x, y, .11, t)
    const pad = this.pad = new T.Group(); pad.position.set(-.98, -1.2, z + .08); pad.add(q.mesh(mat))
    g.add(pad)
    this.buttons = {}; this.decals = []
    for (const [name, x, y, col, ink] of [['A', 1.22, -1.01, K.coral, '#fff3dc'], ['B', .56, -1.33, K.mint, '#14262e']]) {
      const n = new T.Group(); n.add(new Parts().add(puck(.28, .26, .07), col).mesh(mat)); const l = letter(name, .34, 128, ink); this.decals.push(l); l.position.z = .1315; n.add(l)
      n.position.set(x, y, z + .06); n.userData.z = z + .06; g.add(n); this.buttons[name] = n
    }
    // Vùng bấm là vài tấm phẳng vô hình, không dò trên cả model
    this.zones = [['A', 1.22, -1.01, .62, .62, .2], ['B', .56, -1.33, .62, .62, .2], ['prev', -1.31, -1.2, .64, .95, .2], ['next', -.65, -1.2, .64, .95, .2], ['screen', 0, .6, 2.72, 2.04, .12], ['cat', 0, 0, 3.5, 4, 0]].map(([name, x, y, w, h, dz]) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial()); m.position.set(x, y, z + dz); m.name = name; m.visible = false; g.add(m); return m })
    const brand = letter('STUDY HUB', 1.3, 384, '#14262e', .2); brand.position.set(.14, -.715, z + .003); g.add(brand); this.decals.push(brand)
  }
  #board(g, mat) { // bo mạch phía sau màn hình
    const p = new Parts().add(slab(box(3.3, 3.8, .46), .12, .04), K.teal)
    p.add(slab(box(2.3, 1.6, .1), .08, .03), K.ink, 0, .7, .08)
    for (let k = 0; k < 9; k++) p.add(slab(box(.05, .5 + (k % 3) * .16, .02), .03, .01), K.mint, -1.1 + k * .27, -.5, .06)
    for (const [x, y, w, h, c] of [[-.9, -1.2, .7, .5, K.ink], [0, -1.25, .5, .5, K.slate], [.9, -1.2, .6, .34, K.coral]]) p.add(slab(box(w, h, .06), .1, .03), c, x, y, .08)
    g.add(p.mesh(mat))
  }
  #back(mat) {
    const b = new Parts().add(slab(box(3.5, 4, .52), .42, .18), K.sand)
    b.add(slab(box(2.4, 1.1, .16), .1, .04), K.cream, 0, -.9, -.2); for (let k = 0; k < 7; k++) b.add(slab(box(1.9, .07, .03), .06, .02), K.ink, 0, .45 + k * .16, -.21)
    this.layers[8].add(b.mesh(mat))
    const c = new Parts().add(slab(box(2.7, 2.9, .3), .2, .06), K.ink)
    for (const s of [-1, 1]) { c.add(slab(box(1.05, 2.4, .3), .44, .14), K.teal, s * .64, 0, -.2).add(slab(box(1.1, .22, .08), .48, .05), K.mint, s * .64, .6, -.2).add(slab(box(1.1, .22, .08), .48, .05), K.coral, s * .64, -.6, -.2).add(slab(box(.5, .2, .06), .3, .05), K.cream, s * .64, 1.28, -.2) }
    this.layers[9].add(c.mesh(mat))
  }
  #panels(mat) { // bốn tấm ốp quanh chồng lớp, văng ra khi máy mở
    const make = (len, color, rib) => { const p = new Parts().add(slab(box(1.9, len, .12), .09, .035), color).add(slab(box(1.5, .1, .03), .05, .015), K.coral, 0, len / 2 - .3, .05); for (let k = 0; k < 5; k++) p.add(slab(box(.12, len * .5, .04), .05, .015), rib, -.6 + k * .3, -.12, .05); return p.mesh(mat) }
    this.panels = [[1.78, 0, PI / 2, 0, K.cream, 2.5], [-1.78, 0, -PI / 2, 0, K.slate, 2.5], [0, 2.02, 0, -PI / 2, K.cream, 2], [0, -2.02, 0, PI / 2, K.slate, 2]].map(([x, y, ry, rx, col, len]) => {
      const g = new T.Group(), m = make(len, col, col === K.cream ? K.sand : K.ink)
      if (ry) m.rotation.y = ry; else { m.rotation.order = 'XYZ'; m.rotation.set(rx, 0, PI / 2) }
      g.add(m); g.userData = { x, y, dx: Math.sign(x), dy: Math.sign(y) }; this.inner.add(g); return g
    })
  }
  #ring() { // vòng tiến trình nằm sau lưng máy nên không bao giờ đè lên mặt mèo
    this.ringMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, toneMapped: false,
      uniforms: { fill: { value: new Float32Array(6) }, arcs: { value: new Float32Array(6).fill(1) }, sweep: { value: 0 }, boot: { value: 0 }, alpha: { value: 1 }, now: { value: -1 }, show: { value: 0 }, col: { value: courses.map(c => { const n = parseInt(c.color.slice(1), 16); return new T.Vector3((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255) }) } },
      vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 p;uniform float fill[6],arcs[6],now,show,sweep,boot,alpha;uniform vec3 col[6];
      void main(){
        float r=length(p),u=fract(atan(p.x,p.y)/6.2831853+1.),s=u*6.,f=fract(s),e=fwidth(r);int i=int(min(5.,floor(s)));
        vec3 c=vec3(0);float on=0.,lamp=1.;for(int k=0;k<6;k++)if(k==i){c=col[k];on=max(step(f*1.0,fill[k]),boot);lamp=mix(1.,arcs[k],boot);}
        float gap=smoothstep(.012,.018,f)*smoothstep(.012,.018,1.-f);
        float w=.018+(i==int(now)?.022*on:0.);
        float arc=(1.-smoothstep(w,w+e,abs(r-${RING.toFixed(2)})))*gap*(.16+.84*on);
        float glow=exp(-abs(r-${RING.toFixed(2)})*16.)*.3*on*gap;
        float t=abs(fract(u*180.+.5)-.5)/180.*6.2831853*r,big=step(abs(fract(u*36.+.5)-.5)*5.,.5);
        float tick=(1.-smoothstep(.005,.005+e,t))*step(r,2.76)*step(2.62-big*.08,r)*(.2+.5*on);
        float reveal=mix(step(u,show),1.,boot);
        if(boot>.5){ // intro: vạch chạy một vòng, đầu vạch sáng rực rồi dịu xuống
          float lead=exp(-max(sweep*1.25-u,0.)*9.);tick=(1.-smoothstep(.006,.006+e,t))*step(r,2.76)*step(2.62-big*.08,r)*step(u,sweep*1.25)*(.28+.72*lead);
          float a=max(arc,glow)*lamp;gl_FragColor=vec4(mix(vec3(1.,.42,.34),c,step(tick,a)),max(a,tick)*alpha);return;
        }
        gl_FragColor=vec4(c,max(max(arc,glow),tick)*reveal);
      }` })
    this.ring = new T.Mesh(new T.PlaneGeometry(6.6, 6.6), this.ringMat); this.ring.position.z = -4; this.ring.renderOrder = -1; this.fit.add(this.ring)
  }
  #backdrop() { // nền tối và vòng sáng loang ra, vẽ chung trong WebGL để trình duyệt khỏi ghép thêm lớp
    this.paper = { r: { value: 0 }, at: { value: new T.Vector2() }, size: { value: new T.Vector2(1, 1) } }
    const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: this.paper,
      vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader: 'varying vec2 u;uniform float r;uniform vec2 at,size;void main(){float d=length(vec2(u.x,1.-u.y)*size-at);gl_FragColor=vec4(mix(vec3(.867,.847,.812),vec3(.0902,.0902,.0824),smoothstep(r-.75,r+.75,d)),1.);}' }))
    m.frustumCulled = false; m.renderOrder = -10; this.scene.add(m)
  }
  // v = 0: thân máy trùng hẳn màu nền, chỉ còn màn hình phát sáng. v = 1: ánh sáng đầy đủ.
  light(v) {
    if (this.lit === v) return
    this.lit = v
    const { sky, rim, key } = this.lamps, r = Math.min(1, v * 1.8)
    sky.intensity = 2.1 * v * v; rim.intensity = .9 * r + 3.2 * Math.sin(Math.PI * Math.min(1, v * 1.25)); key.intensity = 2.3 * v; key.position.x = -5 + 16 * (1 - v) ** 2
    this.mat.emissive.setRGB(.0353, .0353, .0339); this.mat.emissiveIntensity = 1 - Math.min(1, v * 1.6)
    this.mat.specular.setScalar(.024 * v); for (const d of this.decals) d.material.opacity = v
    this.screen.material.uniforms.lit.value = v
  }
  // Khung nhìn cao đúng 7 đơn vị tại z = 0
  resize(w, h, ratio) {
    this.renderer.setPixelRatio(ratio); this.renderer.setSize(w, h, false)
    const c = this.camera; c.aspect = w / h; this.dist = 3.5 / tan(12 * PI / 180); c.position.set(0, 0, this.dist); c.updateProjectionMatrix()
    this.w = w; this.h = h; this.paper.size.value.set(w, h); this.ringScale = (this.dist + 4) / this.dist
  }
  hit(x, y) {
    this.ray.setFromCamera(new T.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.camera)
    const o = this.ray.intersectObjects(this.zones, false)[0]
    return o ? o.object.name : null
  }
  project(obj, x = 0, y = 0, z = 0) { const v = (this.v ??= new T.Vector3()).set(x, y, z).applyMatrix4(obj.matrixWorld).project(this.camera); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h] }
  render() { this.renderer.render(this.scene, this.camera) }
}
