---
name: level-importance-grid
description: Importance field on posts and the level x importance grid on /search/ (PR #20, merged 2026-10-20)
metadata:
type: project
modified: 2026-10-20T20:52:06.212Z
---

2026-10-20, thread "2D search by level and importance": David asked for a 2D search, research level x an importance he assigns. His card answers: posts only; importance required (build fails without it); shown on each post beside the level; grid on the Search page above the results.

PR #20 merged 2026-10-20. Front matter `importance: low|medium|high` (names in src/_data/importances.js, plural so it isn't shadowed by a post's own `importance`). Editor has an Importance dropdown beside Research level. Post meta shows "High importance", linking to /search/?level=…&importance=… (either param alone picks a column or row). Each post carries Pagefind filter `square:"<level> <importance>"`.

Search page no longer uses Pagefind UI: it can't show results for filters with no words, and treats several values of one filter as AND. src/js/search.js uses the Pagefind JS API with `filters: { square: { any: [...] } }`. The grid is hidden while there are no published posts. Related: [[writing-features-decisions]].
