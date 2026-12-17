// Những gì hiện trong màn hình của Pocket Cat. Mỗi cảnh là một đoạn phim ngắn: p chạy từ 0 tới 1
// theo thời gian, main.js lo phát, giữ khung cuối rồi lặp lại.
import { courses } from './courses.js'
import { qr } from './qr.js'
import { eases } from '../vendor/anime.min.js'

export const W = 640, H = 480
const SCALE = 1.2, { sin, cos, PI, hypot, min, max, floor, abs } = Math
const TAU = PI * 2, clamp = (v, a = 0, b = 1) => min(b, max(a, v)), part = (p, a, b) => clamp((p - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t
const io = eases.inOut(3), out = eases.out(3), back = eases.outBack(1.4)
const BG = '#0a1a22', MINT = '#6ff0cf', CORAL = '#ff8468', TEXT = '#e9f2ee', DIM = '#5d7680'
const noise = n => { const s = sin(n * 127.1 + 311.7) * 43758.5453; return s - floor(s) }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})` }

let g
const dot = (x, y, r, c) => { if (r <= .1) return; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill() }
const line = (pts, c, w = 2) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke() }
const label = (s, x, y, size, c = TEXT, align = 'center', font = '700', family = '"Bai Jamjuree"') => { g.font = `${font} ${size}px ${family}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillStyle = c; g.fillText(s, x, y) }
const pill = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, min(w, h) / 2); g.fill() }

// ---------- Mặt mèo ----------
export const mood = { x: 0, y: 0, happy: 0, purr: 0, level: 0 }
let blink = 2
function face(t, shut, rest = 1) { // rest: độ hiện của miệng, má và pin
  // gợn chấm khi mèo gừ gừ, nằm phía sau mặt
  if (mood.purr > .01) for (let y = 12; y < H; y += 24) for (let x = 8; x < W; x += 24) {
    const d = hypot(x - 320, (y - 470) * 1.2), r = 9 * mood.purr * clamp(1.15 - d / (420 * mood.purr + 60)) * (.75 + .25 * sin(d * .03 - t * 4)); dot(x, y, r, '#a8433f')
  }
  if (t > blink + .15) blink = t + 2 + noise(floor(t)) * 3.5
  const wink = t > blink ? 1 - abs((t - blink) / .075 - 1) : 0, open = clamp(1 - max(wink, shut)), ox = mood.x * 20, oy = mood.y * 12
  for (const ex of [184, 456]) {
    const x = ex + ox, y = 178 + oy
    if (mood.happy > .05 && shut < .2) { g.strokeStyle = MINT; g.lineWidth = 17; g.lineCap = 'round'; g.beginPath(); g.arc(x, y + 22, 32, PI * 1.12, PI * 1.88); g.stroke(); continue }
    pill(x, y, 62, max(10, 118 * open), MINT)
    if (open > .5) dot(x - 11 + mood.x * 7, y - 32 + mood.y * 5, 11, '#fff3dc')
  }
  g.globalAlpha = rest
  for (const bx of [108, 532]) for (let i = -1; i < 2; i++) { const x = bx + i * 23 + ox * .7, y = 278 + oy * .7; g.strokeStyle = CORAL; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 4, y + 12); g.lineTo(x + 4, y - 12); g.stroke() }
  g.fillStyle = MINT; const mx = 320 + ox * .8, my = 278 + oy * .8
  for (const [x, y, w] of [[0, -8, 26], [0, 10, 16], [-15, 26, 18], [15, 26, 18], [-32, 33, 18], [32, 33, 18], [-48, 24, 18], [48, 24, 18], [-63, 8, 18], [63, 8, 18]]) { g.beginPath(); g.roundRect(mx + x - w / 2, my + y - 8, w, 17, 5); g.fill() }
  // pin đầy dần theo quãng đường đã cuộn
  g.strokeStyle = DIM; g.lineWidth = 5; g.beginPath(); g.roundRect(512, 34, 80, 32, 9); g.stroke(); g.fillStyle = DIM; g.fillRect(597, 44, 6, 12)
  for (let i = 0; i < 3; i++) { g.fillStyle = mood.level * 3 > i + .15 ? MINT : '#1b333d'; g.beginPath(); g.roundRect(519 + i * 23, 41, 19, 18, 4); g.fill() }
  g.globalAlpha = 1
}

