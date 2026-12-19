// Jostujoo website pages. Every string is written twice, natively: t(فارسی, English).
// The two languages are equals: English is served at /, Persian at /fa/, and the first visit follows the browser's language.

import { WORKS, REEL, HOME_WORKS } from './works.mjs';

export const NAV = ['work', 'studio', 'contact'];
export const EMAIL = 'hello@jostujoo.studio';          // placeholder until the domain is registered

export const TITLES = {
  home: ['جستجو · استودیوی فیلم هوش مصنوعی', 'Jostujoo · AI film studio'],
  work: ['کارها · جستجو', 'Work · Jostujoo'],
  studio: ['استودیو · جستجو', 'Studio · Jostujoo'],
  contact: ['تماس · جستجو', 'Contact · Jostujoo'],
  lost: ['این صفحه گم شده · جستجو', 'This page is lost · Jostujoo'],
};
export const NAMES = { work: ['کارها', 'Work'], studio: ['استودیو', 'Studio'], contact: ['تماس', 'Contact'] };
export const DESC = {
  home: ['جستجو فیلم تبلیغاتی، فیلم برند، موزیک‌ویدیو و فیلم کوتاه می‌سازد. تصویر با هوش مصنوعی، تصمیم با ما.',
         'Commercials, brand films, music videos and short films by Jostujoo. AI makes the pictures. We make the decisions.'],
  work: ['کارهای جستجو: فیلم تبلیغاتی، فیلم برند، موزیک‌ویدیو و فیلم کوتاه.', 'Work by Jostujoo: commercials, brand films, music videos and short films.'],
  studio: ['جستجو استودیوی فیلم هوش مصنوعی است. هر قاب را یک انسان کارگردانی می‌کند.', 'Jostujoo is an AI film studio. A person directs every frame.'],
  contact: ['فیلمی در سر دارید؟ به جستجو بگویید دنبال چه می‌گردید.', 'Have a film in mind? Tell Jostujoo what you are looking for.'],
  lost: ['این صفحه پیدا نشد.', 'This page could not be found.'],
};

const byId = Object.fromEntries(WORKS.map((w) => [w.id, w]));
const dot = '<i class="dot" aria-hidden="true"></i>';           // the Dot as the full stop of a headline
// A headline whose words rise into place one after another. `stop` ends it with the Dot, kept beside the last word.
const rise = (s, stop = false) => { const ws = s.split(' '); return ws.map((w, i) =>
  `<span class="w" style="--i:${i}"><span>${w}${stop && i === ws.length - 1 ? dot : ''}</span></span>`).join(' '); };
// The same, set on chosen lines: each item of the array is one line of the headline.
const stack = (lines, stop = false) => { let i = 0; return lines.map((ln, k) => `<span class="ln">${ln.split(' ').map((w, j, ws) =>
  `<span class="w" style="--i:${i++}"><span>${w}${stop && k === lines.length - 1 && j === ws.length - 1 ? dot : ''}</span></span>`).join(' ')}</span>`).join(' '); };
const faNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const end = (s) => s.replace(/(\S+)$/, `<span class="nb">$1${dot}</span>`);   // the last word keeps its Dot beside it

const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
const field = (mode) => `<canvas class="field" data-field="${mode}" aria-hidden="true"></canvas>`;   // the living particle field behind a page head

function tile(c, w, big = false) {
  const { t, asset } = c;
  const title = t(...w.title), kind = t(...w.kind), src = asset(`media/frames/${w.id}.jpg`);
  return `<button class="tile${big ? ' big' : ''}" type="button" data-open data-id="${w.id}" data-cat="${slug(w.kind[1])}" data-title="${title}" data-kind="${kind}" data-film="${w.film ? asset(w.film) : ''}" data-frame="${src}"${w.sample ? ' data-sample' : ''}>
    <span class="tile-pic"><img src="${src}" loading="lazy" alt="" style="object-position:${w.focus[0] * 100}% ${w.focus[1] * 100}%"></span>
    <span class="tile-meta"><b>${title}</b><span>${kind}${w.sample ? ` · ${t('قاب نمونه', 'Sample frame')}` : ''}</span></span>
  </button>`;
}

