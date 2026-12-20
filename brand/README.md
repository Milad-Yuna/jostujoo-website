# Jostujoo brand · identity v4

Black, white and one red dot. Light modern letters in both scripts. Films in full colour, with nothing printed on them.

**The idea:** «جستجو» means the search, so the name is missing a dot. The dot of «جو» (in English, of the second j) has
left its letter and waits at the end of the word, in red. It never goes back.

| | |
|---|---|
| [`brand-bible.html`](brand-bible.html) | The brand bible, in Persian and English (open in a browser; needs the folders beside it) |
| [`pdf/`](pdf/) | The same book as PDF, one file per language |
| [`logo/`](logo/) | The logo: `lockup` (both names meeting at the Dot), `lockup-stacked`, `wordmark-fa`, `wordmark-en`, `dot`, each on black and on white, plus `favicon.svg` and the `avatar-*` profile pictures. PNG copies with a clear background are in `logo/png/` |
| [`fonts/web/`](fonts/web/) | The three fonts as WOFF2 with their licences, read by `brand-bible.html` so that it loads nothing from any other server (copied from `../site/fonts/` at each build) |
| [`frames/`](frames/) | Ten sample frames at full quality |
| [`locations/`](locations/) · [`casting/`](casting/) | The fifteen locations and 192 faces generated for the website (Higgsfield Soul 2.0; prompts in `source/gen_requests.py`, choices in `source/gen_selection.json`) |
| [`social/`](social/) | Instagram, YouTube, X, TikTok and Facebook templates (`templates.cjs`) and upload-ready files in `export/` |
| [`mock/`](mock/) | Screenshots of the website used in the bible |
| [`tokens.css`](tokens.css) · [`tokens.json`](tokens.json) | Colours, type, spacing and motion as variables |
| [`source/`](source/) | The generators (below) |
| [`archive/`](archive/) | Earlier identities: v1, v2 and v3 "Lalehzar" |

## The rules in one minute

- **Logo:** the name with its dot missing, the red Dot one dot ahead. The Dot alone is the symbol (profile picture,
  icon, watermark), used only where the name is already beside it.
- **Colour:** black `#0A0A0B`, white, mist `#F5F5F3`, grey `#86868B`. Red `#FF3B1F` is for the Dot only.
- **Type:** Alexandria Light for headlines in both scripts. Vazirmatn for Persian text, Inter for English text.
- **The Dot:** full stop of a headline, "you are here" marker, symbol, signature. One red dot in view at a time.
- **Pictures:** full colour, untouched. Words go under a frame, or in white on the soft shade at its foot.
- **Languages:** Persian and English are equals, each written natively.

## Rebuilding

```bash
pip install uharfbuzz fonttools pillow pypdf      # and: npm i playwright
bash brand/source/fetch_fonts.sh                  # Alexandria Light, used to draw the logo
python3 brand/source/build_logo.py brand/logo     # logo files + source/marks.json
node brand/social/render.cjs                      # social templates -> social/export/
python3 brand/source/build_bible.py brand/brand-bible.html
node brand/source/make_pdf.cjs                    # brand/pdf/*.pdf
node brand/source/make_png.cjs                    # brand/logo/png/*.png
bash brand/source/make_kit.sh kit.zip             # everything in one zip, with the fonts (see START-HERE.txt)
```

The bible is written in `source/bible/*.html`; every string appears twice as `[[فارسی||English]]`.