// ---------- Intro: chấm nở từ tâm, gom thành một đường, tách thành đôi mắt nhắm rồi mở ra ----------
export const boot = { on: false, grid: 0, line: 0, wake: 0 }
const mix = (a, b, t) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), c = s => Math.round(lerp(p >> s & 255, q >> s & 255, t)); return `rgb(${c(16)},${c(8)},${c(0)})` }
function intro(t) {
  if (boot.grid > 0 && boot.grid < 1) for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) {
    const d = hypot(i, j) / 7.3, p = part(boot.grid, d * .62, d * .62 + .38); if (d <= 1 && p > 0 && p < 1) dot(320 + i * 31, 240 + j * 31, 7.5 * sin(p * PI) ** 1.5, rgba(CORAL, .75))
  }
  const part1 = io(part(boot.wake, 0, .42)), open = out(part(boot.wake, .56, .86))
  if (boot.line > 0 && boot.wake < .5) for (let k = -22; k <= 22; k++) {
    const s = part(boot.line * 1.5 - abs(k) / 22 * .5, 0, 1); if (!s) continue
    // nửa trái về mắt trái, nửa phải về mắt phải
    const side = k < 0 ? -1 : 1, u = (abs(k) / 22 - .5) * 2, wave = sin(k * .34 + t * 7) * 34 * sin(part(boot.wake, 0, .42) * PI) * (1 - part1)
    const x = lerp(320 + k * 11.5, 320 + side * 136 + u * 26, part1), y = lerp(240, 178, part1) + wave
    dot(x, y, 6.5 * out(s), mix(CORAL, MINT, part1))
  }
  if (boot.wake >= .42) { g.globalAlpha = part(boot.wake, .42, .5); face(t, 1 - open, part(boot.wake, .66, 1)); g.globalAlpha = 1 }
}

// ---------- VNR202: đồng hồ bấm giờ chạy qua các mốc lịch sử ----------
const marks = [[1930, 'Thành lập Đảng'], [1945, 'Cách mạng Tháng Tám'], [1954, 'Chiến thắng Điện Biên Phủ'], [1975, 'Thống nhất đất nước'], [1986, 'Đổi mới']]
const angle = y => lerp(-.67, .67, (y - 1930) / 56) * PI
function vnr(p, t, c) {
  const q = part(p, .06, .92), k = min(3, floor(q * 4)), f = io(part(q * 4 - k, .25, 1)), year = lerp(marks[k][0], marks[k + 1][0], q >= 1 ? 1 : f)
  const cx = 320, cy = 240, R = 208, a = angle(year), show = out(part(p, 0, .14))
  for (let i = 0; i <= 112; i++) {
    const y = 1930 + i / 2, b = angle(y), big = i % 10 === 0, on = b <= a + .001, s = clamp(show * 2.4 - i / 80)
    const near = max(0, 1 - abs(b - a) * 5), r0 = R - (big ? 30 : 16) * s - near * 14
    line([[cx + sin(b) * r0, cy - cos(b) * r0], [cx + sin(b) * R, cy - cos(b) * R]], rgba(c, s * (on ? .95 : .25)), big ? 4 : 2)
  }
  for (const [y, name] of marks) { const b = angle(y), on = year >= y - .3; dot(cx + sin(b) * (R + 13), cy - cos(b) * (R + 13), on ? 7 : 4, on ? CORAL : DIM) }
  for (const [x, s] of [[cx - 108, 6], [cx + 108, -10]]) { // hai mặt số phụ
    for (let i = 0; i < 36; i++) { const b = i / 36 * TAU; line([[x + sin(b) * 44, cy + 18 + cos(b) * 44], [x + sin(b) * 52, cy + 18 + cos(b) * 52]], rgba(c, .4 * show), 2) }
    const b = q * s * TAU * .5 + t * .3 * Math.sign(s); line([[x, cy + 18], [x + sin(b) * 38, cy + 18 - cos(b) * 38]], c, 3); dot(x, cy + 18, 5, c)
  }
  line([[cx - sin(a) * 34, cy + cos(a) * 34], [cx + sin(a) * (R - 18), cy - cos(a) * (R - 18)]], c, 6); dot(cx, cy, 13, c); dot(cx, cy, 5, BG)
  const near = marks.reduce((m, v) => abs(v[0] - year) < abs(m[0] - year) ? v : m)
  label(Math.round(year), cx, 418, 58, c); const o = clamp(1 - (abs(near[0] - year) - .6) / 2) // chỉ ghi tên sự kiện khi kim đúng năm đó
  if (o) label(near[1], cx, 456, 27, rgba(TEXT, o))
}

