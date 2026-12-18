# Social templates · Instagram, YouTube, X, TikTok, Facebook

Upload-ready files are in [`export/`](export/). To make a new post, copy an entry in `templates.cjs`, change the file
name, the words and the frame, then run `node brand/social/render.cjs` (needs Playwright and an internet connection
for the fonts). `node brand/social/render.cjs instagram` renders only files whose name contains "instagram".

| Where | Files | Size |
|---|---|---|
| Instagram | `post-frame`, `post-title`, `post-announcement`, `post-quote`, `carousel-cover`, `carousel-slide`, `carousel-end` | 1080 × 1350 |
| | `story-frame`, `story-announcement`, `story-question`, `reel-cover`, `highlight-*` | 1080 × 1920 |
| | `avatar` | 1080 × 1080 |
| YouTube | `banner` (keep everything in the middle 1546 × 423) | 2560 × 1440 |
| | `thumbnail-film`, `thumbnail-film-fa`, `thumbnail-making`, `thumbnail-series` | 1280 × 720 |
| | `end-screen` · `watermark` · `avatar` | 1920 × 1080 · 150 × 150 · 800 × 800 |
| | `description-template.txt` | text |
| X | `header` · `post-frame`, `post-card`, `post-quote` · `avatar` | 1500 × 500 · 1600 × 900 · 400 × 400 |
| TikTok | `cover-film`, `cover-making`, `cover-series`, `end-card` (keep words off the right 14% and bottom 22%) · `avatar` | 1080 × 1920 · 720 × 720 |
| Facebook | `cover` (keep everything in the middle 1280 × 600) · `post-link` (also the website's share image) | 1640 × 924 · 1200 × 630 |
| | `event-cover` · `post-frame`, `post-announcement` · `avatar` | 1920 × 1005 · 1080 × 1350 · 720 × 720 |

Rules: frames are always full colour with nothing printed on them; words sit on black, white or mist, or in white on
the soft shade at the foot of a frame. One red dot per picture. At most one post in three carries text.
