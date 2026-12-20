"""Build the Jostujoo brand bible (identity v4) from the parts in bible/.

    python3 build_bible.py ../brand-bible.html        (needs fonts/Alexandria-300.ttf: run fetch_fonts.sh once)

The book carries its own fonts: the WOFF2 files in ../fonts/web/, the same ones the website serves (site/fonts/, fetched
by site/tools/fetch_fonts.mjs). Each build copies them across, so the page loads nothing from any other server.

Template syntax, kept deliberately small:
  [[فارسی||English]]      a string written twice, natively; the page shows the one for its language
  [[فارسی||English]]{{dot}}   the same, ending in the Dot (kept on the line of the last word)
  {{mark:lockup}}         a logo from marks.json, drawn in the current ground's text colour, the Dot in red
  {{fig:anatomy-fa}}      a diagram drawn here from the logo's real geometry (see FIGURES)
  {{n:fa-width}}          a number measured from the artwork (see NUMBERS)
  {{fonts}}               the @font-face rules for the files in ../fonts/web/
"""
import os, re, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_logo import word, FA, EN, D, H, EN_SCALE, dia, num

HERE = os.path.dirname(os.path.abspath(__file__))
M = json.load(open(os.path.join(HERE, 'marks.json')))
PARTS = ['00-head.html', '01-brand.html', '02-system.html', '03-applications.html', '04-foot.html']
INK = 'style="fill:var(--ink)"'; DOT = 'style="fill:var(--dot)"'
GUIDE = 'fill="none" style="stroke:var(--guide)" stroke-width="7" stroke-dasharray="24 20"'

def missing(full, cut):
    """The dot that the full word has and the logo's word does not: the empty place."""
    for x, y in full['dots']:
        if all(abs(x - a) > 8 or abs(y - b) > 8 for a, b in cut['dots']): return x, y
    raise SystemExit('could not find the missing dot')
HOME_FA = missing(word('جستجو'), FA)
HOME_EN = missing(word('jostujoo', EN_SCALE), EN)

def svg(body, box, pad=0, label=''):
    x0, y0, x1, y1 = box
    return (f'<svg class="fig" viewBox="{num(x0 - pad)} {num(y0 - pad)} {num(x1 - x0 + 2 * pad)} {num(y1 - y0 + 2 * pad)}" role="img" aria-label="{label}">{body}</svg>')
def tag(n, x, y):          # a small numbered marker that the caption under the figure explains
    return (f'<circle cx="{num(x)}" cy="{num(y)}" r="92" fill="none" style="stroke:var(--guide)" stroke-width="6"/>'
            f'<text x="{num(x)}" y="{num(y + 38)}" text-anchor="middle" font-size="108" font-family="Inter, sans-serif" style="fill:var(--ink)">{n}</text>')

def fig_anatomy(lang):
    """A wordmark with its empty place marked (1) and the Dot waiting ahead of the word (2)."""
    m = M['wordmark-' + lang]; b = m['box']; dx, dy, dh = m['dot']
    hx, hy = HOME_FA if lang == 'fa' else HOME_EN
    hh = dh * 1.45
    low = b[3] + 260; high = b[1] - 260
    body = m['markup'] + f'<path d="{dia(hx, hy, hh)}" {GUIDE}/>'
    if lang == 'fa':       # the empty place is under the letter, the Dot is on the baseline: both tags go below
        body += f'<path d="M{num(hx)} {num(hy + hh)}V{num(low - 100)}" {GUIDE}/>' + tag(1, hx, low)
        body += f'<path d="M{num(dx)} {num(dy + dh)}V{num(low - 100)}" {GUIDE}/>' + tag(2, dx, low)
        box = (b[0] - 100, b[1], b[2], low + 100)
    else:                  # the empty place is above the j
        body += f'<path d="M{num(hx)} {num(hy - hh)}V{num(high + 100)}" {GUIDE}/>' + tag(1, hx, high)
        body += f'<path d="M{num(dx)} {num(dy - dh)}V{num(high + 100)}" {GUIDE}/>' + tag(2, dx, high)
        box = (b[0], high - 100, b[2] + 100, b[3])
    return svg(body, box, 20, 'The wordmark, its empty place and its dot')