// ---------- HCM202: lưới chấm gợn sóng rồi nở thành bông sen ----------
const petals = [[0, 178, 44, 0], [-.42, 170, 42, 1], [.42, 170, 42, 1], [-.86, 158, 38, 2], [.86, 158, 38, 2], [-1.25, 150, 30, 3], [1.25, 150, 30, 3]]
function lotus(x, y, bloom) { // 0 nền, 1..4 cánh hoa
  const dx = x - 320, dy = 372 - y
  for (const [a0, L, w, n] of petals) { const a = a0 * bloom, u = dx * sin(a) + dy * cos(a), v = dx * cos(a) - dy * sin(a); if (u > 4 && u < L * 1.25 && abs(v) < w * sin(PI * Math.pow(u / (L * 1.25), .8))) return n + 1 }
  return 0
}
function hcm(p, t, c) {
  const ball = out(part(p, .02, .25)), morph = io(part(p, .34, .6)), bloom = io(part(p, .42, .82)), S = 17
  for (let j = 0; j < 27; j++) for (let i = 0; i < 37; i++) {
    const x = 14 + i * S, y = 12 + j * S, d = hypot(x - 320, y - 220), z = 1 - (d / 205) ** 2
    const wave = .5 + .5 * sin(d * .05 - t * 2.2 - p * 22)
    const sphere = z > 0 ? (1.5 + 5 * Math.sqrt(z) * (.45 + .55 * wave)) * clamp(ball * 2 - d / 205) : 1.2 * ball
    const n = lotus(x, y, bloom), flower = n ? 4.4 + 2.6 * (.5 + .5 * sin(t * 1.6 + d * .03)) : 1.4 + 1.2 * wave * clamp(1 - abs(y - 400) / 60)
    dot(x, y, lerp(sphere, flower, morph), morph > .5 && n ? ['#ffe1ec', '#ffbdd2', '#ff9dbe', '#f0719c'][n - 1] : rgba(c, n || z > 0 ? 1 : .5))
  }
  const n = Math.round(part(p, .3, .9) * 18); if (n) { g.fillStyle = BG; g.fillRect(230, 418, 180, 62); label(`${n}/18 đề`, 320, 456, 34) }
}

