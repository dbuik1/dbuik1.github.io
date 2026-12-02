---
name: home-layout-refresh
description: 2026-11-13 home page refresh: dark theme button (PR #29) and three-column post cards with Lia-drafted descriptions (PR #31), both merged
metadata:
type: project
modified: 2026-11-13T14:16:39.360Z
---

Thread "Refresh the home page layout" (2026-11-13). David asked for posts on the front page (already there: five latest above projects; only the draft example post exists so none show), a "more left centred" intro, a dark mode switch and a three-column layout.

- Dark theme button: PR #29 (merged). Header moon/sun button, follows device until pressed, stores `theme` in localStorage, sets `data-theme` on html; visuals.js forwards it to embedded visuals.
- Layout canvas (Design artifact): https://claude.ai/artifact/XXwPeaGk5XV2msA9HU8nMg, boards A (intro on top, three sections across), B (intro as left column, writing middle, projects+notes right; recommended), C (posts as three-across cards). David picked C (2026-11-13). PR #31 (merged 2026-11-13): home page widened to 72rem, six latest posts as cards (auto-fill grid, 3 across), each showing `description` or first paragraph. Editor has "Draft with Lia" beside Description (fills the field only, "Put back mine" restores). David asked for Lia drafting these lines: an exception to the no-prose rule, always a draft he edits. Related: [[site-look]].
