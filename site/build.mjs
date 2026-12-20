// Jostujoo website build. No dependencies: `node build.mjs`
//   dist/     the real site, ready for any static host
//   preview/  a self-contained copy (CSS and JS inlined) used for review links
// The two languages are equals. English is served at /, Persian at /fa/. A first visit follows the browser's
// language, and the language a visitor picks is remembered.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as P from './src/pages.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(HERE, p), 'utf8');
const brand = (p) => readFileSync(join(HERE, '..', 'brand', p), 'utf8');
const marks = JSON.parse(brand('source/marks.json'));
const CSS = read('src/site.css');
const JS = read('src/site.js');
const FAVICON = brand('logo/favicon.svg');
// The fonts live with the site (fonts/, fetched once by tools/fetch_fonts.mjs), so no visitor depends on another
// company's server to see the right letters. `faces(dir)` writes their @font-face rules for files found under `dir`.
const FACES = JSON.parse(read('fonts/fonts.json'));
const faces = (dir) => FACES.map((f) => `@font-face { font-family: '${f.family}'; font-style: normal; font-weight: ${f.weight}; font-display: swap; ` +
  `src: url(${dir}${f.file}) format('woff2'); unicode-range: ${f.range}; }`).join('\n') + '\n';
// The two files a page cannot be read without are asked for at once: the headline and text faces of its language.
const FIRST = { en: ['alexandria-latin.woff2', 'inter-latin.woff2'], fa: ['alexandria-arabic.woff2', 'vazirmatn-arabic.woff2'] };
const PAGES = ['home', 'work', 'studio', 'contact', 'lost'];
const LANGS = ['en', 'fa'];
const SITE_URL = 'https://jostujoo.studio';   // placeholder until the domain is connected
const BASE = '/';                             // where the site sits on its host; only the 404 page needs it

const fileOf = (mode, lang, page) => (lang === 'fa' ? 'fa/' : '') +
  (page === 'home' ? 'index.html' : page === 'lost' ? (mode === 'site' ? '404.html' : 'lost/index.html') : page + '/index.html');
const urlOf = (lang, page) => (lang === 'fa' ? '/fa/' : '/') + (page === 'home' ? '' : page + '/');

// A logo from brand/source/marks.json. The letters take the text colour; the Dot is always red.
function mark(name, label = '') {
  const m = marks[name]; const [x0, y0, x1, y1] = m.box;
  return `<svg class="mark" viewBox="${x0} ${y0} ${(x1 - x0).toFixed(1)} ${(y1 - y0).toFixed(1)}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>${m.markup}</svg>`;
}

function ctxFor(mode, lang, page) {
  const from = fileOf(mode, lang, page);
  const rel = (to) => relative(dirname(from), to) || '.';
  const absolute = mode === 'site' && page === 'lost';          // a 404 page is served at any address, so it cannot use relative links
  const href = (p, l = lang) => absolute ? BASE + urlOf(l, p).slice(1)
    : mode === 'site' ? (rel(dirname(fileOf(mode, l, p))) + '/').replace(/^\.\/$/, './')
    : rel(fileOf(mode, l, p));
  const asset = (p) => absolute ? BASE + p : rel(p);
  const t = (fa, en) => (lang === 'fa' ? fa : en);
  return { mode, lang, page, t, href, asset, mark };
}

function header(c) {
  const { t, href, page, lang } = c; const other = lang === 'fa' ? 'en' : 'fa';
  return `<header class="site-head"><div class="wrap">
  <a class="logo" href="${href('home')}" aria-label="${t('جستجو، خانه', 'Jostujoo, home')}">${mark('wordmark-' + lang)}</a>
  <nav aria-label="${t('اصلی', 'Main')}"><ul>
    ${P.NAV.map((p) => `<li><a href="${href(p)}"${p === page ? ' aria-current="page"' : ''}>${t(...P.NAMES[p])}</a></li>`).join('')}
    <li><a class="lang" data-lang="${other}" href="${href(page === 'lost' ? 'home' : page, other)}" hreflang="${other}" lang="${other}">${lang === 'fa' ? 'English' : 'فارسی'}</a></li>
  </ul></nav>
</div></header>`;
}

function footer(c) {
  const { t, href } = c;
  return `<footer class="site-foot"><div class="wrap">
  <div class="foot-big">${mark('lockup', 'Jostujoo · جستجو')}</div>
  <div class="foot-top">
    <p>${t('استودیوی فیلم هوش مصنوعی', 'AI film studio')}</p>
    <ul>${['home', ...P.NAV].map((p) => `<li><a href="${href(p)}">${p === 'home' ? t('خانه', 'Home') : t(...P.NAMES[p])}</a></li>`).join('')}</ul>
    <p class="mail lat">${P.EMAIL}</p>
  </div>
  <div class="foot-base"><span>${t('© ۱۴۰۵ جستجو', '© 2026 Jostujoo')}</span><span>${t('ساخته‌شده با هوش مصنوعی، با کارگردانی انسان.', 'Made with AI, directed by people.')}</span></div>
</div></footer>`;
}