// What we make, shown instead of told: one tall film panel per kind of work. The open panel is wide, the rest wait as strips.
const MAKE = [
  ['pomegranate', 'فیلم تبلیغاتی', 'Commercials', 'برای تلویزیون، سینما و شبکه‌های اجتماعی.', 'For television, cinema and social.'],
  ['falconer', 'فیلم برند', 'Brand films', 'داستان یک برند، در یک تا سه دقیقه.', 'A brand\'s story, in one to three minutes.'],
  ['singer', 'موزیک‌ویدیو', 'Music videos', 'فیلم، لوپ، کاور و تیزر برای یک آهنگ.', 'The film, the loops, the cover and the teasers for one song.'],
  ['road', 'فیلم کوتاه', 'Short films', 'فیلم‌های خود استودیو، برای جشنواره و پرده.', 'The studio\'s own films, made for festivals and the big screen.'],
  ['cinema', 'تیتراژ و تیزر', 'Titles and trailers', 'تیتراژ، تیزر و آنونس برای فیلم و سریال.', 'Title sequences, teasers and trailers for films and series.'],
];
const make = (c) => `<div class="panels" data-panels>${MAKE.map(([id, fa, en, dfa, den], i) => {
  const w = byId[id];
  return `<button class="panel${i ? '' : ' on'}" type="button" aria-pressed="${!i}">
    <img src="${c.asset(`media/frames/${id}.jpg`)}" loading="lazy" alt="" style="object-position:${w.focus[0] * 100}% ${w.focus[1] * 100}%">
    <span class="panel-txt"><small>${c.t('۰' + '۱۲۳۴۵'[i], '0' + (i + 1))}</small><b>${c.t(fa, en)}</b><span>${c.t(dfa, den)}</span></span>
  </button>`; }).join('')}</div>
  <p class="panels-note">${c.t('و هر چیز دیگری که تصویر متحرک باشد و با هوش مصنوعی ساخته شود.', 'And anything else that moves and can be made with AI.')}</p>`;

const couplet = (c) => `
<section class="couplet"><img src="${c.asset('media/frames/eye.jpg')}" loading="lazy" alt=""><div class="wrap">
  <p class="verse" lang="fa" dir="rtl">گفتند یافت می‌نشود، جُسته‌ایم ما<br>گفت آنکه یافت می‌نشود، آنم آرزوست</p>
  ${c.lang === 'en' ? '<p class="verse-en">“They said: it cannot be found, we have searched.<br>He said: what cannot be found is what I long for.”</p>' : ''}
  <p class="eyebrow">${c.t('مولانا · دیوان شمس', 'Rumi · Divan-e Shams')}</p>
</div></section>`;

const question = (c) => `
<section class="band black ask"><div class="wrap">
  <h2 class="display xl wds">${rise(c.t('دنبال چه می‌گردید؟', 'What are you looking for?'))}</h2>
  <p class="lede">${c.t('فیلمی که در سر دارید را برایمان بنویسید. «نمی‌شود» با ما.', 'Tell us about the film you have in mind. Leave “impossible” to us.')}</p>
  <div class="row"><a class="btn fill big" href="${c.href('contact')}">${c.t('شروع کنیم', 'Start a project')}</a><span class="mail lat">${EMAIL}</span></div>
</div></section>`;

/* ---------------------------------------------------------------- home */
// The casting wall: 192 actors, every one generated. One is chosen for you, then you can choose your own. The wall shows a
// single sheet (media/wall/faces.jpg, 24 across and 8 down); a chosen face loads its own picture from media/wall/f/.
// Made by Higgsfield Soul 2.0 (brand/source/gen_requests.py), cut by tools/make_wall.py.
const WALL = { count: 192, cols: 24, rows: 8, found: 77 };
function wall(c) {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: WALL.count }, (_, i) => {
    const d = (rnd() * 1.1).toFixed(2), x = ((i % WALL.cols) / (WALL.cols - 1) * 100).toFixed(2), y = (Math.floor(i / WALL.cols) / (WALL.rows - 1) * 100).toFixed(2);
    return i === WALL.found
      ? `<span class="cell found" style="--d:${d}s;background-position:${x}% ${y}%"><img src="${c.asset(`media/wall/f/${String(i + 1).padStart(3, '0')}.jpg`)}" alt="" loading="lazy"><i class="dot"></i></span>`
      : `<span class="cell" style="--d:${d}s;background-position:${x}% ${y}%"></span>`;
  }).join('');
}

