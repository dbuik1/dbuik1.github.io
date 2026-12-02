---
name: site-look
description: David's chosen visual direction for davidbuik.com (Rubric, sans-serif variant) and its layout rules
metadata:
type: project
---

Chosen 2026-10-05: the "Rubric" direction, with David's changes:
- A sans-serif typeface instead of Garamond. Claude picked Alegreya Sans.
- No text set in all capitals anywhere: no uppercase, no small caps, no letter-spaced labels.
- On the home page, Recent writing sits above the projects list.

Palette:
- Light: background #fcfcfb, text #1a1a1c, accent #a3182b (rubric red).
- Dark: background #161416, text #ece9ea, accent #e8707f.

Section headings use the accent red, in sentence case.
Preview: https://claude.ai/artifact/Urnmw4agYkuXAzMQEapvRE

**Why:** these are David's explicit choices.
**How to apply:** use the CSS tokens in `src/css/style.css`. Never add text-transform uppercase or small caps.
