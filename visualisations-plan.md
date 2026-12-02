---
name: visualisations-plan
description: Visuals feature on davidbuik.com (PR #14 merged 2026-10-12): structure, decisions, and the pending embedding animation
metadata:
type: project
modified: 2026-10-12T22:26:58.588Z
---

Thread "Visualisations for the site" (2026-10-12). Plan file: /mnt/project-files/research/reports/visualisations-plan.md. Prototype artifact: https://claude.ai/artifact/GH2gQoAoAdYxvUbWY1xzs5 ("Typing into embedding space": words add arrows on a hand-placed 2D meaning map, nearest words as next-word guesses).

Proposed: each visual is a self-contained HTML folder in src/visuals/<slug>/ (index.html + visual.md with title, required text description, tags); used as own page, as `visual: slug` subject of a post, or embedded via `{% visual "slug" %}` (sandboxed iframe allow-scripts, no network CSP, postMessage height/theme, poster image from headless Chromium at build, lazy start via <is-land>). Graph node type, search, sitemap, llms.txt. Workflow: David asks in a thread, iterate as artifact, "put it on the site" → PR. Build-vs-reuse: no ready-made fit (Observable Framework duplicates Eleventy, Idyll dormant, iframe-resizer v5 GPL), so small glue build.

Decided 2026-10-12: name "Visuals" (/visuals/); listing in the Writing dropdown beside Notes; embeds are tap to run (poster + Run button, nothing loads until pressed). Publishing: both via a thread ("put it on the site" → PR) and by dragging an HTML file into the editor. All four cards answered; final go-ahead card posted. Should share one figure/embed pattern with the "Commenting on online content" thread (message sent to it).

Related: [[writing-features-decisions]], [[plan-before-building]].

2026-10-12: PR #14 merged (built as planned). Notes: menu entry hidden until a visual exists (`hideWhenEmpty`); fonts in visuals come from /fonts/ (needs GitHub Pages' CORS header); posters taken by the editor via playwright-core with system Edge/Chrome, else plain Run button; in a thread, make the poster with the container's Playwright at 720px wide, 2x. David rejected the first static prototype (themed on his interests): he wants a real auto-playing animation plus a try-it simulation with ordinary vocabulary. New version "Arrows in word space" sent 2026-10-12 for review: artifact https://claude.ai/artifact/H85q7S19Fth86iMMAAEbbx, site-ready file /mnt/project-files/visuals-drafts/arrows-in-word-space.html (no Google Fonts link; the artifact copy adds one). Publish it as the first visual once David approves. Also fixed: the editor Source toggle had shared id "source" with the note field (now credit-source).

2026-10-12 feedback on "Arrows in word space": every visible string must earn its keep (no hints, no stage captions or progress dots); the example should be agentic coding using his real tasks from this project; avoid overlap in the animation. A four-entry design contest of Sonnet subagents (brief: scratchpad contest/BRIEF.md) was run at his request, with Claude picking the winner.

Contest result 2026-10-12: entry A (calm 2D map, 7 neutral regions incl. "Content", 4 real prompts from this project, agent steps carry the context point to "merged"; Try it shows predicted steps + Run) won and is artifact v3 at the same URL; site-ready copy at /mnt/project-files/visuals-drafts/arrows-in-word-space.html. Awaiting David's "put it on the site".

2026-10-13: at David's request the map now uses real data: spaCy en_core_web_lg word vectors (MIT; downloaded from GitHub releases, since Hugging Face is blocked by the proxy), 5,000 words (half neighbours of coding terms, half common words, names dropped), PCA to 64 dims int8, UMAP to 2D. Context = recency-weighted average (decay .88), placed among its 12 nearest words; camera zooms to the path. Artifact v4; site copy and the generator (arrows-data/build.py + template.html) in /mnt/project-files/visuals-drafts/. Awaiting "put it on the site".

2026-10-13: PR #15 merged: "Arrows in word space" is the first visual, live at /visual…
