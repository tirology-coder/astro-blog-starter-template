# Universal Astro PWA Starter

A lightweight, config-driven website starter for business pages, services, products and portfolios.

## Edit one file
Start with `src/config/site.ts`. It controls the site identity, description, language, canonical URL, theme, brand, navigation, hero, content sections (intro, services, products, projects, process and FAQ), contacts and footer. Components, SEO metadata, JSON-LD, robots.txt and the PWA manifest are generated from this configuration. Replace all sample copy and brand settings before production. Favicon and PWA icons are generated from the configured brand mark and colors.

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