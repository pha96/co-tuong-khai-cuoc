// node _cong-cu/tools/gop.js : gộp nội dung 48 bài vào một tệp 48-bai.html ở thư mục gốc (tranh vẫn nằm trong bai-hoc/bai-NN/tranh/).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), TPL = path.resolve(__dirname, '..', 'tpl');
const load = f => { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); return w; };
const pad = n => String(n).padStart(2, '0');

// ---- Bài 1: chuyển từ định dạng riêng (window.XQ) sang định dạng chung ----
function lesson1() {
  const X = load(path.join(ROOT, 'bai-hoc/bai-01/data.js')).XQ;
  const mv = a => a.map(o => [...o.m, o.note || '']);
  const MAIN = mv(X.MAIN), ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  return { no: 1, title: 'Cách học khai cuộc tốt nhất', lede: 'Khai cuộc là xác định chiến lược: chọn nơi quyết chiến, rồi dồn quân đến đó nhanh hơn đối thủ.',
    source: 'Bài 1 – Cách học khai cuộc tốt nhất', art: X.ART,
    sections: [
      { nav: 'Rừng biến hoá', title: 'Vì sao khai cuộc khó học',
        board: { type: 'chips', art: 'bruegel_games', items: X.FIRST.map(f => ({ name: f.name, moves: mv(f.moves), say: f.say, art: f.art,
          ov: f.key === 'tiennhan' ? [{ t: 'arrow', a: [2, 5], b: [2, 3.6] }, { t: 'ring', at: [2, 5], rpx: 30 }] : f.key === 'trungphao' ? [{ t: 'arrow', a: [4, 7], b: [4, 3.6] }] : [] })) },
        body: [
          ['p', 'Tài liệu rất nhiều, nên khai cuộc tưởng dễ học. Nhưng nó khó cũng chính vì tài liệu quá nhiều: đây mới chỉ là lựa chọn cho <em>nước đi đầu tiên</em> của bên Đỏ.'],
          ['hint', 'Bấm từng nước đầu để xem trên bàn cờ.'], ['chips'], ['say'],
          ['key', 'Không ai nhớ hết ngần ấy biến hoá. Bỏ ý định đó đi và tìm một con đường học khác.'], ['artslot'] ] },
      { nav: 'Chọn chiến trường', title: 'Khai cuộc dùng để làm gì',
        board: { type: 'line', moves: MAIN, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi từng nước tới thế cờ trong video.', stages: [
          { from: 1, art: 'last_supper', ov: [[0, 9], [8, 9], [1, 7], [6, 7]].map(a => ({ t: 'line', a, b: [4, 3] })).concat([{ t: 'ring', at: [4, 3], rpx: 30 }]) },
          { from: 9, art: 'delaware', ov: [{ t: 'band', x0: 0, x1: 8, y0: 4, y1: 5 }, { t: 'arrow', a: [7.45, 9], b: [7.45, 3.2] }] },
          { from: 13, art: 'liberty', ov: [{ t: 'poly', pts: [[1, 7], [4, 4], [6, 7]] }, { t: 'arrow', a: [4.5, 6], b: [4.5, 4.1] }] } ] },
        body: [
          ['key', 'Khai cuộc chính là xác định chiến lược. Chiến lược là lựa chọn <em>quyết chiến ở đâu</em>.'],
          ['p', 'Ví dụ: ý đồ chiến lược của cấp tiến trung binh là quyết chiến ở trung lộ.'], ['moves'],
          ['src', 'Chuỗi nước đi được dựng lại từ thế cờ hiển thị trong video; chú giải từng nước là phần bổ sung.'],
          ['zone', { q: '<b>Thử đọc thế cờ:</b> đi tới nước cuối, rồi bấm vào vùng bàn cờ mà Đỏ chọn làm nơi quyết chiến.', answer: 'giữa', ok: 'Đúng. Pháo đầu, binh 5 đã qua hà, xe ở lộ 4: Đỏ quyết chiến ở trung lộ.', no: 'Chưa đúng. Hãy nhìn pháo ở lộ 5 và hướng tiến của binh 5 rồi thử lại.' }],
          ['artslot'] ] },
      { nav: 'Hai yếu tố', title: 'Hai yếu tố để chọn chiến lược',
        board: { type: 'views', moves: MAIN, views: [
          { label: 'Binh lực ở trung lộ', ov: [{ t: 'band', x0: 3, x1: 5 }, ring(4, 7), ring(4, 4), ring(5, 3), ring(6, 7), { t: 'arrow', a: [4.5, 6.6], b: [4.5, 4.6] }],
            cap: '<b>Trung lộ:</b> pháo đầu, binh 5 qua hà, xe lộ 4, mã 3 yểm trợ — bốn quân Đỏ cùng nhắm một điểm. Đúng chỗ, binh lực ưu thế.' },
          { label: 'Binh lực ở biên lộ', ov: [{ t: 'band', x0: 0, x1: 0, warn: true }, { t: 'band', x0: 8, x1: 8, warn: true }, ring(0, 6, true), ring(8, 6, true)],
            cap: '<b>Biên lộ:</b> mỗi bên chỉ có một binh biên. Dồn nước đi vào đây là xa mâu thuẫn chính của thế cờ.' } ] },
        body: [
          ['h', 'Thứ nhất: hiểu kỳ lý'],
          ['p', 'Hiểu quy luật của cờ tướng, rồi vào <em>thời điểm thích hợp</em>, tại <em>địa điểm thích hợp</em>, tập trung <em>binh lực ưu thế</em> để quyết chiến. Người luôn thích quyết chiến ở biên lộ thì khả năng cao sẽ thua rất thảm.'],
          ['art', 'icarus'],
          ['h', 'Thứ hai: lấy nhanh đánh chậm'],
          ['p', 'Chơi cờ cực kỳ coi trọng hiệu suất: nhanh hơn một nước là thắng, chậm hơn một nước là thua. Thời cơ đã qua thì không trở lại.'],
          ['key', 'Tiền đề là phải thoả mãn điều thứ nhất. Đột kích ở biên lộ, không nắm được mâu thuẫn chính trên bàn cờ, thì hiệu suất càng cao càng chết nhanh.'],
          ['tempo'], ['art', 'wave'] ] },
      { nav: 'Khung tư duy', title: 'Khung tư duy của khoá học',
        board: { type: 'chips', items: X.SYSTEMS.map(s => ({ name: s.name, moves: mv(s.moves) })) },
        body: [
          ['key', 'Biến hoá khai cuộc có ngàn vạn, nhưng vạn biến bất ly kỳ tông: muôn vàn thay đổi không rời cái gốc.'],
          ['list', ['<b>Khung tư duy:</b> ba nguyên tắc lớn và bốn loại hình của khai cuộc, dùng để hiểu mọi biến hoá.', '<b>Hoạch định chiến lược:</b> bảy loại quân — xe, mã, pháo, tướng, sĩ, tượng, binh — bố trí thế nào trong khai cuộc là hợp lý nhất.', '<b>Các hệ thống khai cuộc:</b> đặt từng hệ thống vào khung lý thuyết để có cái nhìn vĩ mô.']],
          ['hint', 'Bấm một hệ thống để xem hình cờ đặc trưng.'], ['chips'], ['art', 'fankuan'] ] },
      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm', openTitle: 'Những câu hỏi khoá học sẽ trả lời',
        openq: ['Cấp tiến trung binh cương mãnh như vậy, có thực sự phù hợp với các nguyên tắc khai cuộc không?', 'Những khai cuộc nào phù hợp nhất với nguyên tắc khai cuộc?', 'Tiên nhân chỉ lộ là loại hình khai cuộc như thế nào? Muốn nắm vững cần nắm những yếu tố nào?', 'Vì sao mấy năm gần đây ở giải chuyên nghiệp, cờ tản thủ như phi tượng, khởi mã ngày càng nhiều?', 'Đối phương đi một khai cuộc ít người chơi mà bạn chưa nghiên cứu, bạn làm thế nào?', 'Xuất xe rất quan trọng, vậy vì sao vẫn có những khai cuộc xuất xe rất chậm mà nhiều kỳ thủ vẫn chơi?'],
        goals: ['Nhìn một khai cuộc, biết nơi quyết chiến trong tương lai ở đâu và cần điều binh theo nhịp độ nào.', 'Hiểu đặc tính của từng loại hình khai cuộc và điều chỉnh chiến thuật tương ứng.', 'Biết xe nên ra đâu, mã nhảy thế nào, pháo phát huy ra sao, binh tốt khi nào nên tiến, khi nào bổ sĩ tượng là hợp nhất.'],
        mcq: [
          { q: 'Theo bài giảng, khai cuộc dùng để làm gì?', a: ['Thuộc càng nhiều biến càng tốt', 'Xác định chiến lược: chọn nơi quyết chiến', 'Ăn quân càng sớm càng tốt'], ok: 1 },
          { q: 'Ý đồ chiến lược của cấp tiến trung binh là gì?', a: ['Quyết chiến ở trung lộ', 'Đổi xe để vào tàn cuộc', 'Đột kích biên lộ'], ok: 0 },
          { q: 'Vì sao không nên cố nhớ hết các biến?', a: ['Vì biến hoá khai cuộc không quan trọng', 'Vì sách vở ghi sai nhiều', 'Vì riêng Trung pháo đối Bình phong mã đã hàng chục đến hàng trăm biến; cần một khung tư duy thay thế'], ok: 2 },
          { q: '“Lấy nhanh đánh chậm” cần tiền đề gì?', a: ['Chọn đúng chiến trường, tức là hiểu kỳ lý', 'Đi tiên', 'Xuất xe trước nước thứ ba'], ok: 0 },
          { q: 'Luôn đột kích ở biên lộ, bỏ qua mâu thuẫn chính, thì đột kích càng nhanh…', a: ['càng dễ thắng', 'càng thua nhanh', 'càng dễ hoà'], ok: 1 } ] } ] };
}

