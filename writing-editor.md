---
name: writing-editor
description: davidbuik.com has a custom local writing editor (npm run write); why it was built and how it publishes
metadata:
type: project
---

On 2026-10-07 David chose a custom editor over Sveltia, Pages CMS and the other ready-made options (comparison: /mnt/project-files/research/reports/writing-surface.md). He picked "Desktop first": it runs locally, and a phone or hosted version (Cloudflare Access) may come later.

How it works:
- `npm run write` runs `editor/server.js` on 127.0.0.1:8081. It uses Tiptap with @tiptap/markdown and a custom annotation node.
- Drafts are JSON files in the git-ignored `drafts/` folder, so they stay private.
- Publish test-builds the site with `eleventy --dryrun`, then commits the post to main with David's git login and pushes it.
- The annotation picker only accepts a phrase that appears exactly once in the passage.
- The editor arrived as PR #3.

Related: [[annotation-texts-source]], [[attribution-in-davids-name]].
