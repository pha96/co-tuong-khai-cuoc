(function () {
  const { initial, play, MAIN, FIRST, SYSTEMS, ART } = window.XQ;
  const NS = 'http://www.w3.org/2000/svg';
  const C = 52, MG = 46, W = MG * 2 + C * 8, H = MG * 2 + C * 9;
  const px = x => MG + x * C, py = y => MG + y * C;
  const HAN = { r: { K: '帥', A: '仕', B: '相', N: '馬', R: '車', C: '炮', P: '兵' }, b: { K: '將', A: '士', B: '象', N: '馬', R: '車', C: '炮', P: '卒' } };
  const VIET = { K: 'Tg', A: 'S', B: 'T', N: 'M', R: 'X', C: 'P', P: 'B' };
  const $ = id => document.getElementById(id);
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  let viet = false;
  const boards = [];

  function shape(parent, s, sx, sy, unit) {
    // Vẽ một nét bố cục; sx/sy đổi toạ độ logic sang điểm ảnh.
    const col = s.warn ? 'var(--warn)' : 'var(--ov)';
    const base = { fill: 'none', stroke: col, 'stroke-width': unit * (s.w || 1), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .9 };
    if (s.t === 'line') el('line', { ...base, x1: sx(s.a[0]), y1: sy(s.a[1]), x2: sx(s.b[0]), y2: sy(s.b[1]), 'stroke-dasharray': unit * 2.2 + ' ' + unit * 2.2 }, parent);
    else if (s.t === 'arrow') {
      const x1 = sx(s.a[0]), y1 = sy(s.a[1]), x2 = sx(s.b[0]), y2 = sy(s.b[1]);
      const ang = Math.atan2(y2 - y1, x2 - x1), L = unit * 4.5;
      el('line', { ...base, x1, y1, x2, y2, 'stroke-width': unit * 1.4 }, parent);
      el('path', { fill: col, opacity: .9, d: 'M' + x2 + ' ' + y2 + ' L' + (x2 - L * Math.cos(ang - .45)) + ' ' + (y2 - L * Math.sin(ang - .45)) + ' L' + (x2 - L * Math.cos(ang + .45)) + ' ' + (y2 - L * Math.sin(ang + .45)) + ' Z' }, parent);
    }
    else if (s.t === 'poly') el('polygon', { ...base, fill: s.warn ? 'rgba(216,67,21,.10)' : 'rgba(21,101,192,.10)', points: s.pts.map(p => sx(p[0]) + ',' + sy(p[1])).join(' ') }, parent);
    else if (s.t === 'ring') el('circle', { ...base, 'stroke-width': unit * 1.3, cx: sx(s.at[0]), cy: sy(s.at[1]), r: s.rpx || sx(s.r) - sx(0) }, parent);
    else if (s.t === 'dot') el('circle', { fill: col, opacity: .85, cx: sx(s.at[0]), cy: sy(s.at[1]), r: unit * 2.2 }, parent);
    else if (s.t === 'band') el('rect', { fill: s.warn ? 'rgba(216,67,21,.16)' : 'rgba(21,101,192,.14)', x: px(s.x0) - C / 2, y: py(s.y0 == null ? 0 : s.y0) - C / 2, width: (s.x1 - s.x0 + 1) * C, height: ((s.y1 == null ? 9 : s.y1) - (s.y0 == null ? 0 : s.y0) + 1) * C, rx: 8 }, parent);
    else if (s.t === 'path') {
      const d = s.d.replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, (m, a, b) => sx(+a) + ' ' + sy(+b));
      el('path', { ...base, 'stroke-width': unit * 1.4, d }, parent);
    }
  }

  class Board {
    constructor(host) {
      this.host = host; this.nodes = new Map();
      const svg = this.svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img' }, host);
      el('rect', { x: 0, y: 0, width: W, height: H, fill: '#e9c98f' }, svg);
      el('rect', { x: MG - 6, y: MG - 6, width: C * 8 + 12, height: C * 9 + 12, fill: 'none', stroke: '#5b3b12', 'stroke-width': 3 }, svg);
      const g = el('g', { stroke: '#5b3b12', 'stroke-width': 1.3 }, svg);
      for (let y = 0; y < 10; y++) el('line', { x1: px(0), y1: py(y), x2: px(8), y2: py(y) }, g);
      for (let x = 0; x < 9; x++) {
        if (x === 0 || x === 8) el('line', { x1: px(x), y1: py(0), x2: px(x), y2: py(9) }, g);
        else { el('line', { x1: px(x), y1: py(0), x2: px(x), y2: py(4) }, g); el('line', { x1: px(x), y1: py(5), x2: px(x), y2: py(9) }, g); }
      }
      [[3, 0, 5, 2], [5, 0, 3, 2], [3, 7, 5, 9], [5, 7, 3, 9]].forEach(([a, b, c, d]) => el('line', { x1: px(a), y1: py(b), x2: px(c), y2: py(d) }, g));
      const t = (x, y, s, size, fill) => { const e = el('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': size, fill, 'font-family': 'system-ui,sans-serif' }, svg); e.textContent = s; return e; };
      const rv = t(px(2), py(4.5), '楚 河', 24, '#9b5a1a'); rv.setAttribute('font-family', '"Songti SC","STKaiti",serif');
      const rv2 = t(px(6), py(4.5), '漢 界', 24, '#9b5a1a'); rv2.setAttribute('font-family', '"Songti SC","STKaiti",serif');
      for (let x = 0; x < 9; x++) { t(px(x), 10, String(x + 1), 12, '#5b3b12'); t(px(x), H - 9, String(9 - x), 12, '#b3261e'); }
      this.under = el('g', { class: 'ov' }, svg);
      this.marks = el('g', {}, svg);
      this.pieces = el('g', {}, svg);
      this.over = el('g', { class: 'ov' }, svg);
      this.zonesG = el('g', {}, svg);
      boards.push(this);
    }
    set(ps, last) {
      this.ps = ps; this.last = last;
      const seen = new Set();
      for (const p of ps) {
        seen.add(p.id);
        let n = this.nodes.get(p.id);
        if (!n) {
          n = el('g', { class: 'pc' }, this.pieces);
          el('circle', { r: 23, fill: p.side === 'r' ? '#b3261e' : '#1d1b19', stroke: p.side === 'r' ? '#6e120d' : '#000', 'stroke-width': 2 }, n);
          el('circle', { r: 19, fill: 'none', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 1 }, n);
          n.txt = el('text', {}, n);
          this.nodes.set(p.id, n);
        }
        n.txt.textContent = viet ? VIET[p.type] : HAN[p.side][p.type];
        n.style.transform = 'translate(' + px(p.x) + 'px,' + py(p.y) + 'px)';
      }
      for (const [id, n] of this.nodes) if (!seen.has(id)) { n.remove(); this.nodes.delete(id); }
      this.marks.textContent = '';
      if (last) {
        const [fx, fy, tx, ty] = last;
        el('rect', { x: px(fx) - 24, y: py(fy) - 24, width: 48, height: 48, fill: 'none', stroke: '#c9700a', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, this.marks);
        el('rect', { x: px(tx) - 26, y: py(ty) - 26, width: 52, height: 52, fill: 'rgba(201,112,10,.25)', stroke: '#c9700a', 'stroke-width': 2 }, this.marks);
      }
      this.host.classList.toggle('viet', viet);
      this.svg.setAttribute('aria-label', 'Bàn cờ tướng, ' + ps.length + ' quân');
    }
    refresh() { if (this.ps) this.set(this.ps, this.last); }
    overlay(shapes) {
      this.under.textContent = ''; this.over.textContent = '';
      for (const s of shapes || []) shape(s.t === 'band' || s.t === 'poly' ? this.under : this.over, s, px, py, 2.6);
    }
    zones(cb) {
      this.zonesG.textContent = '';
      if (!cb) return;
      [['trái', 0, 2], ['giữa', 3, 5], ['phải', 6, 8]].forEach(([name, a, b]) => {
        const r = el('rect', { class: 'zone', x: px(a) - C / 2, y: py(0) - C / 2, width: (b - a + 1) * C, height: C * 10, tabindex: 0, role: 'button', 'aria-label': 'Vùng ' + name }, this.zonesG);
        r.addEventListener('click', () => cb(name));
        r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cb(name); } });
      });
    }
  }

  function artCard(host, key) {
    const a = ART[key];
    host.innerHTML = '';
    const fig = document.createElement('figure'); fig.className = 'art' + (a.tall ? ' tall' : '');
    const pic = document.createElement('div'); pic.className = 'pic';
    const img = document.createElement('img'); img.src = a.file; img.alt = a.title + ' – ' + a.by; img.loading = 'lazy'; img.width = a.w; img.height = a.h;
    pic.appendChild(img);
    const svg = el('svg', { viewBox: '0 0 ' + a.w + ' ' + a.h, class: 'ov', 'aria-hidden': 'true' }, pic);
    const unit = a.w / 260;
    // Viền trắng dưới nét xanh để nét đọc được trên mọi nền tranh.
    for (const s of a.ov) { const halo = el('g', { style: '--ov:#fff;--warn:#fff', opacity: .75 }, svg); shape(halo, { ...s, w: 2.4 }, v => v * a.w / 100, v => v * a.h / 100, unit); }
    for (const s of a.ov) shape(svg, s, v => v * a.w / 100, v => v * a.h / 100, unit);
    fig.appendChild(pic);
    const cap = document.createElement('figcaption');
    cap.innerHTML = '<span class="ttl"></span> <span class="by"></span><dl><dt>Bố cục</dt><dd></dd><dt class="c">Bàn cờ</dt><dd></dd></dl>';
    cap.querySelector('.ttl').textContent = a.title;
    cap.querySelector('.by').textContent = a.by;
    const dd = cap.querySelectorAll('dd'); dd[0].textContent = a.comp; dd[1].textContent = a.chess;
    fig.appendChild(cap); host.appendChild(fig);
  }

  // ---------- Phần 1: nước đầu tiên ----------
  const b1 = new Board($('b1'));
  function pickFirst(i) {
    const f = FIRST[i];
    b1.set(initial(), null);
    document.querySelectorAll('#firstChips button').forEach((b, j) => b.classList.toggle('on', j === i));
    setTimeout(() => b1.set(play(f.moves), f.moves[0].m), 60);
    $('b1cap').innerHTML = '<b>' + f.name + '</b> — ' + f.moves[0].n;
    $('firstSay').textContent = f.say;
    artCard($('art1'), f.art || 'bruegel_games');
    b1.overlay(f.key === 'tiennhan' ? [{ t: 'arrow', a: [2, 5], b: [2, 3.6] }, { t: 'ring', at: [2, 5], rpx: 30 }] : f.key === 'trungphao' ? [{ t: 'arrow', a: [4, 7], b: [4, 3.6] }] : []);
  }
  FIRST.forEach((f, i) => { const b = document.createElement('button'); b.textContent = f.name; b.onclick = () => pickFirst(i); $('firstChips').appendChild(b); });
  pickFirst(0);

  // ---------- Phần 2: thế chính ----------
  const b2 = new Board($('b2'));
  let k = 0, timer = null, zoneOn = false;
  const list = $('moveList');
  MAIN.forEach((mv, i) => {
    if (i % 2 === 0) { const no = document.createElement('li'); no.className = 'no'; no.textContent = (i / 2 + 1) + '.'; list.appendChild(no); }
    const li = document.createElement('li'); const b = document.createElement('button'); b.textContent = mv.n; b.className = i % 2 ? 'b' : 'r'; b.onclick = () => { stopAuto(); go(i + 1); };
    li.appendChild(b); list.appendChild(li);
  });
  const OV2 = {
    last_supper: [[0, 9], [8, 9], [1, 7], [6, 7]].map(a => ({ t: 'line', a, b: [4, 3] })).concat([{ t: 'ring', at: [4, 3], rpx: 30 }]),
    delaware: [{ t: 'band', x0: 0, x1: 8, y0: 4, y1: 5 }, { t: 'arrow', a: [7.45, 9], b: [7.45, 3.2] }],
    liberty: [{ t: 'poly', pts: [[1, 7], [4, 4], [6, 7]] }, { t: 'arrow', a: [4.5, 6], b: [4.5, 4.1] }],
  };
  let art2 = null;
  function go(n) {
    k = Math.max(0, Math.min(MAIN.length, n));
    b2.set(play(MAIN, k), k ? MAIN[k - 1].m : null);
    list.querySelectorAll('button').forEach((b, i) => b.classList.toggle('cur', i === k - 1));
    $('b2cap').innerHTML = k ? '<b>' + Math.ceil(k / 2) + (k % 2 ? '. ' : '… ') + MAIN[k - 1].n + '</b> — ' + MAIN[k - 1].note : 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi từng nước tới thế cờ trong video.';
    const key = k >= 13 ? 'liberty' : k >= 9 ? 'delaware' : 'last_supper';
    if (key !== art2) { art2 = key; artCard($('art2'), key); }
    b2.overlay(k === 0 ? [] : OV2[key]);
    $('mNext').disabled = k === MAIN.length;
  }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; $('mAuto').textContent = 'Tự chạy'; $('mAuto').classList.remove('on'); } }
  $('m0').onclick = () => { stopAuto(); go(0); };
  $('mPrev').onclick = () => { stopAuto(); go(k - 1); };
  $('mNext').onclick = () => { stopAuto(); go(k + 1); };
  $('mEnd').onclick = () => { stopAuto(); go(MAIN.length); };
  $('mAuto').onclick = () => {
    if (timer) return stopAuto();
    if (k === MAIN.length) go(0);
    $('mAuto').textContent = 'Dừng'; $('mAuto').classList.add('on');
    timer = setInterval(() => { if (k >= MAIN.length) stopAuto(); else go(k + 1); }, 1500);
  };
  $('zoneGo').onclick = () => {
    zoneOn = !zoneOn;
    $('zoneGo').classList.toggle('on', zoneOn);
    $('zoneGo').textContent = zoneOn ? 'Tắt chọn vùng' : 'Bật chọn vùng';
    const fb = $('zoneFb'); fb.textContent = ''; fb.className = 'fb';
    if (zoneOn) { stopAuto(); go(MAIN.length); }
    b2.zones(zoneOn ? name => {
      if (name === 'giữa') { fb.className = 'fb ok'; fb.textContent = 'Đúng. Pháo đầu, binh 5 đã qua hà, xe ở lộ 4: Đỏ quyết chiến ở trung lộ.'; }
      else { fb.className = 'fb no'; fb.textContent = 'Chưa đúng. Hãy nhìn pháo ở lộ 5 và hướng tiến của binh 5 rồi thử lại.'; }
    } : null);
  };
  go(0);

  // ---------- Phần 3: binh lực ----------
  const b3 = new Board($('b3'));
  const FINAL = () => play(MAIN);
  function force(mode) {
    b3.set(FINAL(), null);
    $('fCenter').classList.toggle('primary', mode === 'c'); $('fEdge').classList.toggle('primary', mode === 'e');
    if (mode === 'c') {
      b3.overlay([{ t: 'band', x0: 3, x1: 5 }, ...[[4, 7], [4, 4], [5, 3], [6, 7]].map(at => ({ t: 'ring', at, rpx: 29 })), { t: 'arrow', a: [4.5, 6.6], b: [4.5, 4.6] }]);
      $('b3cap').innerHTML = '<b>Trung lộ:</b> pháo đầu, binh 5 qua hà, xe lộ 4, mã 3 yểm trợ — bốn quân Đỏ cùng nhắm một điểm. Đúng chỗ, binh lực ưu thế.';
    } else {
      b3.overlay([{ t: 'band', x0: 0, x1: 0, warn: true }, { t: 'band', x0: 8, x1: 8, warn: true }, ...[[0, 6], [8, 6]].map(at => ({ t: 'ring', at, rpx: 29, warn: true }))]);
      $('b3cap').innerHTML = '<b>Biên lộ:</b> mỗi bên chỉ có một binh biên. Dồn nước đi vào đây là xa mâu thuẫn chính của thế cờ.';
    }
  }
  $('fCenter').onclick = () => force('c'); $('fEdge').onclick = () => force('e');
  force('c');
  artCard($('art3a'), 'icarus'); artCard($('art3b'), 'wave');
  (function tempo() {
    const names = { R: 'Xe', N: 'Mã', C: 'Pháo', P: 'Binh/Tốt', A: 'Sĩ', B: 'Tượng', K: 'Tướng' };
    const cnt = { r: {}, b: {} };
    MAIN.forEach((mv, i) => { const p = play(MAIN, i).find(q => q.x === mv.m[0] && q.y === mv.m[1]); cnt[p.side][p.type] = (cnt[p.side][p.type] || 0) + 1; });
    const host = $('tempo');
    const mk = (side, label) => {
      const p = document.createElement('p'); p.textContent = label; host.appendChild(p);
      Object.entries(cnt[side]).sort((a, b) => b[1] - a[1]).forEach(([t, n]) => {
        const row = document.createElement('div'); row.className = 'row';
        row.innerHTML = '<span></span><span><span class="bar ' + side + '" style="display:block;width:' + n * 22 + '%"></span></span><span>' + n + '</span>';
        row.firstChild.textContent = names[t]; host.appendChild(row);
      });
    };
    mk('r', 'Đỏ dùng 9 nước vào những quân nào (thế chính):');
    mk('b', 'Đen dùng 8 nước:');
  })();

  // ---------- Phần 4: hệ thống khai cuộc ----------
  const b4 = new Board($('b4'));
  function pickSys(i) {
    const s = SYSTEMS[i];
    b4.set(play(s.moves), s.moves[s.moves.length - 1].m);
    document.querySelectorAll('#sysChips button').forEach((b, j) => b.classList.toggle('on', j === i));
    const txt = s.moves.map((m, j) => (j % 2 === 0 ? (j / 2 + 1) + '. ' : '') + m.n).join('  ');
    $('b4cap').innerHTML = '<b>' + s.name + '</b> — ' + txt;
  }
  SYSTEMS.forEach((s, i) => { const b = document.createElement('button'); b.textContent = s.name; b.onclick = () => pickSys(i); $('sysChips').appendChild(b); });
  pickSys(0);
  artCard($('art4'), 'fankuan');

  // ---------- Phần 5: tự kiểm ----------
  const store = { get(k) { try { return JSON.parse(localStorage.getItem('xq-b1-' + k)) || {}; } catch (e) { return {}; } }, set(k, v) { try { localStorage.setItem('xq-b1-' + k, JSON.stringify(v)); } catch (e) { } } };
  function checklist(id, items) {
    const st = store.get(id);
    items.forEach((txt, i) => {
      const li = document.createElement('li'); li.textContent = txt; li.tabIndex = 0; li.setAttribute('role', 'checkbox');
      const paint = () => { li.classList.toggle('on', !!st[i]); li.setAttribute('aria-checked', !!st[i]); };
      const flip = () => { st[i] = !st[i]; store.set(id, st); paint(); };
      li.onclick = flip; li.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
      paint(); $(id).appendChild(li);
    });
  }
  checklist('openq', [
    'Cấp tiến trung binh cương mãnh như vậy, có thực sự phù hợp với các nguyên tắc khai cuộc không?',
    'Những khai cuộc nào phù hợp nhất với nguyên tắc khai cuộc?',
    'Tiên nhân chỉ lộ là loại hình khai cuộc như thế nào? Muốn nắm vững cần nắm những yếu tố nào?',
    'Vì sao mấy năm gần đây ở giải chuyên nghiệp, cờ tản thủ như phi tượng, khởi mã ngày càng nhiều?',
    'Đối phương đi một khai cuộc ít người chơi mà bạn chưa nghiên cứu, bạn làm thế nào?',
    'Xuất xe rất quan trọng, vậy vì sao vẫn có những khai cuộc xuất xe rất chậm mà nhiều kỳ thủ vẫn chơi?',
  ]);
  checklist('goals', [
    'Nhìn một khai cuộc, biết nơi quyết chiến trong tương lai ở đâu và cần điều binh theo nhịp độ nào.',
    'Hiểu đặc tính của từng loại hình khai cuộc và điều chỉnh chiến thuật tương ứng.',
    'Biết xe nên ra đâu, mã nhảy thế nào, pháo phát huy ra sao, binh tốt khi nào nên tiến, khi nào bổ sĩ tượng là hợp nhất.',
  ]);
  const MCQ = [
    { q: 'Theo bài giảng, khai cuộc dùng để làm gì?', a: ['Thuộc càng nhiều biến càng tốt', 'Xác định chiến lược: chọn nơi quyết chiến', 'Ăn quân càng sớm càng tốt'], ok: 1 },
    { q: 'Ý đồ chiến lược của cấp tiến trung binh là gì?', a: ['Quyết chiến ở trung lộ', 'Đổi xe để vào tàn cuộc', 'Đột kích biên lộ'], ok: 0 },
    { q: 'Vì sao không nên cố nhớ hết các biến?', a: ['Vì biến hoá khai cuộc không quan trọng', 'Vì sách vở ghi sai nhiều', 'Vì riêng Trung pháo đối Bình phong mã đã hàng chục đến hàng trăm biến; cần một khung tư duy thay thế'], ok: 2 },
    { q: '“Lấy nhanh đánh chậm” cần tiền đề gì?', a: ['Chọn đúng chiến trường, tức là hiểu kỳ lý', 'Đi tiên', 'Xuất xe trước nước thứ ba'], ok: 0 },
    { q: 'Luôn đột kích ở biên lộ, bỏ qua mâu thuẫn chính, thì đột kích càng nhanh…', a: ['càng dễ thắng', 'càng thua nhanh', 'càng dễ hoà'], ok: 1 },
  ];
  let right = 0, done = 0;
  MCQ.forEach(item => {
    const box = document.createElement('div'); box.className = 'q';
    const p = document.createElement('p'); p.textContent = item.q; box.appendChild(p);
    item.a.forEach((txt, i) => {
      const b = document.createElement('button'); b.textContent = txt;
      b.onclick = () => {
        if (box.dataset.done) return;
        box.dataset.done = '1'; done++;
        if (i === item.ok) { b.classList.add('right'); right++; }
        else { b.classList.add('wrong'); box.querySelectorAll('button')[item.ok].classList.add('right'); }
        if (done === MCQ.length) $('score').textContent = 'Kết quả: ' + right + ' / ' + MCQ.length + ' câu đúng.';
      };
      box.appendChild(b);
    });
    $('mcq').appendChild(box);
  });

  // ---------- Chung ----------
  $('tgViet').onchange = e => { viet = e.target.checked; boards.forEach(b => b.refresh()); };
  $('tgOv').onchange = e => document.body.classList.toggle('noov', !e.target.checked);
  // Mỗi lần chỉ hiện một phần; trang không cuộn, chỉ cột chữ cuộn bên trong.
  const links = [...document.querySelectorAll('.steps a')];
  const secs = [...document.querySelectorAll('main section')];
  let cur = 0;
  function show(i, quiet) {
    cur = Math.max(0, Math.min(secs.length - 1, i));
    secs.forEach((s, j) => s.classList.toggle('active', j === cur));
    links.forEach((a, j) => { a.classList.toggle('on', j === cur); if (j === cur) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
    secs[cur].querySelectorAll('.textcol, .cols.even > div').forEach(c => c.scrollTop = 0);
    document.querySelector('main').scrollTop = 0;
    $('pgPrev').disabled = cur === 0; $('pgNext').disabled = cur === secs.length - 1;
    $('pgNow').textContent = 'Phần ' + (cur + 1) + ' / ' + secs.length;
    if (cur !== 1) stopAuto();
    if (!quiet) try { history.replaceState(null, '', '#' + secs[cur].id); } catch (e) { }
  }
  links.forEach((a, j) => a.addEventListener('click', e => { e.preventDefault(); show(j); }));
  $('pgPrev').onclick = () => show(cur - 1); $('pgNext').onclick = () => show(cur + 1);
  show(Math.max(0, secs.findIndex(s => '#' + s.id === location.hash)), true);
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,[tabindex]')) return;
    if (e.key === 'PageDown') { e.preventDefault(); return show(cur + 1); }
    if (e.key === 'PageUp') { e.preventDefault(); return show(cur - 1); }
    if (cur !== 1) return;
    if (e.key === 'ArrowRight') { stopAuto(); go(k + 1); } else if (e.key === 'ArrowLeft') { stopAuto(); go(k - 1); }
  });
  window.__xq = { go, pickFirst, pickSys, force, show };
})();
