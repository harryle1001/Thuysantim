# Quy tắc công ty: Tỷ lệ vàng φ = 1.61803
Áp dụng φ cho MỌI việc (web, game, thiết kế, nội dung, bố cục, số liệu):
- Typography: cỡ chữ theo thang φ (vd 10 → 16 → 26 → 42 → 68px); line-height ≈ 1.618.
- Spacing: thang khoảng cách φ (vd 6, 10, 16, 26, 42, 68, 110px).
- Layout: chia cột/vùng 61.8% / 38.2%; khung hình tỷ lệ 1.618:1.
- Màu/độ nhấn: phân bổ diện tích chính/phụ 61.8/38.2.
- Animation: thời lượng theo bậc φ (vd 162ms, 262ms, 424ms); easing tự nhiên.
- Game: kích thước UI, tỉ lệ màn chơi, đường cong độ khó/XP nhân φ mỗi cấp.
- Nội dung: cấu trúc ý chính ~61.8%, phần phụ ~38.2%.
Khai báo biến --phi: 1.61803 trong CSS/code để dùng thống nhất.

# Nhãn sản phẩm
Trước khi làm nhãn, bao bì, catalogue, bảng giá: đọc `nhan/THONG-TIN-DA-XAC-NHAN.md` (thông tin đã xác nhận, không hỏi lại).

# Lõi code φ (khóa cứng 10/12/2026)
- Hằng số và thang token dùng chung: `src/phi.js` (PHI, SPACE, TYPE, DURATION, BREAKPOINT, SPLIT, RATIO, step, split, xpForLevel). CSS: biến `--phi` và các thang trong `:root` của `public/css/main.css`.
- Code mới (server, script, ảnh, animation, game) lấy số từ thang này, không viết số tùy tiện. Không ghi chữ nhắc quy tắc lên trang khách.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

# Tìm mã nguồn mở trước khi tự viết (anh chốt 17/12/2026, mọi phiên)
For unfamiliar or complex features, research existing open-source projects on GitHub before implementing. Compare their approaches, architecture, licenses, and trade-offs. Choose the most suitable solution for the current project instead of reinventing the wheel.
- Tính năng lạ/phức tạp: tìm 2–3 dự án GitHub, so cách làm, giấy phép (ưu tiên MIT/Apache/BSD), độ mới, số sao; chọn cái hợp nhất rồi mới viết.
- Đọc mã trước khi cài/chép; nguồn đáng ngờ thì hỏi anh. Ghi nguồn + giấy phép trong commit/PR.

# SEO (17/12/2026)
Định hướng SEO chung 3 công ty (chia từ khóa, kế hoạch bài, vai agent, cách audit): repo Obsidian-Vault `chung/seo-3-cty.md`. Sau mỗi đợt sửa web, chạy audit `cong-cu/seo-audit/crawl.py` trong vault.

# Phân việc rẻ cho OpenCode (anh chốt 18/12/2026, mọi phiên)
- Việc lặp/rẻ (dịch, nháp mô tả, đổi tên file, sửa code nhỏ, tóm tắt): giao OpenCode + XAH DeepSeek V4.1 Flash trên máy SEVERLAB qua `opencode-cli` ("giao OpenCode: <việc> trong <repo>"), Claude kiểm lại kết quả rồi mới dùng.
- Việc cần chuẩn (nhãn/TCCS, web khách thấy, quyết định, giá) giữ Claude, không giao OpenCode.