def fig_clear():
    """Clear space: one dot on every side of the lockup."""
    m = M['lockup']; b = m['box']; u = m['unit']
    x0, y0, x1, y1 = b[0] - u, b[1] - u, b[2] + u, b[3] + u
    body = f'<rect x="{num(x0)}" y="{num(y0)}" width="{num(x1 - x0)}" height="{num(y1 - y0)}" {GUIDE}/>'
    body += f'<rect x="{num(b[0])}" y="{num(b[1])}" width="{num(b[2] - b[0])}" height="{num(b[3] - b[1])}" {GUIDE} opacity=".5"/>'
    for cx, cy in ((x0 + u / 2, (y0 + y1) / 2), (x1 - u / 2, (y0 + y1) / 2), ((x0 + x1) / 2, y0 + u / 2), ((x0 + x1) / 2, y1 - u / 2)):
        body += f'<path d="{dia(cx, cy, u / 2)}" fill="none" style="stroke:var(--dot)" stroke-width="6"/>'
    return svg(body + m['markup'], (x0, y0, x1, y1), 12, 'Clear space of one dot')

def fig_measure():
    """The Persian wordmark measured with its own dot: one dot of air before the Dot, and the word's width in dots."""
    m = M['wordmark-fa']; b = m['box']; u = m['unit']; dx, dy, dh = m['dot']; fb = FA['box']
    body = m['markup'] + f'<path d="{dia(dx + u, dy, dh)}" fill="none" style="stroke:var(--dot)" stroke-width="6"/>'     # the one-dot gap
    y = b[3] + u * 1.3; n = int((fb[2] - fb[0]) / u + .999)
    for i in range(n):
        body += f'<path d="{dia(fb[2] - u / 2 - i * u, y, u / 2 * .86)}" fill="none" style="stroke:var(--guide)" stroke-width="5"/>'
    return svg(body, (b[0], b[1], b[2], y + u / 2), 20, 'The wordmark measured in dots')

def dont(kind):
    m = M['wordmark-fa']; b = m['box']; u = m['unit']; dx, dy, dh = m['dot']
    ink = f'<path d="{FA["d"]}{"".join(dia(x, y) for x, y in FA["dots"])}" {INK}/>'
    red = f'<path d="{dia(dx, dy, dh)}" {DOT}/>'
    box = list(b)
    if kind == 'home': body = ink + f'<path d="{dia(HOME_FA[0], HOME_FA[1])}" {DOT}/>'                    # the dot put back
    elif kind == 'round': body = ink + f'<circle cx="{num(dx)}" cy="{num(dy)}" r="{num(dh * .82)}" {DOT}/>'
    elif kind == 'red': body = ink.replace(INK, DOT) + red
    elif kind == 'behind':                                                                              # the dot at the wrong end
        bx = b[2] + u + dh; body = ink + f'<path d="{dia(bx, dy, dh)}" {DOT}/>'; box[0] = FA['box'][0]; box[2] = bx + dh
    elif kind == 'two': body = ink + red + f'<path d="{dia(dx - u * 1.6, dy, dh)}" {DOT}/>'; box[0] = dx - u * 1.6 - dh
    elif kind == 'stretch':
        cx = (b[0] + b[2]) / 2
        body = f'<g transform="translate({num(cx)} 0) scale(1.28 1) translate({num(-cx)} 0)">{ink}{red}</g>'
        box[0] = cx - (cx - b[0]) * 1.28; box[2] = cx + (b[2] - cx) * 1.28
    return svg(body, box, u * .5)

