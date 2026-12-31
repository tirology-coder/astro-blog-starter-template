# Universal Astro PWA Template

## Purpose
Reusable, config-driven static site for business and personal websites. Configured information pages are generated from `siteConfig.pages`; the Markdown article blog is optional (`siteConfig.blog.enabled`). Keep it fast, accessible, crawlable, secure and usable without JavaScript.


## 24-hour prompt-to-live target

A standard site should be publishable within 24 hours from a complete project prompt, provided the deployment account, repository connection and domain access are already available. The normal path is AI-led fact intake and research, config/content generation, build and validation, then automatic Cloudflare Workers deployment from the connected Git branch.

Treat 24 hours as a delivery target, not a promise that external account approval, domain registration, DNS propagation, missing client facts or third-party outages can be controlled. Do not invent business facts to meet the deadline. Escalate only missing launch-critical inputs; defer optional polish and nonessential features. The reusable template must not require per-site programming for standard pages, navigation, blog, SEO metadata or social sharing.

## Content model
- `src/config/site.ts` is the single editing point for site facts, brand, navigation, homepage, configured information pages, optional blog, shared sections and social identity.
- `src/content/blog/` holds long-form Markdown articles; optional MDX is available through the existing integration when needed. Validate frontmatter through the single Astro content collection in `src/content.config.ts`.
- The homepage is the only universally required content route. `siteConfig.pages` defines additional information routes; do not require a fixed page count or fixed page names.
- When `siteConfig.blog.enabled` is true, generate `/blog/`, each published `/blog/<slug>/` route and RSS. When false, omit blog routes and RSS output, navigation links and RSS discovery metadata.
- Main navigation stays compact. An optional single-level dropdown is reserved in `siteConfig.dropdown`; it is disabled and empty by default. Add links to existing or separately configured routes there without creating pages just to populate the menu. Desktop and mobile navigation must expose the same links.
- Draft and future-dated articles must never appear in the public blog index, article routes, RSS or sitemap. When the blog is disabled, none of its routes or RSS output may be published.
- Do not create tag/category archives, author pages, search UI, pagination, CMS, database or extra content subsystems until real scale or user needs justify them.

## SEO and sharing
- Every indexable page needs a unique title, useful description, one H1, canonical URL, crawlable internal links and page-appropriate metadata.
- Output Open Graph and Twitter metadata, per-article image overrides, Schema.org entities and breadcrumbs. Choose the entity/page `@type` from the curated, compile-time-checked `src/config/schema-types.ts` vocabulary. Production generates and advertises a sitemap; demo pages remain crawlable for their `noindex` directives but do not publish or advertise a sitemap. RSS is conditional on the optional blog.
- Keep social sharing native: Web Share API where available, clipboard fallback otherwise. No social SDKs, tracking pixels or share counters.
- Use absolute HTTPS canonical and social-image URLs. Production must use a real 1200×630 PNG/JPEG/WebP social image; the generated SVG is demo-only and the production validator rejects it.
- Use BlogPosting structured data only for real published articles, with visible publication dates and a real author or configured organization.
- Never add meta keywords, keyword stuffing, fabricated FAQ, fake authorship, reviews, links, metrics or schema properties.

## AI ownership
AI handles market research, search intent, keyword selection, content strategy, article drafting, fact checking and editorial audits. The Astro template renders the supplied content and implements minimum technical plumbing. Do not build an SEO engine, dashboard, scoring system, keyword database, analytics platform or manual SEO workflow.

## Production and trust
The default `site.status` is `demo`; generated pages must be `noindex, nofollow` until the real site is ready. Before production, replace sample facts and content, set the canonical HTTPS origin, configure contact channels, publish at least one useful article, supply a real raster social image and verify article facts. Never invent reviews, customers, case studies, metrics, prices, contact details, certifications or guarantees.

## Architecture
- Astro static output + TypeScript.
- External CSS; strict CSP disallows inline styles and executable inline scripts.
- Minimal progressive JavaScript; content and navigation work without it.
- No required CMS, database, account system, analytics, external font or cookie banner.
- Cloudflare Worker configuration remains in `cloudflare.config.ts`.
- Canonical origin is sourced from the central site config.

## PWA
Manifest generated from config. The build generates config-colored 192×192 and 512×512 PNG PWA icons plus a 180×180 Apple touch icon using Node built-ins; retain SVG fallbacks and do not add an image dependency. Service worker is progressive enhancement and must not block core site functionality. Cache only intended same-origin GET resources. Version cache when changing strategy or shell assets. Never cache cross-origin or non-GET requests. Runtime navigation caching is network-first and stores only successful same-origin HTML responses without query strings or authorization headers, excluding `private` and `no-store` responses. Keep a strict maximum of 30 cached pages and preserve the offline fallback. CSS/JS asset caching remains same-origin and query-free.

## Performance guardrails
The generated-site validator enforces combined raw CSS ≤100 KB and JavaScript ≤30 KB. These lightweight regression budgets prevent avoidable growth; they do not measure LCP, INP or CLS and must never be reported as Core Web Vitals results. Record field or lab measurements in `SEO_BRIEF.md` with source, date, device and limitations.

## Accessibility and responsive design
Mobile-first, no horizontal overflow at 320px and 375px, keyboard-operable navigation, visible focus, skip link and reduced-motion support. Keep text readable and contrast adequate. Every interactive control must work.

## Independent AI audits
For reproducible repository, runtime, PWA, security, accessibility and SEO audits, follow [`AI_AUDIT.md`](./AI_AUDIT.md). Keep template technical SEO separate from the deployed site's actual search performance.

## Validation
Run `npm ci`, `npm run check`, `node scripts/smoke-worker.mjs` and `npm audit`. The validator must inspect the generated routes rather than assume a fixed number of pages; smoke tests must derive page coverage from build output. Inspect every generated HTML route, Article JSON-LD and supported Schema.org types, social metadata, RSS when enabled, sitemap and sitemap discovery only in production, robots, manifest, PNG icon dimensions and Apple touch icon, 404, CSP, image alt text and intrinsic dimensions, PWA assets, and raw CSS/JS budgets (100 KB / 30 KB). These budgets are regression guardrails, not proof of Core Web Vitals. Inspect `SEO_BRIEF.md` as an internal evidence-led planning artifact; never publish it. Do not claim visual or production verification without performing it.

## Change report
Use Changed / Evidence / Validation / Not verified. Do not claim success beyond evidence.
