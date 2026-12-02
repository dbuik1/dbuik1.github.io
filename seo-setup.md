---
name: seo-setup
description: How davidbuik.com handles SEO and AI discoverability (PR #12, 2026-10-12) and what David must do himself
metadata:
type: project
modified: 2026-10-12T21:56:51.254Z
---

PR #12 (2026-10-12, thread "SEO for search engines and AI models") added: lib/seo.js + partials/seo.njk (descriptions from `description` else first paragraph, never placeholders; OG/Twitter tags; JSON-LD WebSite/Person/BlogPosting/Quotation + breadcrumbs), lib/cards.js share images (satori + resvg; WOFF is unpacked to TTF in code because satori breaks with the fflate ^0.8.3 override that keeps npm audit at 0), sitemap.xml with git lastmod, robots.txt, llms.txt, noindex on thin tag/kind pages, IndexNow deploy job (tools/indexnow.js, key in site.js).

`site.allowAiTraining` (default true) switches training crawlers off; David was asked via a decision card. `site.profiles` holds sameAs links (only GitHub so far; ask David for others).

David must do himself: Google Search Console domain property via Porkbun DNS TXT + submit sitemap.xml; Bing Webmaster Tools "import from GSC". See [[site-stack-decisions]].
