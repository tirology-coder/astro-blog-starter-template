# Prompt-to-Design engine — interpretation model

## Goal

Convert a creative brief into a structured design specification before generating CSS or markup. Keep prompt interpretation separate from rendering.

## 1. Prompt dimensions

Extract these fields when present:

| Field | Examples |
|---|---|
| Product/domain | marketplace, logistics dashboard, portfolio, editorial, booking |
| Audience | consumer, professional operator, expert, public |
| Primary task | search, compare, publish, book, read, contact |
| Mood | calm, assertive, playful, premium, technical, raw |
| Style family | Swiss, brutalist, neo-industrial, editorial, cyberpunk |
| Typography | grotesque, geometric, humanist, serif, mono, mixed |
| Color direction | monochrome, warm earth, navy/orange, acid accent |
| Composition | asymmetric, modular grid, split hero, dense table, full-bleed |
| Density | compact, balanced, spacious |
| Platform | mobile-first, desktop-first, responsive |
| Constraints | language coverage, contrast, no imagery, brand colors, performance |
| Explicit overrides | hex values, named fonts, exact layout or component requirements |

Do not infer a product's purpose from an aesthetic phrase alone. If the prompt says “cyberpunk”, that describes mood/art direction, not the information architecture.

## 2. Resolve intent in priority order

1. Explicit hard constraints from the user.
2. Product task and content requirements.
3. Accessibility and platform constraints.
4. Audience and usage context.
5. Art direction and mood.
6. Optional decorative flourishes.

When instructions conflict, preserve task clarity, accessibility, and explicit hard constraints. Report the conflict rather than silently discarding an important requirement.

## 3. Recipe composition

A recipe is a coordinated bundle, not a theme label:
- type roles and actual font availability;
- palette roles and contrast pairings;
- layout archetype and grid;
- spacing and density;
- component shape and states;
- navigation pattern;
- imagery/material treatment;
- motion behavior;
- responsive transformations.

Allow controlled cross-pollination: e.g. “Swiss editorial + industrial marine” should retain editorial hierarchy while using technical labels, a marine palette, and compact operational components. Do not average two styles into generic blandness.

## 4. Variation generation

Generate distinct variants by changing one or two major axes at a time:
- typographic voice;
- composition;
- density;
- color temperature/contrast;
- geometry/material language.

Keep content and task constant so the user can compare the design decisions. Label each variation and explain what changed.

## 5. Output schema

A future machine-readable design spec should contain:
- `prompt_summary`
- `detected_intent`
- `audience`
- `primary_tasks`
- `style_recipe`
- `typography_tokens`
- `color_tokens`
- `layout_tokens`
- `component_rules`
- `interaction_rules`
- `responsive_rules`
- `accessibility_checks`
- `assumptions`
- `warnings`
- `variation_seed`

The renderer should consume this spec. It should not parse free-form prompt text independently in multiple places.

## 6. Confidence and provenance

Each generated decision should be tagged:
- explicit: stated by user;
- inferred: derived from prompt signals;
- default: fallback;
- experimental: creative proposal.

The UI should distinguish these categories when useful. Never present an inferred font or layout choice as a user instruction.

## 7. Current prototype limitations

The current Design Lab prototype uses keyword-to-recipe matching and a small hand-authored recipe set. It is not yet a language model, visual search engine, font metadata service, or automated UX evaluator. The next engineering step is to move recipes into structured data and add compositional rules, validation, and controlled mixing.
