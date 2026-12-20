# Jostujoo · جستجو website

Two languages as equals: English at `/`, Persian (right to left) at `/fa/`. A first visit follows the browser's
language, and the language a visitor picks is remembered. Static HTML, CSS and JS with no dependencies.
It wears identity v4 (see [`../brand/`](../brand/README.md)): black, white and one red dot.

**The first thing a visitor sees is the reel.** It fills the screen and plays by itself, muted, with a timeline at
its foot: one segment per shot, a counter and a running timecode. The site is built to feel alive, because the studio
makes moving pictures with AI:

- **Logo sting** on a first visit to the home page: the name, then the Dot, then the curtain lifts.
- **Any location, from one sentence:** the offer to a filmmaker whose location is too far or too expensive. A sentence
  is typed and its location resolves out of noise, coarse to fine. There are fifteen, each really generated from the
  sentence shown.
- **The casting wall:** "Audition hundreds. Choose one." 192 generated actors; one is chosen and marked by
  the Dot, then the visitor can choose any face, which loads its own picture and grows in place. A line under the wall
  says that none is a real person.
- **The work list:** large titles; the frame of the one you are on comes up behind the list.
- **The field:** a few thousand particles behind every page head. They gather into the name (Studio), a play mark
  (Work), a question mark and then whatever the visitor writes (Contact), or a 404 that falls apart.
- **Page to page**, the next page opens out of a diamond. On the Work page every frame "generates" the first time it
  is seen, and the filter slides frames to their new places.

Anyone who asked their device for less motion gets a calm, complete site, and everything can be read without scripts.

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
| `src/site.js` | The reel and its timeline, the particle field, picture generation, the wall, the work list, the panels, the player and the form |
| `media/reel/` | `reel.mp4` (wide), `reel-vertical.mp4` (phones held upright) and their posters |
| `fonts/` | The three fonts as WOFF2 with their licences, fetched once by `tools/fetch_fonts.mjs`. The site serves them itself (`assets/fonts/`) and loads nothing from any other server |
| `media/frames/` | The frames at web size, made by `tools/make_media.py` |
| `START-HERE.txt` · `tools/make_zip.sh` | The note that goes in the website zip, and the script that makes the zip (`ready-to-upload/` and `source/`) |
| `media/gen/` · `media/wall/` | The generated locations of the sentence demo, and the sheet of faces for the casting wall |
| `media/og.jpg` | The picture shown when the site's address is shared (from `brand/social/export/facebook/post-link.jpg`) |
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

## Where the moving parts are set

All in `src/pages.mjs`, each in both languages:

- `MAKE`: the five "what we make" panels (a frame id, a name, one line).
- `GEN`: the sentences of the sentence-to-frame demo, each with its picture in `media/gen/<id>.jpg`.
- `WALL` and `wall()`: the casting wall. The wall shows one sheet, `media/wall/faces.jpg` (24 across, 8 down); a
  chosen face loads `media/wall/f/NNN.jpg`. Both are cut from `../brand/casting/` by `tools/make_wall.py`. The
  locations' originals are in `../brand/locations/`.
- `HOME_WORKS` (in `src/works.mjs`): the titles in the home page's work list.

The shapes the particles make on each page are in `SHAPES` in `src/site.js`.

## Before going live

- **Films:** all ten works are sample frames and the reel is cut from stills. Replace them with real work.
- **Domain and email:** `jostujoo.studio` and `hello@jostujoo.studio` are placeholders (`SITE_URL` in `build.mjs`,
  `EMAIL` in `src/pages.mjs`).
- **Contact form:** set `data-endpoint` on the form in `src/pages.mjs` to a form service (Formspree, FormSubmit,
  Basin). Until then it says it is not connected and points to the email.
- **Hosting:** upload `dist/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, Vercel). All links are
  relative, so it works at any address. Only the 404 page needs the site's base path (`BASE` in `build.mjs`).
