"""Builds the footballer from MakeHuman CC0 assets.  python3 mesh.py <dl dir> <out dir>"""
import sys, json, os
import numpy as np
from scipy.spatial import cKDTree
DL, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
rd = lambda f: open(os.path.join(DL, f)).read().split('\n')

def obj(path):
    V, T, F, G, g = [], [], [], [], ''
    for l in rd(path):
        s = l.split()
        if not s: continue
        if s[0] == 'v': V.append([float(x) for x in s[1:4]])
        elif s[0] == 'vt': T.append([float(x) for x in s[1:3]])
        elif s[0] == 'g': g = s[1]
        elif s[0] == 'f':
            c = [x.split('/') for x in s[1:]]
            F.append(([int(x[0])-1 for x in c], [int(x[1])-1 if len(x) > 1 and x[1] else 0 for x in c])); G.append(g)
    return np.array(V), np.array(T), F, G

base, BT, BF, BG = obj('body/base.obj')
def target(n):
    d = np.zeros_like(base)
    for l in rd('body/%s.target' % n):
        s = l.split()
        if len(s) == 4 and s[0][0] != '#': d[int(s[0])] = [float(x) for x in s[1:]]
    return d
eth = {k: target(k+'-male-young') for k in ('caucasian', 'african', 'asian')}
U = 'universal-male-young-'
shape = (0.46*target(U+'maxmuscle-minweight') + 0.34*target(U+'maxmuscle-averageweight')
         + 0.20*target(U+'averagemuscle-minweight'))
faces = [ {'caucasian': 1.0}, {'african': 1.0}, {'caucasian': .45, 'african': .1, 'asian': .45}, {'caucasian': .5, 'african': .5} ]
def human(mix): return base + shape + sum(w*eth[k] for k, w in mix.items())

# --- skeleton -------------------------------------------------------------
BONES = ['hips','spine','chest','neck','head'] + [b+s for s in 'LR' for b in ('clav','arm','fore','hand','thigh','shin','foot','toe')]
PARENT = {'spine':'hips','chest':'spine','neck':'chest','head':'neck'}
for s in 'LR': PARENT.update({'clav'+s:'chest','arm'+s:'clav'+s,'fore'+s:'arm'+s,'hand'+s:'fore'+s,'thigh'+s:'hips','shin'+s:'thigh'+s,'foot'+s:'shin'+s,'toe'+s:'foot'+s})
SRC = {'hips':'root','spine':'spine04','chest':'spine02','neck':'neck01','head':'head','clav':'clavicle','arm':'upperarm01','fore':'lowerarm01','hand':'wrist','thigh':'upperleg01','shin':'lowerleg01','foot':'foot','toe':'toe2-1'}
sk = json.loads('\n'.join(rd('body/default.mhskel')))
wt = json.loads('\n'.join(rd('body/default_weights.mhw')))['weights']
def owner(b):
    s = b[-1] if b[-2:] in ('.L', '.R') else ''
    n = b[:-2] if s else b
    if n.startswith(('root','pelvis')): return 'hips'
    if n in ('spine05','spine04'): return 'spine'
    if n.startswith(('spine','breast')): return 'chest'
    if n in ('neck01','neck02'): return 'neck'
    for a, c in (('clavicle','clav'),('shoulder','clav'),('upperarm','arm'),('lowerarm','fore'),('wrist','hand'),('finger','hand'),('metacarpal','hand'),('upperleg','thigh'),('lowerleg','shin'),('foot','foot'),('toe','toe')):
        if n.startswith(a): return c+s
    return 'head'
W = np.zeros((len(base), len(BONES)))
for b, l in wt.items():
    a = np.array(l); W[a[:,0].astype(int), BONES.index(owner(b))] += a[:,1]
W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
def joint(V, b, end='head'): return V[sk['joints'][sk['bones'][b][end]]].mean(0)
def rotation(axis, a):
    x, y, z = axis/np.linalg.norm(axis); c, s = np.cos(a), np.sin(a); C = 1-c
    return np.array([[c+x*x*C, x*y*C-z*s, x*z*C+y*s],[y*x*C+z*s, c+y*y*C, y*z*C-x*s],[z*x*C-y*s, z*y*C+x*s, c+z*z*C]])

