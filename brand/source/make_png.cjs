// PNG copies of the logo, for places that do not take SVG (profile pictures, slides, video editors).
// Reads logo/*.svg and writes logo/png/<name>.png: wordmarks and lockups 3000 px on the long side with a clear
// background (the "on-black" files are the white logo, the "on-white" files the black one), the Dot, the avatars and
// the favicon 1024 px square.      node brand/source/make_png.cjs      (needs Playwright)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const LOGO = path.join(__dirname, '..', 'logo'), OUT = path.join(LOGO, 'png');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(), page = await browser.newPage();
  for (const file of fs.readdirSync(LOGO).filter((f) => f.endsWith('.svg')).sort()) {
    const svg = fs.readFileSync(path.join(LOGO, file), 'utf8');
    const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number);
    const long = /wordmark|lockup/.test(file) ? 3000 : 1024, k = long / Math.max(w, h);
    const W = Math.round(w * k), H = Math.round(h * k);
    await page.setViewportSize({ width: W, height: H });
    await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${W}px;height:${H}px}</style>${svg}`);
    await page.screenshot({ path: path.join(OUT, file.replace('.svg', '.png')), omitBackground: true });
    console.log(file.replace('.svg', '.png'), W + ' × ' + H);
  }
  await browser.close();
})();
