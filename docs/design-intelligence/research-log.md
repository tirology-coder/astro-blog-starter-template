# Design Research Log

Chronological record of research sessions and experiments. Keep entries factual and linkable to catalogue records.

## Session template

### YYYY-MM-DD — [Research theme]

- Question: What are we trying to understand?
- Sources opened: [direct URLs]
- Projects fully inspected: [count and record IDs]
- Patterns extracted: [record IDs]
- Surprising findings: [brief notes]
- Experiments created: [branch/path/preview where verified]
- What failed: [and why]
- Next investigation: [one concrete step]

## Research discipline

- Do not invent project titles, authors, statistics or feature descriptions.
- Distinguish full-project inspection from a search result or thumbnail.
- Prefer direct project pages and original creators over reposts.
- Inspect more than the hero: page structure, lower sections, navigation, interaction and mobile behaviour where available.
- Capture successful and unsuccessful design decisions.
- Never imply background or exhaustive crawling. Record only work actually completed in a session.

## Sessions

No project-level Behance studies have yet been logged in this file. The Behance research system defines the method; individual studies will be added after inspection.


### 2026-12-31 — Multi-catalog discovery sweep

- Question: Which registered design-resource catalogs expose useful, searchable material for the Mini Draygo research pipeline?
- Sources opened or search-indexed:
  - [Behance — Best of Behance](https://www.behance.net/galleries/)
  - [Behance — SENVA real-estate UI/UX and branding](https://www.behance.net/gallery/255203847/SENVA-Real-Estate-UIUX-Design-Branding)
  - [Behance — Sirnik Studio portfolio](https://www.behance.net/gallery/249940813/Sirnik-Studio-A-Premium-Webflow-Portfolio)
  - [Behance — K95 portfolio](https://www.behance.net/gallery/251405469/K95-Portfolio-Website)
  - [SiteInspire](https://www.siteinspire.com/)
  - [Land-book](https://land-book.com/pro)
  - [Mobbin](https://mobbin.framer.media/)
  - [Refero](https://refero.design/)
  - [Refero — how it works](https://refero.design/how-it-works)
  - [Godly](https://godly.design/)
  - [Minimal Gallery — about](https://minimal.gallery/about/)
  - [Open Design Systems / Figma Community index](https://www.designsystems.com/open-design-systems/)
  - [Figma UI kits documentation](https://help.figma.com/hc/en-us/articles/24037724065943-Start-designing-with-UI-kits)
- Projects fully inspected: 0. Search-indexed page content was available for discovery, but no complete interactive page walkthrough or mobile verification was performed.
- Initial findings:
  - SiteInspire exposes useful style/type/subject categories and a substantial curated website index.
  - Land-book organises full websites and individual sections, with filters including typography, style, industry and page type.
  - Mobbin is oriented toward real product screens and user flows rather than purely conceptual shots.
  - Refero exposes searchable page types, UX patterns, UI elements, and web/iOS references.
  - Godly is a curated visual discovery source.
  - Figma Community/open design-system indexes can provide implementation-oriented design-system examples.
  - Behance search surfaced project-level candidates with creator and project descriptions; candidates still require direct inspection.
- Access notes: public search snippets were sufficient to map catalog capabilities. Login-gated content, dynamic interactions, full-page structure and mobile behaviour were not verified.
- Experiments created: `docs/design-intelligence/search-agent.md` — specification for multi-catalog discovery, evidence labels, scoring, case records and compliant access.
- What failed / limitations: this session did not establish a persistent crawler, background scheduler, authenticated access or browser automation runtime. Do not describe the agent as continuously running.
- Next investigation: inspect selected Behance and gallery project pages fully; create the first evidence-backed case records; then implement a structured source registry and candidate queue.
