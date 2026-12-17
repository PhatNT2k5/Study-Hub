// Hình khối bo tròn dựng bằng code, pháp tuyến tính chính xác nên bề mặt luôn mịn.
import * as T from '../vendor/three.min.js'
const { PI, sin, cos, tan, atan2, hypot } = Math

// ---------- Hình khối bo tròn ----------
// Đa giác [x, y, bán kính góc] ngược chiều kim đồng hồ -> viền kèm pháp tuyến.
// Số đoạn tự giảm theo bán kính: góc nhỏ ít đoạn, góc lớn nhiều đoạn. Pháp tuyến đúng nên vẫn mịn.
const arc = (r, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Math.sqrt(r) * 13)))
function outline(poly) {
  const out = [], n = poly.length
  for (let i = 0; i < n; i++) {
    const [ax, ay] = poly[(i + n - 1) % n], [bx, by, r] = poly[i], [cx, cy] = poly[(i + 1) % n]
    const l1 = hypot(bx - ax, by - ay), l2 = hypot(cx - bx, cy - by)
    const d1 = [(bx - ax) / l1, (by - ay) / l1], d2 = [(cx - bx) / l2, (cy - by) / l2]
    const turn = atan2(d1[0] * d2[1] - d1[1] * d2[0], d1[0] * d2[0] + d1[1] * d2[1])
    const t = r * tan(Math.abs(turn) / 2), s = Math.sign(turn), a0 = atan2(-d1[0], d1[1]), seg = r < .016 ? 1 : arc(r, 2, 9)
    const ox = bx - d1[0] * t - s * r * cos(a0), oy = by - d1[1] * t - s * r * sin(a0)
    for (let k = 0; k <= seg; k++) { const a = a0 + turn * k / seg, nx = cos(a), ny = sin(a); out.push([ox + s * r * nx, oy + s * r * ny, nx, ny]) }
  }
  return out
}
export const box = (w, h, r, x = 0, y = 0) => [[x - w / 2, y - h / 2, r], [x + w / 2, y - h / 2, r], [x + w / 2, y + h / 2, r], [x - w / 2, y + h / 2, r]]
// Khối dày d, vát tròn bán kính b ở cả hai mặt, pháp tuyến tính chính xác nên bề mặt luôn mịn.
export function slab(poly, d, b) {
  const seg = b < .025 ? 1 : b < .06 ? 2 : b < .13 ? 4 : 6
  const line = outline(poly), n = line.length, pos = [], nor = [], idx = []
  const rings = []
  for (let k = 0; k <= seg; k++) rings.push([PI / 2 * (1 - k / seg), d / 2 - b])
  for (let k = 0; k <= seg; k++) rings.push([-PI / 2 * k / seg, b - d / 2])
  for (const [a, z] of rings) for (const [x, y, nx, ny] of line) {
    const inset = b * (1 - cos(a))
    pos.push(x - nx * inset, y - ny * inset, z + b * sin(a)); nor.push(nx * cos(a), ny * cos(a), sin(a))
  }
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n, p = j * n + i, q = j * n + k
    idx.push(p, p + n, q + n, p, q + n, q)
  }
  const cap = T.ShapeUtils.triangulateShape(line.map(([x, y, nx, ny]) => new T.Vector2(x - nx * b, y - ny * b)), [])
  const last = (rings.length - 1) * n
  for (const [a, b2, c] of cap) { idx.push(a, b2, c); idx.push(last + a, last + c, last + b2) }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3))
  g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3))
  g.setIndex(idx)
  return g
}
// Nút tròn vát mép
export function puck(r, d, b) {
  const pts = [new T.Vector2(0, -d / 2), new T.Vector2(r, -d / 2)]
  const n = b < .025 ? 1 : b < .05 ? 2 : 4
  for (let k = 0; k <= n; k++) { const a = PI / 2 * k / n; pts.push(new T.Vector2(r - b + b * cos(a), d / 2 - b + b * sin(a))) }
  pts.push(new T.Vector2(0, d / 2))
  return new T.LatheGeometry(pts, r < .12 ? 12 : r < .3 ? 24 : r < .7 ? 40 : 56).rotateX(PI / 2)
}

// Bánh răng n răng
export function gear(n, r0, r1) {
  const p = []
  for (let i = 0; i < n; i++) for (const [f, r] of [[.02, r0], [.2, r1], [.5, r1], [.68, r0]]) { const a = (i + f) / n * 2 * PI; p.push([cos(a) * r, sin(a) * r, .015]) }
  return p
}
// Gộp nhiều khối màu thành một lưới duy nhất để mỗi lớp máy chỉ tốn một lần vẽ.
export class Parts {
  pos = []; nor = []; col = []; idx = []
  add(g, color, x = 0, y = 0, z = 0, rz = 0, ry = 0) {
    const o = new T.Mesh(g); o.position.set(x, y, z); o.rotation.set(0, ry, rz, 'YXZ'); o.updateMatrix()
    const base = this.pos.length / 3, c = new T.Color(color), p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrix); this.pos.push(v.x, v.y, v.z)
      v.fromBufferAttribute(n, i).transformDirection(o.matrix); this.nor.push(v.x, v.y, v.z); this.col.push(c.r, c.g, c.b)
    }
    for (const i of g.index.array) this.idx.push(base + i)
    return this
  }
  mesh(material) {
    const g = new T.BufferGeometry()
    for (const [k, a] of [['position', this.pos], ['normal', this.nor], ['color', this.col]]) g.setAttribute(k, new T.BufferAttribute(new Float32Array(a), 3))
    g.setIndex(this.idx)
    const m = new T.Mesh(g, material); m.castShadow = m.receiveShadow = true
    return m
  }
}
