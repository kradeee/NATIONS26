"""BVH helpers and clip survey for the CMU motion capture database (cgspeed conversion)."""
import numpy as np, os
from scipy.spatial.transform import Rotation as Rot
class BVH:
    def __init__(m, path, step=1):
        L = open(path).read().split('\n'); m.names, m.par, off, chan = [], [], [], []; st = []; i = 0; end = False
        while 'MOTION' not in L[i]:
            t = L[i].split()
            if t and t[0] in ('ROOT','JOINT'): m.names.append(t[1]); m.par.append(st[-1] if st else -1); cur = len(m.names)-1
            elif t and t[0] == 'End': m.names.append(m.names[cur]+'_end'); m.par.append(cur); cur = len(m.names)-1; chan.append(0)
            elif t and t[0] == '{': st.append(cur)
            elif t and t[0] == '}': st.pop()
            elif t and t[0] == 'OFFSET': off.append([float(x) for x in t[1:4]])
            elif t and t[0] == 'CHANNELS': chan.append(int(t[1]))
            i += 1
        D = np.array([[float(x) for x in l.split()] for l in L[i+3:] if l.strip()])[1::step]
        m.off = np.array(off); m.n = len(D); k = 0; m.R = []; m.root = None
        for j, c in enumerate(chan):
            if c == 6: m.root = D[:, k:k+3]; k += 3
            if c: m.local = Rot.from_euler('ZYX', D[:, k:k+3], degrees=True); k += 3
            p = m.par[j]
            if not c: m.R.append(m.R[p])
            else: m.R.append(m.local if p < 0 else m.R[p]*m.local)
        m.P = [None]*len(m.names)
        for j in range(len(m.names)):
            p = m.par[j]; m.P[j] = m.root if p < 0 else m.P[p]+m.R[p].apply(m.off[j])
    def pos(m, n): return m.P[m.names.index(n)]
    def rot(m, n): return m.R[m.names.index(n)]
    def leg(m): return np.linalg.norm(m.off[m.names.index('LeftLeg')])+np.linalg.norm(m.off[m.names.index('LeftFoot')])
