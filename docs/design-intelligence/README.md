# Mini Draygo — Design Intelligence

A practical, source-linked knowledge base for the Prompt-to-Design Kaleidoscope.

## Mission

Turn natural-language creative briefs into coherent, usable visual systems—not random CSS. The engine should understand the relationships between typography, hierarchy, color, layout, interaction patterns, accessibility, and brand mood.

## Knowledge architecture

| Domain | What the engine learns | Output |
|---|---|---|
| Typography | Typeface anatomy and classification, language coverage, pairing, scale, measure, rhythm | Font roles, type scale, line-height, tracking, text widths |
| Visual design | Hierarchy, contrast, balance, rhythm, grids, Gestalt, composition | Page composition, density, focal points, visual rules |
| UI systems | Tokens, components, states, responsive behavior, navigation, forms | Semantic tokens, component recipes, responsive rules |
| UX | User goals, IA, affordances, feedback, error prevention, heuristics, accessibility | Interaction patterns, task flows, UX checks |
| Art direction | Style families, eras, materials, imagery, tone, references | Style recipe and controlled variation |

## Operating principles

1. **Intent before decoration.** Identify the product, audience, task, content density, device, and desired emotional tone.
2. **Hierarchy before styling.** Decide what users must notice, understand, and do first.
3. **Typography is structure.** Type choices and measures are part of layout, not a finishing touch.
4. **Use tokens, not scattered values.** Keep palette, type, spacing, radius, elevation, and motion in a coherent system.
5. **Style is not usability.** A bold art direction must preserve readable content, clear controls, and predictable behavior.
6. **Responsive is a system property.** Recompose layouts for narrow screens; do not merely shrink desktop.
7. **Accessibility is a constraint, not a theme.** Check contrast, focus, target size, reflow, semantics, and reduced motion.
8. **Explain decisions.** Each generated choice should have a reason and a confidence level.
9. **Generate alternatives.** Offer controlled variations, not one supposedly perfect answer.
10. **Keep the engine modular.** Knowledge, recipes, token values, and page templates must remain independently replaceable.

## Recommended generation pipeline

1. Parse the prompt into intent, domain, mood, style, constraints, and explicit overrides.
2. Resolve conflicts and identify missing information; apply conservative defaults only where needed.
3. Select a layout archetype and information hierarchy.
4. Select a type system appropriate to language, density, and brand tone.
5. Generate a semantic palette and validate contrast.
6. Select component and interaction patterns for the actual tasks.
7. Compose responsive variants.
8. Run UX/accessibility checks.
9. Produce 2–4 variations with visible differences and a short rationale.
10. Save the selected recipe as portable design tokens.

## Knowledge record format

Every rule or recipe should record:
- `id`, `domain`, `tags`
- `principle`: the rule in plain language
- `when_to_use` / `when_not_to_use`
- `parameters`: tunable values or choices
- `tradeoffs`
- `accessibility_checks`
- `source_urls`
- `confidence`: normative / evidence-informed / heuristic / experimental

## Core references

- [web.dev — Typography](https://web.dev/learn/design/typography)
- [Apple HIG — Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple HIG — Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Nielsen Norman Group — 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [NN/g — Visual Hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- [NN/g — Information Architecture vs Navigation](https://www.nngroup.com/articles/ia-vs-navigation/)
- [USWDS — Design Tokens](https://designsystem.digital.gov/design-tokens/)
- [USWDS — Typesetting](https://designsystem.digital.gov/design-tokens/typesetting/overview/)
- [Carbon — Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets)
- [Atlassian — Spacing](https://atlassian.design/foundations/spacing/)
- [W3C — WCAG 2.2](https://www.w3.org/TR/wcag/)

This library contains original summaries and implementation guidance. It links to source material rather than reproducing copyrighted books or articles.


## Practical research playground

The working catalogue and its operating files:

- [Search Agent](./search-agent.md) — multi-source discovery, inspection, evidence and experiment workflow.
- [Design Library](./design-library.md) — source queues, taxonomy, evidence rules and reusable design-record template.
- [Research Log](./research-log.md) — dated record of actual inspections, findings and prototypes.
- [Design Record JSON Schema](./design-record.schema.json) — machine-readable structure for future searchable tooling.
- [Global Design Resource Atlas](./global-design-resource-atlas.md) — discovery map of galleries, libraries and design resources.
- [Behance Research System](./behance-research-system.md) — dedicated Behance discovery and analysis method.
- [Design Practice Playbook](./design-practice-playbook.md) — learn-by-making workflow.

The catalogue distinguishes discovery from inspection, analysis, prototyping and validation. No project is marked as studied until its actual project page has been inspected and documented.
