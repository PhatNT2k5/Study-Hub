// Dựng lại img/cat.webp (cho máy không có WebGL) và img/og.png (ảnh khi chia sẻ link) từ model 3D.
// Cách chạy: npx http-server -p 8124  rồi  node tools/render.mjs   (cần: npm i playwright)
import { createRequire } from 'node:module'
import { writeFile } from 'node:fs/promises'
const { chromium } = createRequire(import.meta.url)('playwright')
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.addInitScript(() => localStorage.setItem('calm', '1'))
await p.goto(process.argv[2] ?? 'http://localhost:8124/'); await p.waitForFunction(() => 'ready' in document.documentElement.dataset)
await p.addStyleTag({ content: '.ruler,header nav,.hero a{display:none!important}' })
await p.waitForTimeout(1000); await p.screenshot({ path: 'img/og.png' })
const out = await p.evaluate(async () => {
  const { Stage, CLOSED } = await import('/js/cat.js'), c = document.createElement('canvas'), blank = document.createElement('canvas'); blank.width = blank.height = 4
  const s = new Stage(c, blank); s.resize(960, 960, 1); s.ring.visible = s.screen.visible = false
  s.layers.forEach((l, i) => { l.position.z = CLOSED[i]; l.visible = i === 0 || i > 1 }); s.panels.forEach(q => { q.visible = false }); s.root.scale.setScalar(1.35); s.root.position.y = -.35
  s.render(); s.render(); const img = c.toDataURL('image/webp', .9); s.scene.updateMatrixWorld(true)
  const [l, t] = s.project(s.screen, -1.36, 1.02), [r, b] = s.project(s.screen, 1.36, -1.02)
  return { img, box: [l, t, r - l, b - t].map(v => (v / 9.6).toFixed(2) + '%') }
})
await writeFile('img/cat.webp', Buffer.from(out.img.split(',')[1], 'base64'))
console.log('Đặt vào .flat canvas trong style.css (left top width height):', out.box.join(' '))
await b.close()
