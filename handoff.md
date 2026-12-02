Goal: David's personal website, davidbuik.com, a GitHub Pages user site in dbuik1/dbuik1.github.io (CNAME davidbuik.com, domain at Porkbun). Light static build with Eleventy. Claude builds everything, including the whole build pipeline; David writes the words.

Standing notes from David:
- Claude never writes blog posts or personal prose. Use yellow "[Placeholder: …]" boxes for his writing.
- Commits and PRs go out in his name with no Claude attribution of any kind (see instructions).
- Plan and design before building; ask clarifying questions as tappable choice cards, not numbered text lists.
- Every piece of interface and copy text must earn its keep: no instructional filler that restates the obvious.
- Claude opens PRs without asking and may squash-merge its own PRs once the work is fully built and CI is green; say so.
- He runs the local editor on Windows, so any child-process or path code must work there.
- No per-section introductions: the colophon is the single explainer. No per-page "Subscribe to" links; feeds live on /feeds/ only.
- Phone quick-capture for notes was declined; don't re-offer.

What's built and live (all merged to main, auto-deploys via Actions):
- "Rubric" look in Alegreya Sans, red headings, no all-caps; writings above projects on the home page. Home top line: "Who gets the money if everyone gives their two cents?".
- Blog grouped by research level (Unexplored, Explored, Researched) with a required importance (low/medium/high); 3×3 level × importance grid on Search (custom Pagefind results).
- Nested slash tags, Notes (at /notes/, in the Writing menu), Commentary type with a Chrome extension and monthly source checks, Visuals (/visuals/, sandboxed embeds), Graph page, cross-links with reading overlay.
- Annotations of WCF, Scots Confession and Bible (BSB) passages via a shortcode; per-passage pages.
- Local writing editor (`npm run write`, http://127.0.0.1:8081/): rich text, images with alt text, footnotes, Chicago-style citations from references/library.bib, site text and projects editing, publish one item at a time with a build check, a guarded publish panel.
- SEO: meta descriptions, JSON-LD, share images, sitemap, robots.txt allowing all crawlers, llms.txt, IndexNow ping.
- Posts can be formatted for Lia. npm audit at 0; tools/chokidar-globs shim must stay.

David's own to-dos (his writing, not Claude's): colophon sections including Importance (placeholder), home intro, the "Arrows in word space" visual's introduction, delete the example post and project, Google Search Console and Bing Webmaster setup, profile links for sameAs.

Open threads: none. Every thread in the old project is done; nothing is working, blocked or waiting for review. The next round starts from David's next request.

Re-sent Dec 2 2026: the first move on 30 Nov didn't land in this repo's memory; every note came across this time.

This project works in dbuik1/dbuik1.github.io. It moved here from the Claude project "Personal website".
