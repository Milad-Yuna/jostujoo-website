"""Jostujoo identity v4: the Dot and the matched pair of wordmarks.

Both names are set in Alexandria Light. In Persian the dot of «جو» is missing; in English the dot of the second j is
missing. In both, that dot waits one dot ahead of the word, on the baseline, in red. Every dot in the marks is the
same diamond, and its width is the brand's unit: 1 dot.

    python3 build_logo.py ../logo        # writes the SVG files and marks.json (used by the site and the bible)
"""
import os, sys, json
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(os.environ.get('FONTS', os.path.join(HERE, 'fonts')), 'Alexandria-300.ttf')
BLACK, WHITE, RED = '#0A0A0B', '#FFFFFF', '#FF3B1F'
D = 120            # 1 dot: the diamond's width, in font units (1000 per em)
H = D / 2
EN_SCALE = 0.83    # the Latin name is set a little smaller so the two scripts look the same size

_f = TTFont(FONT); _gs = _f.getGlyphSet(); _order = _f.getGlyphOrder()
_font = hb.Font(hb.Face(open(FONT, 'rb').read()))
num = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
def dia(cx, cy, h=H): return f'M{num(cx)} {num(cy - h)}L{num(cx + h)} {num(cy)}L{num(cx)} {num(cy + h)}L{num(cx - h)} {num(cy)}Z'

def word(text, scale=1.0):
    """Letters as outlines with every dot redrawn as a diamond. Returns path data, the dots' centres and the ink box."""
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(_font, buf, {})
    x, body, dots, xs, ys = 0, [], [], [], []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        rec = DecomposingRecordingPen(_gs); _gs[_order[info.codepoint]].draw(rec)
        cs, cur = [], []
        for op, a in rec.value:
            cur.append((op, a))
            if op in ('closePath', 'endPath'): cs.append(cur); cur = []
        boxes = []
        for c in cs:
            pts = [q for _, a in c for q in a]; boxes.append((min(q[0] for q in pts), min(q[1] for q in pts), max(q[0] for q in pts), max(q[1] for q in pts)))
        ox = x + pos.x_offset
        for c, b in zip(cs, boxes):
            small = b[2] - b[0] < 115 and b[3] - b[1] < 115
            apart = all(o is b or b[2] < o[0] or b[0] > o[2] or b[3] < o[1] or b[1] > o[3] for o in boxes if o is b or not (o[2] - o[0] < 115 and o[3] - o[1] < 115))
            if small and apart:                                   # a dot: redraw it as a diamond
                dots.append([((b[0] + b[2]) / 2 + ox) * scale, -((b[1] + b[3]) / 2) * scale])
            else:
                pen = SVGPathPen(None, ntos=num); tp = TransformPen(pen, (scale, 0, 0, -scale, ox * scale, 0))
                for op, a in c: getattr(tp, op)(*a)
                body.append(pen.getCommands())
                xs += [(b[0] + ox) * scale, (b[2] + ox) * scale]; ys += [-b[3] * scale, -b[1] * scale]
        x += pos.x_advance
    dots.sort()
    for i in range(len(dots) - 1):                                # a pair of dots (ت): open them a little so the diamonds never touch
        if abs(dots[i][1] - dots[i + 1][1]) < 1 and dots[i + 1][0] - dots[i][0] < D * scale + 8:
            dots[i][0] -= 8 * scale; dots[i + 1][0] += 8 * scale
    return dict(d=''.join(body), dots=dots, box=(min(xs), min(ys), max(xs), max(ys)), scale=scale)

FA = word('جستحو')                      # «ح» is «ج» without its dot: the word with the dot of «جو» gone
EN = word('jostuȷoo', EN_SCALE)         # «ȷ» is j without its dot

def fill(role, var): return f'style="fill:var(--{role})"' if var else f'fill="{{{role}}}"'
def letters(W, var, dx=0.0, dy=0.0):
    h = H * W['scale']
    m = f'<path d="{W["d"]}{"".join(dia(x, y, h) for x, y in W["dots"])}" {fill("ink", var)}/>'
    return f'<g transform="translate({num(dx)} {num(dy)})">{m}</g>' if dx or dy else m

