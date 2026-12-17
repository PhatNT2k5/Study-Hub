// Ba lớp chuyển động chạy cùng lúc, học theo cách trang animejs.com cuộn:
//  1. Máy 3D và vòng tiến trình bám theo vị trí cuộn, liên tục, có làm mượt. Nấc chuột nào cũng thấy máy đổi tư thế.
//  2. Cảnh trong màn hình, các lớp máy và mặt mèo tự chạy theo thời gian, đứng yên vẫn động; cuộn thì chạy nhanh hơn.
//  3. Chữ trôi tự nhiên theo trang, sáng lên khi tới lượt.
// Trên timeline, phần (section) thứ i nằm trong khoảng giây i .. i+1.
import { createTimeline, stagger, cubicBezier } from '../vendor/anime.min.js'
import { courses } from './courses.js'
import { Screen, mood, boot } from './screen.js'
import { CLOSED, LAYERS } from './cat.js'

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
// Hoạt ảnh là nội dung chính nên luôn bật, kể cả khi hệ điều hành tắt hiệu ứng.
// Ai cần trang đứng yên thì bấm "Tắt chuyển động" ở cuối trang, lựa chọn được ghi nhớ.
const calm = { matches: (() => { try { return localStorage.getItem('calm') === '1' } catch { return false } })() }
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), { PI } = Math
const view = $('#view'), sections = $$('main > section'), HERO = 0, PARTS = 2, FIRST = 4, GROUPS = 10, RHYTHM = 11, END = 12, DONATE = 13
const MINUTES = [10, 5, 10, 20, 5, 10]
const memory = { get: () => { try { return localStorage.getItem('last-course') } catch { } }, set: v => { try { localStorage.setItem('last-course', v) } catch { } } }
const last = courses.find(c => c.code === memory.get())
if (last) { $('#start').textContent = `Ôn tiếp ${last.code}`; $('#start').href = last.url; $('#start').dataset.course = courses.indexOf(last) + 1 }

