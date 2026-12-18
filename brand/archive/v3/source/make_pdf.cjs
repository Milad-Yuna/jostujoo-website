// Saves the brand bible as PDF: brand/pdf/jostujoo-brand-bible-fa.pdf and -en.pdf.
// Each band of the page (cover, each chapter, each coloured strip) becomes one PDF page of its own height,
// so no poster or mock-up is ever cut in two.
//   node brand/source/make_pdf.cjs        (needs Playwright, Python with pypdf, and an internet connection for the fonts)
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const BRAND = path.join(__dirname, '..'), OUT = path.join(BRAND, 'pdf'), TMP = path.join(OUT, '_parts'), W = 1300;

(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  const shell = path.join(BRAND, '_pdf.html');
  fs.writeFileSync(shell, '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>' +
    fs.readFileSync(path.join(BRAND, 'brand-bible.html'), 'utf8') + '</body></html>');
  const browser = await chromium.launch();
  for (const lang of ['fa', 'en']) {
    const page = await browser.newPage({ viewport: { width: W, height: 1000 } });
    await page.emulateMedia({ media: 'screen' });
    await page.goto('file://' + shell);
    if (lang === 'en') await page.click('#lang-toggle');
    await page.addStyleTag({ content: '.bar{display:none!important} html{scroll-behavior:auto!important} body.one>*{display:none!important} body.one>.show{display:block!important} @page{margin:0} .reel-strip{flex-wrap:wrap!important;overflow:visible!important} .reel-strip img{height:168px!important} .scroll{overflow:visible!important}' });
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); })); });
    // the cover and the contents share the first page; every other band gets its own
    const groups = await page.evaluate(() => {
      const bands = [...document.body.children].filter((e) => e.matches('header.cover, nav.band, section.band, footer.band'));
      bands.forEach((e, i) => e.dataset.pdf = i < 2 ? 0 : i - 1);
      return [...new Set(bands.map((e) => +e.dataset.pdf))];
    });
    const parts = [];
    for (const g of groups) {
      const h = await page.evaluate((g) => {
        document.body.classList.add('one');
        document.querySelectorAll('[data-pdf]').forEach((e) => e.classList.toggle('show', +e.dataset.pdf === g));
        return Math.ceil([...document.querySelectorAll('.show')].reduce((s, e) => s + e.getBoundingClientRect().height, 0));
      }, g);
      const f = path.join(TMP, `${lang}-${String(g).padStart(2, '0')}.pdf`);
      await page.pdf({ path: f, width: W + 'px', height: h + 'px', printBackground: true, pageRanges: '1' });
      parts.push(f);
    }
    await page.close();
    const out = path.join(OUT, `jostujoo-brand-bible-${lang}.pdf`);
    execFileSync('python3', ['-c', `
import sys
from pypdf import PdfWriter, PdfReader
w = PdfWriter()
for f in sys.argv[2:]:
    for p in PdfReader(f).pages: w.add_page(p)
w.add_metadata({'/Title': 'Jostujoo Brand Bible', '/Author': 'Jostujoo'})
w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)      # pictures used on several pages are stored once
w.write(sys.argv[1])
`, out, ...parts]);
    console.log(path.basename(out), parts.length, 'pages', (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
  }
  await browser.close();
  fs.rmSync(TMP, { recursive: true, force: true }); fs.unlinkSync(shell);
})();