# Relax the fingers before their joints collapse into one hand bone.
def relax(V):
    V = V.copy()
    for s in 'LR':
        k1 = joint(V, 'finger2-1.'+s); k2 = joint(V, 'finger5-1.'+s)
        axis = k2-k1
        wrist, tip = joint(V, 'wrist.'+s), joint(V, 'finger3-3.'+s, 'tail')
        thumb = joint(V, 'finger1-3.'+s, 'tail')
        n = np.cross(tip-wrist, axis); sign = np.sign(np.dot(n, thumb-wrist)) or 1
        # The palm faces the thumb side: choose the turn that closes the hand.
        for f in range(1, 6):
            for j in range(3, 0, -1):
                name = 'finger%d-%d.%s' % (f, j, s)
                p = joint(V, name)
                ang = (0.46 + 0.035*f)*(.8 if j == 3 else 1) if f > 1 else 0.12
                R = rotation(axis, CURL*ang*(1 if s == 'L' else -1))
                w = np.zeros(len(V))
                for q in range(j, 4):
                    a = np.array(wt['finger%d-%d.%s' % (f, q, s)]); w[a[:,0].astype(int)] += a[:,1]
                w = np.clip(w, 0, 1)[:, None]
                V = V*(1-w) + ((V-p) @ R.T + p)*w
        # Fold the thumb over the side of the bent forefinger, no hitch-hiking.
        for j, k in ((1, .78), (3, .5)):
            p, end = joint(V, 'finger1-%d.%s' % (j, s)), joint(V, 'finger1-3.'+s, 'tail')
            goal = joint(V, 'finger2-2.'+s)*.6 + joint(V, 'finger2-3.'+s)*.4
            a, b = (end-p)/np.linalg.norm(end-p), (goal-p)/np.linalg.norm(goal-p)
            R = rotation(np.cross(a, b), k*np.arccos(np.clip(a @ b, -1, 1)))
            w = np.zeros(len(V))
            for q in range(j, 4):
                c = np.array(wt['finger1-%d.%s' % (q, s)]); w[c[:,0].astype(int)] += c[:,1]
            w = np.clip(w, 0, 1)[:, None]
            V = V*(1-w) + ((V-p) @ R.T + p)*w
    return V
CURL = 1.9  # hands half closed, as when running

HEADS = []
for m in faces: HEADS.append(relax(human(m)))
V0 = HEADS[0]
# Everybody shares the first skeleton: blend head shapes in only above the collar.
headw = np.clip(W[:, BONES.index('head')] + 0.6*W[:, BONES.index('neck')], 0, 1)[:, None]
jc = joint(V0, 'neck02')
for i in range(1, len(HEADS)):
    d = joint(HEADS[i], 'neck02') - jc
    HEADS[i] = V0*(1-headw) + (HEADS[i]-d)*headw
body = [i for i, g in enumerate(BG) if g == 'body']
used = np.unique([v for i in body for v in BF[i][0]])
lo, hi = V0[used,1].min(), V0[used,1].max()
S = 1.80/(hi-lo)
fit = lambda V: (V-[0, lo, 0])*S
J = {b: fit(joint(V0, SRC[b[:-1]] + '.' + b[-1] if b[-1] in 'LR' else SRC[b])) for b in BONES}
TIP = {s: fit(joint(V0, 'toe2-3.'+s, 'tail')) for s in 'LR'}
HAND = {s: fit(joint(V0, 'finger3-1.'+s)) for s in 'LR'}
HEADS = [fit(h) for h in HEADS]; V0 = HEADS[0]

# --- mesh helpers -----------------------------------------------------------
class Mesh:
    def __init__(m, V, W, F, UV, part): m.V, m.W, m.F, m.UV, m.part = V, W, F, UV, part  # F: list of [(v, uv)...]
def clothing(folder, name, V, file=None):
    CV, CT, CF, _ = obj('assets/%s/%s.obj' % (folder, name))
    sc, rows, on = np.ones(3), [], False
    for l in rd('assets/%s/%s.mhclo' % (folder, file or name)):
        s = l.split()
        if not s: 
            continue
        if s[0] in ('x_scale','y_scale','z_scale'):
            i = 'xyz'.index(s[0][0]); sc[i] = abs(V[int(s[1]), i]-V[int(s[2]), i])/float(s[3])
        elif s[0] == 'verts': on = True
        elif on:
            try: n = [float(x) for x in s]
            except ValueError: continue  # material lines may follow "verts"
            rows.append(n if len(n) == 9 else [n[0]]*3+[1,0,0,0,0,0])
    r = np.array(rows[:len(CV)]); ix = r[:, :3].astype(int); w = r[:, 3:6]
    P = sum(V[ix[:,k]]*w[:,k:k+1] for k in range(3)) + r[:, 6:9]*sc
    Q = np.maximum(sum(W[ix[:,k]]*w[:,k:k+1] for k in range(3)), 0); Q /= Q.sum(1, keepdims=True)
    return P, Q, [list(zip(a, b)) for a, b in CF], CT
