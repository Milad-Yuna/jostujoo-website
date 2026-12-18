// Renders every template in templates.cjs to an upload-ready file in export/.
//   node brand/social/render.cjs            all of them
//   node brand/social/render.cjs instagram  only files whose name contains "instagram"
// Needs Playwright (npm i playwright) and an internet connection for the fonts.
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { TEMPLATES } = require('./templates.cjs');

const HERE = __dirname, OUT = path.join(HERE, 'export'), only = process.argv[2];
const FONTS = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Archivo:wdth,wght@62..125,400..900&family=Noto+Nastaliq+Urdu:wght@400..700&family=Vazirmatn:wght@400..900&display=swap';
const CSS = `
:root { --c-ink: #15120F; --c-paper: #EFE6D2; --c-red: #E5301C;
  --fa-display: 'Amiri', serif; --fa-text: 'Vazirmatn', sans-serif; --fa-verse: 'Noto Nastaliq Urdu', serif; --la: 'Archivo', sans-serif; }
* { box-sizing: border-box; } html, body { margin: 0; background: transparent; }
.g-paper { --bg: var(--c-paper); --ink: var(--c-ink); --dot: var(--c-red); }
.g-ink { --bg: var(--c-ink); --ink: var(--c-paper); --dot: var(--c-red); }
.g-red { --bg: var(--c-red); --ink: var(--c-ink); --dot: var(--c-paper); }
.card { position: relative; overflow: hidden; container-type: inline-size; background: var(--bg); color: var(--ink); }
.card.clear { background: transparent; }
.card > * { position: absolute; margin: 0; }
.ht { object-fit: cover; }
.dot { aspect-ratio: 1; background: var(--dot); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
.stop { display: inline-block; width: .34em; aspect-ratio: 1; margin-inline-start: .3em; vertical-align: .08em; background: var(--dot); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
.plate { background: var(--bg); }
.plate > * { position: static; }
.mark { height: auto; overflow: visible; }
.t-fa { font-family: var(--fa-display); font-weight: 700; line-height: 1.15; direction: rtl; }
.t-la { font-family: var(--la); font-stretch: 66%; font-weight: 900; text-transform: uppercase; line-height: .9; direction: ltr; }
.t-cap { font: 600 1.7cqw/1.7 var(--la); letter-spacing: .2em; text-transform: uppercase; direction: ltr; }
.t-txt { font-family: var(--fa-text); font-weight: 600; line-height: 1.6; }
.t-verse { font-family: var(--fa-verse); direction: rtl; text-align: center; line-height: 2.5; }
`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const base = path.join(HERE, '_render.html');                      // written next to the templates so ../art/ resolves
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
    await page.screenshot({ path: out, type: jpg ? 'jpeg' : 'png', ...(jpg ? { quality: 92 } : {}), omitBackground: !!t.transparent, clip: { x: 0, y: 0, width: t.w, height: t.h } });
    console.log(t.file, `${t.w}×${t.h}`, Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  fs.unlinkSync(base);
  await browser.close();
})();
