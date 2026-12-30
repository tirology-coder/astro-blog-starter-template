# Universal Astro PWA Template

## Purpose
Reusable config-driven static site for business and personal landing pages, services, products and portfolios. The site must remain fast, accessible, SEO-friendly and usable without JavaScript.

## Single editing point
All project-specific content and presentation settings belong in `src/config/site.ts`: identity, description, language, canonical origin, theme, brand, navigation, hero, ordered content sections (including product showcases), contact channels and footer. Components, metadata, JSON-LD, robots.txt and manifest are generated from this configuration. New projects should normally require editing this file; favicon and PWA icons are generated from the brand settings.

## Architecture
- Astro static output + TypeScript.
- External CSS; strict CSP disallows inline styles and executable inline scripts.
- Minimal progressive JavaScript; core content works without it.
- No required CMS, database, account system or external font dependency.
- Cloudflare Worker configuration remains in `cloudflare.config.ts`.
- Astro canonical origin is sourced from the central site config.

## Content and trust
Never invent reviews, customers, case studies, metrics, prices, contact details, certifications or guarantees. Replace sample copy before production. Contact methods render only when configured. Use semantic HTML, one H1, ordered headings, descriptive links and useful image alt text. JSON-LD must describe only the configured entity and supported properties.

## SEO
Unique title and useful description, absolute canonical, Open Graph/Twitter metadata, generated sitemap and robots.txt, generic JSON-LD, correct language, crawlable links and real 404. Do not promise rankings: useful content, competition and reputation also matter.

## PWA
Manifest generated from config. Service worker is progressive enhancement and must not block core site functionality. Cache same-origin app shell/static assets and provide offline navigation fallback. Version cache when changing strategy or shell assets. Never cache cross-origin or non-GET requests.

## Accessibility and responsive design
Mobile-first, no horizontal overflow at 320px and 375px, keyboard-operable navigation, visible focus, skip link and reduced-motion support. Keep text readable and contrast adequate. Every interactive control must work.

## Validation
Run `npm ci`, `npm run check`, `node scripts/smoke-worker.mjs`, and `npm audit`. Inspect generated HTML, manifest, robots, sitemap, 404, CSP and PWA assets. Do not claim visual or production verification without actually performing it.

## Change report
Use Changed / Evidence / Validation / Not verified. Do not claim success beyond evidence.