// Any location, from one sentence. Every picture in media/gen/ was generated (Higgsfield Soul 2.0) from a prompt that opens with
// its English sentence below; the Persian is the same sentence written natively. Prompts: brand/source/gen_requests.py.
const GEN = [
  ['bathhouse', ['حمام', 'Bathhouse'], 'حمامی فیروزه‌ای، خالی. یک ستون نور از سقف روی آب افتاده است.', 'A turquoise bathhouse, empty. One shaft of daylight falls from the dome onto the water.'],
  ['rooftops', ['بادگیرها', 'Wind towers'], 'پشت‌بام‌های شهری کویری در گرگ‌ومیش. بادگیرها روی آسمان نیلی، و فقط یک پنجره روشن.', 'The rooftops of a desert city at dusk. Wind towers against an indigo sky, and one window lit.'],
  ['kaluts', ['کلوت‌ها', 'Kaluts'], 'کویری از قلعه‌های شنی، هنگام طلوع. سایه‌ها بلند، و هیچ ردپایی نیست.', 'A desert of sand castles at sunrise. Long shadows, and not one footprint.'],
  ['forest', ['جادهٔ جنگلی', 'Forest road'], 'جاده‌ای میان جنگلی کهن، در مه. دو چراغ، آن دورها.', 'A road through an old forest in fog. Two headlights, far away.'],
  ['redshore', ['ساحل سرخ', 'Red shore'], 'ساحلی از خاک سرخ، کنار دریایی فیروزه‌ای. ظهر است و هیچ‌کس نیست.', 'A beach of red earth beside a turquoise sea. Noon, and nobody.'],
  ['stairwell', ['راه‌پله', 'Stairwell'], 'راه‌پلهٔ آپارتمانی قدیمی در تهران. آفتاب عصر از پشت شیشه‌های رنگی.', 'The stairwell of an old apartment block in Tehran. Afternoon sun through coloured glass.'],
  ['orchard', ['باغ انار', 'Orchard'], 'باغ انار، آخر پاییز. انارها روی شاخه ترک خورده‌اند. مه.', 'A pomegranate orchard at the end of autumn. The fruit has split on the branch. Mist.'],
  ['citydawn', ['تهران، سپیده‌دم', 'Tehran, dawn'], 'تهران، سپیده‌دم، از روی بام. کوه سفید است و شهر هنوز خواب.', 'Tehran at dawn, seen from a rooftop. The mountains are white and the city is still asleep.'],
  ['caravanserai', ['کاروانسرا', 'Caravanserai'], 'حیاط کاروانسرایی در شب. یک آتش، و همهٔ ستاره‌ها.', 'The courtyard of a caravanserai at night. One fire, and all the stars.'],
  ['pool', ['استخر', 'The pool'], 'استخری خالی در چلهٔ تابستان. دیوارهای آبی، و یک صندلی سفید.', 'An empty swimming pool in midsummer. Sky-blue walls and one white chair.'],
  ['mirrorhall', ['تالار آینه', 'Mirror hall'], 'تالاری با هزار آینه. یک شمع کافی است.', 'A hall of a thousand mirrors. One candle is enough.'],
  ['dyeyard', ['رنگرزی', 'Dye yard'], 'حیاط یک رنگرزی. کلاف‌ها را آویخته‌اند تا خشک شوند: قرمز، زعفرانی، نیلی.', "A dyer's yard. The wool hangs to dry: crimson, saffron, indigo."],
  ['canyon', ['تنگه', 'Canyon'], 'دره‌ای به باریکی یک راهرو. نور، روزی یک ساعت به آن می‌رسد.', 'A canyon as narrow as a corridor. The light comes in for one hour a day.'],
  ['harbour', ['بندر', 'Harbour'], 'بندری در خلیج فارس، دمِ غروب. لنج‌های چوبی، و آبی به رنگ مس.', 'A harbour on the Gulf at dusk. Wooden boats, and water the colour of copper.'],
  ['station', ['آخرین ایستگاه', 'Last station'], 'آخرین پمپ‌بنزین پیش از کویر. چراغ‌هایش هنوز روشن است.', 'The last petrol station before the desert. The lights are still on.'],
];
function gen(c) {
  const { t, asset } = c;
  const items = GEN.map(([id, title, fa, en]) => ({ p: t(fa, en), src: asset(`media/gen/${id}.jpg`), fx: .5, fy: .5, t: t(...title), k: t('لوکیشن', 'Location') }));
  const f = items[0];
  return `
<section class="band black gen" data-gen='${JSON.stringify(items).replace(/'/g, '&#39;')}' data-writing="${t('در حال نوشتن', 'Writing')}" data-making="${t('در حال ساختن', 'Generating')}" data-ready="${t('لوکیشن آماده است', 'Location ready')}">
  <div class="wrap">
    <div class="intro offer">
      <h2 class="display wds">${rise(t('هر لوکیشنی که بخواهید، با یک جمله', 'Any location you want, from one sentence'), true)}</h2>
      <p class="lede">${t('لوکیشنی که در سر دارید یا دور است، یا گران، یا اصلاً در بودجه نمی‌گنجد. آن را در یک جمله بنویسید. ما می‌سازیمش و شما در آن فیلم‌برداری می‌کنید. قطب شمال باشد یا خاور دور، فرقی نمی‌کند.',
        'The location you have in mind is too far, too expensive, or simply outside the budget. Write it in one sentence. We build it, and you shoot inside it. The North Pole or the Far East, it makes no difference.')}</p>
    </div>
    <div class="gen-in">
      <div>
        <p class="eyebrow">${t('جملهٔ شما', 'Your sentence')}</p>
        <p class="gen-prompt"><span class="typed">${f.p}</span><i class="caret" aria-hidden="true"></i></p>
        <p class="gen-state" aria-hidden="true"><span>${t('لوکیشن آماده است', 'Location ready')}</span><i></i><b></b></p>
        <p class="gen-note">${t('بدون پرواز، بدون مجوز، بدون انتظار برای هوا.', 'No flight, no permit, no waiting for the weather.')}</p>
      </div>
      <div>
        <div class="gen-frame"><img src="${f.src}" alt="" style="object-position:${f.fx * 100}% ${f.fy * 100}%"><canvas aria-hidden="true"></canvas></div>
        <p class="tile-meta gen-meta"><b>${f.t}</b><span>${f.k} · ${t('ساخته‌شده از همین جمله', 'Made from this sentence')}</span></p>
      </div>
    </div>
  </div>
</section>`;
}

