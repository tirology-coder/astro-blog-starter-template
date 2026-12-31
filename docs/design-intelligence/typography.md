# Typography knowledge

Typography is a system for reading, hierarchy, tone, and spatial composition. A font name alone is not a typography decision.

## 1. Typeface classification

The generator should recognize broad families and their typical use—not treat labels as rigid rules.

- **Neo-grotesque / grotesque sans:** neutral, efficient, familiar; useful for product UI and dense information.
- **Geometric sans:** constructed forms, strong visual identity; often works for display and brand headlines, but some designs need a more humanist text face.
- **Humanist sans:** open forms and readable rhythm; useful for interfaces, long-form text, and approachable brands.
- **Transitional / old-style serif:** literary, editorial, traditional, or premium tone; test at actual screen sizes.
- **Slab serif:** sturdy, mechanical, expressive; useful for industrial, editorial, and technical identities.
- **Display / experimental:** distinctive at large sizes; rarely suitable for long body copy.
- **Monospace:** code, data, labels, technical metadata; use selectively because long prose can be tiring.

## 2. Typeface anatomy vocabulary

The engine should understand: x-height, cap height, ascender, descender, baseline, aperture, counter, terminal, stroke contrast, stress, width, stem, serif, bowl, shoulder, and numeral style.

These properties influence perceived size, texture, legibility, tone, and pairing. Two fonts set at the same CSS size can look very different because of x-height, width, and weight distribution.

## 3. Pairing logic

Prefer contrast with a shared purpose:
- expressive display + quiet text face;
- serif headline + neutral sans interface;
- one variable sans family with differentiated optical size/weight;
- mono for metadata + proportional text for reading.

Pairing checklist:
1. Do the fonts have distinct roles?
2. Is the contrast intentional rather than arbitrary?
3. Do x-height and proportions coexist?
4. Are Cyrillic and Latin both supported with comparable quality?
5. Are required weights and styles actually available?
6. Does the pairing remain coherent in headings, body, buttons, forms, and dense data?
7. Does the design still work if the display face fails to load?

Avoid pairing fonts that compete for attention or use several unrelated display faces without a strong art-direction reason.

## 4. Type roles and scale

Define semantic roles, not isolated CSS declarations:
- `display`, `h1`, `h2`, `h3`
- `body-lg`, `body`, `body-sm`
- `label`, `caption`, `overline`
- `button`, `navigation`, `data`, `code`

A modular scale is a starting point, not a law. Smaller ratios generally suit dense product interfaces; larger ratios create stronger editorial contrast. Hand-tune the scale for the actual content and viewport.

Store at least:
- font family and fallback stack;
- size (prefer fluid values where appropriate);
- weight;
- line-height;
- letter-spacing;
- max line length;
- text transform;
- language/script coverage.

## 5. Readability and measure

- Body text needs comfortable size, line-height, and line length.
- Avoid long lines that force excessive horizontal eye travel.
- Avoid very light weights at small sizes.
- Do not use uppercase for long passages; reserve it for short labels where appropriate.
- Use tabular numerals for aligned prices, measurements, counters, and data tables when useful.
- Check actual content, not placeholder lorem ipsum.
- Test diacritics, punctuation, currency symbols, and mixed-script text.

## 6. Responsive typography

Use fluid sizing only within deliberate minimum and maximum bounds. Test at narrow mobile widths, large desktop widths, zoom, and increased text size. Prevent clipping, awkward single-word lines, and headline collisions. A display headline may change its line breaks or scale at a breakpoint; body text should preserve comfortable reading.

## 7. Cyrillic and multilingual support

For Mini Draygo, font selection must verify:
- Cyrillic glyph coverage, including Ukrainian letters Є, І, Ї, Ґ;
- Latin extended diacritics;
- Hungarian accents (ő, ű);
- consistent visual weight and metrics across scripts;
- correct font files and subsets;
- fallback behavior and layout stability.

Never assume a font supports Cyrillic because its Latin specimen looks good. Verify the actual glyph set.

## 8. Variable fonts

Where available, use variable axes such as weight (`wght`), width (`wdth`), optical size (`opsz`), and slant (`slnt`) deliberately. Variable fonts can create a more precise typographic voice and reduce font-file variants, but must be tested for browser support, loading cost, and correct axis ranges.

## 9. Typography QA

- hierarchy can be understood without relying on color alone;
- body text is readable at 320 CSS px and at 200% zoom;
- line-height and measure suit the language;
- no missing glyphs or synthetic bold/italic surprises;
- links and controls are visually distinguishable;
- headings do not collide with adjacent artwork;
- reduced-motion settings do not affect reading;
- fallback fonts do not break the composition.

## Sources

- [web.dev — Typography](https://web.dev/learn/design/typography)
- [Apple HIG — Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [USWDS — Typesetting](https://designsystem.digital.gov/design-tokens/typesetting/overview/)
- [Carbon — Typography type sets](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets)
- [Google Design — Variable fonts](https://design.google/library/variable-fonts-type)
