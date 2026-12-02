---
name: writing-features-decisions
description: David's 2026-10-12 choices on the writing-features research brief (build order, confidence label, open questions, house style, no phone capture)
metadata:
type: project
modified: 2026-10-12T22:06:16.593Z
---

Brief: Claude Doc "Writing features: research brief", https://claude.ai/code/artifact/2ba2a99b-7da1-493b-a734-c1f4f3d124eb (thread "Deep research on features that would make the writing better").

Decided by David 2026-10-12:
- Build all six stages in the brief's order: (1) confidence label + open-questions block and page; (2) revision mode (Harper, retext), Vale house style, read aloud, pre-publish check; (3) passage panel (OpenBible cross-refs + STEPBible, both CC BY) + live Zotero sync; (4) related writing (transformers.js), tend queue, promote-a-note; (5) last tended + changelog (jsdiff over git), sidenotes (Tufte CSS), contents + reading time, confession tensions index; (6) outline view, snapshots, word count/focus.
- Confidence label uses Gwern's Kesselman words (certain, highly likely, likely, possible, unlikely, highly unlikely, remote, impossible).
- Open questions are public: in each post and on a site-wide questions page.
- House style: starter Vale set (capitalise Scripture, one confession citation form like "WCF 1.6", flag clearly/obviously/simply).
- No phone quick-capture.
- Fragments renamed to Notes (PR #13): single pieces of knowledge/facts/quotes kept to build longer writing on; indexable; at /notes/; not in the main menu but in a Writing dropdown (All writing, the three levels, Notes). Graph stays in the main menu. One type only (no featured/background split). The notes-intro site text explains their purpose (David writes it). The editor footnote dialog/module are now footnote-*/footnotes.js.

Related: [[writing-editor]], [[plan-before-building]].