// ---------- Trạng thái mà timeline điều khiển ----------
const root = {}, ring = {}, page = {}, layers = Array.from({ length: LAYERS }, () => ({})), panels = Array.from({ length: 4 }, () => ({})), steps = MINUTES.map(() => ({}))
let tl, narrow = false
function build() {
  const N = narrow, open = i => -i * 1.06, mid = LAYERS * 1.06 / 2 - .5
  // x, y tính theo đơn vị khung nhìn (cao 7); pivot dời tâm xoay vào giữa chồng lớp
  Object.assign(root, { x: N ? 0 : 2.3, y: N ? 1.35 : .08, s: N ? 1 : 1, rx: .16, ry: -.62, rz: .04, pivot: 1 })
  layers.forEach((l, i) => Object.assign(l, { x: 0, y: 0, z: CLOSED[i] - i * .035, s: 1 }))
  panels.forEach(p => { p.out = 0; p.turn = 0; p.hide = 0 }); steps.forEach(s => { s.p = 0 })
  Object.assign(ring, { show: 0 }); Object.assign(page, { paper: 0, parts: 0, leads: 0, rhythm: 0, purr: 0, float: 0 })
  tl = createTimeline({ autoplay: false, defaults: { ease: 'inOut(2.2)' } })
  const mod = layers.slice(2, 8), S = 1000

  // Mở đầu -> nhào lộn, tấm ốp văng ra, máy bung thành từng lớp. Bắt đầu ngay từ nấc chuột đầu tiên.
  tl.add(root, { x: N ? .3 : .55, y: N ? -.1 : -.26, duration: 1.1 * S }, .5 * S)
    .add(root, { rx: [{ to: 1.05, duration: .65 * S, ease: 'inOut(1.6)' }, { to: .3, duration: .8 * S }] }, .5 * S)
    .add(root, { ry: -1.3 - 2 * PI, duration: 1.5 * S, ease: 'inOut(1.4)' }, .5 * S)
    .add(root, { rz: [{ to: -.35, duration: .65 * S }, { to: .13, duration: .8 * S }], s: N ? .53 : .75, pivot: mid, duration: 1.4 * S }, .52 * S)
    .add(panels, { out: 1, turn: 1, duration: .9 * S, ease: 'in(1.6)' }, stagger(.07 * S, { start: .7 * S }))
    .add(panels, { hide: 1, duration: 10 }, 1.84 * S)
    .add(layers, { z: (_, i) => open(i), duration: .95 * S }, stagger(.04 * S, { start: .66 * S }))
    .add(page, { float: 1, duration: .5 * S }, 1.5 * S)
  // Nền sáng, đường chú thích. Cả chồng lớp xoay đều suốt đoạn này, từng lớp lần lượt nhô lên.
  tl.add(page, { paper: 1, duration: .32 * S, ease: 'inOut(2)' }, 1.7 * S)
    .add(page, { parts: 1, duration: .06 * S, ease: 'linear' }, 2.06 * S)
    .add(page, { leads: 1, duration: .26 * S, ease: 'out(2)' }, 2.08 * S)
    .add(root, { ry: -.5 - 2 * PI, rx: .56, rz: -.06, duration: .96 * S, ease: 'linear' }, 1.98 * S)
  mod.forEach((m, i) => tl.add(m, { y: [{ to: .5, duration: .12 * S, ease: 'inOut(2)' }, { to: 0, duration: .14 * S, ease: 'inOut(2)' }] }, (2.2 + i * .085) * S))
  tl.add(page, { leads: 0, duration: .12 * S, ease: 'in(2)' }, 2.8 * S)
    .add(page, { parts: 0, duration: .07 * S, ease: 'linear' }, 2.86 * S)
    .add(page, { paper: 0, duration: .26 * S }, 2.9 * S)
  // Gập lại, quay mặt ra trước, vòng tiến trình hiện lên
  tl.add(page, { float: 0, duration: .6 * S }, 2.95 * S)
    .add(layers, { z: (_, i) => CLOSED[i], duration: .85 * S }, stagger(-.02 * S, { start: 3.12 * S }))
    .add(root, { ry: -2 * PI, rx: 0, rz: 0, pivot: 0, duration: 1.04 * S }, 2.95 * S)
    .add(root, { x: N ? 0 : .42, y: N ? 1.2 : -.1, s: 1, duration: 1 * S }, 2.98 * S)
    .add(ring, { show: 1, duration: .55 * S, ease: 'inOut(2)' }, 3.4 * S)
  // Các chương: lớp của môn trồi lên rồi lặn xuống gối đầu nhau, phần lắc máy tính trong pose()
  mod.forEach((m, i) => {
    const a = FIRST + i
    tl.add(m, { y: 1, duration: .4 * S, ease: 'inOut(1.6)' }, (a - .06) * S).add(m, { y: 0, duration: .4 * S, ease: 'inOut(1.6)' }, (a + .64) * S)
  })
  tl.add(mod, { y: .62, duration: .4 * S, ease: 'inOut(1.6)' }, stagger(.04 * S, { start: (GROUPS + .06) * S }))
    .add(mod, { y: 0, duration: .24 * S, ease: 'inOut(2)' }, (GROUPS + .7) * S)
    .add(ring, { show: 0, duration: .26 * S }, (GROUPS + .7) * S)
  // Nền sáng: sáu lớp bay ra hai bên rồi lần lượt về lại khi xong từng lượt ôn
  const k = .54, R = RHYTHM, at = i => [(i % 2 ? 1 : -1) * (N ? 3.25 : 3.75), (1 - Math.floor(i / 2)) * (N ? 2.7 : 3.05)]
  tl.add(page, { paper: 1, duration: .2 * S }, (R - .15) * S)
    .add(page, { rhythm: 1, duration: .03 * S, ease: 'linear' }, (R + .06) * S)
    .add(root, { x: N ? 0 : 2.75, y: N ? .62 : .2, s: N ? .56 : k, rx: .14, ry: -2 * PI - .3, duration: .4 * S }, (R - .32) * S)
    .add(page, { float: 1, duration: .1 * S }, (R + .06) * S)
    .add(root, { ry: -2 * PI + .3, rx: .04, duration: .78 * S, ease: 'linear' }, (R + .1) * S)
    .add(page, { float: 0, duration: .1 * S }, (R + .84) * S)
    .add(mod, { x: (_, i) => at(i)[0], y: (_, i) => at(i)[1], z: .5, s: .64, duration: .17 * S, ease: 'inOut(2)' }, stagger(.012 * S, { start: (R + .03) * S }))
  let t = R + .24; const unit = .54 / 60
  MINUTES.forEach((m, i) => {
    tl.add(steps[i], { p: 1, duration: m * unit * S, ease: 'linear' }, t * S); t += m * unit
    tl.add(mod[i], { x: 0, y: 0, z: CLOSED[i + 2], s: 1, duration: .15 * S, ease: 'inOut(1.8)' }, (t - .05) * S)
  })
  tl.add(page, { rhythm: 0, duration: .03 * S, ease: 'linear' }, (R + .86) * S)
    .add(page, { paper: 0, duration: .08 * S }, (R + .89) * S)
  // Kết: tấm ốp quay về, máy khép lại, mèo gừ gừ
  tl.add(panels, { hide: 0, duration: 10 }, (R + .93) * S)
    .add(panels, { out: 0, turn: 0, duration: .4 * S, ease: 'out(2.4)' }, stagger(.03 * S, { start: (R + .94) * S }))
    .add(root, { x: N ? 0 : 2.9, y: N ? 1.35 : -.1, s: N ? 1 : 1.04, rx: .12, ry: -2 * PI - .5, pivot: 1, duration: .74 * S, ease: 'out(1.8)' }, (R + .9) * S)
    .add(page, { purr: 1, duration: .4 * S }, (END + .14) * S)
  // Ủng hộ: mèo quay thẳng mặt, tiến sát lại để quét được mã trên màn hình
  tl.add(page, { purr: 0, duration: .2 * S }, (END + .72) * S)
    .add(root, { x: N ? 0 : 2.35, y: N ? 1 : -.6, s: N ? 1.22 : 1.28, rx: 0, ry: -2 * PI, pivot: 0, duration: .72 * S }, (END + .7) * S)
  tl.seek(0)
}