export function home(c) {
  const { t, href, asset, lang } = c;
  const shots = REEL.shots.map((id) => ({ t: t(...byId[id].title), k: t(...byId[id].kind) }));
  const works = HOME_WORKS.map((id) => byId[id]);
  const row = (w, i) => {
    const title = t(...w.title), kind = t(...w.kind), src = asset(`media/frames/${w.id}.jpg`);
    return `<li><button class="work-row${i ? '' : ' on'}" type="button" data-open data-i="${i}" data-title="${title}" data-kind="${kind}" data-film="${w.film ? asset(w.film) : ''}" data-frame="${src}"${w.sample ? ' data-sample' : ''}>
      <small>${lang === 'fa' ? faNum('0' + (i + 1)) : '0' + (i + 1)}</small><b>${title}</b><span>${kind}${w.sample ? ` · ${t('قاب نمونه', 'Sample frame')}` : ''}</span></button></li>`;
  };
  return `
<section class="hero" aria-label="${t('شوریل', 'Showreel')}" data-reel data-shot-seconds="${REEL.shotSeconds}" data-shots='${JSON.stringify(shots).replace(/'/g, '&#39;')}'>
  <video muted loop playsinline autoplay preload="metadata" poster="${asset('media/reel/poster.jpg')}"
    data-wide="${asset('media/reel/reel.mp4')}" data-tall="${asset('media/reel/reel-vertical.mp4')}"
    data-poster-wide="${asset('media/reel/poster.jpg')}" data-poster-tall="${asset('media/reel/poster-vertical.jpg')}"></video>
  <div class="shade" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <h1 class="display xl"><span class="vh">${t('جستجو: ', 'Jostujoo: ')}</span>${rise(t('آنچه یافت می‌نشود، می‌سازیم', 'We make what cannot be found'), true)}</h1>
    <div class="row"><a class="btn fill" href="#work">${t('کارها را ببینید', 'See the work')}</a><span class="sub">${t('استودیوی فیلم هوش مصنوعی', 'AI film studio')}</span></div>
  </div>
  <div class="wrap reel-bar">
    <div class="reel-meta">
      <span class="reel-count" aria-hidden="true"></span>
      <span class="reel-cap" aria-hidden="true"><b></b><span></span></span>
      <span class="reel-time" aria-hidden="true"></span>
      <button class="reel-toggle" type="button" aria-pressed="false" data-pause="${t('توقف', 'Pause')}" data-play="${t('پخش', 'Play')}">${t('توقف', 'Pause')}</button>
    </div>
    <div class="reel-segs" role="group" aria-label="${t('نماهای شوریل', 'Reel shots')}"></div>
  </div>
</section>

<section class="band black"><div class="wrap">
  <div class="intro stack">
    <h2 class="display wds">${stack(t(['فیلم یعنی تصمیم،', 'بیست و چهار بار در ثانیه.', 'تصویر با هوش مصنوعی،', 'تصمیم با ما'],
      ['A film is a decision,', 'twenty-four times a second.', 'AI makes the pictures.', 'We make the decisions']), true)}</h2>
    <p class="lede">${t('از تبلیغ سی‌ثانیه‌ای تا فیلم کوتاه، هوش مصنوعی را مثل دوربین به کار می‌بریم، نه مثل ترفند. هیچ قابی به پرده راه نمی‌یابد مگر آنکه انسانی کارگردانی‌اش کرده باشد.',
      'From a thirty-second commercial to a short film, we use AI the way others use a camera, not as a trick. No frame reaches the screen until a person has directed it.')}</p>
  </div>
  ${make(c)}
</div></section>
${couplet(c)}
${gen(c)}
<section class="band white"><div class="wrap">
  <div class="intro offer">
    <h2 class="display wds">${stack(t(['از صدها بازیگر تست بگیرید.', 'یکی را انتخاب کنید'], ['Audition hundreds.', 'Choose one']), true)}</h2>
    <p class="lede">${t('انتخاب بازیگر هفته‌ها وقت می‌برد. این‌جا صدها بازیگر در یک بعدازظهر برای نقش شما تست می‌دهند، با همان چهره، همان سن و همان گریمی که می‌خواهید. همه مثل بازیگر حرفه‌ای آمادهٔ نقش‌اند. شما فقط انتخاب می‌کنید.',
      'Casting takes weeks. Here, hundreds of actors read for your part in one afternoon, with the face, the age and the makeup you want. Each is ready for the role, like a professional. All you do is choose.')}</p>
  </div>
  <style>.wall .cell:not(.found) { background-image: url(${asset('media/wall/faces.jpg')}); }</style>
  <div class="wall done" data-wall data-full="${asset('media/wall/f')}/" aria-hidden="true">${wall(c)}</div>
  <div class="wall-foot">
    <p class="wall-status" aria-hidden="true"><span class="s1">${t(`در حال تست از ${faNum(WALL.count)} بازیگر`, `Auditioning ${WALL.count} actors`)}</span><span class="s2">${t('یکی انتخاب شد', 'One chosen')}<span class="hint"> · ${t('حالا شما انتخاب کنید', 'Now choose your own')}</span></span><span class="s3">${t('انتخاب شما', 'Your choice')}</span></p>
    <p class="wall-note">${t('همهٔ این بازیگران را هوش مصنوعی ساخته است. هیچ‌کدام آدم واقعی نیست.', 'Every actor here was generated by AI. None is a real person.')}</p>
  </div>
</div></section>

<section class="band black works" id="work" data-works>
  <div class="works-bg" aria-hidden="true">${works.map((w, i) => `<img${i ? '' : ' class="on"'} src="${asset(`media/frames/${w.id}.jpg`)}" loading="lazy" alt="" style="object-position:${w.focus[0] * 100}% ${w.focus[1] * 100}%">`).join('')}</div>
  <div class="wrap">
    <div class="head-row"><h2>${t('کارها', 'Work')}</h2><a class="link" href="${href('work')}">${t('همهٔ کارها', 'All work')}</a></div>
    <ol class="work-list">${works.map(row).join('')}</ol>
  </div>
</section>
${question(c)}`;
}