// ---------- MLN122: các vòng tuần hoàn T, H, T' ----------
function mln(p, t, c) {
  const q = part(p, .04, .96), cx = 320, cy = 200
  for (let i = 0; i < 26; i++) { // chùm elip trượt theo hướng cuộn
    const u = i / 25, s = clamp(part(q, u * .25, u * .25 + .25) - part(q, .72 + u * .14, .86 + u * .14)), e = lerp(-1, 1, u), r = Math.sqrt(1 - e * e * .96)
    if (s <= 0) continue
    g.save(); g.translate(cx + e * 150 * lerp(1, 1.15, q), cy); g.rotate(-.5 + q * 1.2 + sin(t * .5) * .05)
    g.strokeStyle = rgba(c, .25 + .75 * (.5 + .5 * sin(u * 9 - q * 16))); g.lineWidth = 2.5
    g.beginPath(); g.ellipse(0, 0, 160 * r * s, 60 * r * s + 16 * s, 0, 0, TAU); g.stroke(); g.restore()
  }
  const u = part(q, .1, .9) * 2, step = u < .5 ? 0 : u < 1.5 ? 1 : 2, x = 130 + u * 190 // đồng tiền đi, hàng hóa ở giữa, tiền lớn hơn trở về
  line([[130, 382], [510, 382]], rgba(c, .3), 3); line([[130, 382], [x, 382]], c, 3)
  ;[['T', 130], ['H', 320], ["T'", 510]].forEach(([s, lx], i) => { dot(lx, 382, 7, i <= u + .02 ? c : DIM); label(s, lx, 458, 40, i === step ? c : DIM) })
  g.save(); g.translate(x, 382); const k = 1 + .9 * out(part(u, 1.5, 2)), h = part(u, .4, .7) - part(u, 1.3, 1.6)
  if (h > .5) { g.rotate(t); g.fillStyle = CORAL; g.fillRect(-17, -17, 34, 34); g.strokeStyle = BG; g.lineWidth = 4; g.strokeRect(-9, -9, 18, 18) }
  else { dot(0, 0, 18 * k, '#ffd93b'); g.strokeStyle = '#b5831a'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 12 * k, 0, TAU); g.stroke() }
  g.restore()
}