def islands(F, n):
    p = list(range(n))
    def f(a):
        while p[a] != a: p[a] = p[p[a]]; a = p[a]
        return a
    for q in F:
        for v, _ in q[1:]: p[f(v)] = f(q[0][0])
    return np.array([f(i) for i in range(n)])
def normals(V, F):
    N = np.zeros_like(V)
    for f in F:
        for k in range(1, len(f)-1):
            a, b, c = f[0][0], f[k][0], f[k+1][0]
            n = np.cross(V[b]-V[a], V[c]-V[a]); N[[a, b, c]] += n
    return N/np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
def subdivide(V, W, F, T, extra=None):
    """One Catmull-Clark step; positions smooth, weights and UV follow."""
    V, W, T = [*V], [*W], [*T]; nv = len(V); E = {}; TE = {}; ef = {}; FP = []
    for f in F:
        vs = [v for v, _ in f]; c = len(V); V.append(np.mean([V[v] for v in vs], 0)); W.append(np.mean([W[v] for v in vs], 0)); t = len(T); T.append(np.mean([T[u] for _, u in f], 0)); FP.append((c, t))
        for i in range(len(f)): ef.setdefault(tuple(sorted((vs[i], vs[(i+1) % len(f)]))), []).append(c)
    mid = {}
    for (a, b), fs in ef.items():
        E[a, b] = len(V); mid[a, b] = (V[a]+V[b])/2
        V.append((V[a]+V[b]+V[fs[0]]+V[fs[1]])/4 if len(fs) == 2 else mid[a, b]); W.append((W[a]+W[b])/2)
    out = []
    for f, (c, t) in zip(F, FP):
        n = len(f)
        def e(i):
            (a, ta), (b, tb) = f[i % n], f[(i+1) % n]; k = tuple(sorted((ta, tb)))
            if k not in TE: TE[k] = len(T); T.append((T[ta]+T[tb])/2)
            return E[tuple(sorted((a, b)))], TE[k]
        for i in range(n): out.append([f[i], e(i), (c, t), e(i-1+n)])
    nb = {}
    for (a, b), fs in ef.items():
        for v, o in ((a, b), (b, a)):
            r = nb.setdefault(v, [[], [], []]); r[0].append(mid[a, b]); r[1] += fs
            if len(fs) == 1: r[2].append(mid[a, b])
    P = [p.copy() for p in V]
    for v, (m, fs, bd) in nb.items():
        n = len(m)
        if bd: P[v] = (6*V[v] + bd[0] + bd[-1])/8 if len(bd) == 2 else V[v]
        else: P[v] = (np.mean([V[c] for c in fs], 0) + 2*np.mean(m, 0) + (n-3)*V[v])/n
    return np.array(P), np.array(W), out, np.array(T)
def clip(V, W, F, T, value):
    """Keep value>=0, cutting faces along the zero line for a clean hem."""
    V, W, T, val = [*V], [*W], [*T], [*value]; cut = {}; cutT = {}; out = []
    for f in F:
        r = []
        for i in range(len(f)):
            (a, ta), (b, tb) = f[i], f[(i+1) % len(f)]
            if val[a] >= 0: r.append((a, ta))
            if (val[a] >= 0) != (val[b] >= 0):
                k = tuple(sorted((a, b))); p, q = k; u = val[p]/(val[p]-val[q])
                if k not in cut: cut[k] = len(V); V.append(V[p]*(1-u)+V[q]*u); W.append(W[p]*(1-u)+W[q]*u); val.append(0)
                kt = tuple(sorted((ta, tb))); x = (ta, tb) if a == p else (tb, ta)
                if kt not in cutT: cutT[kt] = len(T); T.append(T[x[0]]*(1-u)+T[x[1]]*u)
                r.append((cut[k], cutT[kt]))
        if len(r) > 2: out.append(r)
    return np.array(V), np.array(W), out, np.array(T)