const lessons = [lesson1()];
for (let n = 2; n <= 48; n++) lessons.push(load(path.join(ROOT, 'bai-hoc', 'bai-' + pad(n), 'data.js')).LESSON);
for (const L of lessons) for (const k in L.art) { const a = L.art[k]; a.file = 'bai-hoc/bai-' + pad(L.no) + '/' + a.file; if (!fs.existsSync(path.join(ROOT, a.file))) throw new Error('thiếu ' + a.file); }

// ---- Khung: bỏ chữ Việt trên quân cờ, thêm chọn bài ----
let app = fs.readFileSync(path.join(TPL, 'app.js'), 'utf8');
const rep = (a, b) => { if (!app.includes(a)) throw new Error('không thấy: ' + a.slice(0, 50)); app = app.split(a).join(b); };
rep("const L = window.LESSON;", "const ALL = window.LESSONS;\n  const cur0 = Math.max(1, Math.min(ALL.length, parseInt((location.search.match(/bai=(\\d+)/) || [])[1] || '1', 10)));\n  const L = ALL[cur0 - 1];");
rep("  const VIET = { K: 'Tg', A: 'S', B: 'T', N: 'M', R: 'X', C: 'P', P: 'B' };\n", "");
rep("  let viet = false;\n", "");
rep("n.txt.textContent = viet ? VIET[p.type] : HAN[p.side][p.type];", "n.txt.textContent = HAN[p.side][p.type];");
rep("      this.host.classList.toggle('viet', viet);\n", "");
rep("  $('tgViet').onchange = e => { viet = e.target.checked; boards.forEach(b => b.refresh()); };\n", "");
// thống kê nước theo quân dùng được cho cả bàn 'views'
const t0 = app.indexOf("    if (ctx.tempoSlot) {\n      const names"), t1 = app.indexOf("    go(B.at === 'end' ? n : 0);");
if (t0 < 0 || t1 < 0) throw new Error('không thấy khối tempo');
const tempoBody = app.slice(t0, t1).replace("    if (ctx.tempoSlot) {\n", "").replace(/\n    }\n$/, "\n").replace(/ctx\.tempoSlot/g, 'host');
app = app.slice(0, t0) + "    if (ctx.tempoSlot) tempoPaint(ctx.tempoSlot, line);\n" + app.slice(t1);
rep("  // ---------- Loại bàn cờ ----------", "  function tempoPaint(host, line) {\n" + tempoBody + "  }\n\n  // ---------- Loại bàn cờ ----------");
rep("    if (ctx.devSlot) devPaint(ctx.devSlot, ps);\n    pick(0);", "    if (ctx.devSlot) devPaint(ctx.devSlot, ps);\n    if (ctx.tempoSlot) tempoPaint(ctx.tempoSlot, line);\n    pick(0);");
rep("  // ---------- Đầu trang ----------", "  // ---------- Chọn bài ----------\n  const sel = $('selBai');\n  ALL.forEach(x => { const o = document.createElement('option'); o.value = x.no; o.textContent = 'Bài ' + x.no + ' — ' + x.title; if (x.no === L.no) o.selected = true; sel.appendChild(o); });\n  const goLesson = n => { location.href = location.pathname + '?bai=' + n; };\n  sel.onchange = () => goLesson(sel.value);\n  $('baiPrev').disabled = cur0 === 1; $('baiNext').disabled = cur0 === ALL.length;\n  $('baiPrev').onclick = () => goLesson(cur0 - 1); $('baiNext').onclick = () => goLesson(cur0 + 1);\n\n  // ---------- Đầu trang ----------");
// bấm vào tranh để xem toàn màn hình
rep("    host.appendChild(fig);\n  }", "    host.appendChild(fig);\n    pic.title = 'Bấm để xem toàn màn hình'; pic.tabIndex = 0; pic.setAttribute('role', 'button');\n    pic.onclick = () => zoom(pic, a);\n    pic.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zoom(pic, a); } };\n  }\n  function zoom(pic, a) {\n    const box = h('div', 'zoom', document.body), big = pic.cloneNode(true);\n    big.removeAttribute('title'); big.removeAttribute('tabindex'); big.removeAttribute('role');\n    big.querySelector('img').loading = 'eager';\n    box.appendChild(big);\n    h('p', '', box).textContent = a.title + ' · ' + a.by + ' (bấm hoặc nhấn Esc để đóng)';\n    box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', a.title);\n    const close = () => { box.remove(); document.removeEventListener('keydown', onKey, true); pic.focus(); };\n    const onKey = e => { e.stopPropagation(); if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); } };\n    box.onclick = close; document.addEventListener('keydown', onKey, true);\n  }");
// nút hoàn thành + bảng tiến độ
const PROG = `  // ---------- Tiến độ ----------
  const DKEY = 'xq-48-done';
  const done = (() => { try { return JSON.parse(localStorage.getItem(DKEY)) || {}; } catch (e) { return {}; } })();
  const saveDone = () => { try { localStorage.setItem(DKEY, JSON.stringify(done)); } catch (e) { } };
  function paintDone() {
    const n = ALL.filter(x => done[x.no]).length, on = !!done[L.no];
    $('btnDone').textContent = on ? '✓ Đã hoàn thành' : 'Đánh dấu hoàn thành';
    $('btnDone').classList.toggle('done', on); $('btnDone').setAttribute('aria-pressed', on);
    $('progTxt').textContent = 'Tiến độ ' + n + '/' + ALL.length;
    $('progFill').style.width = (n / ALL.length * 100) + '%';
    [...sel.options].forEach((o, i) => { o.textContent = (done[ALL[i].no] ? '✓ ' : '') + 'Bài ' + ALL[i].no + ' — ' + ALL[i].title; });
  }
  $('btnDone').onclick = () => { if (done[L.no]) delete done[L.no]; else done[L.no] = Date.now(); saveDone(); paintDone(); };
  $('btnProg').onclick = () => {
    const box = h('div', 'overview', document.body), card = h('div', 'card', box);
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Tiến độ cả khoá');
    const n = ALL.filter(x => done[x.no]).length;
    h('h2', '', card).textContent = 'Tiến độ: ' + n + ' / ' + ALL.length + ' bài (' + Math.round(n / ALL.length * 100) + '%)';
    h('div', 'pbar big', card, '<span style="width:' + (n / ALL.length * 100) + '%"></span>');
    h('p', 'hint', card).textContent = 'Ô xanh là bài đã hoàn thành, viền đỏ là bài đang mở. Bấm một ô để mở bài đó.';
    const grid = h('div', 'grid', card);
    ALL.forEach(x => {
      const b = h('button', (done[x.no] ? 'done' : '') + (x.no === L.no ? ' here' : ''), grid, '<b></b><span></span>');
      b.firstChild.textContent = (done[x.no] ? '✓ ' : '') + x.no; b.lastChild.textContent = x.title;
      b.title = 'Bài ' + x.no + ' — ' + x.title + (done[x.no] ? ' (đã hoàn thành)' : '');
      b.onclick = e => { e.stopPropagation(); goLesson(x.no); };
    });
    const closeBtn = h('button', 'primary', card); closeBtn.textContent = 'Đóng';
    const close = () => { box.remove(); document.removeEventListener('keydown', onKey, true); $('btnProg').focus(); };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    box.onclick = e => { if (e.target === box) close(); }; closeBtn.onclick = close;
    document.addEventListener('keydown', onKey, true); closeBtn.focus();
  };
  paintDone();

`;
rep("  // ---------- Đầu trang ----------", PROG + "  // ---------- Đầu trang ----------");
rep("document.title = 'Bài ' + L.no + ' · ' + L.title;", "document.title = 'Bài ' + L.no + ' · ' + L.title + ' · 48 nguyên lý khai cuộc';");
rep("history.replaceState(null, '', '#' + secs[cur].id)", "history.replaceState(null, '', location.pathname + location.search + '#' + secs[cur].id)");

