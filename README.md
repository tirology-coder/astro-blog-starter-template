# Universal Astro PWA Starter

A lightweight, config-driven website starter for business pages, services, products and portfolios.

## Edit one file
Start with `src/config/site.ts`. It is the only routine editing point for site facts, AI-prepared content and presentation settings: identity, language, canonical origin, brand, navigation, hero, sections, contacts and footer. AI creates the project-specific SEO strategy and content from the supplied facts; the template does not implement an SEO engine or a separate SEO configuration. The template simply renders the values AI supplies and provides basic technical plumbing (canonical, sitemap, robots.txt and metadata output). Replace all sample content before production. Favicon and PWA icons are generated from the configured brand mark and colors. The Cloudflare Worker name is derived from `site.shortName`.

## SEO workflow
1. Supply accurate business, product, service, audience and location facts in `src/config/site.ts`.
2. Ask AI to research the target market and produce the page structure, copy, titles, descriptions and appropriate structured data.
3. AI updates the existing config/content, including verified Schema.org properties in `site.schema`; do not add a separate SEO config or SEO subsystem.

The starter provides technical rendering only. It cannot guarantee rankings.

## Stack
- Astro static output + TypeScript
- External CSS and minimal progressive JavaScript
- PWA manifest, service worker and offline fallback
- Cloudflare Worker static assets
- GitHub validation workflow

No CMS, database or server-side application is required.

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
Set the real canonical origin in `src/config/site.ts` before publishing. The same value configures Astro sitemap generation, canonical metadata and robots.txt. Connect the repository to the configured Cloudflare deployment process.

See [AGENTS.md](./AGENTS.md) for implementation and validation rules.