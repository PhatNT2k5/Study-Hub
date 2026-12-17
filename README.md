# Study Hub

Trang chọn môn ôn tập. Cuộn để Pocket Cat bung ra từng lớp, mỗi lớp là một môn.
Web tĩnh, không cần build. Chạy thử: `npx http-server -p 8124` rồi mở http://localhost:8124

| File | Nội dung |
| --- | --- |
| `js/courses.js` | Mã môn, link, màu |
| `js/main.js` | Timeline Anime.js bám theo cuộn, cảnh tự chạy, điều hướng, nút bấm |
| `js/screen.js` | Các cảnh chạy trong màn hình máy |
| `js/qr.js`, `img/qr.*` | Mã VietQR ủng hộ hiện trên màn hình mèo ở cuối trang |
| `js/cat.js`, `js/shapes.js` | Model 3D nhiều lớp, dựng bằng code |
| `tools/render.mjs` | Dựng lại ảnh trong `img/` từ model 3D |
| `tools/meo.mjs`, `tools/meo.frag` | Dựng mèo ôm bát (`img/meo.webp`) |

Chuyển động: [Anime.js](https://animejs.com) 5.1 (MIT). 3D: three.js (MIT). Phông chữ: Bai Jamjuree, JetBrains Mono (OFL).
