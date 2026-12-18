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
  home: ['جستجو با هوش مصنوعی فیلم می‌سازد: فیلم تبلیغاتی، فیلم برند، موزیک‌ویدیو و فیلم کوتاه. آنچه یافت می‌نشود، می‌سازیم.',
         'Jostujoo makes films with AI: commercials, brand films, music videos and short films. We make what cannot be found.'],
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
// The wall of frames: 48 takes of one shot, each a little different, and the one that was chosen.
// Deterministic, so every build gives the same wall.
function wall(c) {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const N = 48, FOUND = 31, src = c.asset('media/frames/s/woman.jpg');
  return Array.from({ length: N }, (_, i) => {
    if (i === FOUND) return `<span class="cell found" style="--d:${(rnd() * 1.1).toFixed(2)}s"><img src="${src}" alt="" loading="lazy"><i class="dot"></i></span>`;
    const hue = Math.round(rnd() * 34 - 17), sat = (0.6 + rnd() * 0.75).toFixed(2), lit = (0.72 + rnd() * 0.5).toFixed(2);
    const zoom = (1.02 + rnd() * 1.0).toFixed(2), x = Math.round(10 + rnd() * 80), y = Math.round(5 + rnd() * 60), flip = rnd() > 0.5 ? -1 : 1;
    return `<span class="cell" style="--d:${(rnd() * 1.1).toFixed(2)}s"><img src="${src}" alt="" loading="lazy" style="filter:hue-rotate(${hue}deg) saturate(${sat}) brightness(${lit});transform:scale(${flip * zoom}, ${zoom});object-position:${x}% ${y}%"></span>`;
  }).join('');
}

// From a sentence to a frame: the demo on the home page types one of these and "generates" its frame.
const GEN = [
  ['road', 'مردی کنار ماشینی قرمز، وسط کویر نمک. ظهر. تا چشم کار می‌کند، هیچ.', 'A man beside a red car on a salt flat. Noon. Nothing else for miles.'],
  ['falconer', 'بازداری روی تپهٔ شنی، پرنده تازه نشسته. آسمانِ آبیِ تند.', 'A falconer on a dune, the bird just landing. A hard blue sky.'],
  ['pomegranate', 'دستی با نیمهٔ یک انار، جلوی دیواری صورتی. نورِ ظهر.', 'A hand holding half a pomegranate against a pink wall. Midday light.'],
  ['cinema', 'زنی تنها در سینمایی قرمز. آپارات هنوز روشن است.', 'A woman alone in a red cinema. The projector is still running.'],
  ['singer', 'خواننده‌ای پشت میکروفون قدیمی، چشم‌ها بسته. دیوار سبزآبی.', 'A singer at an old microphone, eyes closed. A teal wall.'],
];
function gen(c) {
  const { t, asset } = c;
  const items = GEN.map(([id, fa, en]) => { const w = byId[id]; return { p: t(fa, en), src: asset(`media/frames/${id}.jpg`), fx: w.focus[0], fy: w.focus[1], t: t(...w.title), k: t(...w.kind) }; });
  const f = items[0];
  return `
<section class="band black gen" data-gen='${JSON.stringify(items).replace(/'/g, '&#39;')}' data-writing="${t('در حال نوشتن', 'Writing')}" data-making="${t('در حال ساختن', 'Generating')}" data-ready="${t('قاب آماده است', 'Frame ready')}">
  <div class="wrap">
    <h2 class="display wds">${rise(t('با یک جمله شروع می‌شود', 'It starts with a sentence'), true)}</h2>
    <div class="gen-in">
      <div>
        <p class="eyebrow">${t('جمله', 'The sentence')}</p>
        <p class="gen-prompt"><span class="typed">${f.p}</span><i class="caret" aria-hidden="true"></i></p>
        <p class="gen-state" aria-hidden="true"><span>${t('قاب آماده است', 'Frame ready')}</span><i></i><b></b></p>
        <p class="gen-note">${t('چند ثانیه بعد یک قاب داریم. کار اصلی تازه از این‌جا شروع می‌شود.', 'A few seconds later there is a frame. That is where the real work begins.')}</p>
      </div>
      <div>
        <div class="gen-frame"><img src="${f.src}" alt="" style="object-position:${f.fx * 100}% ${f.fy * 100}%"><canvas aria-hidden="true"></canvas></div>
        <p class="tile-meta gen-meta"><b>${f.t}</b><span>${f.k} · ${t('قاب نمونه', 'Sample frame')}</span></p>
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
  <div class="intro">
    <h2 class="display wds">${rise(t('با هوش مصنوعی فیلم می‌سازیم. فیلم خوب', 'We make films with AI. Good ones'), true)}</h2>
    <p class="lede">${t('از تبلیغ سی‌ثانیه‌ای تا فیلم کوتاه. هوش مصنوعی را مثل دوربین به کار می‌بریم، نه مثل ترفند، و هر قاب را یک انسان کارگردانی می‌کند.',
      'From a thirty-second commercial to a short film. We use AI the way others use a camera, not as a trick, and a person directs every frame.')}</p>
  </div>
  ${make(c)}
</div></section>
${couplet(c)}
${gen(c)}
<section class="band white"><div class="wrap">
  <div class="intro">
    <h2 class="display wds">${rise(t('صدها قاب را می‌گردیم تا یکی را پیدا کنیم', 'We search hundreds of frames to find the one'))}</h2>
    <p class="lede">${t('ماشین در یک ساعت هزار تصویر می‌سازد. انتخاب آن یکی که جایش در فیلم است، کار ماست، و آن را انسان انجام می‌دهد.',
      'A machine can make a thousand pictures in an hour. Choosing the one that belongs in the film is the work, and a person does it.')}</p>
  </div>
  <div class="wall done" data-wall aria-hidden="true">${wall(c)}</div>
  <p class="wall-status" aria-hidden="true"><span class="s1">${t('در جستجو', 'Searching')}</span><span class="s2">${t('پیدا شد', 'Found')}</span></p>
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
  <p class="lede">${t('جستجو استودیوی فیلم هوش مصنوعی است. از تبلیغ سی‌ثانیه‌ای تا فیلم کوتاه، هر قاب را یک انسان کارگردانی می‌کند.',
    'Jostujoo is an AI film studio. From a thirty-second commercial to a short film, a person directs every frame.')}</p>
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