// ---------- Intro ----------
// Theo nhịp intro của animejs.com: vạch chạy vòng, cung màu nhấp nháy, chấm nở, rồi đèn mới sáng lộ ra máy.
// Cuộn, bấm phím hoặc bấm chuột thì tua nhanh tới hết.
const intro = { on: document.documentElement.hasAttribute('data-intro'), t: 0, rate: 1, sweep: 0, light: 0, pose: 0, ring: 1, grow: 0, arcs: Array.from({ length: 6 }, () => ({ v: 0 })) }
let introTl = null
const reveal = () => { // chữ, thanh đầu trang và thước cùng hiện
  const h = document.documentElement; if (!h.hasAttribute('data-intro')) return
  h.setAttribute('data-intro-out', ''); h.removeAttribute('data-intro'); setTimeout(() => h.removeAttribute('data-intro-out'), 1900)
}
function buildIntro() {
  const swing = cubicBezier(.6, 0, .25, 1), order = [1, 3, 0, 4, 2, 5]
  introTl = createTimeline({ autoplay: false, defaults: { ease: 'linear' } })
    .add(intro, { sweep: 1, duration: 620, ease: 'outIn(1.7)' }, 80)
  order.forEach((k, n) => introTl.add(intro.arcs[k], { v: [{ to: 1, duration: 1 }, { to: 1, duration: 45 }, { to: .1, duration: 1 }, { to: .1, duration: 50 }, { to: .8, duration: 1 }, { to: .8, duration: 40 }, { to: .25, duration: 1 }, { to: .25, duration: 45 }, { to: 1, duration: 120 }] }, 420 + n * 85))
  introTl.add(boot, { grid: 1, duration: 720 }, 760)
    .add(boot, { line: 1, duration: 430, ease: 'out(2)' }, 1240)
    .add(boot, { wake: 1, duration: 1150 }, 1620)
    .add(intro, { light: 1, duration: 1350, ease: 'inOut(1.8)' }, 2150)
    .add(intro, { pose: 1, duration: 1650, ease: swing }, 2080)
    .add(intro, { ring: 0, duration: 620, ease: 'out(2)' }, 2320)
    .add(intro, { grow: 1, duration: 1100, ease: 'in(2)' }, 2080)
  introTl.seek(0)
}
function runIntro(dt) {
  intro.t += dt * 1000 * intro.rate; introTl.seek(Math.min(intro.t, introTl.duration))
  boot.on = boot.wake < 1
  if (intro.t > 2620) reveal()
  if (intro.t >= introTl.duration) { intro.on = boot.on = false; reveal(); if (stage) { stage.light(1); stage.ringMat.uniforms.boot.value = 0 } }
}
const hurry = () => { if (intro.on) intro.rate = 5 }
for (const e of ['wheel', 'touchmove', 'keydown', 'pointerdown']) addEventListener(e, hurry, { passive: true })

