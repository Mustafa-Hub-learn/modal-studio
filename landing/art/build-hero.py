"""Splits art/hero-source.png into the layers the hero animates (img/hero/*.png).

Run: python landing/art/build-hero.py   (needs pillow and numpy)

The source is drawn on a 4px grid in three colours, so everything here works at
native size (720 cells wide) and is scaled up 4x at the end. The street and tram
are cut from the source. The glow is redrawn on the same grid, and the M is redrawn
as a vector from the logo paths in img/favicon.svg.
"""
import re
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).parent
OUT = HERE.parent / 'img' / 'hero'
CELL, W, SRC_H = 4, 720, 348
DROP = 78                  # rows of sky removed from the top
H = SRC_H - DROP
INK, BLUE, WHITE = (18, 19, 23), (39, 97, 233), (255, 255, 255)
CLOUD = (42, 88, 196)      # the glow: a step quieter than the brand blue
M_TOP, M_H = 44, 96        # the M, in cells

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
# Vector, so it stays crisp against the pixel street. Slightly softer than the
# brand blue and pure white, which glare at this size on a blue cloud.
svg = (HERE.parent / 'img' / 'favicon.svg').read_text(encoding='utf-8')
blue, white_ = re.findall(r' d="([^"]+)"', svg)
scale = M_H / 235.5
(OUT / 'mark.svg').write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
    f'<g transform="translate({W / 2 - 273.5 * scale / 2:.2f} {M_TOP}) scale({scale:.4f})" fill-rule="evenodd">'
    f'<path fill="#121317" stroke="#121317" stroke-width="7" stroke-linejoin="round" d="{blue}{white_}"/>'
    f'<path fill="#5B86E0" d="{blue}"/><path fill="#F1F4FB" d="{white_}"/></g></svg>', encoding='utf-8')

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
