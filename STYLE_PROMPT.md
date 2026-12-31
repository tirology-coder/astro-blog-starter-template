# Visual System — Universal Astro PWA Template

This document defines the visual quality bar for the reusable starter. It supplements `AGENTS.md`.

## Visual direction
- Clear, editorial layout inspired by modern product and publishing websites.
- Strong first-screen proposition, concise supporting text and one primary action.
- Restrained grid, fine 1px dividers, mostly square geometry and one accent color.
- Article pages prioritize reading comfort, clear heading hierarchy, dates, author attribution and restrained media.
- Avoid ornamental gradients, heavy shadows, generic stock photography and motion without a functional purpose.
- Keep the system neutral enough to support business, service, product, portfolio and editorial content.

## Typography
Use a system font stack first; do not load external fonts by default. Keep article body copy readable with a line length around 65–72ch and comfortable line-height. Use tabular numerals for dates, prices, percentages and IDs. Check Cyrillic glyph coverage before adding any web font.

## Page structure
The homepage is always generated at `/`. Additional information pages are generated only from `siteConfig.pages`; slugs and page composition are configuration-driven, not a fixed list. The optional blog adds its index and individual Markdown article routes only when `siteConfig.blog.enabled` is true. The default configuration is an example, not a mandatory page structure.

The homepage can also render selected data-driven sections: intro, services, products, projects, process and FAQ. Do not add a page, archive or section merely to fill space. Every page must have a distinct user purpose and unique content.

## SEO content ownership
AI is responsible for project-specific SEO research, search intent, page structure, headings, copy, titles, descriptions, article planning, fact checking and suitable structured data. Store fixed-page content in `src/config/site.ts` and long-form Markdown articles in `src/content/blog/` (optional MDX only when required). Do not introduce SEO dashboards, keyword systems, manual scoring workflows or a CMS.

## Content integrity
Replace all sample content before production. Drafts must remain unpublished. Do not invent testimonials, customer logos, metrics, prices, guarantees, awards, project outcomes or contact details. Use meaningful alt text and image captions where useful. Keep sources and verification dates for changing facts in the editorial brief.

## Responsive and accessible behavior
Check 375px and desktop widths; no horizontal overflow. Maintain semantic landmarks, one H1, ordered headings and descriptive link text. All navigation and sharing controls must work with keyboard and touch. Preserve visible focus and reduced-motion preferences. Do not use inline styles or inline executable scripts; the strict Cloudflare CSP requires external CSS and JavaScript.

## Validation
Before visual changes, run the project checks. A successful build is not proof of visual correctness: inspect actual mobile and desktop renders before claiming visual verification.
