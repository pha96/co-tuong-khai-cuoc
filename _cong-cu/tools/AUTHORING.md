# Soạn bài học tương tác "48 nguyên lý khai cuộc" (Triệu Hâm Hâm)

Mục tiêu: mỗi video trong `video/` thành một thư mục
`bai-hoc/bai-NN/` (NN hai chữ số), giống `bai-hoc/bai-02` (mẫu chuẩn — ĐỌC `bai-hoc/bai-02/data.js` TRƯỚC).
Bạn CHỈ viết `bai-hoc/bai-NN/data.js`. `index.html`, `app.js`, `style.css`, `tranh/` do công cụ sinh ra — không sửa tay,
không sửa `tpl/`, `tools/`, và không đụng tới thư mục bài của người khác.

SP = _cong-cu

## Dữ liệu có sẵn cho bài N (đã xử lý tự động)
- `SP/du-lieu/bN/tr.txt` — lời thoại (Whisper, tiếng Việt, có lỗi nghe). `SP/du-lieu/bN/pos.json` — các thế cờ nhận dạng từ khung hình.
- `node SP/tools/timeline.js N` — in lời thoại xen kẽ diễn biến bàn cờ theo thời gian. Đây là nguồn chính. Đầu ra dài (10–15 nghìn từ):
  ghi ra tệp `SP/du-lieu/bN/timeline.txt` rồi đọc hết tệp đó.
  - `## BÀN ĐỎ Pháo [7,7,4,7]` = một nước đi, toạ độ dùng thẳng được trong data.js.
  - `## BÀN THẾ MỚI ... fen:` = bàn cờ nhảy sang thế khác (giảng viên lùi nước, bày lại, hoặc nhận dạng nhiễu).
  - Nhiễu thường gặp: logo "HocCo360" trôi qua làm một quân bị đọc sai chữ (R↔P, r↔b...) trong vài giây, "tin" thấp (<0.5). Đừng tin tuyệt đối:
    dựng lại biến bằng cách kết hợp lời thoại (tên nước đi) + toạ độ + luật cờ. Giảng viên hay đi thử rồi lùi lại; chỉ giữ biến có ý nghĩa.
- Nếu `SP/du-lieu/bN/tr.txt` hoặc `pos.json` chưa có: một tiến trình nền đang tạo (khoảng 1 phút/bài, thứ tự 10–19, 20–29, 30–39, 4, 40–48, 5–9).
  Hãy làm bài khác trong nhóm trước, hoặc `sleep 120` rồi kiểm tra lại. KHÔNG tự chạy lại phiên âm/nhận dạng.
- `zsh SP/tools/frame.sh N <giây>` — xuất một khung hình video để xem (dùng Read) khi cần kiểm tra một thế cờ khó. Dùng tiết kiệm.

## Toạ độ và ký hiệu
- x 0..8 từ trái sang phải màn hình, y 0..9 từ trên (Đen) xuống dưới (Đỏ). Nước đi: `[x1, y1, x2, y2, 'chú giải']`.
- Tên nước đi ("Pháo 2 bình 5") do app.js TỰ SINH từ toạ độ — không gõ tay trong danh sách nước. Trong văn bản thì viết theo quy ước:
  Đỏ đếm lộ từ phải sang (lộ = 9 − x), Đen đếm từ trái sang theo màn hình (lộ = x + 1); dùng "tiến / thoái / bình" (không dùng "tấn"), quân Đỏ "Binh", quân Đen "Tốt".
- Thế cờ không bắt đầu từ thế xuất phát: dùng `fen` (10 hàng từ trên xuống, cách bằng "/", chữ hoa là Đỏ, "." là ô trống — đúng định dạng timeline in ra),
  hoặc `pre: [...]` (các nước đi ngầm từ thế xuất phát, không hiện trong danh sách nhưng số thứ tự nước vẫn tính tiếp). Với `fen` mà Đen đi trước, thêm `ply: 1`.