def smooth(V, F, steps, amount=.5, mask=None):
    nb = [set() for _ in V]; edge = {}
    for f in F:
        for i in range(len(f)):
            a, b = f[i][0], f[(i+1) % len(f)][0]; nb[a].add(b); nb[b].add(a); k = tuple(sorted((a, b))); edge[k] = edge.get(k, 0)+1
    bd = [set() for _ in V]
    for (a, b), n in edge.items():
        if n == 1: bd[a].add(b); bd[b].add(a)
    for _ in range(steps):
        P = V.copy()
        for i in range(len(V)):
            n = bd[i] or nb[i]
            if n: P[i] = V[i] + amount*(V[list(n)].mean(0)-V[i])*(1 if mask is None else mask[i])
        V = P
    return V
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
bi = BONES.index

# --- arms: slimmer joints, visible muscle groups ----------------------------
def sculpt(V):
    V = V.copy()
    N = normals(V, [list(zip(*BF[i])) for i in body])
    for s, sg in (('L', 1), ('R', -1)):
        A, E, H = J['arm'+s], J['fore'+s], J['hand'+s]; own = (V[:,0]*sg > 0)*W[:, [bi('arm'+s), bi('fore'+s), bi('hand'+s)]].sum(1)
        # Directions around the arm: front (biceps side) and out (back of the forearm).
        ax = (H-A)/np.linalg.norm(H-A); front = np.array([0, 0, 1.])-ax*ax[2]; front /= np.linalg.norm(front); out = np.cross(ax, front)*sg; out *= np.sign(out[1])
        u = ((V-A) @ (E-A))/((E-A) @ (E-A)); w = ((V-E) @ (H-E))/((H-E) @ (H-E))
        g = lambda x, c, r: np.exp(-((x-c)/r)**2); f = N @ front; o = N @ out; hand = np.clip(1-3*W[:, bi('hand'+s)], 0, 1)
        d = .0052*g(u, .58, .20)*np.clip(f, 0, 1)**1.3                      # biceps
        d += .0046*g(u, .42, .22)*np.clip(-f+.15, 0, 1)**1.2                # triceps
        d += .0030*g(u, .16, .14)*np.clip(o, 0, 1)                          # deltoid
        d -= .0036*g(u, .33, .055)*np.clip(o, 0, 1)                         # its insertion
        d -= .0034*g(u, .80, .09)*np.clip(np.abs(o), 0, 1)                  # above the elbow
        d += .0062*g(w, .22, .15)*np.clip(o*.8+f*.5, 0, 1)                  # brachioradialis
        d += .0038*g(w, .27, .16)*np.clip(-o, 0, 1)                         # flexors
        d -= .0042*g(w, .02, .055)*np.clip(f, 0, 1)                         # crook of the elbow
        d += .0030*g(w, .0, .05)*np.clip(-f, 0, 1)                          # olecranon
        d -= .0030*sm(.5, .92, w)*np.clip(1-np.abs(f)*.4, 0, 1)             # taper to the wrist
        V += N*(d*own*np.where(w > .8, hand, 1))[:, None]
    return V
# --- skin: head, arms and legs that stay visible -----------------------------
def limb(V, a, b):
    d = J[b]-J[a]; return ((V-J[a]) @ d)/(d @ d)
upper = np.maximum(limb(V0,'armL','foreL')*(V0[:,0] > 0), limb(V0,'armR','foreR')*(V0[:,0] < 0))
arm = W[:, [bi(b+s) for b in ('arm','fore','hand') for s in 'LR']].sum(1)
HEADS = [sculpt(h) for h in HEADS]; V0 = HEADS[0]
def skin_faces():
    keep = []
    for i in body:
        vs = BF[i][0]; c = V0[vs].mean(0); r = np.abs(c[0])
        a = arm[vs].mean() > .8 and upper[vs].mean() > .55
        h = c[1] > J['neck'][1]-0.055 and r < 0.125
        l = J['shinL'][1]-0.115 < c[1] < J['thighL'][1]-0.17 and arm[vs].mean() < .1
        if a or h or l: keep.append(list(zip(*BF[i])))
    return keep
SF = skin_faces()
eyeV = [clothing('eyes/low-poly', 'low-poly', h) for h in HEADS]