def comp_fa(var):
    b = FA['box']; cx = b[0] - D - H                               # one dot of air, then the Dot, sitting on the baseline
    return dict(markup=letters(FA, var) + f'<path d="{dia(cx, -H)}" {fill("dot", var)}/>', box=(cx - H, b[1] - 0, b[2], b[3]), dot=(cx, -H, H), unit=D)
def comp_en(var):
    b = EN['box']; d = D * EN_SCALE; cx = b[2] + d + d / 2
    return dict(markup=letters(EN, var) + f'<path d="{dia(cx, -d / 2, d / 2)}" {fill("dot", var)}/>', box=(b[0], b[1], cx + d / 2, b[3]), dot=(cx, -d / 2, d / 2), unit=d)
def comp_lockup(var):
    """Both names on one line, meeting at a single dot: English arrives from the left, Persian from the right."""
    eb, fb = EN['box'], FA['box']
    cx = eb[2] + D + H; fx = cx + H + D - fb[0]
    m = letters(EN, var) + f'<path d="{dia(cx, -H)}" {fill("dot", var)}/>' + letters(FA, var, fx)
    return dict(markup=m, box=(eb[0], min(eb[1], fb[1]), fx + fb[2], max(eb[3], fb[3])), dot=(cx, -H, H), unit=D)
def comp_stacked(var):
    """Persian above English, each with its own dot ahead of it."""
    f, e = comp_fa(var), comp_en(var); fb, eb = f['box'], e['box']
    dy = fb[3] - eb[1] + D * 1.4; dx = (fb[0] + fb[2]) / 2 - (eb[0] + eb[2]) / 2
    return dict(markup=f['markup'] + f'<g transform="translate({num(dx)} {num(dy)})">{e["markup"]}</g>', box=(min(fb[0], eb[0] + dx), fb[1], max(fb[2], eb[2] + dx), eb[3] + dy), unit=D)
def comp_dot(var, h=100):
    return dict(markup=f'<path d="{dia(0, 0, h)}" {fill("dot", var)}/>', box=(-h, -h, h, h), unit=2 * h)

COMPONENTS = {'dot': comp_dot, 'wordmark-fa': comp_fa, 'wordmark-en': comp_en, 'lockup': comp_lockup, 'lockup-stacked': comp_stacked}
THEMES = {'on-black': (BLACK, WHITE, RED), 'on-white': (WHITE, BLACK, RED)}        # ground: (background, letters, dot)

def export(key, theme):
    comp = COMPONENTS[key](False); bg, ink, dot = THEMES[theme]; b = comp['box']; p = comp['unit']      # clear space: 1 dot
    x, y, w, h = b[0] - p, b[1] - p, b[2] - b[0] + 2 * p, b[3] - b[1] + 2 * p
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{num(x)} {num(y)} {num(w)} {num(h)}">{comp["markup"].replace("{ink}", ink).replace("{dot}", dot)}</svg>\n'

if __name__ == '__main__':
    od = sys.argv[1]; os.makedirs(od, exist_ok=True)
    for key in COMPONENTS:
        for t in THEMES:
            open(f'{od}/jostujoo-{key}-{t}.svg', 'w').write(export(key, t))
    icon = lambda bg, dot, r: (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -320 640 640"><rect x="-320" y="-320" width="640" height="640" rx="{r}" fill="{bg}"/>'
                               f'<path d="{dia(0, 0, 92)}" fill="{dot}"/></svg>\n')
    open(f'{od}/favicon.svg', 'w').write(icon(BLACK, RED, 140))
    open(f'{od}/avatar-black.svg', 'w').write(icon(BLACK, RED, 0))
    open(f'{od}/avatar-white.svg', 'w').write(icon(WHITE, RED, 0))
    open(f'{od}/avatar-red.svg', 'w').write(icon(RED, WHITE, 0))
    marks = {}
    for key in COMPONENTS:
        c = COMPONENTS[key](True)
        marks[key] = {k: ([round(float(x), 1) for x in v] if isinstance(v, tuple) else v) for k, v in c.items()}
    json.dump(marks, open(os.path.join(HERE, 'marks.json'), 'w'), ensure_ascii=False)
    print('wrote', od, 'and marks.json')
