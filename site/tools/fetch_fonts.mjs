// The site's three fonts, kept with the site so that no visitor depends on Google to see the right letters.
// Fetches the variable WOFF2 files (Arabic-script, Latin and extended-Latin parts only) and their licences into
// fonts/, and writes fonts/fonts.json, which build.mjs turns into @font-face rules.
//     node tools/fetch_fonts.mjs      (needs a connection; run it again only to update the fonts)
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'fonts');
const FAMILIES = { Alexandria: '300..500', Inter: '400..600', Vazirmatn: '300..600' };   // family: the weights the site uses
const KEEP = ['arabic', 'latin', 'latin-ext'];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';   // a current browser gets WOFF2
const get = async (url) => { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (!r.ok) throw new Error(r.status + ' ' + url); return r; };

rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const css = await (await get('https://fonts.googleapis.com/css2?' + Object.entries(FAMILIES).map(([f, w]) => `family=${f}:wght@${w}`).join('&') + '&display=swap')).text();
const faces = [];
for (const [, subset, body] of css.matchAll(/\/\* ([\w-]+) \*\/\s*@font-face\s*\{([^}]+)\}/g)) {
  if (!KEEP.includes(subset)) continue;
  const pick = (re) => body.match(re)[1].trim();
  const family = pick(/font-family:\s*'([^']+)'/), weight = pick(/font-weight:\s*([^;]+);/), range = pick(/unicode-range:\s*([^;]+);/).replace(/\s+/g, ''), url = pick(/url\(([^)]+)\)/);
  const file = `${family.toLowerCase()}-${subset}.woff2`;
  writeFileSync(join(OUT, file), Buffer.from(await (await get(url)).arrayBuffer()));
  faces.push({ family, weight, subset, file, range });
}
for (const f of Object.keys(FAMILIES)) {
  writeFileSync(join(OUT, `OFL-${f.toLowerCase()}.txt`), await (await get(`https://raw.githubusercontent.com/google/fonts/main/ofl/${f.toLowerCase()}/OFL.txt`)).text());
}
writeFileSync(join(OUT, 'fonts.json'), JSON.stringify(faces, null, 1) + '\n');
console.log(faces.map((f) => `${f.file}  ${f.weight}`).join('\n'));