// ---------- Vị trí cuộn -> trục thời gian ----------
let tops = [], W = 0, H = 0, maxY = 1
function axis(y) {
  const m = y + H / 2; let i = sections.length - 1
  while (i > 0 && tops[i] > m) i--
  return i + clamp((m - tops[i]) / (tops[i + 1] - tops[i]))
}
// Thước chia phần của sáu môn rộng hơn để dễ bấm
const WEIGHT = [.8, .8, 1, .5, 2, 2, 2, 2, 2, 2, 1.6, 1.6, .8, .8], TOTAL = WEIGHT.reduce((a, b) => a + b) - .4
const gaugeAt = a => { let sum = -.4; const i = Math.floor(a); for (let k = 0; k < i; k++) sum += WEIGHT[k] ?? 0; return clamp((sum + (WEIGHT[i] ?? 0) * (a - i)) / (TOTAL - .32)) }
const station = () => { const i = Math.min(DONATE, Math.floor(axis(scrollY))); return i === 1 ? PARTS : i === 3 ? FIRST : i }
const LENGTH = [11, 9, 10, 9, 11, 9, 9, 1.6] // số giây mỗi cảnh tự chạy hết một lượt nếu không cuộn
const film = { index: -1, p: 0, iris: 0, hold: 0, shut: false }
let here = 0, at = 0, speed = 0, veil = null, cover = 1
// Cảnh trong màn hình luôn tự chạy; cuộn tới thì tua thêm, cuộn lùi thì tua lại
function play(dt, moved) {
  const c = chapterAt(here), f = film
  if (f.index >= 0 && f.index !== c) f.shut = true
  if (f.shut) {
    f.iris = Math.max(0, f.iris - dt / .24)
    if (!f.iris && ((f.hold += dt) > .5 || f.index !== c)) Object.assign(f, { index: -1, p: 0, hold: 0, shut: false })
  } else if (f.index < 0) { if (c >= 0) Object.assign(f, { index: c, p: moved < 0 ? .6 : .03, hold: 0 }) }
  else {
    f.iris = Math.min(1, f.iris + dt / .36)
    f.p = clamp(f.p + dt / LENGTH[c] + clamp(moved, -.2, .2) * .7, .02, 1)
    if (f.p === 1 && c !== 7) { // mã QR thì giữ nguyên, không lặp
      if ((f.hold += dt) > 2) { f.shut = true; f.hold = 0 } } else f.hold = 0
  }
}
const chapterAt = a => { const i = Math.floor(a) - FIRST; if (i === DONATE - FIRST) return 7; return i >= 0 && i <= GROUPS - FIRST ? i : -1 }

