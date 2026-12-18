// Jostujoo social templates: Instagram, YouTube and X.
//
// Each entry below becomes one upload-ready file in export/. To make a new post, copy an entry, change the file name,
// the words and the frame, and run:   node brand/social/render.cjs        (needs Playwright)
//
// Sizes inside a template are in cqw: 1cqw = 1% of the picture's width, so a layout keeps its proportions at any
// size. Grounds: g-paper, g-ink, g-red (red means "inside the Dot": use it for about one post in nine).
// Frames come from brand/art/: `name.png` for paper and red grounds, `name-paper.png` for ink grounds.

const marks = require('../source/marks.json');

// where the eye should go in each frame (fractions of its width and height), and the frame's shape (width / height)
const FRAMES = {
  woman: { ar: 1792 / 2400, point: [0.218, 0.468] },      // the earring
  man: { ar: 1792 / 2400, point: [0.855, 0.555] },        // the lens
  singer: { ar: 2752 / 1536, point: [0.317, 0.355] },     // the microphone
  road: { ar: 3168 / 1344, point: [0.51, 0.575] },        // the end of the road
  falconer: { ar: 2752 / 1536, point: [0.405, 0.215] },   // the falcon
  cinema: { ar: 2752 / 1536, point: [0.515, 0.20] },      // the projector window
  bazaar: { ar: 1536 / 2752, point: [0.515, 0.745] },     // the pool of light
  tea: { ar: 1, point: [0.65, 0.52] },                    // the glass
  pomegranate: { ar: 1, point: [0.61, 0.33] },
  eye: { ar: 1, point: [0.527, 0.478] },                  // the glint
  'eye-coarse': { ar: 1, point: [0.527, 0.478] },
};

/* ---- building blocks ---- */
const mark = (key, style) => { const b = marks[key].box; return `<svg class="mark" style="${style}" viewBox="${b[0]} ${b[1]} ${b[2] - b[0]} ${b[3] - b[1]}">${marks[key].markup}</svg>`; };
// a frame covering the box x, y, w, h (cqw) with object-position px% py%; `ground` picks the ink or paper print
const frame = (name, ground, box, pos = [50, 50]) =>
  `<img class="ht" src="../art/${name}${ground === 'ink' ? '-paper' : ''}.png" style="left:${box[0]}cqw;top:${box[1]}cqw;width:${box[2]}cqw;height:${box[3]}cqw;object-position:${pos[0]}% ${pos[1]}%">`;
// the Dot, `size` cqw across, on the frame's point of interest
function dotOn(name, box, pos = [50, 50], size = 6) {
  const [x, y, w, h] = box, f = FRAMES[name], [fx, fy] = f.point;
  const [dw, dh] = f.ar > w / h ? [h * f.ar, h] : [w, w / f.ar];
  const cx = x + fx * dw - (dw - w) * pos[0] / 100, cy = y + fy * dh - (dh - h) * pos[1] / 100;
  return `<i class="dot" style="width:${size}cqw;left:${(cx - size / 2).toFixed(2)}cqw;top:${(cy - size / 2).toFixed(2)}cqw"></i>`;
}
const dot = (size, style) => `<i class="dot" style="width:${size}cqw;${style}"></i>`;
const stop = '<i class="stop"></i>';                    // the Dot as the full stop of a headline
const fa = (text, style) => `<span class="t-fa" style="${style}">${text}</span>`;
const la = (text, style) => `<span class="t-la" style="${style}">${text}</span>`;
const cap = (text, style) => `<span class="t-cap" style="${style}">${text}</span>`;
const plate = (inner, style) => `<div class="plate" style="${style}">${inner}</div>`;

/* ---- the templates ---- */
const IG = { w: 1080, h: 1350 }, H45 = 125;            // Instagram post, 4:5
const ST = { w: 1080, h: 1920 }, H916 = 177.78;        // story and reel cover, 9:16
const W169 = 56.25;                                    // height of any 16:9 picture, in cqw

const T = [];
const add = (file, size, ground, html) => T.push({ file, ...size, ground, html });

// ---------- Instagram ----------
add('instagram/avatar.png', { w: 1080, h: 1080 }, 'paper', dot(33.3, 'left:33.35cqw;top:33.35cqw'));

