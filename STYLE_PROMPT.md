# Visual System — Universal Astro PWA Template

This document defines the visual quality bar for the reusable starter. It supplements `AGENTS.md`.

## Visual direction
- Clear, editorial layout inspired by the information hierarchy of modern SaaS and product websites.
- Strong first-screen proposition, concise supporting text and one primary action.
- Restrained grid, fine 1px dividers, mostly square geometry and one accent color.
- Avoid ornamental gradients, heavy shadows, generic stock photography and motion without a functional purpose.
- Keep the system neutral enough to support business, service, product and portfolio content.

## Typography
Use a system font stack first; do not load external fonts by default.

```css
:root {
  --font-sans: "Helvetica Neue", Helvetica, Arial, -apple-system,
    BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono", monospace;
}
```

- Main text line length: 60–70ch; line-height 1.55–1.65.
- Technical labels: 10–12px; use uppercase sparingly.
- Use tabular numerals for prices, dates, percentages and IDs.
- Use monospace for labels and identifiers, not long paragraphs.
- Check Cyrillic glyph coverage before adding any web font.

## Page structure
The starter supports:
- Hero / value proposition
- Intro / about
- Services or product categories
- Projects / portfolio
- Process / steps
- FAQ
- Contact details

Sections are data-driven and can be disabled or reordered in `src/config/site.ts`. Do not add a section merely to fill space. The first screen must explain what the site represents, who it serves and what the next step is.

## SEO content ownership
AI is responsible for project-specific SEO research and execution: search intent, page structure, headings, copy, titles, descriptions and suitable structured data. Use verified facts from the project brief. Store AI-produced content in the existing `src/config/site.ts` structure; do not introduce separate SEO files, SEO dashboards, keyword systems or manual scoring workflows. The template's role is limited to rendering the supplied content and its basic technical metadata.

## Content integrity
- Replace all sample content before production.
- Do not invent testimonials, customer logos, metrics, prices, guarantees, awards, project outcomes or contact details.
- Use real images only when they add information. Provide meaningful alt text.
- A visual mockup must be labelled as a mockup, not represented as a real result.

## Responsive and accessible behavior
- Check 375px and desktop widths; no horizontal overflow.
- Maintain semantic landmarks, one H1, ordered headings and descriptive link text.
- All navigation must work with keyboard and touch.
- Preserve visible focus and reduced-motion preferences.
- Do not use inline styles or inline executable scripts; the strict Cloudflare CSP requires external CSS and JavaScript.

## Validation
Before visual changes, run the project checks. A successful build is not proof of visual correctness: inspect actual mobile and desktop renders before claiming visual verification.
