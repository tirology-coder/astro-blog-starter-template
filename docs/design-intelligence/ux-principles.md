# UX principles and evaluation

## 1. UX is task success, not visual taste

Evaluate whether users can:
- understand what the product offers;
- find the right information;
- predict what controls do;
- complete the primary task;
- recover from mistakes;
- trust the result;
- use the interface across devices and assistive technologies.

A beautiful interface can still fail if the information architecture, labels, feedback, or task flow are poor.

## 2. Nielsen's ten usability heuristics

Use these as an inspection framework, not as a substitute for user research:
1. Visibility of system status.
2. Match between system and the real world.
3. User control and freedom.
4. Consistency and standards.
5. Error prevention.
6. Recognition rather than recall.
7. Flexibility and efficiency of use.
8. Aesthetic and minimalist design.
9. Help users recognize, diagnose, and recover from errors.
10. Help and documentation.

For each finding, record the affected screen, user impact, severity, evidence, and recommended correction.

## 3. Information architecture

Information architecture defines content, functionality, relationships, naming, and organization. Navigation is the visible interface that exposes part of that structure. Design IA before polishing navigation.

Questions:
- What are the user's main goals?
- What content objects exist?
- Which categories and filters match user vocabulary?
- What belongs at the top level vs. secondary level?
- Can users understand where they are and how to move elsewhere?
- Do labels communicate the destination clearly?

## 4. Visual hierarchy and scanning

Use size, contrast, position, grouping, whitespace, and typography to establish order. The first glance should answer:
- What is this page?
- What can I do here?
- What is most important?
- What should I do next?

Avoid making every element equally loud. Strong visual hierarchy is compatible with bold and unconventional art direction.

## 5. Interaction design

Every action needs:
- a visible affordance;
- a predictable result;
- timely feedback;
- a clear current state;
- a way to cancel, undo, or recover when appropriate.

Do not make users guess whether a control is clickable, whether a process is running, or whether an action succeeded.

## 6. Cognitive load

Reduce unnecessary memory and decision demands:
- show relevant options at the point of use;
- use familiar terms;
- keep related information together;
- provide sensible defaults;
- avoid duplicate choices;
- reveal complexity progressively;
- preserve context across steps.

Do not oversimplify expert workflows: dense interfaces can be appropriate when users need speed, comparison, and control.

## 7. Research and validation

The generator may perform heuristic checks, but it must not claim a design is user-tested unless real users tested it.

A practical validation loop:
1. Define the user and task.
2. Write the task scenario without giving away the solution.
3. Observe users attempting the task.
4. Record completion, errors, hesitation, misinterpretation, and time where relevant.
5. Prioritize issues by impact and frequency.
6. Revise and test again.

Use heuristic evaluation early, usability testing for behavioral evidence, and analytics for production behavior. These methods answer different questions.

## 8. Accessibility baseline

Use WCAG 2.2 as a baseline:
- text contrast and non-text contrast;
- keyboard access and visible focus;
- semantic structure and accessible names;
- reflow at narrow viewport widths;
- sufficient target size and spacing;
- meaningful error identification and instructions;
- no color-only communication;
- reduced motion where applicable.

Automated checks are useful but cannot prove accessibility. Manual keyboard and assistive-technology testing remain necessary.

## 9. Evaluation scorecard for generated concepts

Score each category 0–3:
- task clarity;
- information hierarchy;
- navigation and findability;
- interaction feedback;
- error prevention and recovery;
- typography/readability;
- responsive behavior;
- accessibility;
- visual coherence;
- distinctiveness.

A high visual-distinctiveness score must not compensate for a critical usability or accessibility failure.

## Sources

- [NN/g — 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [NN/g — Usability 101](https://www.nngroup.com/articles/usability-101-introduction-to-usability/)
- [NN/g — Heuristic Evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)
- [NN/g — Visual Hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- [NN/g — Information Architecture vs. Navigation](https://www.nngroup.com/articles/ia-vs-navigation/)
- [W3C — WCAG 2.2](https://www.w3.org/TR/wcag/)
