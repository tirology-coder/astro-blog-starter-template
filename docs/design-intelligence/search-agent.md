# Design Intelligence Search Agent

## Mission

Continuously discover high-value design references across the Design Library source atlas, inspect accessible primary pages, extract reusable design knowledge, and feed evidence-backed experiments into Mini Draygo.

This document specifies the agent workflow. It does not claim that a persistent background crawler, browser automation runtime, or scheduled job is already deployed.

## Operating modes

1. **Discovery** — search all registered source families for candidate projects, pages, patterns, typefaces, systems and interaction examples.
2. **Inspection** — open the original page/project, inspect the available content beyond the thumbnail, and record what was actually observed.
3. **Extraction** — separate observations, interpretations, transferable principles and uncertainties.
4. **Experiment** — translate selected principles into isolated Design Lab prototypes.
5. **Evaluation** — assess hierarchy, task clarity, responsive behaviour, accessibility, performance and implementation cost.
6. **Learning** — update the catalogue, source priorities, search vocabulary and design recipes from outcomes.

## Source coverage

### Website galleries and creative portfolios
- Behance
- Awwwards
- SiteInspire
- Land-book
- Godly / Recent Design
- Minimal Gallery
- Best Website Gallery
- Hoverstates
- MaxiBestOf
- Lapa Ninja
- Framer community showcases

### Product UI and UX research
- Mobbin
- Refero
- Page Flows
- SaaS interface galleries
- Real product websites and public app flows

### Typography and visual identity
- Fonts In Use
- Typewolf
- Google Fonts
- Fontshare
- Pangram Pangram
- Dinamo
- Commercial foundries and specimen pages
- Brand identity and editorial portfolios on Behance

### Design systems and implementation references
- Figma Community
- Open Design Systems
- Official design-system documentation
- Component libraries and token repositories

### Context-specific sources
- Automotive marketplaces and classifieds
- Logistics, freight and load-board interfaces
- Maps, fleet tools and operational dashboards
- Service-business websites
- Editorial, hospitality, outdoor and industrial websites

The source register is expandable. New sources should be added when they offer unique evidence, not merely because they are popular.

## Search strategy

Run overlapping queries across source families, not one generic query per website.

Core query dimensions:
- Page type: marketplace, directory, dashboard, map/list, listing detail, search results, editorial, portfolio, service landing page.
- UI pattern: mega-menu, dropdown, filter panel, comparison, table, map, sticky navigation, mobile navigation, search autocomplete, empty state.
- Visual language: typography-led, editorial grid, Swiss, brutalist, industrial, translucent/glass, monochrome, high-contrast, restrained, expressive.
- Industry: automotive, logistics, transport, SaaS, hospitality, outdoor, industrial.
- Craft: type pairing, variable fonts, multilingual typography, spacing, hierarchy, motion, responsive composition.

Prioritise references that solve a real communication or task problem. Do not rank solely by visual novelty or awards.

## Inspection protocol

For every candidate:
1. Capture exact source URL, title, creator/studio when visible, and access date.
2. Open the original page, not just a gallery thumbnail.
3. Inspect page structure, navigation, content hierarchy, component patterns and visual rhythm.
4. Inspect interactions only when they can actually be observed; label untested behaviour as unknown.
5. Inspect mobile/responsive states where accessible; never infer mobile quality from desktop.
6. Identify fonts only when supported by CSS, source metadata, specimen evidence or explicit credits.
7. Record source limitations: login wall, dynamic rendering, blocked page, incomplete capture, missing mobile evidence.
8. Add a structured case record. A search result alone remains a candidate, not an analysed case.

## Evidence labels

- **Observed** — directly visible on the inspected page.
- **Source-stated** — explicitly claimed by the creator or source.
- **Measured** — verified by inspection or tooling (e.g. CSS font-family, dimensions).
- **Inferred** — reasonable interpretation, clearly labelled.
- **Unknown** — not inspected or not verifiable.

Never turn inferred or unknown details into facts.

## Scoring rubric

Score each candidate 0–5 on:
- Relevance to Mini Draygo use cases
- Distinctiveness and craft
- Information hierarchy
- Navigation and task clarity
- Typography quality
- Responsive evidence
- Reusability of the underlying principle

Keep the score explanatory. A high visual score cannot compensate for poor task clarity in a functional interface.

## Data outputs

- Source records: source identity, category, access constraints, discovery method, status.
- Project case studies: one file per inspected project in `cases/`.
- Pattern records: reusable components and behaviours.
- Font records: family, foundry, weights, variable axes, glyph coverage evidence, licence and performance notes.
- Experiment records: hypothesis, implementation path, screenshots/preview if available, evaluation and decision.
- Search log: query, source, date, candidates found, access outcome and next step.

Use the existing `design-record.schema.json` as the base for project records. Extend it only when repeated real research demonstrates a missing field.

## Mini Draygo experiment pipeline

1. Pick one high-value principle.
2. State the hypothesis and intended user/task.
3. Build a small isolated variant in the experimental branch.
4. Compare against the current baseline.
5. Test desktop and narrow viewport.
6. Check keyboard focus, semantics, contrast and reduced motion.
7. Record trade-offs and decision: adopted, modified, rejected or pending.

Do not change production or the archive branch. Do not alter the project's core URL/content architecture to accommodate a visual experiment.

## Access, ethics and resilience

- Respect robots.txt, terms, rate limits, access controls and copyright.
- Prefer public pages, official APIs, feeds and documented integrations.
- Do not bypass login, paywalls, CAPTCHA, anti-bot controls or other access restrictions.
- Never store passwords, session cookies, private account data or personal information.
- Save links, observations and short factual notes; do not mirror complete protected projects or asset libraries.
- If a source requires a human login or verification, mark it blocked and ask the user for a specific, safe action (open the page, export a permitted screenshot, or confirm access). Never ask for credentials or one-time codes.

## Runtime reality and next implementation steps

This repository currently contains the research knowledge base and local prompt-recipe prototype. A persistent autonomous crawler is not yet installed or deployed.

Implementation sequence:
1. Source registry in structured JSON.
2. Search adapters for public search/index endpoints and official APIs where permitted.
3. Candidate normalisation and duplicate detection.
4. Human-reviewed inspection queue.
5. Case-record writer and provenance checks.
6. Local searchable index.
7. Optional scheduled runs only after a stable, compliant runtime and CI workflow exist.

The agent must report what it actually searched, opened, inspected, stored and tested on every run. No claims of continuous background activity unless a scheduler is verifiably deployed.
