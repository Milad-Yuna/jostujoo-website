// Jostujoo social templates: Instagram, YouTube, X, TikTok and Facebook (identity v4).
//
// Each entry below becomes one upload-ready file in export/. To make a new post, copy an entry, change the file name,
// the words and the frame, and run:   node brand/social/render.cjs        (needs Playwright)
//
// Sizes inside a template are in cqw: 1cqw = 1% of the picture's width, so a layout keeps its proportions at any size.
// Grounds: black, white, mist. Frames come from brand/frames/ and are always shown in full colour.
// Words never sit on a frame, except white words on the soft black shade at its foot.

const marks = require('../source/marks.json');

/* ---- building blocks ---- */
const mark = (key, style) => { const b = marks[key].box; return `<svg class="mark" style="${style}" viewBox="${b[0]} ${b[1]} ${b[2] - b[0]} ${b[3] - b[1]}">${marks[key].markup}</svg>`; };
const box = ([x, y, w, h]) => `left:${x}cqw;top:${y}cqw;width:${w}cqw;height:${h}cqw;`;
// a frame covering the box x, y, w, h (cqw) with object-position px% py%
const frame = (name, b, pos = [50, 50], style = '') => `<img class="fr" src="../frames/${name}.jpg" style="${box(b)}object-position:${pos[0]}% ${pos[1]}%;${style}">`;
const shade = (b) => `<i class="shade" style="${box(b)}"></i>`;                 // the soft black foot that carries white words
const dot = (size, style) => `<i class="dot" style="width:${size}cqw;${style}"></i>`;
const stop = '<i class="stop"></i>';                                           // the Dot as the full stop of a headline
// display line; the last word and its Dot are kept together so the Dot never drops to a line of its own
const d = (text, style, fa) => `<span class="d${fa ? ' fa' : ''}" style="${style}">${text.replace(/(\S+)(<i class="stop"><\/i>)$/, '<span style="white-space:nowrap">$1$2</span>')}</span>`;
const t = (text, style, fa) => `<span class="t${fa ? ' fa' : ''}" style="${style}">${text}</span>`;       // text line
const cap = (text, style) => `<span class="cap" style="${style}">${text}</span>`;                         // small Latin label
const guide = (b, style = '') => `<i class="guide" style="${box(b)}${style}"></i>`;                       // a place YouTube covers with its own element

/* ---- sizes ---- */
const SQ = { w: 1080, h: 1080 };
const IG = { w: 1080, h: 1350 }, H45 = 125;            // Instagram post, 4:5
const ST = { w: 1080, h: 1920 }, H916 = 177.78;        // story, reel cover and highlight, 9:16
const HD = { w: 1280, h: 720 }, H169 = 56.25;          // any 16:9 picture
const M = 7.5;                                         // margin

const T = [];
const add = (file, size, ground, html, extra = {}) => T.push({ file, ...size, ground, html, ...extra });
const avatar = dot(30, 'left:35cqw;top:35cqw');

// ---------- Instagram ----------
add('instagram/avatar.png', SQ, 'black', avatar);

add('instagram/post-frame.jpg', IG, 'black', frame('woman', [0, 0, 100, H45], [50, 20]));

add('instagram/post-title.jpg', IG, 'black',
  frame('falconer', [0, 0, 100, 100], [38, 50]) +
  d(`The Falcon${stop}`, `left:${M}cqw;top:105.5cqw;font-size:7.4cqw`) +
  t('Brand film · 2026', `left:${M}cqw;top:115.6cqw;font-size:2.7cqw`) +
  mark('wordmark-en', `right:${M}cqw;top:113.4cqw;width:19cqw`));

add('instagram/post-announcement.jpg', IG, 'black',
  mark('wordmark-fa', `right:${M}cqw;top:${M}cqw;width:17cqw`) +
  d(`فیلم تازه${stop}`, `right:${M}cqw;left:${M}cqw;top:42cqw;font-size:17cqw`, true) +
  t('جمعه، ساعت ۲۱ · در یوتیوب جستجو', `right:${M}cqw;left:${M}cqw;top:72cqw;font-size:3.5cqw`, true));

add('instagram/post-quote.jpg', IG, 'white',
  d('گفتند یافت می‌نشود،<br>جُسته‌ایم ما', `left:${M}cqw;right:${M}cqw;top:26cqw;font-size:8cqw;text-align:center;color:var(--ink2);line-height:1.8`, true) +
  d(`گفت آنکه یافت می‌نشود،<br>آنم آرزوست${stop}`, `left:${M}cqw;right:${M}cqw;top:58cqw;font-size:8cqw;text-align:center;line-height:1.8`, true) +
  cap('Rumi · Divan-e Shams', `left:${M}cqw;right:${M}cqw;bottom:${M}cqw;text-align:center`));

