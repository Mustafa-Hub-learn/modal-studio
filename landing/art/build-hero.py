"""Splits art/hero-source.png into the layers the hero animates (img/hero/*.png).

Run: python landing/art/build-hero.py   (needs pillow and numpy)

The source is drawn on a 4px grid in three colours, so everything here works at
native size (720 cells wide) and is scaled up 4x at the end. The street, tram and M
are cut from the source. The glow is redrawn on the same grid.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).parent
OUT = HERE.parent / 'img' / 'hero'
CELL, W, SRC_H = 4, 720, 348
DROP = 78                  # rows of sky removed from the top
H = SRC_H - DROP
INK, BLUE, WHITE = (18, 19, 23), (39, 97, 233), (255, 255, 255)
CLOUD = (32, 68, 156)      # the glow: well below the brand blue, so the M stands clear of it
M_TOP, M_H = 39, 110       # the M, in cells

src = np.array(Image.open(HERE / 'hero-source.png').convert('RGB').resize((W, SRC_H), Image.NEAREST))
yy, xx = np.mgrid[0:SRC_H, 0:W]


def save(rgb, alpha, name):
    im = Image.fromarray(np.dstack([rgb, np.where(alpha, 255, 0)]).astype('uint8'), 'RGBA')
    im = im.resize((W * CELL, im.height * CELL), Image.NEAREST)
    im.quantize(8, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(OUT / name, optimize=True)


def flat(colour, h=H):
    return np.full((h, W, 3), colour, 'uint8')


# ---- Street: put shopfronts where the tram was ------------------------------
street = src.copy()
for x0 in (149, 191, 233):                       # one whole shop, three times
    street[257:302, x0:x0 + 42] = src[257:302, 315:357]
street[257:302, 275] = src[257:302, 357]

# Roofline, traced from the source: (left, right, cornice top) and roof shapes.
cornices = [(0, 148, 84), (148, 330, 84), (330, 515, 80), (515, 695, 84), (695, 890, 64), (890, 1075, 90),
            (1075, 1258, 72), (1258, 1440, 118), (1440, 1623, 104), (1623, 1808, 72), (1808, 1992, 100),
            (1992, 2178, 88), (2178, 2365, 72), (2365, 2540, 94), (2540, 2880, 118)]
domes = [(20, 130, 52, 84), (200, 305, 52, 84), (390, 500, 48, 80), (570, 680, 52, 84), (745, 865, 28, 64),
         (935, 1030, 48, 92), (1120, 1215, 32, 72), (1300, 1390, 86, 118), (1670, 1765, 38, 72),
         (1855, 1932, 64, 100), (2035, 2120, 50, 88), (2218, 2300, 30, 72), (2760, 2840, 82, 118)]
blocks = [(150, 184, 56), (330, 364, 56), (505, 538, 52), (712, 722, 36), (880, 890, 36), (1258, 1268, 88),
          (1480, 1578, 72), (1790, 1802, 42), (1975, 2000, 64), (2162, 2185, 48), (2330, 2348, 46),
          (2390, 2492, 64), (2515, 2540, 72), (2575, 2678, 82), (2698, 2738, 86)]
roof = Image.new('1', (W, SRC_H), 0)
d = ImageDraw.Draw(roof)
at = lambda x, y: (round(x / 4), 210 + round(y / 4))
for l, r, t in cornices + blocks:
    d.rectangle([at(l, t), (at(r, t)[0] - 1, SRC_H)], fill=1)
for l, r, t, b in domes:
    x0, y0 = at(l, t); x1, y1 = at(r, b)
    d.pieslice([x0, y0, x1, y0 + 2 * (y1 - y0)], 180, 360, fill=1)
roof = np.array(roof)
# The old, larger M dipped behind two roofs. Give those cells the roof's own dither.
hidden = roof & (yy <= 222) & (((xx > 275) & (xx < 340)) | ((xx > 380) & (xx < 445)))
street[hidden] = np.where(((xx + yy) % 2 == 0)[..., None], BLUE, INK)[hidden]

white = (street == WHITE).all(-1) & roof
unlit = street.copy()
unlit[white] = INK
save(unlit[DROP:], roof[DROP:], 'street.png')
save(flat(WHITE), white[DROP:], 'lights.png')

# ---- Tram -------------------------------------------------------------------
tram = np.zeros((SRC_H, W), bool)
tram[257:261, 172:253] = True                    # roof
tram[261:294, 149:269] = True                    # body
tram[261:292, 269:275] = True                    # nose
tram[294:301, 152:268] = True                    # shadow and rail
save(src[DROP:], tram[DROP:], 'tram.png')

# ---- The M ------------------------------------------------------------------
# Cut from the source, then resized on the same grid so its dots match the street's.
# Solid blue is told apart from the dithered sky by looking for full 2x2 blocks.
def grow(m, n=1):
    for _ in range(n):
        p = np.pad(m, 1)
        m = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
    return m


box = src[70:221, 272:444]
m_white = (box == WHITE).all(-1)
full = m_white | (box == BLUE).all(-1)
blocks2 = full[:-1, :-1] & full[1:, :-1] & full[:-1, 1:] & full[1:, 1:]
solid = np.zeros_like(full)
for dy in (0, 1):
    for dx in (0, 1):
        solid[dy:dy + blocks2.shape[0], dx:dx + blocks2.shape[1]] |= blocks2
start = np.zeros_like(solid); start[60, 8] = start[75, 150] = True      # keep only what joins on to the M
while True:
    more = grow(start) & (solid | m_white)
    if (more == start).all():
        break
    start = more
m_blue = start & ~m_white
m_blue &= grow(~grow(~m_blue, 3), 4)                                    # drop the sky dots clinging to the white
both = m_blue | m_white
seam = ~both & ~grow(~grow(both, 2), 2) & grow(m_white, 3) & grow(m_blue, 3)   # the thin dark lines where links cross
size = (round(box.shape[1] * M_H / box.shape[0]), M_H)
share = lambda m: np.array(Image.fromarray(m.astype('float32')).resize(size, Image.BOX))
parts = np.stack([1 - share(both | seam), share(seam) * 1.3, share(m_blue), share(m_white)]).argmax(0)
mark = np.zeros((H, W), int)
left = (W - size[0]) // 2
mark[M_TOP:M_TOP + M_H, left:left + size[0]] = parts
save(np.array([INK, INK, BLUE, WHITE], 'uint8')[mark], mark > 0, 'mark.png')

# ---- Glow and stars ---------------------------------------------------------
bayer = np.array([[0]])
for _ in range(3):
    bayer = np.block([[4 * bayer, 4 * bayer + 2], [4 * bayer + 3, 4 * bayer + 1]])
y, x = np.mgrid[0:H, 0:W]
dist = np.hypot((x - W / 2) / 305, (y - (M_TOP + M_H * 0.55)) / 125)
near = np.clip(1 - dist, 0, 1)
level = 0.6 * near * (0.45 + 0.55 * near)        # landing.js breathes this same shape
save(flat(CLOUD), level > (np.tile(bayer, (H // 8 + 1, W // 8 + 1))[:H, :W] + 0.5) / 64, 'glow.png')

rng = np.random.default_rng(7)
stars = np.zeros((H, W), bool)
for sx, sy in zip(rng.integers(4, W - 4, 46), rng.integers(4, 134, 46)):
    stars[sy, sx] = True
    if rng.random() < 0.35:
        stars[sy, sx + 1] = stars[sy + 1, sx] = True
save(flat(BLUE), stars, 'stars.png')
print('Wrote', ', '.join(f'{p.name} {p.stat().st_size // 1024 + 1}KB' for p in sorted(OUT.glob('*.*'))))
