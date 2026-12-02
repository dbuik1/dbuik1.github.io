---
name: editor-unfinished-publish
description: Editor recovers from half-failed publishes ("already exists" with nothing live) since PR #30, 2026-11-13
metadata:
type: project
modified: 2026-11-13T14:17:06.898Z
---

2026-11-13, thread "Fix publishing error in the editor": David got "A post called 2026-11-13-christians-are-the-best-ai-users.md already exists" while nothing was on GitHub (checked: file not on main). Cause: an earlier publish hit a git problem on his PC after the file was written (commit or push failed), leaving the file locally. The exact local state wasn't seen (device tools failed to connect).

PR #30 fix: an address counts as taken only if it's on GitHub (`git ls-tree @{u}`); a failed commit restores files; a failed push keeps the draft; the editor pushes unsent commits whenever it opens something (syncSite). Related: [[writing-editor]], [[editor-outdated-guard]].