const css = fs.readFileSync(path.join(TPL, 'style.css'), 'utf8') + "\n.pickbai{display:flex;gap:6px;align-items:center;margin:4px 0 6px;flex-wrap:wrap}\n.pickbai select{font:600 14px system-ui,sans-serif;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);max-width:min(100%,560px)}\nfigure.art .pic{cursor:zoom-in}\n#btnDone.done{background:#2e7d32;border-color:#1b5e20;color:#fff}\n#btnProg{display:inline-flex;align-items:center;gap:8px}\n.pbar{display:inline-block;width:90px;height:8px;border-radius:4px;background:var(--line);overflow:hidden}\n.pbar span{display:block;height:100%;background:#2e7d32}\n.pbar.big{display:block;width:100%;height:12px;border-radius:6px;margin:6px 0 10px}\n.overview{position:fixed;inset:0;z-index:90;background:rgba(35,31,26,.6);display:flex;align-items:center;justify-content:center;padding:16px}\n.overview .card{background:var(--paper);border-radius:12px;padding:18px 20px;max-width:980px;width:100%;max-height:100%;overflow-y:auto;box-shadow:0 10px 40px rgba(0,0,0,.4)}\n.overview h2{font-size:21px;margin:0}\n.overview .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin:8px 0 14px}\n.overview .grid button{text-align:left;font-weight:500;padding:6px 8px;display:flex;flex-direction:column;gap:2px;min-height:58px}\n.overview .grid button span{font-size:11.5px;line-height:1.25;color:var(--mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.overview .grid button.done{background:#e3f1e2;border-color:#2e7d32}\n.overview .grid button.done b{color:#1b5e20}\n.overview .grid button.here{outline:2px solid var(--red);outline-offset:1px}\n.zoom{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;cursor:zoom-out}\n.zoom .pic{position:relative;line-height:0}\n.zoom img{display:block;width:auto;height:auto;max-width:96vw;max-height:calc(100dvh - 60px)}\n.zoom svg{position:absolute;inset:0;width:100%;height:100%}\n.zoom p{margin:0;color:#eee;font:14px system-ui,sans-serif;text-align:center;padding:0 12px}\n";
const html = '<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>48 bài giảng nguyên lý khai cuộc</title>\n<style>\n' + css + '</style>\n</head>\n<body>\n<header class="top">\n  <div class="wrap">\n    <p class="kicker">48 bài giảng nguyên lý khai cuộc · Triệu Hâm Hâm</p>\n    <h1 id="ttl"></h1>\n    <p class="lede" id="lede"></p>\n    <div class="pickbai"><button id="baiPrev" title="Bài trước">◀</button><select id="selBai" aria-label="Chọn bài"></select><button id="baiNext" title="Bài sau">▶</button><button id="btnDone" aria-pressed="false"></button><button id="btnProg" title="Xem tiến độ cả khoá"><span id="progTxt"></span><span class="pbar"><span id="progFill"></span></span></button></div>\n    <div class="toggles">\n      <label><input type="checkbox" id="tgOv" checked> Hiện đường bố cục</label>\n    </div>\n  </div>\n  <nav class="steps wrap" aria-label="Các phần"></nav>\n</header>\n<main class="wrap"></main>\n<footer class="wrap">\n  <div class="pager"><button id="pgPrev">◀ Phần trước</button><span id="pgNow"></span><button id="pgNext" class="primary">Phần sau ▶</button></div>\n  <p id="foot"></p>\n</footer>\n<script>\nwindow.LESSONS = ' + JSON.stringify(lessons).replace(/</g, '\\x3c') + ';\n</script>\n<script>\n' + app + '</script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(ROOT, '48-bai.html'), html);
console.log('OK ' + lessons.length + ' bài, ' + Math.round(html.length / 1024) + ' KB');
