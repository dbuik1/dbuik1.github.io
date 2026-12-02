---
name: annotation-texts-source
description: Where davidbuik.com's annotation texts come from (Kelty Kirk confessions, BSB) and how refs are written
metadata:
type: project
modified: 2026-10-06T23:24:26.793Z
---

David said on 2026-10-06 that the confession texts should come from his Kelty Kirk site (repo dbuik1/kelty-kirk-website-test, files content/pages/westminster-confession.yml and scots-confession.yml), not Creeds.json. They are converted into `texts/wcf.json` and `texts/scots.json`. The BSB is in `texts/bsb.json`, taken from scrollmapper/bible_databases.

The Apostles' and Nicene Creeds on that site are left out because they are ELLC copyright, licensed to the church. David was told he can ask for them.

References look like `wcf 1.4`, `scots 16`, `scots preface` or `John 3:16-18`. All six build steps, including Pagefind search, were in PR #2 by 2026-10-06. David set up Pages and DNS. PR #2 was squash-merged on 2026-10-06 (David let Claude merge it), and davidbuik.com went live. Since then the work is David's writing; Claude only helps with code.

See [[annotation-system-baseline]] and [[site-plan-doc]].