FIGURES = {'anatomy-fa': lambda: fig_anatomy('fa'), 'anatomy-en': lambda: fig_anatomy('en'), 'clear': fig_clear, 'measure': fig_measure,
           **{f'dont-{k}': (lambda k=k: dont(k)) for k in ('home', 'round', 'red', 'behind', 'two', 'stretch')}}

fa_digits = lambda s: str(s).translate(str.maketrans('0123456789.', '۰۱۲۳۴۵۶۷۸۹٫'))
def both(s): return f'<span class="fa" lang="fa">{fa_digits(s)}</span><span class="en" lang="en">{s}</span>'
NUMBERS = {
    'fa-width': both(f'{(FA["box"][2] - FA["box"][0]) / D:.1f}'),
    'fa-height': both(f'{(FA["box"][3] - FA["box"][1]) / D:.1f}'),
    'en-scale': both(f'{EN_SCALE * 100:.0f}'),
}

def mark(key):
    m = M[key]; b = m['box']
    return f'<svg class="mark mark-{key}" viewBox="{num(b[0])} {num(b[1])} {num(b[2] - b[0])} {num(b[3] - b[1])}" role="img" aria-label="Jostujoo">{m["markup"]}</svg>'

DOTEL = '<i class="dot" aria-hidden="true"></i>'
def end(s): return re.sub(r'(\S+)\s*$', lambda m: f'<span class="nb">{m.group(1)}{DOTEL}</span>', s, count=1)
def two(fa, en): return f'<span class="fa" lang="fa">{fa}</span><span class="en" lang="en">{en}</span>'

def fonts():
    """@font-face rules for the book's own font files. They are copied from the website's when that folder is here."""
    web = os.path.join(HERE, '..', 'fonts', 'web'); site = os.path.join(HERE, '..', '..', 'site', 'fonts')
    if os.path.isdir(site):
        shutil.rmtree(web, ignore_errors=True); shutil.copytree(site, web)
    faces = json.load(open(os.path.join(web, 'fonts.json'), encoding='utf8'))
    return '\n'.join(f"@font-face {{ font-family: '{f['family']}'; font-style: normal; font-weight: {f['weight']}; font-display: swap; "
                     f"src: url(fonts/web/{f['file']}) format('woff2'); unicode-range: {f['range']}; }}" for f in faces)

def build():
    html = ''.join(open(os.path.join(HERE, 'bible', p), encoding='utf8').read() for p in PARTS)
    html = html.replace('{{fonts}}', fonts())
    html = re.sub(r'<p class="no">(\d+)</p>', lambda m: f'<p class="no">{both(m.group(1))}</p>', html)      # chapter numbers in each language's digits
    html = re.sub(r'\{\{mark:([\w-]+)\}\}', lambda m: mark(m.group(1)), html)
    html = re.sub(r'\{\{fig:([\w-]+)\}\}', lambda m: FIGURES[m.group(1)](), html)
    html = re.sub(r'\{\{n:([\w-]+)\}\}', lambda m: NUMBERS[m.group(1)], html)
    S = r'((?:(?!\[\[|\]\]|\|\|).)*)'                      # a string that does not run into the next macro
    html = re.sub(r'\[\[' + S + r'\|\|' + S + r'\]\]\{\{dot\}\}', lambda m: two(end(m.group(1)), end(m.group(2))), html, flags=re.S)
    html = re.sub(r'\[\[' + S + r'\|\|' + S + r'\]\]', lambda m: two(m.group(1), m.group(2)), html, flags=re.S)
    html = html.replace('{{dot}}', DOTEL)
    left = re.findall(r'\{\{[^}]*\}\}|\[\[|\]\]', html)
    if left: raise SystemExit(f'unresolved template tokens: {left[:5]}')
    return html

if __name__ == '__main__':
    out = sys.argv[1]
    open(out, 'w', encoding='utf8').write(build())
    print('wrote', out, os.path.getsize(out) // 1024, 'KB')