## Cấu trúc data.js (xem bai-hoc/bai-02/data.js)
```js
(function (g) {
  g.LESSON = { no: N, title, lede, source: 'Bài N – <tên video>', art: { key: {file:'tranh/key.jpg', w, h, title, by, comp, chess, ov, tall?} },
    sections: [ ... ] };
})(typeof window !== 'undefined' ? window : globalThis);
```
Mỗi phần: `{ nav: 'nhãn ngắn', title: '...', board: {...}, body: [...] }`; phần cuối cùng luôn là `{ type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm', openTitle?, openq: [...], goals: [...], mcq: [{q, a:[3 lựa chọn], ok: chỉ số đúng, why?}] }`.

board có 3 loại:
- `{ type: 'line', moves, pre?, fen?, ply?, startCap?, at?: 'end', stages: [{ from: k, ov: [...], art?: 'key' }] }` — đi từng nước. stage có `from` lớn nhất ≤ số nước hiện tại sẽ quyết định nét vẽ trên bàn (`ov`); tranh lấy theo stage gần nhất có `art`.
- `{ type: 'chips', art?, items: [{ name, moves, pre?, fen?, say, ov?, art?, cap? }] }` — bấm chọn giữa các phương án/biến; mỗi mục hiện thế cuối của nó.
- `{ type: 'views', moves|pre|fen, views: [{ label, ov, cap, art?, say? }] }` — một thế cờ cố định, nhiều lớp phân tích.

body là mảng khối `[loại, nội dung]`: `'p'` đoạn văn (HTML, dùng `<em>` để nhấn), `'key'` câu then chốt (viền đỏ), `'h'` tiêu đề nhỏ, `'hint'`, `'src'` ghi chú nguồn (mốc thời gian video),
`'list'` (mảng chuỗi HTML), `['moves']` danh sách nước đi (bắt buộc với board line), `['chips']` chỗ đặt nút chọn (board chips), `['say']` chỗ hiện lời của mục/lớp đang chọn,
`['dev']` thanh đếm quân chủ lực đã xuất động của hai bên (chỉ dùng khi thế cờ bắt đầu từ thế xuất phát, tức không dùng fen), `['tempo']` thống kê số nước theo loại quân,
`['art', 'key']` tranh cố định, `['artslot']` chỗ hiện tranh theo stage/mục (bắt buộc nếu stage/mục/view có `art`),
`['zone', {q, answer: 'trái'|'giữa'|'phải', ok, no}]` câu đố bấm chọn vùng bàn cờ (board line; trái/giữa/phải theo màn hình: cột 0–2 / 3–5 / 6–8).

Nét vẽ `ov` trên bàn cờ (toạ độ bàn, có thể lẻ): `{t:'ring', at:[x,y], rpx:29, warn?}`, `{t:'arrow', a:[x,y], b:[x,y], warn?}`, `{t:'band', x0, x1, y0?, y1?, warn?}` (tô vùng), `{t:'line', a, b}`, `{t:'poly', pts:[[x,y],...]}`. `warn: true` = màu cam (điểm yếu, nguy hiểm).
Nét vẽ `ov` trên tranh: cùng các loại nhưng toạ độ tính theo % chiều rộng/cao ảnh (0–100), ring dùng `r` (% chiều rộng) thay `rpx`; thêm `{t:'dot', at}`, `{t:'path', d:'M x y C ...'}`.

## Nội dung — yêu cầu
- 5–8 phần + phần Tự kiểm. Mỗi phần một ý của bài giảng, theo đúng mạch video. Phần lớn là board 'line' cho các biến chính; dùng 'chips' khi giảng viên liệt kê các lựa chọn tại một thế; dùng 'views' khi phân tích một thế đứng yên.
- TRUNG THÀNH với video: lời giảng lọc từ lời thoại, viết lại gọn, đúng tiếng Việt, giọng điềm đạm; không bịa nhận định cờ. Chú giải từng nước ngắn (≤ 25 từ), ưu tiên ý của giảng viên; nếu giảng viên không nói gì thì mô tả trung tính ("Đen ra xe.").
- Sửa lỗi nghe của Whisper theo thuật ngữ cờ tướng: "trực sa/hoành sa" = trực xe/hoành xe, "kỳ hiểu/kỳ hưởng" = kỳ hữu (viết "người chơi"), "hai cuộc" = khai cuộc, "lộ tốt" = hàng tốt, "tấn" → "tiến",
  "mũ cất pháo" = ngũ thất pháo, "ngũ cựu/cử pháo" = ngũ cửu pháo, "C4-2" kiểu vậy = "Xe 4 tiến 2" (đối chiếu toạ độ), "lý thuyết Trung Quốc" = lý thuyết trung cuộc, "thiên thiên tượng kỳ" = Thiên Thiên Tượng Kỳ.
