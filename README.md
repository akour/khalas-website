# Khalas website

Static site and Google Play compliance pages for [Khalas - Tame your ADHD](https://play.google.com/store/apps/details?id=com.habibiapps.routines), by [Habibi Apps](https://habibiapps.com/).

Served at `https://khalas.habibiapps.com/`.

## Pages

- `index.html` — landing page
- `privacy.html` — privacy policy
- `terms.html` — terms of service
- `data-deletion.html` — data deletion instructions
- `support.html` — support and FAQ
- `robots.txt` — allows all crawlers and points at the sitemap
- `sitemap.xml` — public HTML pages
- `llms.txt` — short factual summary for answer engines
- `google-play-listing.md` — copy checked against the live Play listing
- `data-safety.md` — Play Console Data Safety mapping

The same HTML pages are also kept under `khalas/` for the `/khalas/` path. `src/index.js` runs first (`run_worker_first`) and serves those pages, plus `robots.txt`, `sitemap.xml`, and `llms.txt`, from the asset binding. `/khalas/` is left as a directory request so asset handling can serve its index. Rewriting that request to `index.html` makes asset handling redirect back to `/khalas/`.

## Before launch

Replace `[EFFECTIVE_DATE]` in `privacy.html` and `terms.html`.
