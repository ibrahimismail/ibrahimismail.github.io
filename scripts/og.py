"""
Renders the link-preview card, light mode, from the site's own tokens and faces: the header
wordmark "Ibrahim Ismail." set large, and the "II." monogram signing off the footer.

    python3 scripts/og.py public/og-v2.png

Previews are cached for weeks: when the card changes, write it under a new filename and point
the `image` default in src/components/Head.astro at it.

@fontsource ships woff2 only and FreeType (Pillow) cannot read it, so the faces are decompressed
to temporary ttf first. That needs fonttools and brotli — dev-only, nothing here runs at build.
"""

from __future__ import annotations

import sys
import tempfile
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

OUT = Path(sys.argv[1] if len(sys.argv) > 1 else 'public/og-v2.png')
ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / 'node_modules' / '@fontsource-variable'

W, H = 1200, 630
PAPER = '#faf9f6'   # light --bg
INK = '#141519'     # light --ink
MUTED = '#5a5f6a'   # light --muted
LINE = '#d6d3cb'    # light --line-2
ACCENT = '#6b4fd8'  # light --accent


def face(package: str, filename: str, size: int, weight: float):
    source = FONTS / package / 'files' / filename
    target = Path(tempfile.gettempdir()) / f'{source.stem}.ttf'
    if not target.exists():
        font = TTFont(str(source))
        font.flavor = None
        font.save(str(target))
    loaded = ImageFont.truetype(str(target), size)
    try:
        loaded.set_variation_by_axes([weight])
    except Exception:
        pass
    return loaded


NAME_SIZE = 172
name = face('space-grotesk', 'space-grotesk-latin-wght-normal.woff2', NAME_SIZE, 700)
line = face('space-grotesk', 'space-grotesk-latin-wght-normal.woff2', 38, 500)
mono = face('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2', 20, 400)


def spaced(d: ImageDraw.ImageDraw, xy, text: str, font, fill, tracking: float) -> float:
    """Text with letter-spacing (positive for labels, negative for display). Returns end x."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + tracking
    return x


def monogram(im: Image.Image, right: float, baseline: float, cap: float) -> None:
    """
    The header's folded "II." from Space Grotesk Bold's geometry (see scripts/favicon.py),
    drawn at 4x on its own layer and scaled down so the dot stays round at this small size.
    """
    k = cap / 700
    step = 264 - 30  # advance plus tracking; no word space when folded
    width = (2 * step + 149 + 95 - 66) * k
    height = (700 + 14) * k
    q = 4
    layer = Image.new('RGBA', (round(width * q) + 4, round(height * q) + 4), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x = -66 * k
    base = 700 * k
    for colour in (INK, ACCENT):
        d.rectangle([(x + 66 * k) * q, 0, (x + 198 * k) * q, base * q], fill=colour)
        x += step * k
    cx, cy, r = x + 149 * k, base - 81 * k, 95 * k
    d.ellipse([(cx - r) * q, (cy - r) * q, (cx + r) * q, (cy + r) * q], fill=ACCENT)
    small = layer.resize((layer.width // q, layer.height // q), Image.LANCZOS)
    im.paste(small, (round(right - width), round(baseline - base)), small)


im = Image.new('RGB', (W, H), PAPER)
d = ImageDraw.Draw(im)
PAD = 80

spaced(d, (PAD, 52), 'SENIOR FULL-STACK ENGINEER · BEIRUT', mono, MUTED, 2.0)

# The wordmark, as the header sets it when open: first name in ink, surname and stop in violet.
track = -NAME_SIZE * 0.03
spaced(d, (PAD - 8, 84), 'Ibrahim', name, INK, track)
spaced(d, (PAD - 8, 236), 'Ismail.', name, ACCENT, track)

x = spaced(d, (PAD, 452), 'I build secure systems, ', line, MUTED, -0.6)
spaced(d, (x, 452), 'end to end.', line, ACCENT, -0.6)

d.line([(PAD, 530), (W - PAD, 530)], fill=LINE, width=2)
d.text((PAD, 558), 'ibrahimismail.dev', font=mono, fill=MUTED)
monogram(im, right=W - PAD, baseline=586, cap=34)

OUT.parent.mkdir(parents=True, exist_ok=True)
im.save(OUT, 'PNG', optimize=True)
print(f'{OUT} · {im.size[0]}x{im.size[1]} · {OUT.stat().st_size // 1024} kB')