// ---------- Vẽ ----------
const screen = new Screen(), pointer = { x: 0, y: 0, sx: 0, sy: 0 }, press = { A: 0, B: 0, pad: 0 }
const paper = $('#paper'), partsPin = $('.parts .pin'), rhythmPin = $('.rhythm .pin'), tags = $$('#tags a'), floats = $$('#floats span'), bars = $$('#bars u'), list = $$('#steps li'), minutes = $('#minutes'), head = $('#head'), where = $('#where')
const leads = tags.map(() => { const p = $('#leads').appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'path')); p.setAttribute('pathLength', 1); return p }), size = { tags: [], floats: [] }, texts = $$('.hero .text, .chapter .text, .end .text, .donate .text'), home = [HERO, 4, 5, 6, 7, 8, 9, 10, END, DONATE]
const header = $('header')
texts.forEach(el => [...el.children].forEach((k, i) => k.style.setProperty('--i', i)))
let stage = null, flat = null, raf = 0, before = 0, time = 0, pos = .5, drawn = false, light = false, labelNow = ''
const wake = () => { if (!raf && !document.hidden) { before = performance.now(); raf = requestAnimationFrame(frame) } }
function frame(now) {
  raf = 0
  const dt = clamp((now - before) / 1000, 0, .1), still = calm.matches; before = now; if (!still) time += dt
  if (intro.on) runIntro(dt); else tune(dt) // đổi độ phân giải (nếu cần) trước khi vẽ, để không có khung trống
  const was = pos
  if (still) { at = scrollY; speed = 0 } else {
    if (veil !== null) { // nhảy xa: mờ đi, đổi chỗ, hiện lại
      cover = Math.max(0, cover - dt / .2)
      if (!cover) { scrollTo({ top: veil, behavior: 'instant' }); at = scrollY; speed = 0; veil = null }
    } else cover = Math.min(1, cover + dt / .4)
    // Lò xo tắt dần tới hạn bám theo vị trí cuộn: êm như nhau ở 60 hay 180 khung/giây
    const w = 2 / .16, x = w * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x), d = at - scrollY, q = (speed + w * d) * dt
    speed = (speed - w * q) * e; at = scrollY + (d + q) * e
    if (Math.abs(at - scrollY) < .05 && Math.abs(speed) < 1) { at = scrollY; speed = 0 }
  }
  pos = axis(at); here = Math.min(DONATE, Math.floor(pos))
  if (still) Object.assign(film, { index: chapterAt(pos), p: here === DONATE ? 1 : .8, iris: 1 }); else play(dt, pos - was)
  if (stage) fade(view, cover)
  tl.seek(pos * 1000)
  for (const k of ['x', 'y']) pointer['s' + k] = still ? 0 : damp(pointer['s' + k], pointer[k], 6, dt)
  mood.x = pointer.sx; mood.y = pointer.sy; mood.happy = Math.max(0, mood.happy - dt); mood.purr = page.purr; mood.level = clamp(scrollY / maxY)
  const c = here === DONATE ? 7 : here >= FIRST && here <= GROUPS ? here - FIRST : -1; if (pos > END + .25 && pos < DONATE) mood.happy = .2
  screen.draw(time, film.index, film.p, film.iris)
  if (stage) { pose(dt); stage.root.updateWorldMatrix(true, true) }
  dom(c)
  if (stage) { stage.screenTex.needsUpdate = true; stage.render(); drawn = true }
  if (location.hash === '#fps') meter(dt)
  if (!document.hidden && !still) raf = requestAnimationFrame(frame)
}
function pose(dt) {
  const s = stage, r = s.root, idle = calm.matches ? 0 : 1
  s.fit.scale.setScalar(s.zoom)
  const up = Math.max(0, scrollY - tops[DONATE]) * 7 / H // ở cuối trang máy trôi lên cùng nội dung
  r.position.set(root.x * s.spread, (root.y + up + Math.sin(time * .8) * .035 * idle) / (narrow ? s.zoom : 1), 0); r.scale.setScalar(root.s)
  // Trong các chương, máy quay qua quay lại và gật nhẹ suốt quãng cuộn, lệch pha nhau nên không lúc nào đứng
  const c = pos - FIRST, k = clamp(c * 3 + .4) * clamp((6.8 - c) * 3)
  r.rotation.set(root.rx + pointer.sy * .05 + Math.sin(c * PI * 2) * .075 * k, root.ry - Math.cos(c * PI) * .3 * k + (pointer.sx * .09 + Math.sin(time * .6) * .03) * (here === DONATE ? .25 : 1), root.rz + Math.sin(c * PI) * .03 * k, 'ZXY')
  s.inner.position.z = root.pivot
  if (intro.on) { // từ giữa màn hình, nhìn thẳng, tiến tới và nghiêng vào tư thế trang đầu
    const m = intro.pose, n = 1 - m, S = narrow ? .75 : .66
    r.position.multiplyScalar(m); r.position.y -= .6 * S * n; r.scale.setScalar(S * n + root.s * m); r.rotation.set(r.rotation.x * m, r.rotation.y * m, r.rotation.z * m, 'ZXY'); s.inner.position.z = root.pivot * m
    s.light(intro.light)
  }
  layers.forEach((l, i) => { const g = s.layers[i]; g.position.set(l.x, l.y + Math.sin(time * 1.7 - i * .75) * .07 * page.float * idle, l.z - i * .016 * (1 + Math.sin(time * 1.3 - i * .25)) * idle); g.scale.setScalar(l.s) })
  panels.forEach((p, i) => {
    const g = s.panels[i], u = g.userData, d = p.out * 7, f = i % 2 ? 1 : -1
    g.visible = p.hide < .5; g.position.set(u.x + u.dx * d + (u.dx ? 0 : f * p.out * 2.5), u.y + u.dy * d + (u.dy ? 0 : f * p.out * 2.5), -1.24 - p.out * 1.4)
    g.rotation.set(p.turn * 2.6 * f, p.turn * 1.8, p.turn * 1.2 * f)
  })
  for (const k of ['A', 'B']) { press[k] = Math.max(0, press[k] - dt * 5); const b = s.buttons[k]; b.position.z = b.userData.z - Math.sin(press[k] * PI) * .08 }
  press.pad = damp(press.pad, 0, 9, dt); s.pad.rotation.y = press.pad * .2
  s.ring.visible = ring.show > .001 || intro.on
  if (intro.on) {
    const u = s.ringMat.uniforms; u.boot.value = 1; u.sweep.value = intro.sweep; u.alpha.value = intro.ring; u.now.value = -1; intro.arcs.forEach((a, i) => { u.arcs.value[i] = a.v })
    s.ring.position.set(0, 0, -4); s.ring.scale.setScalar(s.ringScale * (narrow ? .93 : .82) * (1 + intro.grow * .5))
  } else if (s.ring.visible) {
    const u = s.ringMat.uniforms
    u.show.value = ring.show; u.now.value = here >= FIRST && here < GROUPS ? here - FIRST : -1
    for (let i = 0; i < 6; i++) u.fill.value[i] = clamp(pos - FIRST - i)
    s.ring.position.set(r.position.x * s.ringScale, r.position.y * s.ringScale, -4); s.ring.scale.setScalar(s.ringScale)
  }
}
// Chỉ ghi style khi giá trị đổi; mọi kích thước đã đo sẵn trong layout() nên không ép trình duyệt tính lại bố cục
const fade = (el, o) => { o = Math.round(o * 100) / 100; if (el._o !== o) { el._o = o; el.style.opacity = o } }
const show = (el, o) => { const v = o > .01; if (el._v !== v) { el._v = v; el.style.visibility = v ? 'visible' : 'hidden' } if (v) fade(el, o) }
function dom(c) {
  // Nền sáng loang ra từ giữa máy
  const cx = stage ? W / 2 + root.x * stage.spread * stage.zoom * H / 7 : W / 2, cy = H / 2 - root.y * H / 7, reach = page.paper * Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy))
  if (stage) { stage.paper.r.value = reach; stage.paper.at.value.set(cx, cy) } else paper.style.clipPath = `circle(${reach}px at ${cx}px ${cy}px)`
  if (light !== page.paper > .6) { light = !light; document.documentElement.classList.toggle('light', light) }
  show(partsPin, page.parts); show(rhythmPin, page.rhythm)
  if (page.parts > 0) tags.forEach((el, i) => {
    const up = i % 2 === 0, [w, h] = size.tags[i]
    const half = W / 2 - w / 2 - 12, [px, py] = stage ? stage.project(stage.layers[i + 2], 0, up ? 1.8 : -1.8, 0) : [W * (.17 + i * .132), H * .56]
    const off = narrow ? 44 : 62, lx = clamp(px + (stage ? (up ? -1 : 1) * Math.min(26, W * .03) : 0), W / 2 - half, W / 2 + half), y = py + (up ? -off : off), q = page.leads
    el.style.transform = `translate(${lx - w / 2}px,${y - h / 2}px) scale(${.8 + .2 * q})`; fade(el, q)
    const ey = up ? y + h / 2 : y - h / 2, bend = ey + (py - ey) * .4
    leads[i].setAttribute('d', `M${lx} ${ey}V${bend}L${px} ${py}`); leads[i].style.strokeDashoffset = 1 - q
  })
  if (page.rhythm > 0) {
    let sum = 0
    steps.forEach((s, i) => { sum += s.p * MINUTES[i]; bars[i].style.transform = `scaleX(${s.p})`; list[i].classList.toggle('done', s.p >= 1) })
    const m = `${Math.round(sum)} / 60 phút`; if (m !== minutes._t) minutes.textContent = minutes._t = m
    if (stage && !narrow) floats.forEach((el, i) => { const [x, y] = stage.project(stage.layers[i + 2], 0, -2.05, 0); el.style.transform = `translate(${x - size.floats[i] / 2}px,${y}px)`; fade(el, clamp((Math.abs(layers[i + 2].x) - 2.9) / .6)) })
  }
  // Chữ trôi theo trang; tới lượt thì sáng lên và mở phần mô tả, nền sáng thì ẩn
  texts.forEach((el, i) => { const on = here === home[i] && page.paper < .12, off = page.paper >= .12 || (narrow && home[i] === END && pos > END + .73); // điện thoại: danh sách ẩn trước khi trôi đè lên mèo
    if (el._on !== on) { el._on = on; el.classList.toggle('on', on) } if (el._off !== off) { el._off = off; el.classList.toggle('off', off) } })
  if (flat) fade(flat, page.parts > .5 || page.rhythm > .5 ? 0 : cover)
  const up = Math.max(0, scrollY - tops[DONATE]); if (header._u !== up) { header._u = up; header.style.transform = up ? `translateY(${-up}px)` : '' }
  const top = scrollY < H * .12; if (header._top !== top) { header._top = top; header.classList.toggle('scrolled', !top) }
  head.style.transform = `translateX(${gaugeAt(pos) * size.ruler}px)`
  const a = here, text = c >= 0 && c < 6 ? courses[c].code : c === 6 ? 'Theo nhóm' : c === 7 ? 'Ủng hộ' : a < 1 ? 'Mở đầu' : a < FIRST ? 'Bên trong' : a === RHYTHM ? 'Nhịp ôn' : 'Chọn môn'
  if (text !== labelNow) where.textContent = labelNow = text
}
// Máy yếu: khung hình chậm đều thì giảm độ phân giải, rồi tắt bóng đổ
let slow = 0, level = 0
function tune(dt) {
  if (!stage || level > 2) return
  slow = dt > .027 ? slow + 1 : Math.max(0, slow - 2)
  if (slow < 40) return
  slow = 0; level++
  stage.resize(W, H, Math.min([1.6, 1.25, 1, .75][level], devicePixelRatio))
}
// Thêm #fps vào địa chỉ để xem tốc độ khung hình trên máy thật
let gauge = null
function meter(dt) {
  gauge ??= document.body.appendChild(Object.assign(document.createElement('output'), { id: 'fps', f: [], t: 0 }))
  gauge.f.push(dt * 1000); if (gauge.f.length < 60) return
  const f = gauge.f.sort((a, b) => a - b); gauge.textContent = `${Math.round(60000 / f.reduce((a, b) => a + b))} fps, khung chậm nhất ${f[59].toFixed(0)} ms, mức ${level}`; gauge.f = []
}

