"""Retargets CMU motion onto the skeleton written by mesh.py.  python3 clips.py <dl dir> <out dir>"""
import sys, json, os
import numpy as np
from scipy.spatial.transform import Rotation as Rot, Slerp
from mocap import BVH
DL, OUT = sys.argv[1], sys.argv[2]
sk = json.load(open(OUT+'/skeleton.json')); B = sk['bones']; PAR = sk['parent']; J = {b: np.array(j) for b, j in zip(B, sk['joints'])}
SRC = dict(hips='Hips', spine='LowerBack', chest='Spine1', neck='Neck', head='Head')
for s, n in (('L','Left'),('R','Right')): SRC.update({'clav'+s:n+'Shoulder','arm'+s:n+'Arm','fore'+s:n+'ForeArm','hand'+s:n+'ForeArm','thigh'+s:n+'UpLeg','shin'+s:n+'Leg','foot'+s:n+'Foot','toe'+s:n+'ToeBase'})
NEXT = {}
for s in 'LR': NEXT.update({'arm'+s:'fore'+s,'fore'+s:'hand'+s,'thigh'+s:'shin'+s,'shin'+s:'foot'+s})
def arc(a, b):
    a, b = a/np.linalg.norm(a), b/np.linalg.norm(b); c = np.cross(a, b); s = np.linalg.norm(c)
    return Rot.identity() if s < 1e-8 else Rot.from_rotvec(c/s*np.arctan2(s, a @ b))
legs = np.linalg.norm(J['shinL']-J['thighL'])+np.linalg.norm(J['footL']-J['shinL'])
def world(b):
    """World rotations per bone plus the scaled root path."""
    R = {}
    for n in B:
        A = Rot.identity(); q = 'fore'+n[-1] if n[:4] == 'hand' else n
        if q in NEXT:
            j = b.names.index(SRC[q]); child = next(i for i, p in enumerate(b.par) if p == j and np.linalg.norm(b.off[i]) > 1e-6 and 'Thumb' not in b.names[i])
            A = arc(J[NEXT[q]]-J[q], b.off[child])
        # The database's toe joint is unreliable; the boot bends at run time instead.
        R[n] = b.rot(SRC['foot'+n[-1]])*A if n[:3] == 'toe' else b.rot(SRC[n])*A
    k = legs/b.leg(); th = (b.pos('LeftUpLeg')+b.pos('RightUpLeg'))/2*k
    return R, th, k
def fk(R, root):
    P = {'hips': root}
    for i, n in enumerate(B):
        if i: p = B[PAR[i]]; P[n] = P[p]+R[p].apply(J[n]-J[p])
    for s in 'LR': P['ball'+s] = P['toe'+s]+R['toe'+s].apply([0, -.03, .02]); P['heel'+s] = P['foot'+s]+R['foot'+s].apply([0, -.07, -.05])
    return P
def turn(R, root, a):
    q = Rot.from_euler('y', a); return {n: q*r for n, r in R.items()}, q.apply(root)
def cut(R, root, t):
    f = np.arange(len(root)); t = np.clip(t, 0, len(root)-1)
    return {n: Slerp(f, r)(t) for n, r in R.items()}, np.stack([np.interp(t, f, root[:,k]) for k in range(3)], 1)
def blend(a, b, w):
    qa, qb = a.as_quat(), b.as_quat(); qb = qb*np.sign((qa*qb).sum(1, keepdims=True)+1e-12); q = qa*(1-w[:, None])+qb*w[:, None]
    return Rot.from_quat(q/np.linalg.norm(q, axis=1, keepdims=True))
def mirror(R, root):
    o = {}
    for n in B:
        m = n[:-1]+{'L':'R','R':'L'}[n[-1]] if n[-1] in 'LR' else n
        o[n] = Rot.from_quat(R[m].as_quat()*[1, -1, -1, 1])
    return o, root*[-1, 1, 1]
def hipsroot(R, th): return th-R['hips'].apply((J['thighL']+J['thighR'])/2-J['hips'])
clips = {}
def local(R): return np.stack([(R[B[p]].inv()*R[n] if p >= 0 else R[n]).as_quat() for n, p in zip(B, PAR)], 1)
def put(name, R, root, dur, **k):
    clips[name] = dict(n=len(root), dur=round(float(dur), 4), q=local(R).round(5).tolist(), p=root.round(4).tolist(), **k)
