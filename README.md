# Hsuan-Ling Lin · Personal website

A responsive, static portfolio built with HTML and CSS. No application framework or JavaScript is required in the browser.

## Preview

Run `python3 -m http.server 8080` from this folder, then open http://localhost:8080.

## Build and hosting

Run `node build.mjs` to recreate the generated `dist/` folder. GitHub Pages serves the same static files directly from the repository root; `.nojekyll` skips Jekyll processing. The private Sites preview uses `dist/` through `.openai/hosting.json`.

## Files to edit

- `index.html`: introduction, experience, selected work, education, and contact links.
- `assets/css/portfolio.css`: shared styling, responsive layouts, and the profile photo crop.
- `assets/monogram.svg`: favicon.
- `images/hsuanlinglin-working.jpeg`: original profile photo.
- `files/Resume_HsuanLingLin_2026.pdf`: current downloadable resume.
- `project/`: four earlier project articles and their referenced images, with an archive index. Their existing public URLs are preserved.
- `404.html`, `robots.txt`, and `sitemap.xml`: navigation fallback and search engine metadata.

Google Fonts are optional; system sans-serif fonts are the fallback. The previous Hugo/Wowchemy theme, CMS, generated feeds and taxonomy pages, duplicate assets, and editor settings have been removed. Earlier versions remain available in Git history.

`dist/` and `.site-publish/` are generated locally and excluded from Git. Do not edit them directly.