add('instagram/post-frame.jpg', IG, 'paper',
  frame('woman', 'paper', [0, 0, 100, H45], [50, 20]) + dotOn('woman', [0, 0, 100, H45], [50, 20], 6));

add('instagram/post-poster.jpg', IG, 'paper',
  frame('woman', 'paper', [0, 0, 100, 78], [50, 16]) + dotOn('woman', [0, 0, 100, 78], [50, 16], 5.4) +
  fa('لاله‌زار', 'left:7.5cqw;right:7.5cqw;top:79cqw;font-size:24cqw') +
  la('Lalehzar', 'left:7.5cqw;bottom:14cqw;font-size:5.6cqw') + fa('فیلمی از جستجو', 'right:7.5cqw;bottom:13.4cqw;font:700 3.1cqw/1.4 var(--fa-text)') +
  cap('A Jostujoo film · Made with AI, directed by people · 2026', 'left:7.5cqw;right:7.5cqw;bottom:6cqw;font-size:1.75cqw;border-top:.4cqw solid var(--ink);padding-top:1.6cqw'));

add('instagram/post-announcement.jpg', IG, 'ink',
  fa(`فیلم تازه${stop}`, 'left:9cqw;right:9cqw;top:34cqw;font-size:17cqw;text-align:center') +
  la('New film', 'left:9cqw;right:9cqw;top:68cqw;font-size:7cqw;text-align:center') +
  cap('Friday · 21:00', 'left:9cqw;right:9cqw;bottom:9cqw;font-size:3cqw;text-align:center'));

add('instagram/post-quote.jpg', IG, 'paper',
  `<span class="t-verse" style="left:7cqw;right:7cqw;top:26cqw;font-size:8.6cqw">گفت آنکه یافت می‌نشود<br>آنم آرزوست${stop}</span>` +
  cap('Rumi · Divan-e Shams', 'left:9cqw;right:9cqw;bottom:9cqw;font-size:3cqw;text-align:center'));

add('instagram/post-line.jpg', IG, 'paper',
  fa(`دوربین نداریم. بهانه هم نداریم${stop}`, 'left:9cqw;right:9cqw;top:30cqw;font-size:14cqw;line-height:1.5') +
  cap('Making-of · 03', 'left:9cqw;bottom:9cqw;font-size:3cqw'));

add('instagram/post-red.jpg', IG, 'red',
  frame('falconer', 'red', [0, 0, 100, H45], [13, 50]) + dotOn('falconer', [0, 0, 100, H45], [13, 50], 6));

add('instagram/story-frame.jpg', ST, 'ink',
  frame('bazaar', 'ink', [0, 0, 100, H916]) + dotOn('bazaar', [0, 0, 100, H916], [50, 50], 8) +
  plate(fa('دالان', 'position:static;display:block;font-size:13cqw') + la('The Passage · tonight', 'position:static;display:block;font-size:5.4cqw'), 'left:9cqw;right:9cqw;top:30cqw;padding:3cqw 4cqw'));      // below the top 250 px, which the app covers

add('instagram/story-question.jpg', ST, 'red',
  fa('دنبال چه می‌گردید؟', 'left:9cqw;right:9cqw;top:52cqw;font-size:17cqw;line-height:1.4') + dot(9, 'left:14cqw;top:114cqw') +
  cap('Tell us · link in bio', 'left:9cqw;right:9cqw;bottom:36cqw;font-size:3.6cqw;text-align:center'));

add('instagram/reel-cover.jpg', ST, 'paper',
  frame('man', 'paper', [0, 22, 100, 118], [50, 20]) + dotOn('man', [0, 22, 100, 118], [50, 20], 8) +
  fa('سایه', 'left:9cqw;right:9cqw;top:138cqw;font-size:15cqw') + la('The Shadow', 'left:9cqw;top:160cqw;font-size:5.4cqw'));

for (const [slug, word] of [['films', 'فیلم'], ['client-work', 'کار'], ['making-of', 'پشت'], ['studio', 'ما']])
  add(`instagram/highlight-${slug}.png`, ST, 'ink', fa(word, 'left:0;right:0;top:71.6cqw;font-size:30cqw;text-align:center'));     // centred, so the round crop keeps it