// ---------- Điều hướng ----------
function goTo(i) { // tới giữa phần thứ i
  i = clamp(i, 0, sections.length - 1)
  const inner = { [PARTS]: .5, [RHYTHM]: .28, [HERO]: 0, [END]: .5, [DONATE]: .5 }[i] ?? .45, top = Math.round(i ? tops[i] + (tops[i + 1] - tops[i]) * inner - H / 2 : 0)
  if (!calm.matches && Math.abs(axis(top) - axis(scrollY)) > 2.2) { veil = top; wake() } else scrollTo({ top, behavior: calm.matches ? 'auto' : 'smooth' })
}
for (const e of ['wheel', 'touchstart']) addEventListener(e, () => { if (cover > .5) veil = null }, { passive: true })
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const i = sections.findIndex(s => '#' + s.id === a.hash); if (a.hash === '#top' || i >= 0) { e.preventDefault(); goTo(Math.max(0, i)) } }))
$$('a[data-course]').forEach(a => a.addEventListener('click', () => memory.set(courses[a.dataset.course - 1].code)))
const stops = [HERO, PARTS, ...Array.from({ length: 7 }, (_, i) => FIRST + i), RHYTHM, END, DONATE]
const move = d => { const now = station(); goTo(d > 0 ? stops.find(s => s > now) ?? DONATE : [...stops].reverse().find(s => s < now) ?? 0); press.pad = d }
addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); move(d) } })
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { pointer.x = clamp(e.clientX / W * 2 - 1, -1, 1); pointer.y = clamp(e.clientY / H * 2 - 1, -1, 1) } }, { passive: true })
let hover = 0
view.addEventListener('pointermove', e => { if (!stage || e.timeStamp - hover < 60) return; hover = e.timeStamp; const t = stage.hit(e.clientX, e.clientY); view.classList.toggle('hot', !!t && t !== 'cat') }, { passive: true })
view.addEventListener('click', e => {
  const t = stage?.hit(e.clientX, e.clientY), c = chapterAt(here)
  if (c === 7 && (t === 'screen' || t === 'A')) { press.A = t === 'A' ? 1 : 0; qrBox.showModal() }
  else if (t === 'A') { press.A = 1; if (c >= 0 && c < 6) { memory.set(courses[c].code); setTimeout(() => { location.href = courses[c].url }, 200) } else goTo(c === 6 ? END : here < FIRST ? FIRST : END) }
  else if (t === 'B') { press.B = 1; goTo(0) }
  else if (t === 'prev' || t === 'next') move(t === 'next' ? 1 : -1)
  else if (t) mood.happy = 1.2
  wake()
})

