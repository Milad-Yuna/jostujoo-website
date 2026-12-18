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
    pick(); tall.addEventListener('change', pick);
    if (wanted) play();
    btn.addEventListener('click', () => { wanted = v.paused; if (wanted) play(); else v.pause(); });
    v.addEventListener('play', label); v.addEventListener('pause', label); label();
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => {         // rest while it is off screen
      if (es[0].isIntersecting) { if (wanted) play(); } else v.pause();
    }, { threshold: .15 }).observe(reel);

    /* the caption names each shot as it plays (only for a reel with a known shot list) */
    const shots = JSON.parse(reel.dataset.shots || '[]'), sec = +reel.dataset.shotSeconds || 0;
    if (shots.length && sec) {
      const [b, s] = [cap.querySelector('b'), cap.querySelector('span')]; let shown = -1;
      const tick = () => {
        const i = Math.min(shots.length - 1, Math.floor(v.currentTime / sec));
        if (i !== shown) { shown = i; b.textContent = shots[i].t; s.textContent = shots[i].k; cap.hidden = false; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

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
  const rise = [...document.querySelectorAll('.band .eyebrow, .band .display, .band .lede, .band .row, .head-row, .intro > *, .panels, .tile, .verse, .verse-en, .promises li, .name-mark, .split > *')]
    .filter((el) => !el.closest('.page-head') || el.closest('.split'));
  if (rise.length && !reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => {
      el.setAttribute('data-rv', '');
      const sibs = el.parentElement.matches('.tiles, .promises') ? [...el.parentElement.children].indexOf(el) % 3 : 0;
      if (sibs) el.style.setProperty('--rv-d', sibs * .08 + 's');
      io.observe(el);
    });
    root.classList.add('rv');
  }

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
