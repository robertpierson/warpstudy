"""Turns the Blender pictures in tmp/props into pixel art for public/art, to match the ships. python tools/pixelart.py"""
import glob, os
from PIL import Image, ImageEnhance
INK = (16, 12, 46, 255)
for f in sorted(glob.glob('tmp/props/*.png')):
    name = os.path.basename(f)[:-4]; big = Image.open(f).convert('RGBA'); n = 26 if big.width < 300 else 84
    s = big.resize((n, n), Image.BOX); a = s.getchannel('A').point(lambda v: 255 if v > 120 else 0)
    rgb = ImageEnhance.Contrast(ImageEnhance.Color(s.convert('RGB')).enhance(1.25)).enhance(1.15).quantize(14 if n < 40 else 20, kmeans=3, dither=Image.Dither.NONE).convert('RGB'); rgb.putalpha(a)
    out = Image.new('RGBA', (n + 2, n + 2)); px, src = out.load(), rgb.load(); on = lambda x, y: 0 <= x < n and 0 <= y < n and src[x, y][3]
    for y in range(n + 2):
        for x in range(n + 2):
            i, j = x - 1, y - 1; px[x, y] = src[i, j] if on(i, j) else INK if any(on(i + d, j + e) for d, e in ((1, 0), (-1, 0), (0, 1), (0, -1))) else (0, 0, 0, 0)
    out.save(f'public/art/{name}.webp', lossless=True)
