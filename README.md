# Universal Astro PWA Starter

A lightweight, config-driven Astro site for businesses, professionals, products and portfolios. It generates only the configured information pages and can include an optional Markdown blog without a CMS or database.

## Edit one config and write Markdown
Use `src/config/site.ts` for the site identity, canonical origin, language, brand, navigation, homepage, configured information pages, optional blog, sections, contacts and footer. AI prepares project-specific SEO research, page copy and metadata from verified facts; the template renders those values and provides technical SEO and sharing support.

The homepage is always generated at `/`. Additional information pages are generated from the entries in `siteConfig.pages`; their slugs, labels, metadata and selected sections are configuration-driven, not fixed to a predefined set of routes. The optional blog adds `/blog/` and one `/blog/<slug>/` route per published article only when `siteConfig.blog.enabled` is true. The default configuration includes example Services, About and Contact pages, but projects can replace, remove or add configured pages without changing the route template.

An optional single-level dropdown is already supported in `siteConfig.dropdown`. It is disabled and empty by default; populate it with links when needed. It does not generate additional pages.

Edit the configured information pages in `src/config/site.ts`. Add articles as Markdown files in `src/content/blog/` (optional MDX is supported when a richer article layout is genuinely needed). Required frontmatter: `title`, `description` (at least 40 characters) and `pubDate`. Optional fields: `updatedDate`, `author`, `authorUrl`, `image`, `imageAlt`, `imageWidth`, `imageHeight`, `tags` and `draft`. When an article cover image is used, provide both positive `imageWidth` and `imageHeight`; the content schema requires intrinsic dimensions to prevent layout shift. `imageAlt` may be supplied or defaults to the article title. Article `image` paths must point to local assets under `public/`; use a 1200×630 image when it is also used as the social preview. Drafts and future-dated posts are excluded from public pages, RSS and sitemap. The blog can be disabled entirely with `siteConfig.blog.enabled: false`.

## Included publishing and discovery
- Unique title, description, canonical URL and robots directives per page.
- Open Graph and Twitter metadata, a site-wide generated social preview and per-article image override.
- Schema.org graph for the organization, website, pages, breadcrumbs and BlogPosting articles.
- XML sitemap and robots.txt; RSS 2.0 at `/rss.xml` only when the optional blog is enabled.
- Internal navigation, breadcrumbs and native share / copy-link behavior.
- Dependency-free generated-site checks across every HTML page.
- PWA manifest, config-colored 192×192 and 512×512 PNG icons, a 180×180 Apple touch icon, SVG fallbacks, service worker, offline fallback, bounded runtime caching of up to 30 successful same-origin HTML pages, and Cloudflare Worker output. PNG icons are generated during build from `site.themeColor` and `site.accent` using Node built-ins; no image dependency is added. Query URLs, API responses, private/no-store responses, cross-origin resources and non-GET requests are not runtime-cached.

For broad social-platform compatibility, production requires a real 1200×630 PNG, JPEG or WebP as the configured social image; the generated SVG is a lightweight demo fallback and the production validator rejects it. Article-specific images should also be absolute-path or site-relative image assets with meaningful alt text.

## SEO workflow
1. Supply accurate business, audience, geography, service/product and contact facts in `src/config/site.ts`.
2. Research search intent and prepare only pages and articles that answer real audience needs.
3. Put fixed-page content and metadata in the central config; write long-form articles as Markdown in `src/content/blog/`.
4. Choose a supported, typed Schema.org `@type` from `src/config/schema-types.ts`; add only verified properties to `site.schema`. Keep source references and fact-check dates in the internal [`SEO_BRIEF.md`](./SEO_BRIEF.md), not in a public SEO subsystem.
5. Connect Google Search Console and Bing Webmaster Tools after deployment to inspect indexation and actual search performance. The template does not invent rankings or traffic. The validator enforces raw transfer guardrails of 100 KB combined CSS and 30 KB combined JavaScript; these are regression budgets, not Core Web Vitals measurements. Add optional Google, Bing and Yandex site-verification tokens in `site.verification` after registering the property with the relevant webmaster service.

The default site status is `demo`: all generated pages receive `noindex, nofollow`; no sitemap is published or advertised, while `robots.txt` remains crawlable so bots can read the page-level noindex directives. In `production`, the sitemap is generated and advertised in `robots.txt` and page metadata. Change the status only after replacing sample content, setting the real HTTPS origin, checking contact details and social images, and completing the launch checks. This template cannot guarantee rankings.

## Stack
- Astro static output + TypeScript
- Native Markdown content collections
- External CSS and minimal progressive JavaScript
- PWA manifest, service worker and offline fallback
- Cloudflare Worker static assets
- GitHub validation workflow

No CMS, database, account system, external font dependency, analytics or cookie banner is required by default.

## Local development
Requires Node.js 22.19+.

```sh
npm ci
npm run dev
npm run check
node scripts/smoke-worker.mjs
npm audit
```

## Deploy
Set the real canonical origin in `src/config/site.ts` before publishing. The same value configures canonical metadata, sitemap, robots.txt and RSS URLs. Set `site.status` to `production` only after the launch checklist is complete.

### 24-hour prompt-to-live target
The standard workflow is designed to publish within 24 hours when the Cloudflare account, GitHub connection, domain access and launch-critical business facts are ready. AI prepares verified content and configuration; CI builds and validates the site; the connected Cloudflare Workers deployment publishes the branch. Missing facts, account approvals, domain/DNS work and third-party outages are external blockers. Never invent facts or bypass validation to meet the target.

See [AGENTS.md](./AGENTS.md) and [AI_AUDIT.md](./AI_AUDIT.md) for implementation and verification rules.