// ---------- IMP302: mảnh ảnh bay về chỗ, rồi lọc biên quét qua ----------
const IW = 512, IH = 352, ROWS = 4, COLS = 6
let photo, edges
function makePhoto() {
  const make = () => Object.assign(document.createElement('canvas'), { width: IW, height: IH }), o = g
  photo = make(); g = photo.getContext('2d', { willReadFrequently: true })
  const sky = g.createLinearGradient(0, 0, 0, IH); sky.addColorStop(0, '#2b63b8'); sky.addColorStop(1, '#ffb07a'); g.fillStyle = sky; g.fillRect(0, 0, IW, IH); dot(390, 110, 44, '#ffe9a8')
  const hill = (pts, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, IH); pts.forEach(q => g.lineTo(...q)); g.lineTo(IW, IH); g.fill() }
  hill([[0, 210], [90, 120], [170, 200], [260, 130], [370, 230], [450, 170], [512, 220]], '#4b5f9e'); hill([[0, 270], [140, 215], [300, 275], [430, 225], [512, 260]], '#2f7a68'); hill([[0, 320], [512, 296]], '#1d5148')
  g.fillStyle = '#f6ead2'; g.beginPath(); g.moveTo(140, 190); g.lineTo(158, 118); g.lineTo(204, 158); g.lineTo(262, 158); g.lineTo(306, 118); g.lineTo(326, 190); g.roundRect(134, 152, 198, 160, 54); g.fill()
  pill(192, 226, 20, 40, '#14262e'); pill(274, 226, 20, 40, '#14262e'); pill(233, 258, 20, 12, CORAL); g.strokeStyle = '#14262e'; g.lineWidth = 5; g.beginPath(); g.arc(221, 264, 12, .2, 2.7); g.moveTo(257, 266); g.arc(245, 264, 12, .4, 2.9); g.stroke()
  const s = g.getImageData(0, 0, IW, IH), L = new Float32Array(IW * IH); for (let i = 0; i < L.length; i++) L[i] = .3 * s.data[i * 4] + .59 * s.data[i * 4 + 1] + .11 * s.data[i * 4 + 2]
  edges = make(); g = edges.getContext('2d'); const d = g.createImageData(IW, IH) // Sobel tính thật
  for (let y = 0; y < IH; y++) for (let x = 0; x < IW; x++) {
    const at = (a, b) => L[clamp(y + b, 0, IH - 1) * IW + clamp(x + a, 0, IW - 1)]
    const m = clamp(hypot(at(1, -1) + 2 * at(1, 0) + at(1, 1) - at(-1, -1) - 2 * at(-1, 0) - at(-1, 1), at(-1, 1) + 2 * at(0, 1) + at(1, 1) - at(-1, -1) - 2 * at(0, -1) - at(1, -1)) / 210), o = (y * IW + x) * 4
    d.data[o] = 10 + 145 * m; d.data[o + 1] = 26 + 198 * m; d.data[o + 2] = 34 + 45 * m; d.data[o + 3] = 255
  }
  g.putImageData(d, 0, 0); g = o
}
function imp(p, t, c) {
  if (!photo) makePhoto()
  const x0 = 64, y0 = 36, tw = IW / COLS, th = IH / ROWS, scan = io(part(p, .56, .88)), sx = scan * IW
  for (let i = 0; i < ROWS * COLS; i++) {
    const cx = i % COLS, cy = floor(i / COLS), d = noise(i + 3) * .16, k = io(part(p, .04 + d, .34 + d)), pop = back(part(p, d * .4, .12 + d * .4))
    const fx = lerp(40 + noise(i * 3.1) * 560, x0 + (cx + .5) * tw, k), fy = lerp(40 + noise(i * 7.7) * 360, y0 + (cy + .5) * th, k), s = lerp(.62, 1, k) * pop
    g.save(); g.translate(fx, fy); g.rotate((noise(i * 5.3) - .5) * 1.6 * (1 - k)); g.scale(s, s)
    g.drawImage(photo, cx * tw, cy * th, tw, th, -tw / 2, -th / 2, tw + .6, th + .6)
    if (k < 1) { g.strokeStyle = rgba(c, 1 - k); g.lineWidth = 3; g.strokeRect(-tw / 2, -th / 2, tw, th) }
    g.restore()
  }
  if (scan > 0) { g.drawImage(edges, 0, 0, max(1, sx), IH, x0, y0, max(1, sx), IH); if (scan < 1) { g.fillStyle = rgba(c, .25); g.fillRect(x0 + sx - 26, y0, 26, IH); g.fillStyle = c; g.fillRect(x0 + sx - 3, y0 - 8, 5, IH + 16) } }
  label(scan > 0 ? 'Lọc biên Sobel' : p > .48 ? 'Ảnh gốc' : 'Ghép ảnh', 320, 446, 32, scan > 0 ? c : TEXT)
}

