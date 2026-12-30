# Universal Astro PWA Template

## Purpose
Reusable config-driven static site for business and personal landing pages, services, products and portfolios. The site must remain fast, accessible, SEO-friendly and usable without JavaScript.

## Single editing point
All project-specific facts, content and presentation settings belong in `src/config/site.ts`. This is the only routine editing point. AI prepares and optimizes the actual page content and SEO values from the supplied business facts; the template does not contain an SEO engine, keyword research workflow, SEO dashboard or separate SEO configuration. The template only renders supplied values and provides lightweight technical foundations such as canonical URLs, sitemap, robots.txt and metadata output. Favicon and PWA icons are generated from brand settings.

## Architecture
- Astro static output + TypeScript.
- External CSS; strict CSP disallows inline styles and executable inline scripts.
- Minimal progressive JavaScript; core content works without it.
- No required CMS, database, account system or external font dependency.
- Cloudflare Worker configuration remains in `cloudflare.config.ts`.
- Astro canonical origin is sourced from the central site config.

## Content and trust
Never invent reviews, customers, case studies, metrics, prices, contact details, certifications or guarantees. Replace sample copy before production. Contact methods render only when configured. Use semantic HTML, one H1, ordered headings, descriptive links and useful image alt text. JSON-LD must describe only the configured entity and supported properties.

## SEO ownership
SEO strategy and SEO content are produced by AI for each project from its real business information and target market. AI supplies the page title, description, page copy, headings and the appropriate structured-data type/content through the existing project configuration/content. The template must not grow a separate SEO subsystem, SEO-specific config files, keyword tools, content scoring, dashboards or manual SEO workflows. It only outputs the supplied metadata and provides the minimum technical plumbing already required: canonical URL, sitemap, robots.txt, crawlable HTML and social metadata. Never invent business facts or promise rankings.

## PWA
Manifest generated from config. Service worker is progressive enhancement and must not block core site functionality. Cache same-origin app shell/static assets and provide offline navigation fallback. Version cache when changing strategy or shell assets. Never cache cross-origin or non-GET requests.

## Accessibility and responsive design
Mobile-first, no horizontal overflow at 320px and 375px, keyboard-operable navigation, visible focus, skip link and reduced-motion support. Keep text readable and contrast adequate. Every interactive control must work.

## Independent AI audits
For a reproducible, evidence-based repository, runtime, PWA, security, accessibility and SEO audit, follow [`AI_AUDIT.md`](./AI_AUDIT.md). Read it before beginning an independent audit. It defines the audit layers, verification limits, evidence requirements, severity levels and change-control rules. Keep template technical SEO separate from the SEO/content performance of a deployed site.

## Validation
Run `npm ci`, `npm run check`, `node scripts/smoke-worker.mjs`, and `npm audit`. Inspect generated HTML, manifest, robots, sitemap, 404, CSP and PWA assets. Do not claim visual or production verification without actually performing it.

## Change report
Use Changed / Evidence / Validation / Not verified. Do not claim success beyond evidence.