/* ---------------------------------------------------------------- work */
export function work(c) {
  const { t } = c;
  return `
<header class="band black page-head">${field('work')}<div class="wrap">
  <h1 class="display xl load">${rise(t('کارها', 'Work'), true)}</h1>
  <p class="lede">${t('نخستین فیلم‌های جستجو در راه‌اند. تا آن روز، این قاب‌ها نشان می‌دهند چه می‌سازیم و چطور نگاه می‌کنیم.',
    'Jostujoo\'s first films are on their way. Until then, these frames show what we make and how we look at things.')}</p>
</div></header>
<section class="band black flush"><div class="wrap">
  <div class="filters" role="group" aria-label="${t('نوع فیلم', 'Kind of film')}">
    <button class="chip on" type="button" data-filter="all" aria-pressed="true">${t('همه', 'All')}</button>
    ${[...new Map(WORKS.map((w) => [slug(w.kind[1]), w.kind])).entries()].map(([k, kind]) => `<button class="chip" type="button" data-filter="${k}" aria-pressed="false">${t(...kind)}</button>`).join('')}
  </div>
  <div class="tiles" data-gentiles>${WORKS.map((w, i) => tile(c, w, i === 0)).join('')}</div>
</div></section>
${question(c)}`;
}

/* ---------------------------------------------------------------- studio */
export function studio(c) {
  const { t } = c;
  return `
<header class="band black page-head">${field('studio')}<div class="wrap">
  <h1 class="display xl load">${rise(t('استودیو', 'Studio'), true)}</h1>
  <p class="lede">${t('جستجو استودیوی فیلم هوش مصنوعی است. به فارسی و انگلیسی فیلم می‌سازیم، هم به سفارش مشتری و هم برای خودمان.',
    'Jostujoo is an AI film studio. We work in Persian and English, on commissions and on films of our own.')}</p>
</div></header>

<section class="band white"><div class="wrap">
  <p class="eyebrow">${t('نام ما', 'Our name')}</p>
  <div class="name-mark">${c.mark('lockup')}</div>
  <div class="split">
    <p class="lede">${t('«جستجو» یعنی گشتن. دو نیمه دارد: «جُست»، آنچه یافته شد، و «جو»، آن که می‌جوید.', '«جستجو» means the search. It has two halves: jost, what was sought, and joo, the one who seeks.')}</p>
    <p>${t('در نام ما یک نقطه سر جایش نیست. در فارسی نقطهٔ «جو» و در انگلیسی نقطهٔ j دوم. هر دو کلمه به همان یک نقطه می‌رسند: فارسی از راست، انگلیسی از چپ. اگر نقطه به جایش برگردد، جستجو تمام شده است. نمی‌خواهیم تمام شود.',
      'One dot in our name is out of place: the dot of «جو» in Persian, and the dot of the second j in English. Both words arrive at that same dot, Persian from the right and English from the left. If it went back, the search would be over. We don\'t want it to be over.')}</p>
  </div>
</div></section>

<section class="band black"><div class="wrap">
  <div class="head-row"><h2>${t('چه می‌سازیم', 'What we make')}</h2></div>
  ${make(c)}
</div></section>

<section class="band white"><div class="wrap">
  <p class="eyebrow">${t('چهار قول', 'Four promises')}</p>
  <ol class="promises">
    <li><h3>${t('هر قاب را انسان انتخاب می‌کند', 'A person chooses every frame')}</h3><p>${t('هوش مصنوعی ابزار ماست، نه کارگردان ما.', 'AI is our tool, not our director.')}</p></li>
    <li><h3>${t('می‌گوییم چطور ساخته شد', 'We say how it was made')}</h3><p>${t('در تیتراژ هر فیلم می‌نویسیم کجا از هوش مصنوعی استفاده شده.', 'The credits of every film state where AI was used.')}</p></li>
    <li><h3>${t('چهره و صدای واقعی، فقط با رضایت', 'Real faces and voices, only with consent')}</h3><p>${t('چهره یا صدای هیچ آدم واقعی را بدون رضایت کتبی بازسازی نمی‌کنیم.', 'We never recreate a real person\'s face or voice without written consent.')}</p></li>
    <li><h3>${t('خط فارسیِ ماشین را تحویل نمی‌دهیم', 'No machine-written Persian')}</h3><p>${t('هر نوشته‌ای که ماشین ساخته، با حروف واقعی جایگزین می‌شود.', 'Any lettering a model generates is replaced with real type.')}</p></li>
  </ol>
</div></section>
${couplet(c)}
${question(c)}`;
}

