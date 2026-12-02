---
name: editor-outdated-guard
description: Editor refuses to publish when its own code changed since npm run write started (PR #22, 2026-10-20)
metadata:
type: project
---

2026-10-20, thread "Research level intro editing errors": David reported the levels intro box looked empty and saving gave errors. On a Linux copy both levels-intro and level-unexplored opened and published fine, so the error is local to his Windows machine; he was asked for the exact error text. Empty box cause: those texts had no file, so the editor gave no "site shows placeholder" note.

PR #22 merged: missing site-text files now show "empty on the site" state; publishing stops with a restart message if HEAD's editor/, lib/, src/_data/ or package.json differ from when the server started (he previously ran a stale editor that wrote level-passing.md). Related: [[writing-editor]].

UPDATE 2026-10-20 23:10: real cause of the publish errors: a repo ruleset "kit-main" (id 25032498, created 2026-10-13 22:37, no bypass actors) requires PRs on main, so the editor's direct push to main is refused and commits stay local. Offered David a card: add Repository admin as an "Always allow" bypass (recommended), have the editor open and merge a PR, or delete the rule. Changing the rule is David's call. He chose the admin bypass at 23:11; he does the setting and `git push` himself.