// ---------- REL301m: ký tự nhiễu lắng xuống thành chính sách ----------
const GX = 16, GY = 9, goal = 12 + 3 * GX, rocks = new Set([5 + 2 * GX, 5 + 3 * GX, 5 + 4 * GX, 5 + 5 * GX, 9 + 4 * GX, 9 + 5 * GX, 9 + 6 * GX, 9 + 7 * GX, 8 + 4 * GX, 2 + 6 * GX, 3 + 6 * GX, 13 + 6 * GX, 14 + 6 * GX])
const dist = new Array(GX * GY).fill(99), next = [], route = []
{
  dist[goal] = 0; const q = [goal]
  while (q.length) { const i = q.shift(), x = i % GX, y = floor(i / GX); for (const [dx, dy, ch] of [[1, 0, '←'], [-1, 0, '→'], [0, 1, '↑'], [0, -1, '↓']]) { const a = x + dx, b = y + dy, n = b * GX + a; if (a < 0 || b < 0 || a >= GX || b >= GY || rocks.has(n) || dist[n] < 99) continue; dist[n] = dist[i] + 1; next[n] = [ch, i]; q.push(n) } }
  for (let i = 1 + 7 * GX; i !== goal; i = next[i][1]) route.push(i); route.push(goal)
}
function rel(p, t, c) {
  const wave = part(p, .12, .6) * 24, at = i => [35 + i % GX * 38, 38 + floor(i / GX) * 44], glyph = '01ABCXZ<>/+=?↑↓←→'
  for (let i = 0; i < GX * GY; i++) {
    const [x, y] = at(i), done = wave > dist[i] + noise(i) * 2 && dist[i] < 99, v = clamp(1 - dist[i] / 18), fall = clamp(p * 9 - noise(i % GX) * .6 - floor(i / GX) * .05)
    if (!fall) continue
    if (rocks.has(i)) { g.fillStyle = rgba('#2b4650', fall); g.beginPath(); g.roundRect(x - 16, y - 19, 32, 38, 7); g.fill(); continue }
    if (i === goal) continue
    if (done) { g.fillStyle = rgba(c, .08 + .42 * v * v); g.beginPath(); g.roundRect(x - 17, y - 20, 34, 40, 7); g.fill(); label(next[i][0], x, y + 10, 28, rgba('#f3edff', .45 + .55 * v), 'center', '700', '"JetBrains Mono"') }
    else label(glyph[floor(noise(i * 3 + floor(t * 9 + noise(i) * 9)) * glyph.length)], x, y + 9, 25, rgba(c, .2 + .6 * noise(i + floor(t * 5 + p * 40))), 'center', '500', '"JetBrains Mono"')
  }
  const [gx, gy] = at(goal), s = 15 + 2 * sin(t * 4); g.fillStyle = '#ffc24a'; g.beginPath(); g.ellipse(gx - 3, gy, s, 10, 0, 0, TAU); g.moveTo(gx + 8, gy); g.lineTo(gx + 20, gy - 11); g.lineTo(gx + 20, gy + 11); g.fill(); dot(gx - 10, gy - 3, 2.5, BG)
  const u = io(part(p, .6, .92)) * (route.length - 1)
  if (p > .56) {
    const pts = route.slice(0, floor(u) + 1).map(at), a = at(route[floor(u)]), b = at(route[min(route.length - 1, floor(u) + 1)]), f = u - floor(u), x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f)
    pts.push([x, y]); g.lineJoin = g.lineCap = 'round'; line(pts, CORAL, 7)
    g.fillStyle = '#f6ead2'; g.beginPath(); g.moveTo(x - 17, y); g.lineTo(x - 15, y - 22); g.lineTo(x - 5, y - 14); g.lineTo(x + 5, y - 14); g.lineTo(x + 15, y - 22); g.lineTo(x + 17, y); g.roundRect(x - 17, y - 14, 34, 28, 10); g.fill(); pill(x - 7, y, 4, 9, BG); pill(x + 7, y, 4, 9, BG)
  }
  g.fillStyle = BG; g.fillRect(0, 418, W, 62); label(p > .9 ? 'Tới đích' : p > .58 ? 'Đi theo chính sách' : 'Đang học', 320, 456, 32, p > .9 ? '#ffc24a' : TEXT)
}