# --- shirts, shorts, socks, boots -------------------------------------------
def shirt(name, sleeve, short):
    V, Q, F, T = clothing('clothes/'+name, name, V0)
    I = islands(F, len(V)); groups = {k: np.where(I == k)[0] for k in np.unique(I)}
    top = max(groups, key=lambda k: V[groups[k]][:,1].max()); 
    sel = I == top
    F2 = [f for f in F if sel[f[0][0]]]
    trousers = [f for f in F if not sel[f[0][0]]]
    V = V.copy(); N = normals(V, F2)
    # Football cut: room around the ribs, straight hem, looser sleeves.
    y = V[:,1]; a = Q[:, [bi('armL'), bi('armR'), bi('foreL'), bi('foreR')]].sum(1)
    waist = sm(1.32, 1.02, y)*(1-a); limb_t = np.where(V[:,0] > 0, limb(V, 'armL', 'foreL'), limb(V, 'armR', 'foreR'))
    for s, sg in (('L', 1), ('R', -1)):   # sleeves reach just above the elbow
        m = (V[:,0]*sg > 0)*sm(.02, .3, limb(V, 'arm'+s, 'fore'+s))*a
        if short: V += (J['fore'+s]-J['arm'+s])*(m*.17)[:, None]
    for s, sg in (('L', 1), ('R', -1)):   # sleeves hang close to the arm instead of puffing out
        t = limb(V, 'arm'+s, 'fore'+s); c = J['arm'+s]+t[:, None]*(J['fore'+s]-J['arm'+s]); r = V-c; d = np.linalg.norm(r, axis=1)
        k = (V[:,0]*sg > 0)*a*sm(-.05, .4, t)*(1 if short else sm(.95, .65, t)); goal = np.minimum(d, .060+.012*np.clip(t, 0, 1)); V += r*(k*(goal/np.maximum(d, 1e-6)-1))[:, None]
    V[:,1] -= .035*sm(1.12, .95, y)*(1-a)
    V += N*(0.006 + 0.010*waist + sleeve*a*(limb_t > .4))[:, None]
    V[:,0] *= 1+0.05*waist; 
    for s in 'LR':   # below the seam the sleeve follows the arm alone, so its hem never spikes
        t = limb(V, 'arm'+s, 'fore'+s)*np.where(V[:,0]*(1 if s == 'L' else -1) > 0, 1, 0); k = (a*sm(.25, .6, t)*sm(1.35, 1.1, t))[:, None] if short else 0*V[:, :1]
        only = np.zeros(len(BONES)); only[bi('arm'+s)] = 1; Q = Q*(1-k)+only*k
        if short: print('sleeve end', t[a > .5].max())
    V, Q, F2, T2 = subdivide(V, Q, F2, T)
    # No puffed sleeves: the cloth lies on the shoulder and hangs a little from
    # the arm, measured on the real surface of the body underneath.
    BN = normals(V0, [list(zip(*BF[i])) for i in body]); bt = np.unique([v for i in body for v in BF[i][0]]); bt = bt[(V0[bt,1] < 1.62)]
    near, ix = cKDTree(V0[bt]).query(V, k=6); wn = 1/np.maximum(near, 1e-4)**2; wn /= wn.sum(1, keepdims=True)
    foot = (V0[bt][ix]*wn[..., None]).sum(1); nn = (BN[bt][ix]*wn[..., None]).sum(1); nn /= np.linalg.norm(nn, axis=1, keepdims=True)
    gap = ((V-foot)*nn).sum(1); a2 = Q[:, [bi('armL'), bi('armR'), bi('foreL'), bi('foreR'), bi('clavL'), bi('clavR')]].sum(1)
    t = np.where(V[:,0] > 0, limb(V, 'armL', 'foreL'), limb(V, 'armR', 'foreR')); on = sm(.15, .6, a2)*sm(1.20, 1.30, V[:,1]) if not short else np.maximum(sm(.2, .7, a2), sm(1.33, 1.41, V[:,1])*sm(.09, .13, np.abs(V[:,0])))
    under = np.clip(-nn[:,1], 0, 1)   # cloth falls away under the arm
    want = np.clip(gap, .0045, .0085+(.0055*sm(.1, .62, t) if short else .004)+(.010*under*sm(0, .5, t) if short else .006*under))
    V = V + nn*((want-gap)*on)[:, None]
    V = smooth(V, F2, 2, .35, mask=on)
    return V, Q, F2, T2, trousers, T
def rewaist(V, Q):
    """Shirt tail hangs from the pelvis and lower back, not from the thighs."""
    Q = Q.copy()
    for s in 'LR':
        t = Q[:, bi('thigh'+s)]*0.72; Q[:, bi('thigh'+s)] -= t; Q[:, bi('hips')] += t
    return Q