- Mỗi biến trong bài PHẢI lấy từ video (toạ độ trong timeline). Không thêm biến ngoài video. Nêu mốc thời gian trong khối `'src'`.
- Tự kiểm: openq 3–5 câu (câu giảng viên để ngỏ hoặc đáng ngẫm), goals 3 mục, mcq 5–7 câu có đúng 3 lựa chọn, đáp án đúng rải ở các vị trí khác nhau.
- Văn phong: câu ngắn, không sáo, không emoji, không dấu "—" liên tiếp. `title` bài lấy theo chủ đề video (bỏ "Triệu Hâm Hâm", "Lồng tiếng", hashtag). `lede` một câu.

## Tranh (liên hệ mỹ thuật) — 3–5 tranh mỗi bài
- Mỗi tranh là một phép so sánh giữa BỐ CỤC bức tranh và ý cờ của phần đó: `comp` (1–2 câu về bố cục, mô tả đúng thứ nhìn thấy trong tranh), `chess` (1–2 câu nối sang bàn cờ). Phải khớp thật, không gượng ép.
- Kho tranh: `SP/pool/*.jpg` kèm `SP/pool/<key>.json` (kích thước, tên, tác giả, nét `ov` đã căn sẵn). Có thể dùng lại tranh trong kho (viết `comp`/`chess` mới cho hợp bài), nhưng mỗi bài nên có ít nhất 1–2 tranh mới và đừng lặp cùng một tranh quá nhiều bài.
- Thêm tranh mới: chỉ tranh thuộc phạm vi công cộng (tác giả mất trước 1926; tranh cổ Á Đông, Phục hưng, Baroque, ấn tượng, ukiyo-e...). Lấy từ Wikimedia Commons bằng tên tệp chính xác:
  `curl -s -A "lesson-builder/1.0" "https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=File:<TÊN>&prop=imageinfo&iiprop=url|size&iiurlwidth=1280"` → tải `thumburl` về `SP/pool/<key>.jpg` (curl -L, cùng User-Agent; key chữ thường không dấu, kiểm tra chưa trùng),
  ghi `SP/pool/<key>.json` cùng định dạng các tệp có sẵn. Tìm kiếm (generator=search) hay báo bận — nếu vậy thử tên tệp khác. Không gửi bất kỳ thông tin nào về người dùng/dự án ra ngoài.
- BẮT BUỘC xem ảnh (Read tệp jpg; nên thu nhỏ trước: `ffmpeg -v error -y -i SP/pool/x.jpg -vf scale=700:-1 SP/tmp/x.jpg`; không ghi gì ra /tmp) trước khi đặt toạ độ `ov` cho tranh mới. Ảnh dọc (cao > 1,2 × rộng) đặt `tall: true`.

## Dựng và kiểm tra (bắt buộc cho từng bài)
1. `node SP/tools/mk.js bai-hoc/bai-NN` — kiểm tra luật đi quân của mọi biến, sinh index.html/app.js/style.css, chép tranh.
   Phải ra "OK". Đọc mục "ĐỐI CHIẾU VIDEO": mỗi biến cho biết bao nhiêu thế của nó trùng với thế nhận dạng trong video. Tỉ lệ thấp hoặc "THẾ CUỐI KHÔNG THẤY TRONG VIDEO" → xem lại biến đó
   (chấp nhận được nếu đoạn video đó bị nhiễu và bạn đã đối chiếu bằng lời thoại/khung hình).
2. `zsh SP/tools/shot.sh bai-hoc/bai-NN <số phần> [end]` → in đường dẫn ảnh chụp; Read để xem. Xem ít nhất 2 phần (1 phần có 'end' để thấy thế cuối + tranh). Sửa nếu chữ tràn, nét vẽ lệch, tranh đặt nét sai chỗ.
3. Làm XONG HẲN từng bài (data.js → mk OK → xem ảnh) rồi mới sang bài kế.

Báo cáo cuối: với mỗi bài một dòng — tên bài, số phần, kết quả đối chiếu video, điểm nào còn chưa chắc.
