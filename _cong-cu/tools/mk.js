// node mk.js <thư mục bài> : kiểm tra data.js rồi chép khung + tranh vào thư mục bài.
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2]), SP = path.resolve(__dirname, '..');
const window = {}; new Function('window', fs.readFileSync(path.join(dir, 'data.js'), 'utf8'))(window);
const L = window.LESSON, errs = [], warns = [];
const BACK = 'RNBAKABNR'.split('');
function initial() { const ps = []; const add = (type, side, x, y) => ps.push({ type, side, x, y });
  BACK.forEach((t, x) => add(t, 'b', x, 0)); add('C', 'b', 1, 2); add('C', 'b', 7, 2); [0, 2, 4, 6, 8].forEach(x => add('P', 'b', x, 3));
  [0, 2, 4, 6, 8].forEach(x => add('P', 'r', x, 6)); add('C', 'r', 1, 7); add('C', 'r', 7, 7); BACK.forEach((t, x) => add(t, 'r', x, 9)); return ps; }
function fromFen(fen) { const ps = []; const rows = fen.split('/'); if (rows.length !== 10) throw new Error('fen cần 10 hàng');
  rows.forEach((row, y) => { let x = 0; for (const ch of row) { if (ch === '.') x++; else if (/\d/.test(ch)) x += +ch; else { ps.push({ type: ch.toUpperCase(), side: ch === ch.toUpperCase() ? 'r' : 'b', x, y }); x++; } } if (x !== 9) throw new Error('hàng fen ' + y + ' dài ' + x); }); return ps; }
