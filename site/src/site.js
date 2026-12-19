/* Jostujoo · the reel, the header, the work player, the form. No dependencies. */
(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- the header is clear over the top of the page and turns to dark glass once you scroll ---- */
  const head = document.querySelector('.site-head');
  if (head) {
    const set = () => head.classList.toggle('solid', scrollY > 24);
    addEventListener('scroll', set, { passive: true }); set();
  }

  /* ---- language: remember the one the visitor picks ---- */
  document.querySelectorAll('a[data-lang]').forEach((a) => a.addEventListener('click', () => {
    try { localStorage.setItem('lang', a.dataset.lang); } catch (e) { /* private window: the link still works */ }
  }));

  /* ---- the reel: plays by itself, muted, as soon as the page opens ---- */
  const reel = document.querySelector('[data-reel]');
  if (reel) {
    const v = reel.querySelector('video'), cap = reel.querySelector('.reel-cap'), btn = reel.querySelector('.reel-toggle');
    const tall = matchMedia('(orientation: portrait) and (max-width: 900px)');   // phones held upright get the vertical cut
    let wanted = !reduce;                                                           // false once the visitor pauses it
    const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    const label = () => { const paused = v.paused; btn.textContent = paused ? btn.dataset.play : btn.dataset.pause; btn.setAttribute('aria-pressed', String(paused)); };
    const pick = () => {
      const src = tall.matches ? v.dataset.tall : v.dataset.wide;
      if (v.getAttribute('src') === src) return;
      v.poster = tall.matches ? v.dataset.posterTall : v.dataset.posterWide; v.src = src;
      if (wanted) play();
    };
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
    v.addEventListener('loadedmetadata', () => {                                   // no two visits open on the same shot
      const n = JSON.parse(reel.dataset.shots || '[]').length, sec = +reel.dataset.shotSeconds || 0;
      if (n && sec && !reduce) v.currentTime = Math.floor(Math.random() * n) * sec + .01;
    }, { once: true });
    pick(); tall.addEventListener('change', pick);
    if (wanted) play();
    btn.addEventListener('click', () => { wanted = v.paused; if (wanted) play(); else v.pause(); });
    v.addEventListener('play', label); v.addEventListener('pause', label); label();
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => {         // rest while it is off screen
      if (es[0].isIntersecting) { if (wanted) play(); } else v.pause();
    }, { threshold: .15 }).observe(reel);

    /* the timeline: one segment per shot, a running timecode, and the name of the shot that is playing */
    const shots = JSON.parse(reel.dataset.shots || '[]'), sec = +reel.dataset.shotSeconds || 0;
    const fa = root.lang === 'fa', num = (v) => fa ? String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(v), two = (n) => String(n).padStart(2, '0');
    const segs = reel.querySelector('.reel-segs'), count = reel.querySelector('.reel-count'), time = reel.querySelector('.reel-time');
    if (shots.length && sec) {
      const [b, s] = [cap.querySelector('b'), cap.querySelector('span')]; let shown = -1;
      const els = shots.map((shot, i) => {
        const el = document.createElement('button'); el.type = 'button'; el.className = 'seg'; el.setAttribute('aria-label', shot.t);
        el.addEventListener('click', () => { v.currentTime = i * sec + .01; if (wanted) play(); });
        segs.appendChild(el); return el;
      });
      const tick = () => {
        const tm = v.currentTime || 0, i = Math.min(shots.length - 1, Math.floor(tm / sec));
        if (i !== shown) {
          shown = i; b.textContent = shots[i].t; s.textContent = shots[i].k; count.textContent = num(two(i + 1) + ' / ' + two(shots.length));
          els.forEach((el, k) => el.style.setProperty('--p', k < i ? '100%' : '0%'));
        }
        els[i].style.setProperty('--p', Math.min(100, (tm - i * sec) / sec * 100).toFixed(1) + '%');
        time.textContent = num(two(Math.floor(tm / 60)) + ':' + two(Math.floor(tm % 60)) + ':' + two(Math.floor(tm % 1 * 24)));
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    } else reel.querySelector('.reel-meta').classList.add('bare');
  }

  /* ---- the casting wall: the actors appear, the eye jumps from one to another, and one is chosen. After that any face
     can be chosen: its own picture loads, the Dot moves to it, and it grows from whichever side keeps it inside the wall ---- */
  const wall = document.querySelector('[data-wall]');
  if (wall) {
    const foot = wall.parentElement.querySelector('.wall-foot'), cells = [...wall.children], settle = () => { wall.classList.add('done'); if (foot) foot.classList.add('done'); };
    const place = (cell) => {                                 // measured in layout, so it holds while the face is enlarged
      const x = cell.offsetLeft, y = cell.offsetTop, w = cell.offsetWidth, h = cell.offsetHeight, room = 1.7;
      cell.style.transformOrigin = (x < w * room ? '0%' : wall.clientWidth - x - w < w * room ? '100%' : '50%') + ' '
        + (y < h * room ? '0%' : wall.clientHeight - y - h < h * room ? '100%' : '50%');
    };
    addEventListener('resize', () => { const f = wall.querySelector('.found'); if (f) place(f); });
    const choose = (cell) => {
      const was = wall.querySelector('.found'); place(cell);
      was.classList.remove('found'); was.classList.add('was'); setTimeout(() => was.classList.remove('was'), 900);
      cell.classList.remove('was'); cell.append(was.querySelector('.dot')); cell.classList.add('found');
      if (foot) foot.classList.add('picked');
    };
    wall.addEventListener('click', (e) => {
      const cell = e.target.closest('.cell');
      if (!cell || !wall.classList.contains('done') || cell.classList.contains('found') || cell.dataset.busy) return;
      if (cell.querySelector('img')) return choose(cell);
      const img = new Image(); img.alt = ''; cell.dataset.busy = '1';
      img.onload = () => { delete cell.dataset.busy; cell.prepend(img); choose(cell); };
      img.onerror = () => { delete cell.dataset.busy; };
      img.src = wall.dataset.full + String(cells.indexOf(cell) + 1).padStart(3, '0') + '.jpg';
    });
    if (reduce || !('IntersectionObserver' in window)) settle();
    else {
      const found = wall.querySelector('.found'), LOOKS = 28;
      wall.classList.remove('done'); wall.classList.add('hide');
      const io = new IntersectionObserver((es) => {
        if (!es[0].isIntersecting) return; io.disconnect();
        wall.classList.add('go'); wall.classList.remove('hide');
        let n = 0, last = null;
        setTimeout(() => { const look = setInterval(() => {
          if (last) last.classList.remove('scan');
          if (++n > LOOKS) { clearInterval(look); wall.classList.remove('go'); settle(); return; }
          last = n === LOOKS ? found : cells[Math.floor(Math.random() * cells.length)]; last.classList.add('scan');
        }, 105); }, 900);
      }, { threshold: .4 });
      io.observe(wall);
    }
  }

  /* ---- the work list: the title you point at, focus or scroll to the middle of the screen brings its frame behind the list ---- */
  document.querySelectorAll('[data-works]').forEach((box) => {
    const rows = [...box.querySelectorAll('.work-row')], bgs = [...box.querySelectorAll('.works-bg img')];
    const on = (i) => { rows.forEach((r, k) => r.classList.toggle('on', k === i)); bgs.forEach((g, k) => g.classList.toggle('on', k === i)); };
    rows.forEach((r, i) => { r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(i); }); r.addEventListener('focus', () => on(i)); });
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) on(+e.target.dataset.i); }), { rootMargin: '-46% 0px -46% 0px' });
      rows.forEach((r) => io.observe(r));
    }
  });

  /* ---- what we make: the panel you point at, tap or focus opens; until you do, they take turns ---- */
  document.querySelectorAll('[data-panels]').forEach((box) => {
    const ps = [...box.children]; let i = 0, touched = false, seen = false;
    const open = (n) => { i = n; ps.forEach((p, k) => { p.classList.toggle('on', k === n); p.setAttribute('aria-pressed', String(k === n)); }); };
    ps.forEach((p, k) => {
      const pick = () => { touched = true; open(k); };
      p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(); });
      p.addEventListener('click', pick); p.addEventListener('focus', pick);
    });
    if (reduce || !('IntersectionObserver' in window)) return;
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; }, { threshold: .5 }).observe(box);
    setInterval(() => { if (seen && !touched && !document.hidden && innerWidth > 600) open((i + 1) % ps.length); }, 3200);
  });

  /* ---- things rise into place the first time they come on screen ---- */
  const rise = [...document.querySelectorAll('.band .eyebrow, .band .display:not(.wds):not(.load), .wds, .band .lede, .band .row, .head-row, .panels, .tile, .work-list li, .wall-status, .verse, .verse-en, .promises li, .name-mark, .split > *')]
    .filter((el) => !el.closest('.page-head') || el.closest('.split'));
  if (rise.length && !reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.matches('.eyebrow, .head-row')) decode(e.target.matches('.head-row') ? e.target.querySelector('h2') : e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => {
      if (!el.matches('.wds')) el.setAttribute('data-rv', '');
      const sibs = el.parentElement.matches('.tiles, .promises') ? [...el.parentElement.children].indexOf(el) % 3 : 0;
      if (sibs) el.style.setProperty('--rv-d', sibs * .08 + 's');
      io.observe(el);
    });
    root.classList.add('rv');
  }

  /* ---- a picture that "generates": it resolves out of noise, coarse to fine, the way a model makes it ---- */
  function generate(cv, img, fx, fy, ms, onstep, done) {
    try {
      const bw = cv.clientWidth, bh = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1), nw = img.naturalWidth, nh = img.naturalHeight;
      if (!bw || !nw) throw 0;
      cv.width = bw * dpr; cv.height = bh * dpr;
      const ctx = cv.getContext('2d'), br = bw / bh; let sw, sh, sx, sy;                 // the same crop that object-fit: cover makes
      if (nw / nh > br) { sh = nh; sw = sh * br; sx = (nw - sw) * fx; sy = 0; } else { sw = nw; sh = sw / br; sx = 0; sy = (nh - sh) * fy; }
      const tiny = document.createElement('canvas'), tx = tiny.getContext('2d', { willReadFrequently: true }), t0 = performance.now();
      (function step(now) {
        const k = Math.min(1, Math.max(0, (now - t0) / ms)), cols = Math.max(4, Math.round(4 + Math.pow(k, 2.6) * bw / 2.5));   // a frame can be stamped just before t0
        tiny.width = cols; tiny.height = Math.max(3, Math.round(cols / br));
        tx.drawImage(img, sx, sy, sw, sh, 0, 0, tiny.width, tiny.height);
        const amp = Math.pow(1 - k, 1.5) * 230;
        if (amp > 3) { const d = tx.getImageData(0, 0, tiny.width, tiny.height), a = d.data; for (let i = 0; i < a.length; i += 4) { const n = (Math.random() - .5) * amp; a[i] += n; a[i + 1] += n; a[i + 2] += n; } tx.putImageData(d, 0, 0); }
        ctx.imageSmoothingEnabled = k > .9; ctx.drawImage(tiny, 0, 0, cv.width, cv.height);
        if (onstep) onstep(k);
        if (k < 1) requestAnimationFrame(step); else if (done) done();
      })(t0);
    } catch (e) { if (onstep) onstep(1); if (done) done(); }
  }

  /* ---- from a sentence to a frame: type the sentence, generate its frame, hold, then the next one ---- */
  const gen = document.querySelector('[data-gen]');
  if (gen && !reduce && 'IntersectionObserver' in window) {
    const items = JSON.parse(gen.dataset.gen), typed = gen.querySelector('.typed'), frame = gen.querySelector('.gen-frame'), img = frame.querySelector('img'), cv = frame.querySelector('canvas');
    const [st, bar, pct] = [gen.querySelector('.gen-state span'), gen.querySelector('.gen-state i'), gen.querySelector('.gen-state b')], [mt, mk] = gen.querySelectorAll('.gen-meta b, .gen-meta span');
    const sample = mk.textContent.split(' · ').pop(), faN = (v) => root.lang === 'fa' ? String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(v);
    let i = Math.floor(Math.random() * items.length), seen = false, busy = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const run = async () => {
      if (busy) return; busy = true;
      while (seen && !document.hidden) {
        const it = items[i]; i = (i + 1) % items.length;
        const next = new Image(); next.src = it.src; const ready = next.decode().catch(() => {});
        st.textContent = gen.dataset.writing; bar.style.setProperty('--p', '0%'); pct.textContent = ''; typed.textContent = ''; frame.classList.add('blank');
        for (const ch of it.p) { typed.textContent += ch; await wait(ch === ' ' ? 20 : 34 + Math.random() * 30); }
        await ready; await wait(350);
        st.textContent = gen.dataset.making; frame.classList.add('making');
        await new Promise((res) => generate(cv, next, it.fx, it.fy, 2300, (k) => { bar.style.setProperty('--p', (k * 100).toFixed(1) + '%'); pct.textContent = faN(Math.round(k * 100)) + '%'; }, res));
        img.src = it.src; img.style.objectPosition = it.fx * 100 + '% ' + it.fy * 100 + '%'; mt.textContent = it.t; mk.textContent = it.k + ' · ' + sample;
        await ready; frame.classList.remove('making', 'blank'); st.textContent = gen.dataset.ready; pct.textContent = '';
        await wait(3000);
      }
      busy = false;
    };
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) run(); }, { threshold: .3 }).observe(gen);
    document.addEventListener('visibilitychange', () => { if (seen && !document.hidden) run(); });
  }

  /* ---- the work page: every frame generates the first time it comes on screen, and the filter rearranges them ---- */
  const grid = document.querySelector('[data-gentiles]');
  if (grid) {
    const tiles = [...grid.querySelectorAll('.tile')];
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        const pic = e.target, img = pic.querySelector('img'), cv = document.createElement('canvas'), pos = (img.style.objectPosition || '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
        pic.appendChild(cv); pic.classList.add('wait', 'making');
        const go = () => generate(cv, img, pos[0], pos[1], 1300 + Math.random() * 700, null, () => pic.classList.remove('wait', 'making'));
        img.loading = 'eager'; (img.complete && img.naturalWidth ? Promise.resolve() : img.decode()).then(go, () => pic.classList.remove('wait', 'making'));
      }), { rootMargin: '0px 0px -10% 0px' });
      tiles.forEach((t) => io.observe(t.querySelector('.tile-pic')));
    }
    const chips = [...document.querySelectorAll('.chip')];
    chips.forEach((chip) => chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      const apply = () => {
        chips.forEach((c) => { c.classList.toggle('on', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
        let first = true;
        tiles.forEach((t) => { t.hidden = f !== 'all' && t.dataset.cat !== f; t.classList.toggle('big', !t.hidden && first); if (!t.hidden) first = false; });
      };
      if (!document.startViewTransition || reduce) return apply();
      tiles.forEach((t) => { t.style.viewTransitionName = 'w-' + t.dataset.id; });      // named only while they move, so page-to-page stays one piece
      const vt = document.startViewTransition(apply);
      vt.finished.finally(() => tiles.forEach((t) => { t.style.viewTransitionName = ''; }));
    }));
  }

  /* ---- labels decode into place: random letters that settle, left to right ---- */
  const GLYPHS = root.lang === 'fa' ? 'ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function decode(el) {
    if (reduce || el.children.length || el.dataset.busy) return;
    const txt = el.textContent, n = txt.length, t0 = performance.now(), ms = Math.min(1100, 380 + n * 30); el.dataset.busy = '1';
    (function f(now) {
      const k = Math.min(1, (now - t0) / ms), lock = Math.floor(k * n); let out = txt.slice(0, lock);
      for (let i = lock; i < n; i++) out += /[\s·:،,.\/؟?]/.test(txt[i]) ? txt[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      el.textContent = k < 1 ? out : txt;
      if (k < 1) requestAnimationFrame(f); else delete el.dataset.busy;
    })(t0);
  }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('.site-head nav a:not(.lang), .site-foot ul a').forEach((a) => a.addEventListener('pointerenter', () => decode(a)));

  /* ---- the field: a few thousand particles behind a page head. They drift like a current, then gather into a shape
     that belongs to the page, then let go again. One of them is red: the Dot. It always arrives last, and it keeps
     away from your pointer. ---- */
  document.querySelectorAll('canvas[data-field]').forEach((cv) => {
    const mode = cv.dataset.field, ctx = cv.getContext('2d'), rtl = root.dir === 'rtl', fa = root.lang === 'fa';
    const N = innerWidth < 700 ? 1200 : 2800, P = [], ptr = { x: -9999, y: -9999 }, dot = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, t: 0 };
    let W = 0, H = 0, raf = 0, live = false, shape = null, clock = 0, hold = 0, step = 0, custom = null;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    // where the shape gathers: beside the words on a wide screen, on a stage above them on a narrow one
    const region = () => {
      const wide = W > 900, side = W * (rtl ? .27 : .73);
      if (wide && mode !== 'contact' && mode !== 'lost') return { cx: side, cy: H * .54, w: W * .4, h: Math.min(H * .5, 300) };
      return { cx: wide ? side : W / 2, cy: wide ? 158 : 150, w: Math.min(W * (wide ? .4 : .8), 560), h: 118 };
    };
    const text = (str) => (o, r) => {
      let fs = r.h; const font = (px) => `300 ${px}px Alexandria, Vazirmatn, sans-serif`;
      o.font = font(fs); fs = Math.min(fs, fs * r.w / o.measureText(str).width); o.font = font(fs);
      o.textAlign = 'center'; o.textBaseline = 'middle'; o.direction = /[\u0600-\u06FF]/.test(str) ? 'rtl' : 'ltr'; o.fillText(str, r.cx, r.cy);
    };
    const play = (o, r) => { const s = Math.min(r.w, r.h) * .5; o.beginPath(); o.moveTo(r.cx - s * .7, r.cy - s); o.lineTo(r.cx + s, r.cy); o.lineTo(r.cx - s * .7, r.cy + s); o.closePath(); o.fill(); };
    const frame = (o, r) => { const w = Math.min(r.w, r.h * 16 / 9), h = w * 9 / 16; o.lineWidth = Math.max(10, w * .035); o.strokeRect(r.cx - w / 2, r.cy - h / 2, w, h); };
    const diamond = (o, r) => { const s = Math.min(r.w, r.h) * .55; o.beginPath(); o.moveTo(r.cx, r.cy - s); o.lineTo(r.cx + s, r.cy); o.lineTo(r.cx, r.cy + s); o.lineTo(r.cx - s, r.cy); o.closePath(); o.fill(); };
    const SHAPES = {
      work: [play, frame, diamond],
      studio: fa ? [text('جستحو'), text('jostuȷoo')] : [text('jostuȷoo'), text('جستحو')],
      contact: [text(fa ? '؟' : '?')],
      lost: [text(fa ? '۴۰۴' : '404')],
    }[mode] || [diamond];
    function gather(draw) {                                   // rasterise the shape small, then give every particle a place in it
      const r = region(), k = .5, oc = document.createElement('canvas'); oc.width = Math.ceil(W * k); oc.height = Math.ceil(H * k);
      const o = oc.getContext('2d'); o.scale(k, k); o.fillStyle = o.strokeStyle = '#fff'; draw(o, r);
      const d = o.getImageData(0, 0, oc.width, oc.height).data, pts = []; let x0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let y = 0; y < oc.height; y++) for (let x = 0; x < oc.width; x++) if (d[(y * oc.width + x) * 4 + 3] > 128) { pts.push(x / k, y / k); if (x / k < x0) x0 = x / k; if (x / k > x1) x1 = x / k; if (y / k > y1) y1 = y / k; }
      const n = pts.length / 2; if (!n) return release();
      P.forEach((p) => { const j = Math.floor(Math.random() * n) * 2; p.tx = pts[j] + Math.random() * 2 - 1; p.ty = pts[j + 1] + Math.random() * 2 - 1; p.t = 1; });
      const lead = /[\u0600-\u06FF]/.test(draw.label || '') || (draw.label == null && rtl);          // the Dot waits ahead of the shape: left of Persian, right of Latin
      dot.tx = lead ? x0 - 26 : x1 + 26; dot.ty = Math.min(y1 - 8, r.cy + r.h * .32); dot.t = 0; hold = clock + 900;
      shape = draw;
    }
    function release() { P.forEach((p) => { p.t = 0; }); dot.t = 0; hold = 1e12; shape = null; }
    const schedule = () => {                                   // gather, hold, let go, gather the next
      if (custom) return gather(custom);
      const draw = SHAPES[step % SHAPES.length]; step++; gather(draw);
      setTimeout(() => { if (custom || !live) return; release(); setTimeout(() => { if (live && !custom) schedule(); }, mode === 'lost' ? 2600 : 1500); }, mode === 'contact' ? 1e9 : 5200);
    };
    function tick(now) {
      clock = now; ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.78)';
      const R = 110, R2 = R * R, t = now * .00022;
      for (let i = 0; i < P.length; i++) {
        const p = P[i]; let ax, ay;
        if (p.t) { ax = (p.tx - p.x) * .028; ay = (p.ty - p.y) * .028; }
        else { const a = (Math.sin(p.x * .0042 + t) + Math.cos(p.y * .0051 - t * 1.3) + Math.sin((p.x + p.y) * .002 + t * .7)) * 2.1; ax = Math.cos(a) * .055; ay = Math.sin(a) * .055; }
        const dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 1.9; ax += dx / d * f; ay += dy / d * f; }
        p.vx = (p.vx + ax) * .9; p.vy = (p.vy + ay) * .9; p.x += p.vx; p.y += p.vy;
        if (!p.t) { if (p.x < -4) p.x = W + 4; else if (p.x > W + 4) p.x = -4; if (p.y < -4) p.y = H + 4; else if (p.y > H + 4) p.y = -4; }
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      if (shape && now > hold) dot.t = 1;                       // the Dot arrives last
      let ax, ay;
      if (dot.t) { ax = (dot.tx - dot.x) * .02; ay = (dot.ty - dot.y) * .02; }
      else { const a = (Math.sin(dot.x * .003 + t * 1.6) + Math.cos(dot.y * .004 - t)) * 2.6; ax = Math.cos(a) * .09; ay = Math.sin(a) * .09; }
      const dx = dot.x - ptr.x, dy = dot.y - ptr.y, d = Math.hypot(dx, dy) || 1;
      if (d < 170) { const f = (1 - d / 170) * 3.4; ax += dx / d * f; ay += dy / d * f; }
      dot.vx = (dot.vx + ax) * .9; dot.vy = (dot.vy + ay) * .9; dot.x = Math.max(10, Math.min(W - 10, dot.x + dot.vx)); dot.y = Math.max(10, Math.min(H - 10, dot.y + dot.vy));
      ctx.fillStyle = '#ff3b1f'; ctx.beginPath(); ctx.moveTo(dot.x, dot.y - 7); ctx.lineTo(dot.x + 7, dot.y); ctx.lineTo(dot.x, dot.y + 7); ctx.lineTo(dot.x - 7, dot.y); ctx.closePath(); ctx.fill();
      if (live) raf = requestAnimationFrame(tick);
    }
    size();
    for (let i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0, t: 0, s: 1 + Math.random() * 1.4 });
    dot.x = W * (rtl ? .7 : .3); dot.y = H * .3;
    SHAPES.forEach((d) => { if (mode === 'studio') d.label = d === SHAPES[fa ? 0 : 1] ? 'ج' : 'j'; });
    const fonts = document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('300 80px Alexandria', 'jostuȷoo ? 404'), document.fonts.load('300 80px Alexandria', 'جستحو ؟ ۴۰۴')]), new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve();
    fonts.catch(() => {}).then(() => {
      if (reduce) { gather(SHAPES[0]); P.forEach((p) => { p.x = p.tx; p.y = p.ty; }); dot.x = dot.tx; dot.y = dot.ty; tick(0); return; }
      new IntersectionObserver((es) => {
        const on = es[0].isIntersecting && !document.hidden;
        if (on && !live) { live = true; raf = requestAnimationFrame(tick); if (!shape) setTimeout(() => { if (live && !shape) schedule(); }, 700); }
        else if (!on && live) { live = false; cancelAnimationFrame(raf); }
      }, { threshold: .05 }).observe(cv);
    });
    const at = (e) => { const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; };
    addEventListener('pointermove', at, { passive: true }); addEventListener('pointerdown', at, { passive: true });
    addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') ptr.x = ptr.y = -9999; }, { passive: true });
    let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const w = W; size(); if (W !== w && shape) gather(shape); }, 200); });
    /* contact: what you write, the particles write too */
    if (mode === 'contact') {
      const box = document.querySelector('#f-msg'); let tm = 0;
      if (box) box.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => {
        const words = box.value.trim().split(/\s+/).filter(Boolean), str = words.slice(-3).join(' ').slice(-22);
        custom = str ? Object.assign(text(str), { label: str }) : null; if (live) { custom ? gather(custom) : gather(SHAPES[0]); }
      }, 260); });
    }
  });

  /* ---- the player: a film when there is one, otherwise the frame ---- */
  const dlg = document.querySelector('dialog.player');
  if (dlg && dlg.showModal) {
    const v = dlg.querySelector('video'), img = dlg.querySelector('img'), note = dlg.querySelector('.player-note');
    document.querySelectorAll('[data-open]').forEach((el) => el.addEventListener('click', () => {
      const d = el.dataset;
      dlg.querySelector('.p-title').textContent = d.title; dlg.querySelector('.p-kind').textContent = d.kind;
      v.hidden = !d.film; img.hidden = !!d.film; note.hidden = !('sample' in d) || !!d.film;
      if (d.film) { v.src = d.film; v.poster = d.frame; } else img.src = d.frame;
      dlg.showModal();
      if (d.film) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    }));
    dlg.addEventListener('close', () => { v.pause(); v.removeAttribute('src'); v.load(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  }

  /* ---- contact form: posts to data-endpoint when one is set, otherwise says so plainly ---- */
  const form = document.querySelector('form[data-endpoint]');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg'), ep = form.dataset.endpoint;
    const show = (key) => { msg.textContent = msg.dataset[key]; };
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (!ep) { show('offline'); return; }
    try {
      const r = await fetch(ep, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (r.ok) { form.reset(); show('sent'); } else show('error');
    } catch (err) { show('error'); }
  });
})();