def folds(V, N, Q):
    x, y, z = V.T; a = Q[:, [bi('armL'), bi('armR')]].sum(1); ang = np.arctan2(x, z)
    low = sm(1.30, 1.0, y)*(1-a)
    f = .0045*low*np.sin(ang*7+2.1*np.sin(y*19)) + .0032*low*np.sin(ang*12-y*31)
    f += .0036*(1-a)*np.sin(y*62 + 3.2*np.abs(x)*9 + 1.5*np.sin(ang*3))*sm(1.0, 1.1, y)*sm(1.38, 1.25, y)
    f += .003*a*np.sin(np.abs(x)*95 + 4*ang)
    return V + N*f[:, None]
SHV, SHQ, SHF, SHT, TRF, TRT = shirt('male_casualsuit04', .010, True)
LSV, LSQ, LSF, LST, _, _ = shirt('male_casualsuit02', .005, False)
SHQ, LSQ = rewaist(SHV, SHQ), rewaist(LSV, LSQ)
SHV = folds(SHV, normals(SHV, SHF), SHQ); LSV = folds(LSV, normals(LSV, LSF), LSQ)

V, Q, _, T = clothing('clothes/male_casualsuit04', 'male_casualsuit04', V0)
hem = J['shinL'][1] + 0.105
V, Q, TRF, T = clip(V, Q, TRF, T, V[:,1] - hem - .15*(np.abs(V[:,0])-J['shinL'][0]))
V, Q, TRF, T = subdivide(V, Q, TRF, T)
ids = np.unique([v for f in TRF for v, _ in f])
V = smooth(V, TRF, 3, .5)
N = normals(V, TRF); side = np.where(V[:,0] > 0, 1, -1)
flare = sm(J['thighL'][1]+.06, hem, V[:,1])
axis = np.stack([side*(J['thighL'][0]*(1-flare)+J['shinL'][0]*flare), V[:,1], J['thighL'][2]*(1-flare)+J['shinL'][2]*flare], 1)
R = V-axis; R[:,1] = 0; L = np.linalg.norm(R, axis=1, keepdims=True); R /= np.maximum(L, 1e-6)
ang = np.arctan2(R[:,0]*side, R[:,2])
grow = flare**1.0*(0.036 + 0.007*np.sin(ang*4+1.1) + 0.004*np.sin(ang*7+V[:,1]*20))
inner = np.clip(-(R[:,0]*side), 0, 1)
V = V + N*(0.007 - .015*sm(.90, .96, V[:,1]))[:, None] + R*(grow*(1-.55*inner))[:, None]
# Hem moves with the thigh only.
for s, sg in (('L', 1), ('R', -1)):
    m = (side == sg)*flare; k = m[:, None]*.9
    tgt = np.zeros(len(BONES)); tgt[bi('thigh'+s)] = 1; Q = Q*(1-k)+tgt*k
SOV, SOQ, SOF, SOT = V, Q, TRF, T

sock = [list(zip(*BF[i])) for i in body if J['footL'][1]+0.035 < V0[BF[i][0]].mean(0)[1] < J['shinL'][1] and arm[BF[i][0]].mean() < .1]
N = normals(V0, [list(zip(*BF[i])) for i in body])
y = V0[:,1]; cuff = sm(J['shinL'][1]-.115, J['shinL'][1]-.085, y)
front = np.clip(N[:,2], 0, 1)*sm(J['footL'][1]+.05, J['footL'][1]+.12, y)*sm(J['shinL'][1]-.09, J['shinL'][1]-.15, y)
KV = V0 + N*(0.0045 + .0035*cuff + .008*front)[:, None]
KV, KW, sock, KT = clip(KV, W, sock, BT, J['shinL'][1]-.075-KV[:,1])

BV, BQ, BootF, BootT = clothing('clothes/shoes06', 'shoes06', V0)
BI = islands(BootF, len(BV))
def boot_part(f):
    u = np.mean([BootT[t] for _, t in f], 0)
    if u[0] > .74 and u[1] < .16: return 3
    if u[1] > .74 and u[0] > .2: return 5
    return 4
