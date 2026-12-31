# Design Practice Playbook — learn by making

This is the working method for developing the Mini Draygo design language. The objective is not to memorize rules or imitate references. It is to build visual judgment through repeated, deliberate making, critique, and revision.

## 1. Learn the rules well enough to bend them

For every design decision, distinguish:
- **Hard constraints:** user requirements, content integrity, semantic correctness, accessibility requirements, platform/browser limits, performance budgets, legal/licensing constraints.
- **Usability principles:** strong defaults that can be challenged only with a clear task-based reason and validation.
- **Conventions:** familiar patterns that can be changed when the alternative remains understandable.
- **Aesthetic preferences:** entirely open to experimentation.
- **Experiments:** hypotheses to test, not facts.

Never use “creative freedom” as an excuse to break a hard constraint. Never treat a convention as a law.

## 2. Make first, explain second, validate third

For each concept:
1. Write a one-sentence creative thesis.
2. Identify the product, audience, primary task, content and device context.
3. Choose a visual direction and 2–3 defining constraints.
4. Sketch the whole page composition before polishing components.
5. Establish typography, color, spacing, grid and component tokens.
6. Build a working responsive prototype.
7. Test actual text, long labels, empty states, errors, focus, keyboard, touch and narrow screens.
8. Explain what works, what fails, and what is intentionally unconventional.
9. Produce a stronger second pass.

Do not spend hours polishing a weak concept. Make several distinct directions early, compare them, and develop the strongest.

## 3. Practice across contrasting design territories

Maintain a rotating studio exercise set:
- Swiss / International Typographic Style
- editorial and literary
- neo-brutalist / poster-like
- Japanese-inspired restraint and information density
- industrial / technical / marine
- high-energy digital / cybernetic
- quiet luxury / material-led
- field utility / outdoor equipment
- playful geometric / expressive
- monochrome systems
- data-dense operational interfaces
- radically asymmetric art direction

These are study territories, not fixed templates. Avoid superficial stereotypes and avoid copying a reference page pixel-for-pixel.

## 4. Typography practice

For each concept, test at least three typographic systems:
- restrained single-family system;
- contrasting display + text pairing;
- expressive or variable-font system.

Compare hierarchy, x-height, width, rhythm, line length, language coverage and behavior at mobile sizes. Always test Cyrillic, Ukrainian, Hungarian accents and Latin extended characters when relevant. Do not select fonts by specimen beauty alone.

## 5. Composition practice

Sketch at least three materially different page structures:
- asymmetric hero;
- strict modular grid;
- editorial long-form;
- dense operational workspace;
- split map/list or search/results;
- full-bleed visual composition.

Change hierarchy and spatial relationships, not only colors and border radii. Use whitespace, alignment, scale, overlap, cropping and rhythm intentionally.

## 6. Color practice

Generate palettes by semantic role and by mood. Explore monochrome, complementary, analogous, split-complementary, warm/cool contrast, high-key, low-key and limited-accent systems. Then test real foreground/background combinations for contrast. Decorative palette swatches are not enough: test buttons, body text, focus rings, badges, charts and disabled states.

## 7. UX boundaries and usability

Unusual visual styling is welcome; unclear interaction is not. Preserve:
- clear labels and understandable navigation;
- visible interactive affordances;
- feedback for actions and loading;
- recoverable errors;
- keyboard access and visible focus;
- sensible reading order and responsive reflow;
- sufficient contrast and non-color state cues;
- reduced-motion support.

A hidden menu, unconventional control or gesture-based interaction must have a discoverable alternative. Do not sacrifice core task completion for a visual trick.

## 8. Critique framework

Review each concept on two separate axes.

### Visual ambition
- distinctive point of view;
- memorable typography;
- composition and hierarchy;
- coherent palette and materials;
- originality and emotional tone;
- quality of details.

### Product quality
- task clarity;
- information scent and navigation;
- readability and language coverage;
- responsive behavior;
- accessibility;
- interaction feedback;
- performance and implementation complexity.

A concept can be visually excellent and still fail as a product. Keep those judgments separate.

## 9. Experiment log

For every serious iteration, record:
- concept name and thesis;
- reference influences and what was learned (not copied);
- changed variables;
- screenshots or preview URL;
- what succeeded;
- what failed;
- UX/accessibility issues;
- next experiment;
- decision: keep, revise, combine or discard.

## 10. Freedom with safe boundaries

- Work in the dedicated experiment branch.
- Do not overwrite the safety archive or production without explicit approval.
- Keep the technical core independent from the replaceable visual layer.
- Prefer reversible commits and small, reviewable changes.
- Verify builds and preview deployments before claiming success.
- Keep experiments disposable; preserve strong concepts as reusable recipes.
- No need to ask permission for routine visual experiments within the approved sandbox.

## Studio motto

**Study deeply. Sketch boldly. Break conventions deliberately. Protect usability. Test everything. Keep what works.**