function legal(ps, m) {
  const [fx, fy, tx, ty] = m, at = (x, y) => ps.find(q => q.x === x && q.y === y), p = at(fx, fy);
  if (!p) return 'không có quân ở nguồn';
  if (tx < 0 || tx > 8 || ty < 0 || ty > 9) return 'ra ngoài bàn';
  const t = at(tx, ty); if (t && t.side === p.side) return 'ăn quân mình';
  const dx = tx - fx, dy = ty - fy, ax = Math.abs(dx), ay = Math.abs(dy), red = p.side === 'r';
  const between = () => { let n = 0; const sx = Math.sign(dx), sy = Math.sign(dy); for (let x = fx + sx, y = fy + sy; x !== tx || y !== ty; x += sx, y += sy) if (at(x, y)) n++; return n; };
  const palace = (x, y) => x >= 3 && x <= 5 && (red ? y >= 7 : y <= 2);
  switch (p.type) {
    case 'R': if (dx && dy) return 'xe đi chéo'; return between() ? 'xe bị cản' : null;
    case 'C': if (dx && dy) return 'pháo đi chéo'; { const n = between(); return t ? (n === 1 ? null : 'pháo ăn cần đúng 1 ngòi') : (n ? 'pháo bị cản' : null); }
    case 'N': if (!((ax === 1 && ay === 2) || (ax === 2 && ay === 1))) return 'mã sai nước'; return at(fx + (ax === 2 ? Math.sign(dx) : 0), fy + (ay === 2 ? Math.sign(dy) : 0)) ? 'mã bị cản chân' : null;
    case 'B': if (ax !== 2 || ay !== 2) return 'tượng sai nước'; if (red ? ty < 5 : ty > 4) return 'tượng qua hà'; return at(fx + dx / 2, fy + dy / 2) ? 'tượng bị cản mắt' : null;
    case 'A': return ax === 1 && ay === 1 && palace(tx, ty) ? null : 'sĩ sai nước';
    case 'K': return ax + ay === 1 && palace(tx, ty) ? null : 'tướng sai nước';
    case 'P': { const fwd = red ? -dy : dy, crossed = red ? fy <= 4 : fy >= 5; if (fwd === 1 && dx === 0) return null; if (crossed && dy === 0 && ax === 1) return null; return 'binh sai nước'; }
  }
}
function replay(spec, where) {
  let ps; try { ps = spec.fen ? fromFen(spec.fen) : initial(); } catch (e) { errs.push(where + ': ' + e.message); return; }
  const all = [...(spec.pre || []), ...(spec.moves || [])]; let prev = null;
  all.forEach((m, i) => {
    const e = legal(ps, m); if (e) { errs.push(where + ' nước ' + (i + 1) + ' [' + m.slice(0, 4) + ']: ' + e); return; }
    const p = ps.find(q => q.x === m[0] && q.y === m[1]);
    if (prev === p.side) warns.push(where + ' nước ' + (i + 1) + ': hai nước liền của cùng một bên');
    if (i === 0 && !spec.fen && p.side !== 'r') warns.push(where + ': Đen đi trước');
    prev = p.side;
    ps = ps.filter(q => !(q.x === m[2] && q.y === m[3])); p.x = m[2]; p.y = m[3];
  });
}
const toFen = ps => { const g = Array.from({ length: 10 }, () => Array(9).fill('.')); ps.forEach(p => { g[p.y][p.x] = p.side === 'r' ? p.type : p.type.toLowerCase(); }); return g.map(r => r.join('')).join('/'); };
let seen = null; try { seen = new Set(JSON.parse(fs.readFileSync(path.join(SP, 'du-lieu', 'b' + L.no, 'pos.json'), 'utf8')).map(p => p.fen)); } catch (e) { }
const match = [];
function compare(spec, where) {
  if (!seen) return;
  let ps; try { ps = spec.fen ? fromFen(spec.fen) : initial(); } catch (e) { return; }
  const step = m => { const p = ps.find(q => q.x === m[0] && q.y === m[1]); if (!p) return false; ps = ps.filter(q => !(q.x === m[2] && q.y === m[3])); p.x = m[2]; p.y = m[3]; return true; };
  for (const m of spec.pre || []) if (!step(m)) return;
  let hit = 0, n = 0, miss = [];
  (spec.moves || []).forEach((m, i) => { if (!step(m)) return; n++; if (seen.has(toFen(ps))) hit++; else miss.push(i + 1); });
  const endOk = seen.has(toFen(ps));
  match.push(where + ': ' + hit + '/' + n + ' thế có trong video' + (endOk ? '' : ' — THẾ CUỐI KHÔNG THẤY TRONG VIDEO') + (miss.length && miss.length <= 8 ? ' (nước không khớp: ' + miss.join(',') + ')' : ''));
}
const used = new Set();
const ovOk = (ov, where, max) => (ov || []).forEach(s => { if (!['line', 'arrow', 'poly', 'ring', 'dot', 'band', 'path'].includes(s.t)) errs.push(where + ': hình lạ ' + s.t); });
L.sections.forEach((sec, i) => {
  const w = 'phần ' + (i + 1);
  if (!sec.nav || !sec.title) errs.push(w + ': thiếu nav/title');
  if (sec.type === 'quiz') { sec.mcq.forEach((q, j) => { if (!(q.ok >= 0 && q.ok < q.a.length)) errs.push(w + ' câu ' + (j + 1) + ': ok sai'); }); return; }
  const B = sec.board; if (!B) { errs.push(w + ': thiếu board'); return; }
  (sec.body || []).forEach(b => { if (b[0] === 'art') used.add(b[1]); if (!['p', 'key', 'h', 'hint', 'src', 'list', 'art', 'artslot', 'say', 'chips', 'moves', 'dev', 'tempo', 'zone'].includes(b[0])) errs.push(w + ': khối lạ ' + b[0]); });
  const hasSlot = (sec.body || []).some(b => b[0] === 'artslot');
  const needSlot = k => { used.add(k); if (!hasSlot) errs.push(w + ': dùng tranh ' + k + ' nhưng thiếu khối artslot'); };
  if (B.type === 'line') { replay(B, w); compare(B, w); (B.stages || []).forEach(s => { ovOk(s.ov, w); if (s.art) needSlot(s.art); }); if (!(sec.body || []).some(b => b[0] === 'moves')) warns.push(w + ': không có danh sách nước'); }
  else if (B.type === 'chips') { if (B.art) needSlot(B.art); B.items.forEach((it, j) => { replay(it, w + ' mục ' + (j + 1)); compare(it, w + ' mục ' + (j + 1)); ovOk(it.ov, w); if (it.art) needSlot(it.art); }); }
  else if (B.type === 'views') { replay(B, w); compare(B, w); B.views.forEach(v => { ovOk(v.ov, w); if (v.art) needSlot(v.art); }); }
  else errs.push(w + ': loại bàn lạ ' + B.type);
});
fs.mkdirSync(path.join(dir, 'tranh'), { recursive: true });
for (const k of used) {
  const a = L.art[k]; if (!a) { errs.push('thiếu định nghĩa tranh ' + k); continue; }
  const src = path.join(SP, 'pool', path.basename(a.file));
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dir, a.file));
  else if (!fs.existsSync(path.join(dir, a.file))) { errs.push('thiếu tệp tranh ' + a.file); continue; }
  ['title', 'by', 'comp', 'chess', 'w', 'h'].forEach(f => { if (!a[f]) errs.push('tranh ' + k + ' thiếu ' + f); });
}
for (const k in L.art) if (!used.has(k)) warns.push('tranh ' + k + ' không dùng');
if (errs.length) { console.log('LỖI:\n' + errs.join('\n')); if (warns.length) console.log('CẢNH BÁO:\n' + warns.join('\n')); process.exit(1); }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
fs.writeFileSync(path.join(dir, 'index.html'), fs.readFileSync(path.join(SP, 'tpl/index.html'), 'utf8').replace(/{{NO}}/g, L.no).replace(/{{TITLE}}/g, esc(L.title)).replace(/{{LEDE}}/g, esc(L.lede || '')));
fs.copyFileSync(path.join(SP, 'tpl/app.js'), path.join(dir, 'app.js')); fs.copyFileSync(path.join(SP, 'tpl/style.css'), path.join(dir, 'style.css'));
console.log('OK bài ' + L.no + ': ' + L.sections.length + ' phần, ' + used.size + ' tranh' + (warns.length ? '\nCẢNH BÁO:\n' + warns.join('\n') : '') + (match.length ? '\nĐỐI CHIẾU VIDEO:\n' + match.join('\n') : ''));
