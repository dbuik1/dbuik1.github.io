---
name: lia-post-formatting
description: How Lia formats David's posts (built 2026-11-13) – format guide, checked answers, tag suggestions, chat drafts
metadata:
type: project
modified: 2026-11-13T17:06:54.886Z
---

Thread "Make posts easier for Lia to format", 2026-11-13. Both merged: site PR #32, agent-kit PR #549.

- editor/lia.js builds Lia's format notes from the build's own data (levels, stances, passages, library, pages, visuals), trimmed to hubctl edit's 8,000-byte cap, and checks markup (annotation words, citation keys, cross-links, visuals, image alt). Ask Lia runs the checks, gives Lia one retry, and names leftovers in the note.
- "Suggest with Lia" beside tags (posts only, on the Spark): up to five tags, each added only when pressed. David chose tags, description and summary as suggestible; level and importance stay his alone (card 2026-11-13). The "summary line" is the post description, which "Draft with Lia" (PR #31) already covers.
- Editor endpoints for Lia's tools: GET /api/lia/format?kind=, POST /api/lia/check, POST /api/lia/tags.
- agent-kit hubctl: website_format, website_draft (David chose "yes, as drafts": unpublished post draft from his own words; refuses a body with >40 and >15% words not in owner_text; leaves level and importance blank), and website_check now includes the editor's markup problems.
- Lia never publishes. Related: [[lia-copy]], [[home-layout-refresh]].