// ---------- YouTube ----------
add('youtube/avatar.png', { w: 800, h: 800 }, 'paper', dot(33.3, 'left:33.35cqw;top:33.35cqw'));
add('youtube/watermark.png', { w: 150, h: 150, transparent: true }, 'ink', dot(70, 'left:15cqw;top:15cqw'));

add('youtube/banner.jpg', { w: 2560, h: 1440 }, 'ink',
  frame('cinema', 'ink', [0, 0, 100, W169], [50, 30]) +
  // every device shows only the middle 1546 × 423 px (60% × 29%) of the banner, so the name sits on a plate inside it
  plate('', 'left:36cqw;right:36cqw;top:20.6cqw;height:15cqw') +
  mark('lockup', 'left:38.5cqw;width:23cqw;top:23.4cqw'));

add('youtube/thumbnail-film.jpg', { w: 1280, h: 720 }, 'ink',
  frame('singer', 'ink', [0, 0, 100, W169]) +                                     // the Dot is the title's full stop, clear of her face
  fa(`صدا${stop}`, 'left:50cqw;right:6cqw;top:7cqw;font-size:17cqw;text-align:right') +
  la('The Voice · Music video', 'left:40cqw;right:6cqw;top:33cqw;font-size:4.2cqw;text-align:right'));

add('youtube/thumbnail-making-of.jpg', { w: 1280, h: 720 }, 'paper',
  frame('tea', 'paper', [0, 0, 56.25, W169]) +
  fa(`چای دوم چطور ساخته شد${stop}`, 'left:59cqw;right:5cqw;top:6cqw;font-size:8.6cqw;line-height:1.4') +
  cap('Making-of · 04', 'left:59cqw;bottom:6cqw;font-size:2.2cqw'));

add('youtube/thumbnail-showreel.jpg', { w: 1280, h: 720 }, 'red',
  frame('eye-coarse', 'red', [0, 0, 100, W169], [50, 40]) + dotOn('eye-coarse', [0, 0, 100, W169], [50, 40], 6) +
  plate(la('Showreel 2026', 'position:static;display:block;font-size:9cqw'), 'left:5cqw;bottom:6cqw;padding:1cqw 3cqw'));

// ---------- X ----------
add('x/avatar.png', { w: 400, h: 400 }, 'paper', dot(33.3, 'left:33.35cqw;top:33.35cqw'));

// header 1500 × 500: the profile picture covers the bottom-left corner, so everything sits right of centre
add('x/header.jpg', { w: 1500, h: 500 }, 'ink',
  mark('lockup', 'left:55cqw;width:36cqw;top:8.4cqw') +
  cap('AI film studio', 'left:6cqw;top:6cqw;font-size:1.2cqw'));

add('x/post-frame.jpg', { w: 1600, h: 900 }, 'paper',
  frame('road', 'paper', [0, 0, 100, W169], [70, 50]) + dotOn('road', [0, 0, 100, W169], [70, 50], 4) +
  plate(fa(`جادهٔ نمک`, 'position:static;font-size:5cqw') + `<span class="t-txt" style="font-size:2cqw">فیلم کوتاه · Short film</span>`, 'left:5cqw;top:5cqw;padding:1cqw 2.4cqw;display:flex;gap:2cqw;align-items:baseline;direction:rtl'));

add('x/post-line.jpg', { w: 1600, h: 900 }, 'ink',
  fa(`فیلمی که نمی‌شد ساخت را می‌سازیم${stop}`, 'left:7cqw;right:7cqw;top:11cqw;font-size:9cqw;line-height:1.5') +
  cap('Jostujoo · AI film studio', 'left:7cqw;bottom:5cqw;font-size:1.5cqw'));

add('x/post-question.jpg', { w: 1600, h: 900 }, 'red',
  fa('دنبال چه می‌گردید؟', 'left:7cqw;right:7cqw;top:9cqw;font-size:11cqw') + dot(4, 'right:7.8cqw;bottom:13cqw') +
  cap('hello@jostujoo.studio', 'left:7cqw;right:7cqw;bottom:5cqw;font-size:1.8cqw;text-align:right'));

module.exports = { TEMPLATES: T };
