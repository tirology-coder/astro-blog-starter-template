# UI design systems knowledge

## 1. Design tokens

Treat tokens as the shared vocabulary between design and implementation. Use semantic roles rather than hard-coding raw values throughout components.

Token groups:
- color: canvas, surface, elevated surface, text, muted text, border, primary, secondary, accent, success, warning, danger, focus;
- typography: family, size, weight, line-height, tracking;
- spacing: compact, control, component, section, page;
- geometry: radius, border width, container width, breakpoints;
- elevation: shadow and overlay levels;
- motion: duration, easing, distance;
- component: control height, input padding, card density, navigation height.

A token's meaning should remain stable when its underlying value changes between themes.

## 2. Color systems

Generate palettes by role, not by choosing five attractive swatches:
- background/canvas;
- surface and elevated surface;
- primary text and secondary text;
- brand/primary action;
- secondary action;
- accent/highlight;
- border/divider;
- semantic status colors.

For each pair of foreground/background colors, calculate contrast. Do not assume a palette is accessible because it looks high-contrast. Check actual rendered combinations, including disabled, hover, focus, selected, and error states. Color must not be the only signal for status or selection.

## 3. Layout and grids

Select a layout archetype based on content and task:
- editorial single-column;
- asymmetric split hero;
- dashboard grid;
- dense data table;
- catalog/listing results;
- map + result panel;
- full-bleed visual story;
- utility-first form/workflow;
- directory with filters;
- card grid (only when cards genuinely fit the content).

Use a grid to establish alignment, not to force every page into identical columns. Define content max-width, gutters, column behavior, and responsive transitions. Preserve intentional asymmetry where it strengthens hierarchy.

## 4. Spacing and density

Use a limited spacing scale. A common 4/8-based scale is a useful starting point, but density should match the task:
- compact: operational tools, dense listings, tables;
- comfortable: general product UI;
- spacious: editorial, brand, marketing pages.

Do not apply generous spacing indiscriminately to information-heavy interfaces. Keep related controls close and separate unrelated groups. Use whitespace as a hierarchy tool.

## 5. Component states

Every interactive component needs a state model:
- default;
- hover (where applicable);
- focus-visible;
- pressed/active;
- selected;
- disabled;
- loading;
- success;
- error;
- empty;
- expanded/collapsed.

State changes should be perceivable, consistent, and announced where required to assistive technology. Provide keyboard operation and visible focus.

## 6. Navigation and information scent

Navigation labels should match users' mental models and describe destinations or actions. Keep primary navigation focused. Use progressive disclosure for secondary options. Menus must be keyboard- and touch-operable, with clear open/close behavior and focus management. On mobile, ensure the primary tasks remain discoverable without hover.

## 7. Forms and controls

- Label inputs explicitly; do not rely on placeholder text as the only label.
- Group related fields and explain required formats.
- Validate at the right moment and explain how to fix errors.
- Preserve entered values after validation failures.
- Use suitable input types and autocomplete.
- Distinguish destructive actions and provide confirmation or undo where appropriate.
- Make the primary action visually clear without turning every action into a primary button.

## 8. Responsive behavior

Think in terms of content breakpoints, not device names. At narrow widths:
- collapse multi-column layouts intentionally;
- preserve task priority and reading order;
- avoid horizontal overflow except for inherently two-dimensional content;
- keep touch targets comfortably operable;
- allow text and controls to grow;
- avoid fixed heights that clip translated or enlarged text.

## 9. Motion and effects

Motion should communicate state, spatial relationships, and feedback. Keep transitions short and purposeful. Respect reduced-motion preferences. Blur, glass, glow, gradients, and shadows are decorative tools—not substitutes for hierarchy or contrast. Use them sparingly enough that controls remain legible.

## 10. UI quality checks

- consistent token usage;
- semantic HTML and accessible names;
- visible focus and keyboard operation;
- contrast validation;
- responsive reflow;
- correct empty/loading/error/success states;
- predictable navigation;
- no hover-only critical interaction;
- no layout shift caused by font loading;
- no decorative element obscures content.

## Sources

- [USWDS — Design Tokens](https://designsystem.digital.gov/design-tokens/)
- [Carbon — Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)
- [Atlassian — Spacing](https://atlassian.design/foundations/spacing/)
- [Apple HIG — Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [W3C — WCAG 2.2](https://www.w3.org/TR/wcag/)