# Slim the trainer into a boot: closer to the foot, thin plate.
fc = {s: (J['foot'+s]+TIP[s])/2 for s in 'LR'}
for s, sg in (('L', 1), ('R', -1)):
    m = np.where(BV[:,0]*sg > 0)[0]; low = sm(.10, .03, BV[m,1])
    ax = TIP[s]-J['foot'+s]; ax[1] = 0; ax /= np.linalg.norm(ax); perp = np.array([ax[2], 0, -ax[0]])
    d = (BV[m]-J['foot'+s]) @ perp; BV[m] -= perp*(d*low*.11)[:, None]
y = BV[:,1]; low = y < .035; BV[low,1] = .035+(y[low]-.035)*.62  # a thin plate, not a trainer sole
SOLE = BV[:,1].min()
def neckline(V, F):
    E = {}
    for f in F:
        for i in range(len(f)): k = tuple(sorted((f[i][0], f[(i+1) % len(f)][0]))); E[k] = E.get(k, 0)+1
    v = np.unique([k for k, n in E.items() if n == 1]); v = v[(V[v,1] > 1.42) & (np.abs(V[v,0]) < .12)]
    print('neckline z', V[v,2].min(), V[v,2].max(), 'fit y = a z + b', np.polyfit(V[v,2], V[v,1], 1), 'residual', np.abs(np.polyval(np.polyfit(V[v,2], V[v,1], 1), V[v,2])-V[v,1]).max(), 'x', np.abs(V[v,0]).max())
neckline(SHV, SHF); neckline(LSV, LSF); print('shirt hem', SHV[:,1].min(), 'boot width', np.ptp(BV[BV[:,0] > 0], 0))

# --- output -------------------------------------------------------------------
def build(chunks):
    """Weld (vertex, uv, part) corners and triangulate."""
    P, NN, UV, I, WW, PT, tri = [], [], [], [], [], [], []
    for V, Q, F, T, part in chunks:
        N = normals(V, F); seen = {}
        def corner(v, t, p):
            k = (v, t, p)
            if k not in seen:
                seen[k] = len(P); P.append(V[v]); NN.append(N[v]); UV.append(T[t]); PT.append(p)
                o = np.argsort(-Q[v])[:4]; w = Q[v][o]; w = np.round(w/w.sum()*255); w[0] += 255-w.sum(); I.append(o); WW.append(w)
            return seen[k]
        for f in F:
            p = part(f) if callable(part) else part; c = [corner(v, t, p) for v, t in f]
            for k in range(1, len(c)-1): tri.append([c[0], c[k], c[k+1]])
    return dict(p=np.array(P), n=np.array(NN), uv=np.array(UV), i=np.array(I), w=np.array(WW), part=np.array(PT), tri=np.array(tri))
def save(name, m, variants=()):
    out = {k: np.round(v, 5).tolist() for k, v in m.items()}
    out['alt'] = [dict(p=np.round(v['p'], 5).tolist(), n=np.round(v['n'], 4).tolist()) for v in variants]
    json.dump(out, open(os.path.join(OUT, name+'.json'), 'w')); print(name, len(m['p']), 'verts', len(m['tri']), 'tris')
def head(i):
    e = eyeV[i]; return build([(HEADS[i], W, SF, BT, 0), (e[0], e[1], e[2], e[3], 6)])
H = [head(i) for i in range(len(HEADS))]; save('skin', H[0], H[1:])
rest = [(SOV, SOQ, SOF, SOT, 2), (KV, KW, sock, KT, 3), (BV, BQ, BootF, BootT, boot_part)]
save('kit', build([(SHV, SHQ, SHF, SHT, 1)]+rest)); save('keeper', build([(LSV, LSQ, LSF, LST, 1)]+rest))
for n, f in (('short01','short01'),('short02','short02'),('short04','short04'),('afro01','afro01')):
    try:
        hs = [build([(*[c for c in clothing('hair/'+n, n, h)], 7)]) for h in HEADS]; save('hair_'+n, hs[0], hs[1:])
    except Exception as e: print(n, 'failed', repr(e))
json.dump(dict(bones=BONES, parent=[BONES.index(PARENT[b]) if b in PARENT else -1 for b in BONES], joints=[J[b].round(5).tolist() for b in BONES], tip={s: TIP[s].tolist() for s in 'LR'}, hand={s: HAND[s].tolist() for s in 'LR'}, sole=float(SOLE)), open(os.path.join(OUT, 'skeleton.json'), 'w'))
print({b: J[b].round(3).tolist() for b in BONES}, 'sole', SOLE)