def loop(name, file, sym=True, N=32, lo=.45, hi=1.4, a0=0, a1=None, side=False):
    b = BVH(DL+'/bvh/%s.bvh' % file); R, th, k = world(b); a1 = a1 or len(th)
    R, th = {n: r[a0:a1] for n, r in R.items()}, th[a0:a1]; n = len(th)
    d = th[-1]-th[0]; heading = np.arctan2(d[0], d[2])
    if side:
        z = R['hips'].as_matrix()[:, :, 2].mean(0); heading = np.arctan2(z[0], z[2])
    R, th = turn(R, th, -heading)
    if side and th[-1, 0] < th[0, 0]: R, th = mirror(R, th)
    keys = ['thighL','thighR','shinL','shinR','armL','armR']; M = np.concatenate([R[q].as_matrix()[:, :, 1] for q in keys], 1)
    best = (9, 0, 0)
    for T in range(int(lo*120), min(int(hi*120), n-9)):
        e = np.linalg.norm(M[T:]-M[:-T], axis=1); e = np.convolve(e, np.ones(7)/7, 'same'); i = 3+np.argmin(e[3:-3]) if len(e) > 8 else 0
        e2 = e[i]*(1+.12*T/120)
        if e2 < best[0]: best = (e2, T, i)
    err, T, s0 = best; v = np.linalg.norm((th[s0+T]-th[s0])[[0, 2]])/(T/120)
    # Pull the end onto the start so the loop closes, then remove the travel.
    f = s0+np.arange(N)*T/N; A, ra = cut(R, th, f); E, re = cut(R, th, np.array([s0+T, s0])); u = np.arange(N)/N
    for q in B:
        rv = (E[q][1]*E[q][0].inv()).as_rotvec(); A[q] = Rot.from_rotvec(u[:, None]*rv)*A[q]
    ra = ra - u[:, None]*(re[0]-re[1]); ra[:, [0, 2]] -= ra[:, [0, 2]].mean(0)
    # Phase zero is the left foot furthest in front.
    root = hipsroot(A, ra); P = fk(A, root); z = (P['footL']-P['footR'])[:, 0 if side else 2]; h = np.exp(-2j*np.pi*u); ph = (z*h).sum(); shift = np.angle(ph)/(2*np.pi) % 1
    ext = {q: Rot.from_quat(np.concatenate([r.as_quat()]*2+[r.as_quat()[:1]])) for q, r in A.items()}; exr = np.concatenate([ra, ra, ra[:1]])
    A, ra = cut(ext, exr, (-shift % 1)*N+np.arange(N))
    if sym:
        X, rx = mirror(A, ra); X = {q: Rot.from_quat(np.roll(r.as_quat(), N//2, 0)) for q, r in X.items()}; rx = np.roll(rx, N//2, 0)
        A = {q: blend(A[q], X[q], np.full(N, .5)) for q in B}; ra = (ra+rx)/2
    root = hipsroot(A, ra); P = fk(A, root); low = np.minimum(np.minimum(P['ballL'][:,1], P['ballR'][:,1]), np.minimum(P['heelL'][:,1], P['heelR'][:,1]))
    root[:,1] -= np.percentile(low, 12)
    put(name, A, root, T/120, speed=round(float(v), 3), stride=round(float(v*T/120), 3))
    z = fk(A, root); print(name, file, 'err %.2f T %.3f v %.2f stride %.2f' % (err, T/120, v, v*T/120), 'hips', root[:,1].min().round(3), root[:,1].max().round(3), 'phase check', int(np.argmax(z['footL'][:,2]-z['footR'][:,2])), 'step width', np.abs(z['footL'][:,0]-z['footR'][:,0]).mean().round(2))
def kick(name, file, before, after, fps=60, want='R'):
    b = BVH(DL+'/bvh/%s.bvh' % file); R, th, k = world(b); root = hipsroot(R, th); P = fk(R, root)
    v = {s: np.linalg.norm(np.gradient(P['toe'+s], axis=0)*120, axis=1) for s in 'LR'}
    s = 'L' if v['L'].max() > v['R'].max() else 'R'; c = int(np.argmax(v[s])); d = np.gradient(P['toe'+s], axis=0)[c]
    # Contact is where the foot passes under the hips' front, a touch after top speed.
    dirn = np.arctan2(d[0], d[2]); R, th = turn(R, th, -dirn)
    if s != want: R, th = mirror(R, th)
    t = np.arange(c-before*120, c+after*120, 120/fps); R, th = cut(R, th, t); i = int(before*fps); th[:, [0, 2]] = 0  # the game moves the player
    root = hipsroot(R, th); P = fk(R, root); low = np.minimum(P['ballL'][:,1], P['ballR'][:,1]); root[:,1] -= np.percentile(low, 10)
    P = fk(R, root)
    put(name, R, root, len(root)/fps, at=i/fps)
    print(name, file, 'foot', s, 'at', c, 'peak %.1f m/s' % v[s].max(), 'contact foot', P['toe'+want][i].round(2), 'plant', P['footL' if want == 'R' else 'footR'][i].round(2), 'path', th[::12, 2].round(2).tolist())
def stance(name, file, a, sec, N, mix=1.0):
    b = BVH(DL+'/bvh/%s.bvh' % file); R, th, k = world(b); y = np.unwrap(np.arctan2(*[R['hips'].as_matrix()[:, i, 2] for i in (0, 2)]))
    m = y[a:a+int(sec*120)].mean(); R, th = turn(R, th, -m); L = int(sec*120); f = a+np.arange(N)*L/N; w = np.clip((np.arange(N)/N-.75)*4, 0, 1); w = w*w*(3-2*w)
    A, ra = cut(R, th, f); C, rc = cut(R, th, f-L); A = {q: blend(A[q], C[q], w) for q in B}; ra = ra*(1-w[:, None])+rc*w[:, None]; ra[:, [0, 2]] -= ra[:, [0, 2]].mean(0)
    root = hipsroot(A, ra); P = fk(A, root); root[:,1] -= np.median(np.minimum(P['heelL'][:,1], P['heelR'][:,1])); put(name, A, root, sec)
    P = fk(A, root); print(name, file, 'feet', P['footL'].mean(0).round(2), P['footR'].mean(0).round(2), 'drift', np.ptp(P['footL'], 0).round(2))
def show(name, file, a, b, fps=30, yaw=None):
    """A one-off action. The game moves the player, so the straight travel is taken out."""
    m = BVH(DL+'/bvh/%s.bvh' % file); R, th, k = world(m); i, j = int(a*120), min(int(b*120), len(th)-1)
    R, th = {n: r[i:j+1] for n, r in R.items()}, th[i:j+1]; d = th[-1]-th[0]; z = R['hips'].as_matrix()[0][:, 2]
    R, th = turn(R, th, -(np.arctan2(d[0], d[2]) if yaw == 'path' else np.arctan2(z[0], z[2])))
    t = np.arange(0, len(th), 120/fps); R, th = cut(R, th, t); root = hipsroot(R, th); P = fk(R, root)
    root[:,1] -= np.percentile(np.minimum(P['ballL'][:,1], P['ballR'][:,1]), 12); u = np.linspace(0, 1, len(t))[:, None]; d = root[-1]-root[0]; d[1] = 0; root = root-root[0]*[1, 0, 1]-u*d
    put(name, R, root, len(t)/fps); print(name, file, 'dur %.2f' % (len(t)/fps), 'travel', d.round(2), 'hips', root[:,1].min().round(2), root[:,1].max().round(2))
def sprint():
    """Nobody in the database runs flat out, so widen the captured run into a sprint."""
    c = clips['run']; q = np.array(c['q']); mean = {}
    for n, gain, bend in (('thigh', 1.42, -.20), ('shin', 1.22, .16), ('arm', 1.45, .10), ('fore', 1.15, -.38), ('clav', 1.3, 0), ('chest', 1.3, .10), ('hips', 1.2, .06)):
        for s in ('LR' if n in ('thigh','shin','arm','fore','clav') else ' '):
            i = B.index((n+s).strip()); r = Rot.from_quat(q[:, i]); m = r.mean(); d = (m.inv()*r).as_rotvec()*gain
            q[:, i] = (Rot.from_rotvec([bend, 0, 0])*m*Rot.from_rotvec(d)).as_quat() if n != 'fore' else (m*Rot.from_rotvec(d)*Rot.from_rotvec([bend, 0, 0])).as_quat()
    R = {}
    for i, n in enumerate(B): R[n] = Rot.from_quat(q[:, i]) if PAR[i] < 0 else R[B[PAR[i]]]*Rot.from_quat(q[:, i])
    p = np.array(c['p']); P = fk(R, p); low = np.minimum(np.minimum(P['ballL'][:,1], P['ballR'][:,1]), np.minimum(P['heelL'][:,1], P['heelR'][:,1]))
    # Stance keeps the boot on the pitch, flight keeps a smooth arc.
    f = np.fft.rfft(-low); f[5:] = 0; p[:,1] += np.fft.irfft(f, len(low))*.8 + .2*np.percentile(-low, 80) + .05*np.maximum(0, np.cos(4*np.pi*np.arange(len(low))/len(low))); P = fk(R, p)
    put('sprint', R, p, .53, speed=8.6, stride=4.5); print('sprint sep', (P['footL']-P['footR'])[::4, 2].round(2), 'low', np.minimum(P['heelL'][:,1], P['ballL'][:,1])[::4].round(2), 'hips', p[::4, 1].round(2))
if __name__ == '__main__':
    loop('walk', '08_01', lo=.8); loop('jog', '16_35', lo=.6, hi=1); loop('run', '09_01', lo=.5, hi=1); sprint()
    loop('slide', '78_29', lo=.35, hi=.8, sym=False, side=True, a0=60)
    kick('shot', '10_05', .4, .8); kick('pass', '10_03', .4, .7); kick('volley', '11_01', .4, .8)
    stance('idle', '10_02', 0, 2, 32); stance('rest', '137_28', 2240, 4, 48); stance('wait', '140_06', 1680, 4, 48)
    loop('mope', '142_15', lo=.9, hi=1.5, a0=1500, a1=2600)
    show('cartwheel', '49_06', 1.1, 3.5, yaw='path'); show('spring', '90_11', 0, 1.05, yaw='path'); show('backflip', '88_01', 0, 1.25)
    show('dance', '143_35', 5.5, 9.6); show('chicken', '143_34', .35, 2.6); show('jump', '16_01', .45, 2.0); show('fists', '56_02', 19.6, 24.2); show('stop', '127_05', .45, 1.75, yaw='path')
    json.dump(clips, open(OUT+'/clips.json', 'w'))
