# Jostujoo · جستجو website

Two languages as equals: English at `/`, Persian (right to left) at `/fa/`. A first visit follows the browser's
language, and the language a visitor picks is remembered. Static HTML, CSS and JS with no dependencies.
It wears identity v4 (see [`../brand/`](../brand/README.md)): black, white and one red dot.

**The first thing a visitor sees is the reel.** It fills the screen and plays by itself, muted, with a caption naming
each shot. Below it: one statement, "what we make" as five tall film panels, the work in full colour, Rumi's couplet
over a frame, and the closing question "What are you looking for?".

```bash
cd site
node build.mjs          # builds dist/ (the real site) and preview/ (self-contained review copy)
node serve.mjs dist     # http://localhost:4321
```

| File | What it is |
|---|---|
| `src/pages.mjs` | All pages: home, work, studio, contact and the 404. Every string is written twice: `t('فارسی', 'English')` |
| `src/works.mjs` | **The films and the reel.** This is the file you will edit most |
| `src/site.css` | Layout and type, from the brand tokens |
| `src/site.js` | The reel, the header, the film panels, the player and the form |
| `media/reel/` | `reel.mp4` (wide), `reel-vertical.mp4` (phones held upright) and their posters |
| `media/frames/` | The frames at web size, made by `tools/make_media.py` |
| `tools/make_reel.py` | Cuts the stand-in reel from the still frames in `brand/frames/` |
| `build.mjs` · `serve.mjs` | Build and local preview |

## Put your real reel on the home page

1. Export the reel as `reel.mp4` (1920 × 1080, H.264, no sound needed, ideally under 6 MB) and, for phones,
   `reel-vertical.mp4` (720 × 1280). Save one frame of each as `poster.jpg` and `poster-vertical.jpg`.
2. Replace the four files in `media/reel/`.
3. In `src/works.mjs`, set `REEL.shots` to `[]` so the shot caption is switched off (or list your own shots and
   set `shotSeconds` if every shot has the same length).
4. `node build.mjs`.

## Add a film

1. Put a colour frame from the film in `../brand/frames/<id>.jpg` and run `python3 tools/make_media.py`
   (needs Pillow). It makes the web-size frame.
2. Add an entry to `WORKS` in `src/works.mjs`.
3. Put the film in `media/films/<id>.mp4` and set `film: 'media/films/<id>.mp4'`. The player then plays it.

Entries marked `sample: true` are frames made for the brand guide, not finished films. The site labels them
"Sample frame" / «قاب نمونه». Remove the flag once an entry is a real film.

## What we make (the film panels)

The five panels on the home and studio pages are listed in `MAKE` at the top of `src/pages.mjs`: a frame id from
`works.mjs`, the name of the kind of work and one line about it, in both languages. The open panel is wide; the others
wait as strips. They take turns until a visitor points at, taps or focuses one. On a phone they become a shelf to swipe.

## Before going live

- **Films:** all ten works are sample frames and the reel is cut from stills. Replace them with real work.
- **Domain and email:** `jostujoo.studio` and `hello@jostujoo.studio` are placeholders (`SITE_URL` in `build.mjs`,
  `EMAIL` in `src/pages.mjs`).
- **Contact form:** set `data-endpoint` on the form in `src/pages.mjs` to a form service (Formspree, FormSubmit,
  Basin). Until then it says it is not connected and points to the email.
- **Hosting:** upload `dist/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, Vercel). All links are
  relative, so it works at any address. Only the 404 page needs the site's base path (`BASE` in `build.mjs`).