function player(c) {
  const { t } = c;
  return `<dialog class="player" aria-label="${t('پخش فیلم', 'Film player')}">
  <div class="player-bar"><p><b class="p-title"></b><span class="p-kind"></span></p><button type="button" class="btn" data-close>${t('بستن', 'Close')}</button></div>
  <div class="player-screen"><video controls playsinline hidden></video><img alt="" hidden></div>
  <p class="player-note" hidden>${t('این یک قاب نمونه است. فیلم‌های جستجو به‌زودی همین‌جا پخش می‌شوند.', 'This is a sample frame. Jostujoo\'s films will play right here soon.')}</p>
</dialog>`;
}

function render(mode, lang, page) {
  const c = ctxFor(mode, lang, page);
  const title = c.t(...P.TITLES[page]); const desc = c.t(...P.DESC[page]);
  // The home page opens with the logo sting, once per visit and never for someone who asked for less motion.
  const STING = page === 'home' ? '(function(){var s=1;try{s=!sessionStorage.getItem("sting");sessionStorage.setItem("sting","1")}catch(e){}if(s&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-on")})();' : '';
  const sting = page === 'home' ? `<div class="sting" aria-hidden="true">${mark('lockup')}</div>` : '';
  const body = sting + `<a class="skip" href="#main">${c.t('پرش به محتوا', 'Skip to content')}</a>` + header(c) + `<main id="main">${P[page](c)}</main>` + footer(c) + player(c);
  const alt = page === 'lost' ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${SITE_URL}${urlOf(lang, page)}">` + LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${urlOf(l, page)}">`).join('') +
      `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${urlOf('en', page)}">`;
  const meta = `<meta name="description" content="${desc}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">` +
    `<meta property="og:image" content="${SITE_URL}/media/og.jpg"><meta property="og:type" content="website"><meta name="theme-color" content="#0A0A0B">`;
  const fontDir = c.asset('assets/fonts') + '/';
  const fonts = FIRST[lang].map((f) => `<link rel="preload" href="${fontDir}${f}" as="font" type="font/woff2" crossorigin>`).join('');
  const dir = lang === 'fa' ? 'rtl' : 'ltr';
  if (mode === 'site') {
    // English pages send a visitor to the Persian twin when they chose Persian before, or on a first visit from a Persian browser.
    const follow = lang === 'en' && page !== 'lost'
      ? `<script>try{var l=localStorage.getItem("lang");if(l==="fa"||(!l&&/^fa/i.test(navigator.language||"")))location.replace("${c.href(page, 'fa')}")}catch(e){}</script>` : '';
    return `<!doctype html>\n<html lang="${lang}" dir="${dir}" class="no-js"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${title}</title>${follow}${STING ? `<script>${STING}</script>` : ''}${meta}${alt}
<link rel="icon" href="${c.asset('favicon.svg')}" type="image/svg+xml">${fonts}<link rel="stylesheet" href="${c.asset('assets/site.css')}"></head>
<body>${body}<script src="${c.asset('assets/site.js')}" defer></script></body></html>\n`;
  }
  const setRoot = `<script>document.documentElement.lang="${lang}";document.documentElement.dir="${dir}";document.documentElement.classList.add("no-js");${STING}</script>`;
  const favicon = `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(FAVICON.trim())}">`;
  const inner = `${meta}${favicon}${fonts}<style>${faces(fontDir)}${CSS}</style>${setRoot}${body}<script>${JS}</script>`;
  if (fileOf(mode, lang, page) === 'index.html') {     // review link entry page: the host adds the document shell
    return `<title>Jostujoo Website</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n${inner}\n`;
  }
  return `<!doctype html>\n<html lang="${lang}" dir="${dir}" class="no-js"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${title}</title></head><body>${inner}</body></html>\n`;
}

for (const mode of ['site', 'preview']) {
  const out = join(HERE, mode === 'site' ? 'dist' : 'preview');
  rmSync(out, { recursive: true, force: true });
  for (const lang of LANGS) for (const page of PAGES) {
    const f = join(out, fileOf(mode, lang, page)); mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, render(mode, lang, page));
  }
  if (existsSync(join(HERE, 'media'))) cpSync(join(HERE, 'media'), join(out, 'media'), { recursive: true });
  cpSync(join(HERE, 'fonts'), join(out, 'assets/fonts'), { recursive: true, filter: (f) => !f.endsWith('.json') });
  if (mode === 'site') {
    writeFileSync(join(out, 'assets/site.css'), faces('fonts/') + CSS); writeFileSync(join(out, 'assets/site.js'), JS);
    writeFileSync(join(out, 'favicon.svg'), FAVICON);
    writeFileSync(join(out, '.nojekyll'), '');
  }
}
console.log('built dist/ and preview/ ·', PAGES.length * LANGS.length, 'pages each');
