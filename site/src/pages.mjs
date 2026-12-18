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
const end = (s) => s.replace(/(\S+)$/, `<span class="nb">$1${dot}</span>`);   // the last word keeps its Dot beside it

function tile(c, w, big = false) {
  const { t, asset } = c;
  const title = t(...w.title), kind = t(...w.kind), src = asset(`media/frames/${w.id}.jpg`);
  return `<button class="tile${big ? ' big' : ''}" type="button" data-open data-title="${title}" data-kind="${kind}" data-film="${w.film ? asset(w.film) : ''}" data-frame="${src}"${w.sample ? ' data-sample' : ''}>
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
  <h2 class="display">${c.t('دنبال چه می‌گردید؟', 'What are you looking for?')}</h2>
  <p class="lede">${c.t('فیلمی که در سر دارید را برایمان بنویسید. «نمی‌شود» با ما.', 'Tell us about the film you have in mind. Leave “impossible” to us.')}</p>
  <div class="row"><a class="btn fill" href="${c.href('contact')}">${c.t('شروع کنیم', 'Start a project')}</a><span class="mail lat">${EMAIL}</span></div>
</div></section>`;

/* ---------------------------------------------------------------- home */
export function home(c) {
  const { t, href, asset } = c;
  const shots = REEL.shots.map((id) => ({ t: t(...byId[id].title), k: t(...byId[id].kind) }));
  const [first, ...rest] = HOME_WORKS.map((id) => byId[id]);
  return `
<section class="hero" aria-label="${t('شوریل', 'Showreel')}" data-reel data-shot-seconds="${REEL.shotSeconds}" data-shots='${JSON.stringify(shots).replace(/'/g, '&#39;')}'>
  <video muted loop playsinline autoplay preload="metadata" poster="${asset('media/reel/poster.jpg')}"
    data-wide="${asset('media/reel/reel.mp4')}" data-tall="${asset('media/reel/reel-vertical.mp4')}"
    data-poster-wide="${asset('media/reel/poster.jpg')}" data-poster-tall="${asset('media/reel/poster-vertical.jpg')}"></video>
  <div class="shade" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <div>
      <h1 class="display"><span class="vh">${t('جستجو: ', 'Jostujoo: ')}</span>${end(t('آنچه یافت می‌نشود، می‌سازیم', 'We make what cannot be found'))}</h1>
      <div class="row"><a class="btn" href="#work">${t('کارها را ببینید', 'See the work')}</a><span class="sub">${t('استودیوی فیلم هوش مصنوعی', 'AI film studio')}</span></div>
    </div>
    <div class="hero-side">
      <p class="reel-cap" aria-hidden="true" hidden><b></b><span></span></p>
      <button class="reel-toggle" type="button" aria-pressed="false" data-pause="${t('توقف', 'Pause')}" data-play="${t('پخش', 'Play')}">${t('توقف', 'Pause')}</button>
    </div>
  </div>
</section>

<section class="band black"><div class="wrap">
  <div class="intro">
    <h2 class="display">${end(t('با هوش مصنوعی فیلم می‌سازیم. فیلم خوب', 'We make films with AI. Good ones'))}</h2>
    <p class="lede">${t('از تبلیغ سی‌ثانیه‌ای تا فیلم کوتاه. هوش مصنوعی را مثل دوربین به کار می‌بریم، نه مثل ترفند، و هر قاب را یک انسان کارگردانی می‌کند.',
      'From a thirty-second commercial to a short film. We use AI the way others use a camera, not as a trick, and a person directs every frame.')}</p>
  </div>
  ${make(c)}
</div></section>

<section class="band white" id="work"><div class="wrap">
  <div class="head-row"><h2>${t('کارها', 'Work')}</h2><a class="link" href="${href('work')}">${t('همهٔ کارها', 'All work')}</a></div>
  <div class="tiles">${tile(c, first, true)}${rest.map((w) => tile(c, w)).join('')}</div>
</div></section>
${couplet(c)}
${question(c)}`;
}

/* ---------------------------------------------------------------- work */
export function work(c) {
  const { t } = c;
  return `
<header class="band black page-head"><div class="wrap">
  <h1 class="display">${end(t('کارها', 'Work'))}</h1>
  <p class="lede">${t('نخستین فیلم‌های جستجو در راه‌اند. تا آن روز، این قاب‌ها نشان می‌دهند چه می‌سازیم و چطور نگاه می‌کنیم.',
    'Jostujoo\'s first films are on their way. Until then, these frames show what we make and how we look at things.')}</p>
</div></header>
<section class="band black flush"><div class="wrap">
  <div class="tiles">${WORKS.map((w, i) => tile(c, w, i === 0)).join('')}</div>
</div></section>
${question(c)}`;
}

/* ---------------------------------------------------------------- studio */
export function studio(c) {
  const { t } = c;
  return `
<header class="band black page-head"><div class="wrap">
  <h1 class="display">${end(t('استودیو', 'Studio'))}</h1>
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
<section class="band black page-head contact"><div class="wrap">
  <h1 class="display">${t('دنبال چه می‌گردید؟', 'What are you looking for?')}</h1>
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
<section class="band black page-head lost"><div class="wrap">
  <p class="eyebrow lat">404</p>
  <h1 class="display">${end(t('این صفحه هم گم شده', 'This page is lost too'))}</h1>
  <p class="lede">${t('تقصیر نقطه نیست.', 'Don\'t blame the dot.')}</p>
  <div class="row"><a class="btn fill" href="${href('home')}">${t('برگردیم خانه', 'Back to the start')}</a><a class="btn" href="${href('work')}">${t('کارها', 'See the work')}</a></div>
</div></section>`;
}
