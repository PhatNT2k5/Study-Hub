// Dựng lại img/meo.webp (mèo ôm bát ở cuối trang) từ tools/meo.frag: 48 khung 252×336, xếp 8 cột.
// Cách chạy: node tools/meo.mjs   (cần: npm i playwright; mất vài phút)
import { createRequire } from 'node:module'
import { readFile, writeFile } from 'node:fs/promises'
const { chromium } = createRequire(import.meta.url)('playwright')
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage()
await p.evaluate(frag => {
  const W = 252, H = 336, SS = 3, c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('webgl2', { preserveDrawingBuffer: true }), P = g.createProgram()
  for (const [type, src] of [[g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'], [g.FRAGMENT_SHADER, frag]]) {
    const s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); g.attachShader(P, s)
  }
  g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P)); g.useProgram(P)
  const at = n => g.getUniformLocation(P, n), px = new Uint8Array(W * H * 4); g.uniform2f(at('res'), W, H)
  window.sheet = document.createElement('canvas'); sheet.width = W * 8; sheet.height = H * 6; const x = sheet.getContext('2d')
  window.bake = i => { // mỗi khung lấy trung bình SS×SS mẫu cho mịn viền
    const sum = new Float32Array(px.length), d = x.createImageData(W, H); g.uniform1f(at('u'), i / 48)
    for (let k = 0; k < SS * SS; k++) { g.uniform2f(at('jit'), (k % SS + .5) / SS - .5, (Math.floor(k / SS) + .5) / SS - .5); g.drawArrays(g.TRIANGLES, 0, 3); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, px); px.forEach((v, j) => { sum[j] += v }) }
    for (let y = 0; y < H; y++) for (let k = 0; k < W * 4; k++) d.data[(H - 1 - y) * W * 4 + k] = sum[y * W * 4 + k] / (SS * SS)
    x.putImageData(d, i % 8 * W, Math.floor(i / 8) * H)
  }
}, await readFile(new URL('meo.frag', import.meta.url), 'utf8'))
for (let i = 0; i < (process.argv[2] ?? 48); i++) await p.evaluate(i => bake(i), i)
await writeFile('img/meo.webp', Buffer.from((await p.evaluate(() => sheet.toDataURL('image/webp', .84))).split(',')[1], 'base64'))
await b.close()
