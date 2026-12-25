
# Nhận dạng thế cờ từ video: python boards.py video out.json [fps]
import sys, json, subprocess, numpy as np
src, out = sys.argv[1], sys.argv[2]
fps = float(sys.argv[3]) if len(sys.argv) > 3 else 2
Wc, Hc, R = 640, 720, 26
def calibrate():
    # Cộng dồn mặt nạ "đĩa quân" (đỏ/đen) trên ~80 khung rải đều, rồi tìm lưới 9x10 khớp nhất.
    q = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf','fps=1/15,crop=%d:%d:318:0'%(Wc,Hc),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    acc = np.zeros((Hc,Wc),np.float64); k = 0
    while True:
        buf = q.stdout.read(Wc*Hc*3)
        if len(buf) < Wc*Hc*3: break
        c = np.frombuffer(buf,np.uint8).reshape(Hc,Wc,3).astype(int)
        r,g,b = c[...,0],c[...,1],c[...,2]
        acc += ((r>150)&(g<90)&(b<90)) | ((r<70)&(g<70)&(b<70)); k += 1
    px, py = acc.sum(axis=0), acc.sum(axis=1)
    def fit(prof, n, lo, hi):
        # Tâm quân phải rơi vào chỗ nhiều điểm "đĩa quân", khe giữa hai hàng/cột quân phải rơi vào chỗ ít điểm.
        cs = np.concatenate([[0], np.cumsum(prof)]); L = len(prof)
        def mean(c, h):
            a = min(L, max(0, int(round(c-h)))); b = min(L, max(a, int(round(c+h))+1))
            return (cs[b]-cs[a])/max(1, b-a)
        best = (-1e18, 0, 0)
        for d in np.arange(64, 76.01, 0.25):
            for o in np.arange(lo, hi, 0.5):
                if o + (n-1)*d > L - 10: break
                s = sum(mean(o+i*d, 10) for i in range(n)) - 1.5*sum(mean(o+(i+0.5)*d, 2.5) for i in range(-1, n))
                if s > best[0]: best = (s, o, d)
        return best[1], best[2]
    x0, dx = fit(px, 9, 14, 90)
    y0, dy = fit(py, 10, 14, 90)
    return x0, y0, dx, dy
X0, Y0, DX, DY = calibrate()
print('grid x0=%.1f y0=%.1f dx=%.2f dy=%.2f' % (X0, Y0, DX, DY), file=sys.stderr)
INIT = {}
BACK = 'RNBAKABNR'
for x,t in enumerate(BACK): INIT[(x,0)] = 'b'+t; INIT[(x,9)] = 'r'+t
for x in (1,7): INIT[(x,2)] = 'bC'; INIT[(x,7)] = 'rC'
for x in (0,2,4,6,8): INIT[(x,3)] = 'bP'; INIT[(x,6)] = 'rP'
p = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf','fps=%g,crop=%d:%d:318:0'%(fps,Wc,Hc),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
def patches(fr):
    res = {}
    for x in range(9):
        for y in range(10):
            cx, cy = int(round(X0+x*DX)), int(round(Y0+y*DY))
            y0, y1, x0, x1 = cy-R, cy+R, cx-R, cx+R
            pt = np.zeros((2*R,2*R,3),np.uint8)
            sy0, sx0 = max(0,y0), max(0,x0)
            sub = fr[sy0:min(Hc,y1), sx0:min(Wc,x1)]
            pt[sy0-y0:sy0-y0+sub.shape[0], sx0-x0:sx0-x0+sub.shape[1]] = sub
            res[(x,y)] = pt
    return res
def side(pt):
    c = pt[R-20:R+20, R-20:R+20].astype(int)
    r,g,b = c[...,0],c[...,1],c[...,2]
    red = ((r>150)&(g<90)&(b<90)).mean()
    blk = ((r<70)&(g<70)&(b<70)).mean()
    if red > .30: return 'r'
    if blk > .30: return 'b'
    # Bộ quân nền trắng: quân Đỏ là đĩa trắng, chữ và viền đỏ.
    if red > .06 and (c.min(axis=2) > 200).mean() > .30: return 'r'
    return None
