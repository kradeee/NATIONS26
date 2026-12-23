"""Bakes the web textures: visible skin only, plus hair with alpha.  python3 textures.py <dl dir> <out dir>"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
DL, OUT = sys.argv[1], sys.argv[2]
m = json.load(open(OUT+'/skin.json')); n = 2048
uv = np.array(m['uv'])*[n, -n]+[0, n]; mask = Image.new('L', (n, n)); d = ImageDraw.Draw(mask)
for t in m['tri']:
    if m['part'][t[0]] == 0: d.polygon([tuple(uv[i]) for i in t], fill=255)
mask = mask.filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(3))
S = DL+'/assets/skins/'
for name, f in (('light', 'young_caucasian_male/young_lightskinned_male_diffuse.png'), ('dark', 'young_african_male/young_darkskinned_male_diffuse.png')):
    im = Image.open(S+f).convert('RGB').resize((n, n), Image.LANCZOS); a = np.array(im); base = tuple(int(x) for x in np.median(a[np.array(mask) > 200], 0))
    out = Image.composite(im, Image.new('RGB', (n, n), base), mask); out.save(OUT+'/skin_%s.webp' % name, quality=74, method=6)
for name, f in (('short01','short01'),('short02','short02'),('short04','short04'),('afro01','afro')):
    im = Image.open(DL+'/assets/hair/%s/%s_diffuse.png' % (name, f)).convert('RGBA'); a = np.array(im).astype(float)
    # Greyscale strands: the player's hair colour is applied in the shader.
    g = a[..., :3].mean(-1); w = a[..., 3] > 128; g = np.clip(.5+(g-g[w].mean())/(g[w].std()*5.5), .04, 1)*255
    o = np.dstack([np.where(a[..., 3] > 8, g, 128)]*3+[a[..., 3]]).astype('uint8')
    Image.fromarray(o, 'RGBA').resize((512, 512), Image.LANCZOS).save(OUT+'/hair_%s.webp' % name, quality=72, method=6)
