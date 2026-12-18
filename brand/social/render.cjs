// Renders every template in templates.cjs to an upload-ready file in export/.
//   node brand/social/render.cjs            all of them
//   node brand/social/render.cjs instagram  only files whose name contains "instagram"
// Needs Playwright (npm i playwright) and an internet connection for the fonts.
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { TEMPLATES } = require('./templates.cjs');

const HERE = __dirname, OUT = path.join(HERE, 'export'), only = process.argv[2];
const FONTS = 'https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500&family=Inter:wght@400;500;600&family=Vazirmatn:wght@300;400;500&display=swap';
const CSS = `
:root { --black: #0a0a0b; --white: #ffffff; --mist: #f5f5f3; --grey: #86868b; --line: #2a2a2d; --red: #ff3b1f; }
* { box-sizing: border-box; } html, body { margin: 0; background: transparent; }
.g-black { --bg: var(--black); --ink: var(--white); --ink2: #a1a1a6; --rule: var(--line); }
.g-white { --bg: var(--white); --ink: #1d1d1f; --ink2: #6e6e73; --rule: #d9d9d6; }
.g-mist { --bg: var(--mist); --ink: #1d1d1f; --ink2: #6e6e73; --rule: #d9d9d6; }
.card { position: relative; overflow: hidden; container-type: inline-size; background: var(--bg); color: var(--ink); }
.card.clear { background: transparent; }
.card > * { position: absolute; margin: 0; }
.fr { object-fit: cover; display: block; }
.shade { background: linear-gradient(to bottom, rgba(10,10,11,0) 0, rgba(10,10,11,.5) 55%, rgba(10,10,11,.92) 100%); }
.dot { aspect-ratio: 1; background: var(--red); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
.stop { display: inline-block; width: .21em; aspect-ratio: 1; margin-inline-start: .14em; vertical-align: -.03em; background: var(--red); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
.mark { --ink: currentColor; --dot: var(--red); height: auto; overflow: visible; display: block; }
.d { font-family: 'Alexandria', 'Vazirmatn', sans-serif; font-weight: 300; line-height: 1.1; letter-spacing: -.02em; }
.d.fa { direction: rtl; letter-spacing: 0; line-height: 1.5; }
.t { font-family: 'Inter', 'Vazirmatn', sans-serif; font-weight: 400; line-height: 1.5; color: var(--ink2); }
.t.fa { font-family: 'Vazirmatn', 'Inter', sans-serif; direction: rtl; line-height: 1.9; }
.cap { font: 500 1.7cqw/1.5 'Inter', sans-serif; letter-spacing: .14em; text-transform: uppercase; color: var(--ink2); }
.guide { border: .16cqw dashed #55555a; }
`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const base = path.join(HERE, '_render.html');                      // written next to the templates so ../frames/ resolves
  for (const t of TEMPLATES) {
    if (only && !t.file.includes(only)) continue;
    const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>${CSS}</style></head>
<body><div class="card g-${t.ground}${t.transparent ? ' clear' : ''}" style="width:${t.w}px;height:${t.h}px">${t.html}</div></body></html>`;
    fs.writeFileSync(base, html);
    await page.setViewportSize({ width: t.w, height: t.h });
    await page.goto('file://' + base);
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    const out = path.join(OUT, t.file); fs.mkdirSync(path.dirname(out), { recursive: true });
    const jpg = out.endsWith('.jpg');
    await page.screenshot({ path: out, type: jpg ? 'jpeg' : 'png', ...(jpg ? { quality: 90 } : {}), omitBackground: !!t.transparent, clip: { x: 0, y: 0, width: t.w, height: t.h } });
    console.log(t.file, `${t.w}×${t.h}`, Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  fs.unlinkSync(base);
  await browser.close();
})();
