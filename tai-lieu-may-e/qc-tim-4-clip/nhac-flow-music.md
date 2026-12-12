# Việc: làm nhạc nền cho 4 clip quảng cáo Thủy Sản Tím bằng Flow Music (Google Labs)

Người dùng nói Google có "Flow Music" (nhạc AI của Google, model Lyria). Hãy tìm đúng công cụ trong Google Labs / Flow bằng tài khoản Ultra đang đăng nhập trong Chrome (chrome-devtools MCP, 1 tab, đóng khi xong).

## Luật
- Dùng model mạnh nhất có sẵn (Lyria bản mới nhất / chất lượng cao nhất). Không dùng bản nhanh/lite.
- Nhạc KHÔNG LỜI (instrumental), không giọng hát, không tiếng nói.
- Mỗi bài dài ≥ 60 giây (clip 45 s, cần dư để cắt). Nếu công cụ chỉ cho đoạn ngắn → dùng chức năng kéo dài/nối (extend) để có một bài liền mạch, KHÔNG ghép các đoạn rời.
- Mỗi clip làm 3 biến thể, tải bản chất lượng cao nhất (WAV nếu có, không thì MP3 cao nhất).
- Đọc điều khoản sử dụng: nhạc tạo ra có được dùng cho QUẢNG CÁO THƯƠNG MẠI không, có watermark (SynthID) không, có phải ghi nguồn không. Chép nguyên câu điều khoản liên quan + link vào BAO-CAO.md.
- Không tìm thấy công cụ / tài khoản không có quyền → ghi rõ trong BAO-CAO.md (đã thử ở đâu, thấy gì), không dùng công cụ khác thay thế.

## 4 bài
| File | Clip | Cảm xúc | Gợi ý |
|---|---|---|---|
| c1-a/b/c | Clip 1 – thiên nhiên, đáy ao trong (Rovazy) | trong trẻo, yên bình, nước sạch, bình minh | piano mềm + pad ấm + tiếng chuông nhẹ, 72–80 BPM, D major, mở chậm, cao trào nhẹ ở giây ~28 |
| c2-a/b/c | Clip 2 – thiên nhiên sau cơn mưa (Vita C) | tươi mát, hồi sinh, nắng lên sau mưa | ambient + đàn dây pizzicato + marimba nhẹ, 84–92 BPM, G major, sáng dần |
| c3-a/b/c | Clip 3 – nữ kỹ sư giới thiệu NB Biobest | tin cậy, chuyên nghiệp, hiện đại, ấm | acoustic guitar + piano + bộ gõ rất nhẹ, 96 BPM, C major, nhạc lùi phía sau để nghe lời nói |
| c4-a/b/c | Clip 4 – nam nông dân giới thiệu Amin Care | mộc mạc, chân thật, tự hào, hy vọng | guitar mộc + sáo trúc nhẹ (hơi hướng Việt Nam) + dây, 88 BPM, A major, kết ấm |

Clip 3 và 4 có người nói → nhạc phải thưa, ít dải trung (300 Hz–3 kHz) để không lấn giọng.

## Nộp
`ket-qua/<việc>/c1-a.wav` … `c4-c.wav` + BAO-CAO.md: công cụ + model đã dùng, prompt từng bài, độ dài từng file, điều khoản thương mại, tự chấm theo thang-diem.md.
