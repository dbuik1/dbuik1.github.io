---
name: editor-publish-panel
description: Editor publishing goes through a right-hand review panel since PR #33 (2026-11-14); David picked layout A
metadata:
type: project
modified: 2026-11-14T22:43:06.083Z
---

2026-11-14, thread "Make publishing harder to misclick": David found one-click Publish too easy to hit by accident and wanted it to feel like other CMSs. Six layouts were drawn (design/publish-flow/layout/, artifact https://claude.ai/artifact/HySZZuRGJwtdZQyk8fxHfa). He chose A, the side panel.

PR #33 merged: Publish… / Update… opens editor/publish.js's panel (dialog). It lists the address, fields, warnings (level move, live changed, quote balance, missing level/importance) and, for live items, a word diff. Only Publish now / Update now at its foot publishes, and focus starts on Not yet. Save draft has its own button (Ctrl+S). The note quick-form and Publish library use the same panel. Don't bring back one-click publishing. Related: [[writing-editor]].
