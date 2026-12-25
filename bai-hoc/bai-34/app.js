// Khung bài học cờ tướng: dựng trang từ window.LESSON (data.js).
(function () {
  const L = window.LESSON;
  const NS = 'http://www.w3.org/2000/svg';
  const C = 52, MG = 46, W = MG * 2 + C * 8, H = MG * 2 + C * 9;
  const px = x => MG + x * C, py = y => MG + y * C;
  const HAN = { r: { K: '帥', A: '仕', B: '相', N: '馬', R: '車', C: '炮', P: '兵' }, b: { K: '將', A: '士', B: '象', N: '馬', R: '車', C: '炮', P: '卒' } };
  const VIET = { K: 'Tg', A: 'S', B: 'T', N: 'M', R: 'X', C: 'P', P: 'B' };
  const NAME = { K: 'Tướng', A: 'Sĩ', B: 'Tượng', N: 'Mã', R: 'Xe', C: 'Pháo' };
  const $ = id => document.getElementById(id);
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const h = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
  let viet = false;
  const boards = [];

  // ---------- Luật tối thiểu: thế cờ, đi quân, ký hiệu ----------
  const BACK = ['R', 'N', 'B', 'A', 'K', 'A', 'B', 'N', 'R'];
  function initial() {
    const ps = []; let id = 0;
    const add = (type, side, x, y) => ps.push({ id: id++, type, side, x, y });
    BACK.forEach((t, x) => add(t, 'b', x, 0));
    add('C', 'b', 1, 2); add('C', 'b', 7, 2);
    [0, 2, 4, 6, 8].forEach(x => add('P', 'b', x, 3));
    [0, 2, 4, 6, 8].forEach(x => add('P', 'r', x, 6));
    add('C', 'r', 1, 7); add('C', 'r', 7, 7);
    BACK.forEach((t, x) => add(t, 'r', x, 9));
    return ps;
  }
  const INIT = initial();
  function fromFen(fen) {
    // 10 hàng từ trên (Đen) xuống, cách nhau bằng "/"; chữ hoa là Đỏ, "." hoặc số là ô trống.
    const ps = []; let id = 100;
    fen.split('/').forEach((row, y) => { let x = 0; for (const ch of row) { if (ch === '.') x++; else if (/\d/.test(ch)) x += +ch; else { ps.push({ id: id++, type: ch.toUpperCase(), side: ch === ch.toUpperCase() ? 'r' : 'b', x, y }); x++; } } });
    return ps;
  }
  function apply(ps, m) {
    const [fx, fy, tx, ty] = m;
    if (!ps.some(q => q.x === fx && q.y === fy)) throw new Error('Không có quân ở ' + fx + ',' + fy);
    return ps.filter(q => !(q.x === tx && q.y === ty)).map(q => q.x === fx && q.y === fy ? { ...q, x: tx, y: ty } : q);
  }
  function notate(ps, m) {
    const [fx, fy, tx, ty] = m;
    const p = ps.find(q => q.x === fx && q.y === fy), red = p.side === 'r';
    const file = x => red ? 9 - x : x + 1;
    const name = p.type === 'P' ? (red ? 'Binh' : 'Tốt') : NAME[p.type];
    let who = name + ' ' + file(fx);
    const twin = ps.filter(q => q !== p && q.side === p.side && q.type === p.type && q.x === fx);
    if (twin.length === 1 && p.type !== 'A' && p.type !== 'B') who = name + ((red ? p.y < twin[0].y : p.y > twin[0].y) ? ' trước' : ' sau');
    if (fy === ty) return who + ' bình ' + file(tx);
    const fwd = red ? fy - ty : ty - fy, dir = fwd > 0 ? 'tiến' : 'thoái';
    return who + ' ' + dir + ' ' + ('NAB'.includes(p.type) ? file(tx) : Math.abs(fwd));
  }
  function build(spec) {
    let ps = spec.fen ? fromFen(spec.fen) : initial();
    (spec.pre || []).forEach(m => { ps = apply(ps, m); });
    const ply0 = spec.ply != null ? spec.ply : (spec.pre || []).length;
    const states = [ps], names = [], notes = [], mv = [];
    (spec.moves || []).forEach(m => { names.push(notate(ps, m)); notes.push(m[4] || ''); mv.push(m.slice(0, 4)); ps = apply(ps, m); states.push(ps); });
    return { states, names, notes, mv, ply0, fromInit: !spec.fen };
  }
  const label = (line, i) => { const ply = line.ply0 + i; return (Math.floor(ply / 2) + 1) + (ply % 2 ? '… ' : '. ') + line.names[i]; };

  // ---------- Vẽ ----------
  function shape(parent, s, sx, sy, unit) {
    const col = s.warn ? 'var(--warn)' : 'var(--ov)';
    const base = { fill: 'none', stroke: col, 'stroke-width': unit * (s.w || 1), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .9 };
    if (s.t === 'line') el('line', { ...base, x1: sx(s.a[0]), y1: sy(s.a[1]), x2: sx(s.b[0]), y2: sy(s.b[1]), 'stroke-dasharray': unit * 2.2 + ' ' + unit * 2.2 }, parent);
    else if (s.t === 'arrow') {
      const x1 = sx(s.a[0]), y1 = sy(s.a[1]), x2 = sx(s.b[0]), y2 = sy(s.b[1]);
      const ang = Math.atan2(y2 - y1, x2 - x1), A = unit * 4.5;
      el('line', { ...base, x1, y1, x2, y2, 'stroke-width': unit * 1.4 }, parent);
      el('path', { fill: col, opacity: .9, d: 'M' + x2 + ' ' + y2 + ' L' + (x2 - A * Math.cos(ang - .45)) + ' ' + (y2 - A * Math.sin(ang - .45)) + ' L' + (x2 - A * Math.cos(ang + .45)) + ' ' + (y2 - A * Math.sin(ang + .45)) + ' Z' }, parent);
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
      t(px(2), py(4.5), '楚 河', 24, '#9b5a1a').setAttribute('font-family', '"Songti SC","STKaiti",serif');
      t(px(6), py(4.5), '漢 界', 24, '#9b5a1a').setAttribute('font-family', '"Songti SC","STKaiti",serif');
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
    const a = L.art[key];
    host.innerHTML = '';
    if (!a) return;
    const fig = h('figure', 'art' + (a.tall ? ' tall' : ''));
    const pic = h('div', 'pic', fig);
    const img = h('img', '', pic); img.src = a.file; img.alt = a.title + ' – ' + a.by; img.loading = 'lazy'; img.width = a.w; img.height = a.h;
    const svg = el('svg', { viewBox: '0 0 ' + a.w + ' ' + a.h, class: 'ov', 'aria-hidden': 'true' }, pic);
    const unit = a.w / 260, sx = v => v * a.w / 100, sy = v => v * a.h / 100;
    // Viền trắng dưới nét xanh để nét đọc được trên mọi nền tranh.
    for (const s of a.ov || []) { const halo = el('g', { style: '--ov:#fff;--warn:#fff', opacity: .75 }, svg); shape(halo, { ...s, w: 2.4 }, sx, sy, unit); }
    for (const s of a.ov || []) shape(svg, s, sx, sy, unit);
    const cap = h('figcaption', '', fig, '<span class="ttl"></span> <span class="by"></span><dl><dt>Bố cục</dt><dd></dd><dt class="c">Bàn cờ</dt><dd></dd></dl>');
    cap.querySelector('.ttl').textContent = a.title;
    cap.querySelector('.by').textContent = a.by;
    const dd = cap.querySelectorAll('dd'); dd[0].textContent = a.comp; dd[1].textContent = a.chess;
    host.appendChild(fig);
  }

  const store = { get(k) { try { return JSON.parse(localStorage.getItem('xq-b' + L.no + '-' + k)) || {}; } catch (e) { return {}; } }, set(k, v) { try { localStorage.setItem('xq-b' + L.no + '-' + k, JSON.stringify(v)); } catch (e) { } } };

  // ---------- Đầu trang ----------
  document.title = 'Bài ' + L.no + ' · ' + L.title;
  $('ttl').textContent = 'Bài ' + L.no + ' — ' + L.title;
  $('lede').textContent = L.lede || '';
  $('foot').textContent = 'Thế cờ và lời giảng lấy từ video “' + L.source + '”. Chú giải từng nước và liên hệ mỹ thuật là phần bổ sung, không có trong video. Tranh thuộc phạm vi công cộng, tải từ Wikimedia Commons.';
  const main = document.querySelector('main'), nav = document.querySelector('.steps');
  const ctrls = [];

  // ---------- Các khối chữ ----------
  function body(host, blocks, ctx) {
    for (const [kind, v, x] of blocks || []) {
      if (kind === 'p') h('p', 'say', host, v);
      else if (kind === 'key') h('p', 'say key', host, v);
      else if (kind === 'h') h('h3', '', host, v);
      else if (kind === 'hint') h('p', 'hint', host, v);
      else if (kind === 'src') h('p', 'src', host, v);
      else if (kind === 'list') { const ul = h('ul', 'frame', host); v.forEach(t => h('li', '', ul, t)); }
      else if (kind === 'art') artCard(h('div', '', host), v);
      else if (kind === 'artslot') ctx.artSlot = h('div', '', host);
      else if (kind === 'say') ctx.saySlot = h('p', 'say', host);
      else if (kind === 'chips') ctx.chipSlot = h('div', 'chips', host);
      else if (kind === 'moves') ctx.moveSlot = h('ol', 'moves', host);
      else if (kind === 'dev') ctx.devSlot = h('div', 'tempo dev', host);
      else if (kind === 'tempo') ctx.tempoSlot = h('div', 'tempo', host);
      else if (kind === 'zone') { ctx.zone = v; const q = h('div', 'quiz', host); h('p', '', q, v.q); ctx.zoneBtn = h('button', '', q, 'Bật chọn vùng'); ctx.zoneFb = h('p', 'fb', q); ctx.zoneFb.setAttribute('role', 'status'); }
    }
  }
  function setArt(ctx, key) { if (ctx.artSlot && key !== ctx.artKey) { ctx.artKey = key; artCard(ctx.artSlot, key); } }

  // Đếm quân chủ lực (xe, mã, pháo) đã rời vị trí ban đầu, chia theo cánh.
  function devCount(ps, side) {
    let l = 0, r = 0;
    for (const p of ps) {
      if (p.side !== side || !'RNC'.includes(p.type)) continue;
      const o = INIT[p.id]; if (!o || (o.x === p.x && o.y === p.y)) continue;
      // Cánh trái/phải tính theo góc nhìn của từng bên.
      const left = side === 'r' ? o.x < 4 : o.x > 4;
      if (left) l++; else r++;
    }
    return { l, r, n: l + r };
  }
  function devPaint(host, ps) {
    host.innerHTML = '<p>Quân chủ lực (xe, mã, pháo) đã xuất động:</p>';
    [['r', 'Đỏ'], ['b', 'Đen']].forEach(([s, name]) => {
      const d = devCount(ps, s);
      const row = h('div', 'row', host, '<span>' + name + '</span><span><span class="bar ' + s + '" style="display:block;width:' + Math.max(d.n / 6 * 100, 1) + '%"></span></span><span>' + d.n + '/6</span>');
      h('p', 'wing', host, 'cánh trái ' + d.l + ' · cánh phải ' + d.r);
    });
  }

  // ---------- Loại bàn cờ ----------
  function lineCtl(sec, board, ctx, ctrlHost, cap) {
    const B = sec.board, line = build(B), n = line.mv.length;
    let k = 0, timer = null, zoneOn = false;
    const mk = (txt, title, cls) => { const b = h('button', cls || '', ctrlHost, txt); if (title) b.title = title; return b; };
    const b0 = mk('⏮', 'Về đầu'), bp = mk('◀', 'Lùi'), bn = mk('▶ Nước tiếp', 'Tiến', 'primary'), be = mk('⏭', 'Tới thế cờ cuối'), ba = mk('Tự chạy');
    const btns = [];
    if (ctx.moveSlot) {
      if (line.ply0 % 2) { h('li', 'no', ctx.moveSlot, (Math.floor(line.ply0 / 2) + 1) + '.'); h('li', '', ctx.moveSlot, '<span class="gap">…</span>'); }
      line.names.forEach((nm, i) => {
        const ply = line.ply0 + i;
        if (ply % 2 === 0) h('li', 'no', ctx.moveSlot, (ply / 2 + 1) + '.');
        const b = h('button', ply % 2 ? 'b' : 'r', h('li', '', ctx.moveSlot)); b.textContent = nm; b.onclick = () => { stop(); go(i + 1); }; btns.push(b);
      });
    }
    function stage() { let s = null, art = null; for (const st of B.stages || []) if (k >= st.from) { s = st; if (st.art) art = st.art; } return s && { ov: s.ov, art }; }
    function go(v) {
      k = Math.max(0, Math.min(n, v));
      board.set(line.states[k], k ? line.mv[k - 1] : null);
      btns.forEach((b, i) => b.classList.toggle('cur', i === k - 1));
      cap.innerHTML = k ? '<b>' + label(line, k - 1) + '</b>' + (line.notes[k - 1] ? ' — ' + line.notes[k - 1] : '') : (B.startCap || 'Bấm <b>▶ Nước tiếp</b> để đi từng nước.');
      const st = stage();
      board.overlay(st ? st.ov : []);
      if (st && st.art) setArt(ctx, st.art);
      if (ctx.devSlot) devPaint(ctx.devSlot, line.states[k]);
      bn.disabled = k === n;
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; ba.textContent = 'Tự chạy'; ba.classList.remove('on'); } }
    b0.onclick = () => { stop(); go(0); }; bp.onclick = () => { stop(); go(k - 1); }; bn.onclick = () => { stop(); go(k + 1); }; be.onclick = () => { stop(); go(n); };
    ba.onclick = () => {
      if (timer) return stop();
      if (k === n) go(0);
      ba.textContent = 'Dừng'; ba.classList.add('on');
      timer = setInterval(() => { if (k >= n) stop(); else go(k + 1); }, 1500);
    };
    if (ctx.zoneBtn) ctx.zoneBtn.onclick = () => {
      zoneOn = !zoneOn;
      ctx.zoneBtn.classList.toggle('on', zoneOn); ctx.zoneBtn.textContent = zoneOn ? 'Tắt chọn vùng' : 'Bật chọn vùng';
      ctx.zoneFb.textContent = ''; ctx.zoneFb.className = 'fb';
      if (zoneOn) { stop(); go(n); }
      board.zones(zoneOn ? name => { const ok = name === ctx.zone.answer; ctx.zoneFb.className = 'fb ' + (ok ? 'ok' : 'no'); ctx.zoneFb.textContent = ok ? ctx.zone.ok : ctx.zone.no; } : null);
    };
    if (ctx.tempoSlot) {
      const names = { R: 'Xe', N: 'Mã', C: 'Pháo', P: 'Binh/Tốt', A: 'Sĩ', B: 'Tượng', K: 'Tướng' }, cnt = { r: {}, b: {} }, tot = { r: 0, b: 0 };
      line.mv.forEach((m, i) => { const p = line.states[i].find(q => q.x === m[0] && q.y === m[1]); cnt[p.side][p.type] = (cnt[p.side][p.type] || 0) + 1; tot[p.side]++; });
      [['r', 'Đỏ'], ['b', 'Đen']].forEach(([s, nm]) => {
        h('p', '', ctx.tempoSlot, nm + ' dùng ' + tot[s] + ' nước vào những quân nào:');
        Object.entries(cnt[s]).sort((a, b) => b[1] - a[1]).forEach(([t, c]) => { h('div', 'row', ctx.tempoSlot, '<span>' + names[t] + '</span><span><span class="bar ' + s + '" style="display:block;width:' + Math.min(c * 22, 100) + '%"></span></span><span>' + c + '</span>'); });
      });
    }
    go(B.at === 'end' ? n : 0);
    return { stop, key(e) { if (e.key === 'ArrowRight') { stop(); go(k + 1); } else if (e.key === 'ArrowLeft') { stop(); go(k - 1); } }, go };
  }
  function chipsCtl(sec, board, ctx, ctrlHost, cap) {
    const items = sec.board.items.map(it => ({ it, line: build(it) }));
    const host = ctx.chipSlot || h('div', 'chips', ctrlHost);
    const btns = items.map(({ it }, i) => { const b = h('button', '', host); b.textContent = it.name; b.onclick = () => pick(i); return b; });
    function pick(i) {
      const { it, line } = items[i], n = line.mv.length;
      btns.forEach((b, j) => b.classList.toggle('on', j === i));
      board.set(line.states[n], n ? line.mv[n - 1] : null);
      board.overlay(it.ov || []);
      cap.innerHTML = '<b>' + it.name + '</b>' + (n ? ' — ' + line.names.map((nm, j) => label(line, j)).join('  ') : '') + (it.cap ? ' — ' + it.cap : '');
      if (ctx.saySlot) ctx.saySlot.innerHTML = it.say || '';
      if (it.art || sec.board.art) setArt(ctx, it.art || sec.board.art);
    }
    pick(0);
    return { stop() { }, key() { }, go: pick };
  }
  function viewsCtl(sec, board, ctx, ctrlHost, cap) {
    const B = sec.board, line = build(B), ps = line.states[line.states.length - 1];
    const btns = B.views.map((v, i) => { const b = h('button', '', ctrlHost); b.textContent = v.label; b.onclick = () => pick(i); return b; });
    function pick(i) {
      const v = B.views[i];
      btns.forEach((b, j) => b.classList.toggle('primary', j === i));
      board.set(ps, null); board.overlay(v.ov || []);
      cap.innerHTML = v.cap || '';
      if (v.art) setArt(ctx, v.art);
      if (ctx.saySlot) ctx.saySlot.innerHTML = v.say || '';
    }
    if (ctx.devSlot) devPaint(ctx.devSlot, ps);
    pick(0);
    return { stop() { }, key() { }, go: pick };
  }

  function quiz(sec, cols) {
    cols.classList.add('even');
    const a = h('div', '', cols), b = h('div', '', cols);
    function checklist(cls, id, items) {
      const ul = h('ul', cls, a), st = store.get(id);
      items.forEach((txt, i) => {
        const li = h('li', '', ul); li.textContent = txt; li.tabIndex = 0; li.setAttribute('role', 'checkbox');
        const paint = () => { li.classList.toggle('on', !!st[i]); li.setAttribute('aria-checked', !!st[i]); };
        const flip = () => { st[i] = !st[i]; store.set(id, st); paint(); };
        li.onclick = flip; li.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
        paint();
      });
    }
    if (sec.openq) { h('h3', '', a, sec.openTitle || 'Câu hỏi để ngẫm'); h('p', 'hint', a, 'Tự trả lời trước khi học tiếp; bấm để đánh dấu câu bạn còn bối rối.'); checklist('openq', 'openq', sec.openq); }
    if (sec.goals) { h('h3', '', a, sec.goalTitle || 'Học xong, bạn tiến bộ khi'); checklist('goals', 'goals', sec.goals); }
    h('h3', '', b, 'Câu hỏi nhanh');
    const score = h('p', 'score'); score.setAttribute('role', 'status');
    let right = 0, done = 0;
    sec.mcq.forEach(item => {
      const box = h('div', 'q', b); h('p', '', box).textContent = item.q;
      item.a.forEach((txt, i) => {
        const bt = h('button', '', box); bt.textContent = txt;
        bt.onclick = () => {
          if (box.dataset.done) return;
          box.dataset.done = '1'; done++;
          if (i === item.ok) { bt.classList.add('right'); right++; }
          else { bt.classList.add('wrong'); box.querySelectorAll('button')[item.ok].classList.add('right'); }
          if (item.why) h('p', 'why', box, item.why);
          if (done === sec.mcq.length) score.textContent = 'Kết quả: ' + right + ' / ' + sec.mcq.length + ' câu đúng.';
        };
      });
    });
    b.appendChild(score);
    return { stop() { }, key() { } };
  }

  L.sections.forEach((sec, i) => {
    const a = h('a', '', nav, '<b>' + (i + 1) + '</b> '); a.href = '#s' + (i + 1); a.appendChild(document.createTextNode(sec.nav));
    const s = h('section', '', main); s.id = 's' + (i + 1);
    h('h2', '', s, '<span>' + (i + 1) + '</span> '+ sec.title);
    const cols = h('div', 'cols', s);
    if (sec.type === 'quiz') { ctrls.push(quiz(sec, cols)); return; }
    const bc = h('div', 'boardcol', cols), bd = h('div', 'board', bc), ctrlHost = h('div', 'ctrl', bc), cap = h('p', 'movecap', bc);
    const tc = h('div', 'textcol', cols), ctx = {};
    body(tc, sec.body, ctx);
    const board = new Board(bd), t = sec.board.type;
    ctrls.push((t === 'line' ? lineCtl : t === 'chips' ? chipsCtl : viewsCtl)(sec, board, ctx, ctrlHost, cap));
  });

  // ---------- Chung ----------
  $('tgViet').onchange = e => { viet = e.target.checked; boards.forEach(b => b.refresh()); };
  $('tgOv').onchange = e => document.body.classList.toggle('noov', !e.target.checked);
  // Mỗi lần chỉ hiện một phần; trang không cuộn, chỉ cột chữ cuộn bên trong.
  const links = [...nav.querySelectorAll('a')], secs = [...main.querySelectorAll('section')];
  let cur = 0;
  function show(i, quiet) {
    ctrls[cur].stop();
    cur = Math.max(0, Math.min(secs.length - 1, i));
    secs.forEach((s, j) => s.classList.toggle('active', j === cur));
    links.forEach((a, j) => { a.classList.toggle('on', j === cur); if (j === cur) { a.setAttribute('aria-current', 'step'); if (a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } else a.removeAttribute('aria-current'); });
    secs[cur].querySelectorAll('.textcol, .cols.even > div').forEach(c => c.scrollTop = 0);
    main.scrollTop = 0;
    $('pgPrev').disabled = cur === 0; $('pgNext').disabled = cur === secs.length - 1;
    $('pgNow').textContent = 'Phần ' + (cur + 1) + ' / ' + secs.length;
    if (!quiet) try { history.replaceState(null, '', '#' + secs[cur].id); } catch (e) { }
  }
  links.forEach((a, j) => a.addEventListener('click', e => { e.preventDefault(); show(j); }));
  $('pgPrev').onclick = () => show(cur - 1); $('pgNext').onclick = () => show(cur + 1);
  show(Math.max(0, secs.findIndex(s => '#' + s.id === location.hash)), true);
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,[tabindex]')) return;
    if (e.key === 'PageDown') { e.preventDefault(); return show(cur + 1); }
    if (e.key === 'PageUp') { e.preventDefault(); return show(cur - 1); }
    ctrls[cur].key(e);
  });
  window.__xq = { show, ctrls, build, notate, initial, fromFen };
})();