add('instagram/carousel-cover.jpg', IG, 'white',
  cap('How it was made', `left:${M}cqw;top:${M + .4}cqw`) + cap('1 / 5', `right:${M}cqw;top:${M + .4}cqw`) +
  d(`How we made The Falcon${stop}`, `left:${M}cqw;right:16cqw;top:34cqw;font-size:12.4cqw`) +
  mark('wordmark-en', `left:${M}cqw;bottom:${M}cqw;width:19cqw`) +
  t('Swipe →', `right:${M}cqw;bottom:${M - .7}cqw;font-size:2.8cqw`));

add('instagram/carousel-slide.jpg', IG, 'white',
  cap('How it was made', `left:${M}cqw;top:${M + .4}cqw`) + cap('2 / 5', `right:${M}cqw;top:${M + .4}cqw`) +
  d('02', `left:${M}cqw;top:17cqw;font-size:5cqw;color:var(--grey)`) +
  d('A person chooses every frame', `left:${M}cqw;right:14cqw;top:26cqw;font-size:8.4cqw`) +
  t('We made 412 versions of this shot. One had the right light on the falcon’s wing. That is the one in the film.', `left:${M}cqw;right:16cqw;top:49cqw;font-size:3.3cqw`) +
  frame('falconer', [M, 70, 85, 47.5], [40, 50], 'border-radius:.8cqw'));

add('instagram/carousel-end.jpg', IG, 'black',
  cap('5 / 5', `right:${M}cqw;top:${M + .4}cqw`) +
  d('What are you looking for?', `left:${M}cqw;right:14cqw;top:36cqw;font-size:12.4cqw`) +
  t('Tell us about the film you have in mind.', `left:${M}cqw;right:${M}cqw;top:70cqw;font-size:3.5cqw`) +
  mark('lockup', `left:${M}cqw;bottom:${M}cqw;width:44cqw`) +
  t('jostujoo.studio', `right:${M}cqw;bottom:${M - .6}cqw;font-size:2.8cqw`));

add('instagram/story-frame.jpg', ST, 'black',
  frame('bazaar', [0, 0, 100, H916], [50, 50]) + shade([0, 96, 100, H916 - 96]) +
  cap('Short film · Out now', `left:${M}cqw;bottom:53cqw;color:#fff;font-size:2.3cqw`) +
  d(`The Passage${stop}`, `left:${M}cqw;right:${M}cqw;bottom:36cqw;font-size:12cqw;color:#fff`));

add('instagram/story-announcement.jpg', ST, 'black',
  mark('wordmark-en', `left:${M}cqw;top:27cqw;width:21cqw`) +
  d(`New film tonight${stop}`, `left:${M}cqw;right:12cqw;top:66cqw;font-size:16cqw`) +
  t('21:00 Tehran · Link in bio', `left:${M}cqw;top:108cqw;font-size:3.7cqw`));

add('instagram/story-question.jpg', ST, 'mist',
  mark('wordmark-fa', `right:${M}cqw;top:27cqw;width:18cqw`) +
  d('دنبال چه می‌گردید؟', `left:${M}cqw;right:${M}cqw;top:50cqw;font-size:13cqw`, true) +
  t('فیلمی که در سر دارید را همین‌جا بنویسید.', `left:${M}cqw;right:${M}cqw;top:95cqw;font-size:3.8cqw`, true));

add('instagram/reel-cover.jpg', ST, 'black',
  frame('singer', [0, 0, 100, H916], [30, 50]) + shade([0, 76, 100, 64]) + `<i style="${box([0, 139.9, 100, H916 - 139.9])}background:rgba(10,10,11,.92)"></i>` +
  cap('Music video', `left:${M}cqw;top:113cqw;color:#fff;font-size:2.3cqw`) +
  d(`The Voice${stop}`, `left:${M}cqw;right:${M}cqw;top:118cqw;font-size:12cqw;color:#fff`));

for (const [file, fa, en] of [['work', 'کارها', 'Work'], ['studio', 'استودیو', 'Studio'], ['making', 'پشت صحنه', 'Making of'], ['contact', 'تماس', 'Contact']]) {
  add(`instagram/highlight-${file}.jpg`, ST, 'black',
    d(fa, `left:20cqw;right:20cqw;top:76cqw;font-size:9.4cqw;text-align:center;white-space:nowrap`, true) +
    cap(en, `left:20cqw;right:20cqw;top:95cqw;text-align:center;font-size:2.3cqw`));
}

// ---------- YouTube ----------
add('youtube/avatar.png', { w: 800, h: 800 }, 'black', avatar);