const qrBox = $('#qr')
$('#qr-open').addEventListener('click', () => qrBox.showModal())
qrBox.addEventListener('click', e => { if (e.target === qrBox || e.target.closest('button')) qrBox.close() })
const still = $('#still')
const setCalm = v => { calm.matches = v; document.documentElement.toggleAttribute('data-calm', v); still.textContent = v ? 'Bật chuyển động' : 'Tắt chuyển động'; still.setAttribute('aria-pressed', v); try { localStorage.setItem('calm', v ? '1' : '0') } catch { } wake() }
still.addEventListener('click', () => setCalm(!calm.matches))

// ---------- Khởi động ----------
function layout() {
  W = innerWidth; H = innerHeight
  const was = narrow; narrow = W <= 820 || W <= H
  tops = sections.map(s => s.offsetTop); tops.push(tops.at(-1) + sections.at(-1).offsetHeight)
  maxY = Math.max(1, document.documentElement.scrollHeight - H)
  size.tags = tags.map(el => [el.offsetWidth, el.offsetHeight]); size.floats = floats.map(el => el.offsetWidth); size.ruler = $('#ticks').clientWidth
  const marks = $$('#ticks a'); marks.forEach((m, i) => { const s = FIRST + i; m.style.left = gaugeAt(s + .45) * 100 + '%' })
  if (!tl || was !== narrow) build()
  if (stage) {
    const units = 7 * W / H // bề ngang khung nhìn
    stage.zoom = narrow ? Math.min(units / 6.3, .64, ((H <= 700 ? .57 : .62) * H - 62) * 7 / H / 5.75) : Math.min(1, units / 11.6); stage.spread = narrow ? 1 : Math.min(1.12, units / 12.4) / stage.zoom
    stage.resize(W, H, level ? Math.min([1.6, 1.25, 1, .75][level], devicePixelRatio) : Math.min(1.6, devicePixelRatio))
    if (drawn) stage.render() // đổi cỡ canvas xóa hình cũ, vẽ lại ngay
  }
  wake()
}
async function start() {
  await Promise.all(['700 40px "Bai Jamjuree"', '500 20px "JetBrains Mono"', '700 20px "JetBrains Mono"'].map(f => document.fonts.load(f, 'AĐề'))).catch(() => { })
  try { const { Stage } = await import('./cat.js'); stage = new Stage(view, screen.canvas) } catch (e) {
    flat = document.createElement('div'); flat.className = 'flat'; const img = new Image(); img.src = 'img/cat.webp'; img.alt = ''; flat.append(img, screen.canvas); view.replaceWith(flat); document.documentElement.classList.add('is-flat')
  }
  if (intro.on && stage && !calm.matches) buildIntro(); else { intro.on = false; document.documentElement.removeAttribute('data-intro') }
  if (stage) { stage.light(intro.on ? 0 : 1); stage.renderer.compile(stage.scene, stage.camera) }
  if (calm.matches) setCalm(true)
  layout(); at = scrollY; pos = axis(at); here = Math.min(DONATE, Math.floor(pos))
  addEventListener('resize', layout); new ResizeObserver(layout).observe($('main'))
  addEventListener('scroll', wake, { passive: true }); document.addEventListener('visibilitychange', wake)
  ;(window.requestIdleCallback ?? setTimeout)(() => screen.prepare().then(wake), { timeout: 2500 })
  document.documentElement.dataset.ready = ''
}
start()
