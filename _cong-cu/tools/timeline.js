// node timeline.js <số bài> : in lời thoại và diễn biến bàn cờ xen kẽ theo thời gian.
const fs = require('fs'), path = require('path');
const d = path.resolve(__dirname, '..', 'du-lieu', 'b' + process.argv[2]);
const pos = JSON.parse(fs.readFileSync(path.join(d, 'pos.json'), 'utf8'));
const tr = fs.readFileSync(path.join(d, 'tr.txt'), 'utf8').trim().split('\n').map(l => { const m = l.match(/^\[(\d+):(\d+)\] (.*)$/); return { t: +m[1] * 60 + +m[2], s: m[3] }; });
const grid = f => f.split('/').map(r => r.split(''));
const NAME = { K: 'Tướng', A: 'Sĩ', B: 'Tượng', N: 'Mã', R: 'Xe', C: 'Pháo', P: 'Binh' };
function describe(a, b) {
  const A = grid(a), B = grid(b), ch = [];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 9; x++) if (A[y][x] !== B[y][x]) ch.push([x, y, A[y][x], B[y][x]]);
  if (ch.length === 2) { const f = ch.find(c => c[3] === '.'), t = ch.find(c => c[3] !== '.');
    if (f && t && f[2] === t[3]) { const red = f[2] === f[2].toUpperCase(); return (red ? 'ĐỎ ' : 'ĐEN ') + NAME[f[2].toUpperCase()] + ' [' + f[0] + ',' + f[1] + ',' + t[0] + ',' + t[1] + ']' + (t[2] !== '.' ? ' ăn ' + t[2] : ''); } }
  return 'THẾ MỚI (' + ch.length + ' ô đổi)' + (ch.length <= 4 ? ' ' + ch.map(c => '(' + c[0] + ',' + c[1] + ')' + c[2] + '>' + c[3]).join(' ') : '') + '\n        fen: ' + b;
}
const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const ev = tr.map(x => ({ t: x.t, s: '  ' + x.s }));
// Bỏ thế cờ nhiễu: độ tin thấp và chỉ tồn tại dưới 1,5 giây.
const good = pos.filter(p => !(p.conf < 0.45 && p.end - p.t < 1.5));
good.forEach((p, i) => ev.push({ t: p.t + 0.01, s: '## BÀN ' + (i ? describe(good[i - 1].fen, p.fen) : 'ĐẦU\n        fen: ' + p.fen) + '  (giữ ' + Math.round(p.end - p.t) + 's, tin ' + p.conf + ')' }));
ev.sort((a, b) => a.t - b.t);
console.log(ev.map(e => '[' + mmss(e.t) + '] ' + e.s).join('\n'));
