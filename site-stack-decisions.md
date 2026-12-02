---
name: site-stack-decisions
description: How davidbuik.com is built and deployed (Eleventy 3, src/ layout, drafts, Pages via Actions)
metadata:
type: project
modified: 2026-10-03T23:59:29.948Z
---

Site is Eleventy 3 (ESM config), input `src/`, output `_site/` (Eleventy re-confirmed by David 2026-10-04; PR #1 scaffold closed unmerged but reusable). Custom domain davidbuik.com (`src/CNAME`); `src/app-ads.txt` is AdSense verification and must stay at site root. Posts are `src/blog/YYYY-MM-DD-slug.md`; `draft: true` shows only under `npm start`. Deploy is `.github/workflows/deploy.yml` on push to main; Pages source must be "GitHub Actions" in repo settings. Placeholders for David's writing use `<p class="placeholder">[Placeholder: …]</p>`.

**Why:** David wants a light build and writes all prose himself.
**How to apply:** Build on this structure; never fill placeholders with prose. See [[personal-website-project]].