// ---------- AID301c: nét vẽ bản đồ và lộ trình 235 câu ----------
const rings = Array.from({ length: 11 }, (_, n) => Array.from({ length: 91 }, (_, i) => { const a = i / 90 * TAU, r = 34 + n * 27 + (sin(a * 3 + n * .35) * 9 + cos(a * 2 - n * .5) * 13) * (.5 + n * .09); return [330 + cos(a) * r * 1.16, 205 + sin(a) * r * .84] }))
const trail = Array.from({ length: 121 }, (_, i) => { const u = i / 120; return (a => [330 + cos(a) * 285 * (1 - u) ** .8, 205 + sin(a) * 178 * (1 - u) ** .8])(2.45 - u * 5.2) })
function aid(p, t, c) {
  const draw = (pts, from, to, col, w) => { const a = floor(from * (pts.length - 1)), b = floor(to * (pts.length - 1)); if (b > a) line(pts.slice(a, b + 1), col, w) }
  g.lineCap = g.lineJoin = 'round'
  rings.forEach((r, n) => { const s = io(part(p, .02 + n * .02, .3 + n * .02)); draw(r, 0, s, rgba(c, .25 + .5 * (1 - n / 11)), 2.5) })
  const u = io(part(p, .3, .86)), q = Math.round(u * 235)
  draw(trail, 0, u, '#ffd93b', 6)
  for (let k = 0; k <= 5; k++) { const s = back(part(u, k / 5 - .03, k / 5 + .05) || (k ? 0 : part(p, .24, .32))), [x, y] = trail[k * 24]; dot(x, y, 13 * s, '#ffd93b'); dot(x, y, 6 * s, BG) }
  const [x, y] = trail[floor(u * 120)]; if (u > 0 && u < 1) { dot(x, y, 18 + 3 * sin(t * 6), rgba('#ffd93b', .3)); dot(x, y, 10, '#fff3dc') }
  const k = out(part(p, .84, .93)); if (k) { dot(330, 205, 54 * back(part(p, .84, .93)), c); draw([[304, 206], [313, 215], [322, 225], [336, 207], [358, 184]], 0, k, BG, 11) }
  g.fillStyle = BG; g.fillRect(0, 418, W, 62); label(`Câu ${q}/235`, 320, 456, 34)
}

// ---------- Theo nhóm: hạt sáu màu tụ lại rồi tách thành hai nhóm ----------
function groups(p, t) {
  const a = io(part(p, .06, .4)), b = io(part(p, .5, .82)), spin = t * .35 + p * 5
  const list = []
  for (let i = 0; i < 264; i++) {
    const c = i % 6, u = noise(i * 1.7) * 2 - 1, f = noise(i * 2.9) * TAU + spin, s = Math.sqrt(1 - u * u), r0 = 138, r1 = 94, side = c < 3 ? -1 : 1
    const sx = cos(f) * s, sz = sin(f) * s, d = noise(i * 4.1) * .25, k = clamp(a * 1.25 - d)
    const x = lerp((noise(i * 8.3) - .5) * 760, lerp(sx * r0, side * 150 + sx * r1, b), k), y = lerp((noise(i * 6.1) - .5) * 560, lerp(u * r0, u * r1, b), k)
    list.push([320 + x, 205 + y, sz, c, 5 + noise(i) * 6])
  }
  list.sort((m, n) => m[2] - n[2])
  for (const [x, y, z, c, r] of list) { g.fillStyle = rgba(courses[c].color, .4 + .3 * (z + 1)); const s = r * (1 + z * .35); if (c % 3 === 0) dot(x, y, s, g.fillStyle); else if (c % 3 === 1) g.fillRect(x - s * .9, y - s * .9, s * 1.8, s * 1.8); else { g.beginPath(); g.moveTo(x, y - s * 1.2); g.lineTo(x + s * 1.1, y + s * .8); g.lineTo(x - s * 1.1, y + s * .8); g.fill() } }
  if (b > .3) { const o = part(b, .3, .9); label('Lý luận', 170, 390, 32, rgba(TEXT, o)); label('Chuyên ngành', 470, 390, 32, rgba(TEXT, o)) }
}