/* ---------------------------------------------------------------- contact */
export function contact(c) {
  const { t } = c;
  return `
<section class="band black page-head contact">${field('contact')}<div class="wrap">
  <h1 class="display load">${rise(t('دنبال چه می‌گردید؟', 'What are you looking for?'))}</h1>
  <div class="split">
    <form class="form" data-endpoint="" novalidate>
      <label for="f-msg">${t('فیلمی که در سر دارید', 'The film you have in mind')}<textarea id="f-msg" name="message" rows="3" required></textarea></label>
      <div class="pair">
        <label for="f-name">${t('نام', 'Name')}<input id="f-name" name="name" autocomplete="name" required></label>
        <label for="f-email">${t('ایمیل', 'Email')}<input id="f-email" name="email" type="email" autocomplete="email" dir="ltr" required></label>
      </div>
      <div class="pair">
        <label for="f-type">${t('نوع فیلم', 'Kind of film')}<select id="f-type" name="type">
          <option>${t('فیلم تبلیغاتی', 'Commercial')}</option><option>${t('فیلم برند', 'Brand film')}</option><option>${t('موزیک‌ویدیو', 'Music video')}</option><option>${t('فیلم کوتاه', 'Short film')}</option><option>${t('چیز دیگر', 'Something else')}</option></select></label>
        <label for="f-when">${t('تا کی', 'By when')}<input id="f-when" name="timeline" placeholder="${t('مثلاً پیش از نوروز', 'e.g. before Nowruz')}"></label>
      </div>
      <div><button class="btn fill" type="submit">${t('فرستادن', 'Send')}</button></div>
      <p class="form-msg" role="status"
        data-offline="${t('این فرم هنوز به ایمیل وصل نشده است. لطفاً مستقیم به نشانی کنار صفحه بنویسید.', 'This form is not connected to email yet. Please write to the address on this page.')}"
        data-sent="${t('رسید. با یک پرسش برمی‌گردیم.', 'Received. We will come back with a question.')}"
        data-error="${t('فرستاده نشد. لطفاً مستقیم ایمیل بزنید.', 'It did not send. Please email us directly.')}"></p>
    </form>
    <div class="aside">
      <p class="eyebrow">${t('یا مستقیم بنویسید', 'Or write directly')}</p>
      <p class="mail lat big">${EMAIL}</p>
      <p>${t('به فارسی یا انگلیسی جواب می‌دهیم، هر کدام که راحت‌ترید.', 'We reply in Persian or English, whichever you prefer.')}</p>
    </div>
  </div>
</div></section>`;
}

/* ---------------------------------------------------------------- 404 */
export function lost(c) {
  const { t, href } = c;
  return `
<section class="band black page-head lost">${field('lost')}<div class="wrap">
  <p class="eyebrow lat">404</p>
  <h1 class="display load">${rise(t('این صفحه هم گم شده', 'This page is lost too'), true)}</h1>
  <p class="lede">${t('تقصیر نقطه نیست.', 'Don\'t blame the dot.')}</p>
  <div class="row"><a class="btn fill" href="${href('home')}">${t('برگردیم خانه', 'Back to the start')}</a><a class="btn" href="${href('work')}">${t('کارها', 'See the work')}</a></div>
</div></section>`;
}