// 2560 × 1440. Phones and desktops show only the middle 1546 × 423 px, so everything that matters sits there.
add('youtube/banner.jpg', { w: 2560, h: 1440 }, 'black',
  mark('lockup', 'left:31cqw;top:23.3cqw;width:38cqw') +
  t('We make what cannot be found. · آنچه یافت می‌نشود، می‌سازیم.', 'left:20cqw;right:20cqw;top:30.6cqw;font-size:1.25cqw;text-align:center'));

add('youtube/thumbnail-film.jpg', HD, 'black',
  frame('road', [0, 0, 100, H169], [62, 50]) + shade([0, 22, 100, H169 - 22]) +
  cap('Short film', 'left:5cqw;bottom:17.6cqw;color:#fff;font-size:1.9cqw') +
  d(`Salt Road${stop}`, 'left:5cqw;bottom:4.6cqw;font-size:10.5cqw;font-weight:400;color:#fff'));

add('youtube/thumbnail-film-fa.jpg', HD, 'black',
  frame('woman', [0, 0, 100, H169], [50, 24]) + shade([0, 20, 100, H169 - 20]) +
  d(`لاله‌زار${stop}`, 'right:5cqw;bottom:2.6cqw;font-size:11cqw;font-weight:400;color:#fff', true));

add('youtube/thumbnail-making.jpg', HD, 'black',
  frame('falconer', [42, 0, 58, H169], [36, 50]) +
  cap('How it was made', 'left:5cqw;top:6cqw;font-size:1.9cqw') +
  d(`Making The Falcon${stop}`, 'left:5cqw;width:33cqw;top:17cqw;font-size:7.4cqw;font-weight:400') +
  mark('wordmark-en', 'left:5cqw;bottom:5.4cqw;width:15cqw'));

add('youtube/thumbnail-series.jpg', HD, 'black',
  cap('Studio notes', 'left:5cqw;top:6cqw;font-size:1.9cqw') +
  d('02', 'left:4.6cqw;top:11cqw;font-size:21cqw;line-height:1') +
  d(`Light comes first${stop}`, 'left:5cqw;width:40cqw;bottom:5cqw;font-size:5.4cqw;font-weight:400') +
  frame('cinema', [50, 6, 45, H169 - 12], [52, 50], 'border-radius:.6cqw'));

// 1920 × 1080. The dashed places are where YouTube lays its own "next video" and "subscribe" elements.
add('youtube/end-screen.jpg', { w: 1920, h: 1080 }, 'black',
  cap('Watch next', 'left:6cqw;top:7cqw;font-size:1.3cqw') + guide([6, 11, 50, 28.125], 'border-radius:.5cqw') +
  cap('Subscribe', 'left:66cqw;width:22cqw;top:7cqw;font-size:1.3cqw;text-align:center') + guide([70, 11, 14, 14], 'border-radius:50%') +
  d(`More from Jostujoo${stop}`, 'left:62cqw;width:32cqw;top:30cqw;font-size:3.1cqw;text-align:center') +
  mark('lockup', 'left:6cqw;bottom:5cqw;width:26cqw') +
  t('Made with AI, directed by people.', 'right:6cqw;bottom:4.6cqw;font-size:1.15cqw'));

add('youtube/watermark.png', { w: 150, h: 150 }, 'black', dot(76, 'left:12cqw;top:12cqw'), { transparent: true });

// ---------- X ----------
add('x/avatar.png', { w: 400, h: 400 }, 'black', avatar);

// 1500 × 500. The profile picture covers the lower left corner, so the name sits to the right of centre.
add('x/header.jpg', { w: 1500, h: 500 }, 'black',
  mark('lockup', 'left:33cqw;top:12.2cqw;width:40cqw') +
  t('We make what cannot be found.', 'left:33cqw;width:40cqw;top:19.6cqw;font-size:1.5cqw;text-align:center'));

add('x/post-frame.jpg', { w: 1600, h: 900 }, 'black', frame('cinema', [0, 0, 100, H169], [50, 50]));

add('x/post-card.jpg', { w: 1600, h: 900 }, 'black',
  mark('wordmark-en', 'left:6cqw;top:6cqw;width:13cqw') +
  d(`We make what cannot be found${stop}`, 'left:6cqw;right:10cqw;top:19cqw;font-size:8.6cqw') +
  t('AI film studio · jostujoo.studio', 'left:6cqw;bottom:5.6cqw;font-size:1.7cqw'));

add('x/post-quote.jpg', { w: 1600, h: 900 }, 'white',
  d(`گفت آنکه یافت می‌نشود،<br>آنم آرزوست${stop}`, 'left:8cqw;right:8cqw;top:11cqw;font-size:5.6cqw;text-align:center;line-height:1.75', true) +
  t('“What cannot be found is what I long for.”', 'left:8cqw;right:8cqw;top:35cqw;font-size:1.9cqw;text-align:center') +
  cap('Rumi · Divan-e Shams', 'left:8cqw;right:8cqw;bottom:5.6cqw;text-align:center;font-size:1.2cqw'));