// ---------- Ủng hộ: mã QR thật, quét được ngay trên màn hình ----------
function donate(p, t) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H)
  const n = qr.length, m = 10, x0 = 34, y0 = (H - n * m) / 2
  g.fillStyle = '#0b1a21'
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (qr[j][i] === '1' && (p >= 1 || hypot(i - n / 2, j - n / 2) / 30 + noise(i * 7 + j * 13) * .25 < p * 1.25)) g.fillRect(x0 + i * m, y0 + j * m, m, m)
  // mèo mắt long lanh ôm bát xin tiền
  const cx = 546, bob = sin(t * 2.2) * 4, look = sin(t * .9) * 3
  g.fillStyle = '#efe0c4'; g.strokeStyle = '#0b1a21'; g.lineWidth = 6; g.lineJoin = 'round'
  g.beginPath(); g.moveTo(cx - 62, 178 + bob); g.lineTo(cx - 54, 88 + bob); g.lineTo(cx - 22, 116 + bob); g.lineTo(cx + 22, 116 + bob); g.lineTo(cx + 54, 88 + bob); g.lineTo(cx + 62, 178 + bob); g.quadraticCurveTo(cx + 60, 232 + bob, cx, 232 + bob); g.quadraticCurveTo(cx - 60, 232 + bob, cx - 62, 178 + bob); g.closePath(); g.fill(); g.stroke()
  for (const s of [-1, 1]) { dot(cx + s * 28, 168 + bob, 19, '#0b1a21'); dot(cx + s * 28 - 5 + look, 160 + bob, 7, '#fff'); dot(cx + s * 28 + 7 + look, 176 + bob, 3.5, '#fff'); pill(cx + s * 47, 198 + bob, 16, 7, CORAL) }
  g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(cx - 7, 200 + bob, 7, 0, PI); g.moveTo(cx + 14, 200 + bob); g.arc(cx + 7, 200 + bob, 7, 0, PI); g.stroke()
  for (let k = 0; k < 2; k++) { const u = (t * .55 + k / 2) % 1, y = lerp(250, 338, u * u); g.globalAlpha = clamp(u * 6) * clamp((1 - u) * 8); dot(cx + (k ? 16 : -14), y, 13, '#b5831a'); dot(cx + (k ? 16 : -14), y, 10, '#ffd93b'); g.globalAlpha = 1 }
  g.fillStyle = CORAL; g.beginPath(); g.moveTo(cx - 60, 334); g.lineTo(cx + 60, 334); g.quadraticCurveTo(cx + 52, 396, cx, 396); g.quadraticCurveTo(cx - 52, 396, cx - 60, 334); g.fill(); pill(cx, 334, 132, 14, '#0b1a21')
  label('Xin đi mà', cx, 438, 29, '#0b1a21')
}

const scenes = [vnr, hcm, mln, imp, rel, aid, groups, donate]
export class Screen {
  canvas = Object.assign(document.createElement('canvas'), { width: W * SCALE, height: H * SCALE }); #ctx = this.canvas.getContext('2d')
  prepare() { const o = g; makePhoto(); g = o } // tính sẵn ảnh lọc biên lúc rảnh, khỏi khựng khi cuộn tới
  // index: cảnh đang chạy (-1 là mặt mèo), p: tiến độ 0..1 của cảnh, iris: độ mở 0..1
  draw(t, index, p, iris) {
    g = this.#ctx; g.setTransform(SCALE, 0, 0, SCALE, 0, 0); g.globalAlpha = 1; g.fillStyle = BG; g.fillRect(0, 0, W, H)
    if (boot.on) return intro(t)
    if (index < 0) iris = 0
    if (iris < 1) face(t, clamp(iris * 2.5))
    if (iris <= .3) return
    // Mắt nhắm xong thì cảnh mới mở ra từ giữa màn hình, che hẳn khuôn mặt
    const r = io(part(iris, .3, 1)) * 410
    g.save(); g.beginPath(); g.arc(320, 240, r, 0, TAU); g.clip(); g.fillStyle = BG; g.fillRect(0, 0, W, H)
    scenes[index](p, t, courses[index]?.color); g.restore()
    if (r < 405) { g.strokeStyle = courses[index]?.color ?? MINT; g.lineWidth = 5; g.beginPath(); g.arc(320, 240, r, 0, TAU); g.stroke() }
  }
}
