---
name: site-research-report
description: Where the 2026-10-04 research on site content/annotations lives and its key recommendations
metadata:
type: reference
modified: 2026-10-04T00:38:30.236Z
---

Report: /mnt/project-files/research/reports/Personal site content ideas.md (notes in /mnt/project-files/research/research_notes/Personal site content ideas/). It ends with 13 decisions for David, each with a recommendation. The first four were sent as cards on 2026-10-04: annotation scope, blog organisation, projects page, generator.

Key recommendations:
- Posts have one fixed `category`, plus optional `tags`, `series`, `project` and `cites` fields.
- Projects live in one data file with a status field.
- Annotations are anchored by structural ID (wcf-1647/23.3), with an optional quote checked at build time.
- Citations and indexes come first; a full annotated edition is optional and later.
- Texts: Creeds.json (Unlicense; its WCF is the 1647 original) and BSB for verse text.
- Generator: Eleventy, with Pagefind for search.
- Defer /now pages, weeknotes and webmentions.

Related: [[site-scope-2026-10-04]], [[plan-before-building]].
