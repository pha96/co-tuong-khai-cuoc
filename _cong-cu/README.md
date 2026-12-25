# Công cụ dựng bài học

Mỗi thư mục `bai-hoc/bai-NN/` tự chạy được (mở `index.html`). Thư mục này chỉ cần khi muốn sửa hoặc dựng lại bài.

- `tpl/` — khung dùng chung (`app.js`, `style.css`, `index.html`) cho bài 2–48. Nội dung từng bài nằm ở `bai-hoc/bai-NN/data.js`.
- `tools/mk.js` — `node _cong-cu/tools/mk.js bai-hoc/bai-NN`: kiểm tra luật đi quân của mọi biến trong `data.js`, đối chiếu với thế cờ nhận dạng từ video, rồi chép lại khung vào thư mục bài.
- `tools/timeline.js N` — in lời thoại xen kẽ diễn biến bàn cờ của video bài N.
- `tools/shot.sh bai-hoc/bai-NN <phần> [end]` — chụp màn hình một phần (cần Google Chrome). `tools/frame.sh N <giây>` — xuất một khung hình video (cần ffmpeg).
- `tools/boards.py`, `tools/transcribe.py` — nhận dạng bàn cờ từ video và phiên âm (cần Python với numpy, mlx-whisper; ffmpeg).
- `du-lieu/bN/` — `tr.txt` (lời thoại Whisper, còn lỗi nghe) và `pos.json` (thế cờ nhận dạng) của từng video.
- `tools/AUTHORING.md` — quy ước soạn `data.js`.

`bai-hoc/bai-01` được làm tay trước khi có khung này nên không dùng `tpl/`.
