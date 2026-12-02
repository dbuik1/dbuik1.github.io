---
name: site-scope-2026-10-04
description: David's confirmed scope and facts for davidbuik.com as of 2026-10-04 (supersedes the old WordPress/Bluehost baseline)
metadata:
type: project
modified: 2026-10-04T00:28:34.940Z
---

Stated by David on 2026-10-04:
- No WordPress blog exists any more; nothing to migrate.
- Domain davidbuik.com is registered at Porkbun (not Bluehost).
- Claude writes the whole codebase, including any annotation pipeline. David no longer wants to learn that part. He still writes all prose (see [[personal-website-project]]).
- Wanted: list of projects he's working on, a basic intro page, a blog with categories. The theology annotation system is "perhaps", and it needs rethinking (see [[annotation-system-baseline]]).
- He asked for deep research on what else to add, plus new ideas. Output goes to /mnt/project-files/research/.

Process: [[plan-before-building]], [[attribution-in-davids-name]].

Decided 2026-10-04: generator is Eleventy. Annotations don't get a dedicated section. Instead, any blog post can embed annotations of confession or Bible passages, and they are gathered automatically from posts. See [[site-research-report]].
Decided 2026-10-04: the projects page groups projects by status (active / paused / shipped / retired) from one data file.
Decided 2026-10-04: blog uses one fixed category per post (David names the list) plus free tags; each category gets its own page and feed.
Decided 2026-10-04: categories are theology, thinking, projects (more may come later). Tags carry most of the organisation, so each tag gets its own page.
Decided 2026-10-04:
- Extra pages: colophon (words David's, code AI-built), feeds page, and an auto changelog built from git history.
- Bible text: BSB (public domain).
- Annotations: written once in posts. Readers switch site-wide between Expanded (passage, stance and note follow the paragraph) and Compact (highlight that opens a popup), and the choice is remembered. Preview: https://claude.ai/artifact/QxQC1p5fYd78rZ2dSBmucF
Decided 2026-10-04: every post gets a research-depth label in three levels (provisional names: Passing thought / Explored / Researched; David may rename them), shown by the date and explained on a legend page.
