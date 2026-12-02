---
name: annotation-system-baseline
description: Baseline (partly outdated) design from an earlier chat for annotating confessions/Bible texts on David's site
metadata:
type: project
modified: 2026-10-04T00:13:59.544Z
---

From an earlier Haiku conversation David pasted on 2026-10-04 (he says much is out of date; confirm before relying on it):
- (Outdated: the WordPress/Bluehost details. Domain is at Porkbun and no WordPress exists.) Hosting free on GitHub Pages.
- Content: resume, blog posts, theology. Core feature: canonical texts (Westminster Confession, Scots Confession, the Bible, others) stored as structured YAML/JSON (chapter → paragraph ids like 1.4).
- Annotations are separate Markdown files: `text`, `locator` (paragraph id), `exact` (W3C TextQuoteSelector phrase), `stance` (agree / disagree / qualified / note), `related` links. Build wraps the phrase in `<mark><a>` linking to an annotation page showing full paragraph context, the note and backlinks.
- Paraphrase notes of a whole text, linked from the text.
- Original intent was for David to implement it himself. Superseded 2026-10-04: Claude writes all code. See [[site-scope-2026-10-04]].