// ---------- TikTok ----------
// 1080 × 1920. TikTok lays its buttons over the right 14% and its caption over the bottom 22%, and the profile grid
// shows only the middle of a cover, so words stay in the left-centre of the picture.
add('tiktok/avatar.png', { w: 720, h: 720 }, 'black', avatar);

add('tiktok/cover-film.jpg', ST, 'black',
  frame('man', [0, 0, 100, H916], [62, 40]) + shade([0, 70, 100, 70]) + `<i style="${box([0, 139.9, 100, H916 - 139.9])}background:rgba(10,10,11,.92)"></i>` +
  cap('Short film', `left:${M}cqw;top:103cqw;color:#fff;font-size:2.3cqw`) +
  d(`The Shadow${stop}`, `left:${M}cqw;right:16cqw;top:108cqw;font-size:12cqw;font-weight:400;color:#fff`));

add('tiktok/cover-making.jpg', ST, 'black',
  cap('How it was made', `left:${M}cqw;top:40cqw;font-size:2.3cqw`) +
  d(`Making The Falcon${stop}`, `left:${M}cqw;right:20cqw;top:47cqw;font-size:12.6cqw;font-weight:400`) +
  frame('falconer', [M, 96, 78, 44], [38, 50], 'border-radius:.8cqw'));

add('tiktok/cover-series.jpg', ST, 'black',
  cap('Studio notes', `left:${M}cqw;top:40cqw;font-size:2.3cqw`) +
  d('02', `left:${M - .6}cqw;top:46cqw;font-size:40cqw;line-height:1`) +
  d(`Light comes first${stop}`, `left:${M}cqw;right:20cqw;top:98cqw;font-size:10cqw;font-weight:400`));

add('tiktok/end-card.jpg', ST, 'black',
  d('What are you looking for?', `left:${M}cqw;right:18cqw;top:52cqw;font-size:13cqw`) +
  t('Follow for the next film.', `left:${M}cqw;top:104cqw;font-size:3.7cqw`) +
  mark('lockup', `left:${M}cqw;top:122cqw;width:52cqw`));

// ---------- Facebook ----------
add('facebook/avatar.png', { w: 720, h: 720 }, 'black', avatar);

// 1640 × 924. Desktop shows a wide strip and phones a taller one, so everything sits in the middle 1280 × 600.
add('facebook/cover.jpg', { w: 1640, h: 924 }, 'black',
  mark('lockup', 'left:27cqw;top:23.4cqw;width:46cqw') +
  t('We make what cannot be found. · آنچه یافت می‌نشود، می‌سازیم.', 'left:20cqw;right:20cqw;top:32.6cqw;font-size:1.5cqw;text-align:center'));

// 1200 × 630: the picture a link to the website shows when it is shared (also used as the site's share image).
add('facebook/post-link.jpg', { w: 1200, h: 630 }, 'black',
  frame('road', [50, 0, 50, 52.5], [70, 50]) + `<i style="${box([50, 0, 22, 52.5])}background:linear-gradient(to right, var(--black), rgba(10,10,11,0))"></i>` +
  mark('wordmark-en', 'left:6cqw;top:6cqw;width:15cqw') +
  d(`We make what cannot be found${stop}`, 'left:6cqw;width:46cqw;top:16.5cqw;font-size:6.2cqw') +
  t('AI film studio', 'left:6cqw;bottom:5.6cqw;font-size:1.9cqw'));

add('facebook/post-frame.jpg', IG, 'black', frame('man', [0, 0, 100, H45], [60, 30]));

add('facebook/post-announcement.jpg', IG, 'black',
  mark('wordmark-en', `left:${M}cqw;top:${M}cqw;width:19cqw`) +
  d(`New film${stop}`, `left:${M}cqw;right:${M}cqw;top:44cqw;font-size:18cqw`) +
  t('Friday, 21:00 Tehran · On our YouTube channel', `left:${M}cqw;right:${M}cqw;top:71cqw;font-size:3.4cqw`));

// 1920 × 1005: the cover of an event, such as a premiere.
add('facebook/event-cover.jpg', { w: 1920, h: 1005 }, 'black',
  frame('cinema', [0, 0, 100, 52.35], [50, 46]) + shade([0, 18, 100, 34.35]) +
  cap('Premiere · Friday 21:00', 'left:5cqw;bottom:15cqw;color:#fff;font-size:1.5cqw') +
  d(`The Last Screening${stop}`, 'left:5cqw;bottom:4.4cqw;font-size:8cqw;font-weight:400;color:#fff'));

module.exports = { TEMPLATES: T };