def glyph(pt):
    c = pt[R-20:R+20, R-20:R+20].astype(int)
    r,g,b = c[...,0],c[...,1],c[...,2]
    red = (r>150)&(g<90)&(b<90)
    if .06 < red.mean() <= .30 and ((r<70)&(g<70)&(b<70)).mean() <= .30: return red.astype(np.float32)
    return (c.min(axis=2) > 170).astype(np.float32)
frames = []
n = 0
tmpl = None
tacc = {}; tn = 0
raw = []
while True:
    buf = p.stdout.read(Wc*Hc*3)
    if len(buf) < Wc*Hc*3: break
    fr = np.frombuffer(buf,np.uint8).reshape(Hc,Wc,3)
    ps = patches(fr)
    occ = {k: side(v) for k,v in ps.items()}
    gl = {k: glyph(ps[k]) for k in ps if occ[k]}
    raw.append((n/fps, occ, gl))
    if all((occ[k] == (INIT[k][0] if k in INIT else None)) for k in occ):
        for k,v in INIT.items(): tacc.setdefault(v,[]).append(gl[k])
        tn += 1
    n += 1
import os, pickle
if tn:
    tmpl = {k: np.mean(v,axis=0) for k,v in tacc.items()}
    print('template from %d initial-position frames' % tn, file=sys.stderr)
TP = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tmpl.pkl')
LIB = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tmpl_lib'); os.makedirs(LIB, exist_ok=True)
if tmpl is not None:
    pickle.dump(tmpl, open(os.path.join(LIB, os.path.basename(os.path.dirname(os.path.abspath(out)))+'.pkl'),'wb'))
else:
    # Video không có thế xuất phát: thử mọi bộ mẫu đã lưu, lấy bộ khớp nhất.
    sample = [(s, gl[k]) for (t, occ, gl) in raw[::40] for k, s in occ.items() if s]
    def score(T):
        tot = 0
        for s, g in sample:
            tot += max((g*t).sum() / (np.sqrt((g*g).sum()*(t*t).sum())+1e-6) for k, t in T.items() if k[0] == s)
        return tot / max(1, len(sample))
    best = None
    for f in sorted(os.listdir(LIB)):
        T = pickle.load(open(os.path.join(LIB, f),'rb')); sc = score(T)
        if best is None or sc > best[0]: best = (sc, f, T)
    tmpl = best[2]
    print('no initial position; templates from %s (score %.2f)' % (best[1], best[0]), file=sys.stderr)

def classify(s, g):
    best, bs = None, -1
    for k,t in tmpl.items():
        if k[0] != s: continue
        sc = (g*t).sum() / (np.sqrt((g*g).sum()*(t*t).sum())+1e-6)
        if sc > bs: best, bs = k, sc
    return best, bs
def fen(t, occ, gl):
    rows = []; low = 1
    for y in range(10):
        row = ''
        for x in range(9):
            s = occ[(x,y)]
            if not s: row += '.'; continue
            k, sc = classify(s, gl[(x,y)]); low = min(low, sc)
            ch = k[1]; row += ch if s == 'r' else ch.lower()
        rows.append(row)
    return '/'.join(rows), low
seq = [(t,)+fen(t,o,g) for t,o,g in raw]
# giữ thế cờ ổn định: xuất hiện ở >=2 mẫu liên tiếp
res = []
i = 0
while i < len(seq):
    j = i
    while j+1 < len(seq) and seq[j+1][1] == seq[i][1]: j += 1
    if j > i and (not res or res[-1]['fen'] != seq[i][1]):
        res.append({'t': seq[i][0], 'end': seq[j][0], 'fen': seq[i][1], 'conf': round(float(min(s[2] for s in seq[i:j+1])),2)})
    elif j > i: res[-1]['end'] = seq[j][0]
    i = j+1
json.dump(res, open(out,'w'), ensure_ascii=False, indent=0)
print(len(seq), 'frames,', len(res), 'stable positions', file=sys.stderr)
