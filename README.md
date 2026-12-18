# Jostujoo · جستجو

The website and brand of **Jostujoo**, a bilingual (Persian + English) AI film studio.

- Website: [`site/`](site/README.md). English at `/`, Persian at `/fa/`. It opens on the reel.
- Brand bible (identity v4), logo, tokens, frames, social templates: [`brand/`](brand/README.md)
- Brand context for AI tools: [`.agents/brand-context.md`](.agents/brand-context.md)

## Publishing the website

The site is published with GitHub Pages by the workflow in `.github/workflows/publish.yml`. It is set to run
only by hand, so nothing is public until you choose.

**One time only**

1. On GitHub, open this repository, then **Settings → Pages**. Under **Build and deployment**, set **Source** to
   **GitHub Actions**.
2. Open the **Actions** tab, choose **Publish website**, and click **Run workflow**. A minute or two later the
   site is live at the address shown on the Pages settings page.
3. To use your own domain: in **Settings → Pages**, type it under **Custom domain** and save. At your DNS
   provider add an **A** record for `@` pointing to `185.199.108.153` and a **CNAME** record for `www` pointing to
   `milad-yuna.github.io`, both with any proxy switched off. When GitHub allows it, tick **Enforce HTTPS**.
4. Set the same domain as `SITE_URL` in `site/build.mjs` and the address in `EMAIL` in `site/src/pages.mjs`.

**After that:** remove the `#` from the two `push` lines in the workflow file, and every change saved on `main`
publishes itself.

What still has to be filled in before going live is listed at the end of [`site/README.md`](site/README.md).
