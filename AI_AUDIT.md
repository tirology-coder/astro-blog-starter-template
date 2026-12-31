# Independent AI Audit Protocol

## Purpose

Use this document when an independent AI agent is asked to inspect, verify, maintain or audit this repository or a site built from it. Establish the actual state before drawing conclusions. Prefer evidence over assumptions and the smallest effective correction over architectural expansion.

This repository is a minimal, config-driven Astro PWA foundation. It is not an SEO platform, CMS or keyword-research system. AI intelligence supplies the market research, search-intent analysis, content strategy and precise content; the template supplies reliable rendering and technical foundations.

## 1. Start with the actual state

Before analysis or changes:

1. Identify the repository, current branch, current commit SHA and target environment.
2. Inspect the working tree for uncommitted changes. Never overwrite or discard user work.
3. Read this file, `AGENTS.md`, `README.md`, `STYLE_PROMPT.md` and `SEO_BRIEF.md` when present. Treat the brief as internal planning context, not a second source of published facts.
4. Inspect the current implementation rather than relying on prior reports, cached context, issue descriptions or assumptions.
5. Check the current pull request and latest CI run when relevant. Match every reported result to the exact commit SHA.
6. Record what could not be accessed or verified.

Do not assume the current code matches documentation. If documentation and implementation differ, report the discrepancy and treat the implementation as the observed state until resolved.

## 2. Understand the system before judging it

Read the relevant files in this order:

1. `src/config/site.ts` — project identity, content, navigation, visual settings and schema data; the routine editing entry point.
2. `src/pages/index.astro` — page composition, metadata, canonical URL and JSON-LD output.
3. `src/components/SectionRenderer.astro` — supported section types and rendering behavior.
4. `astro.config.mjs`, `cloudflare.config.ts`, `package.json` — build, deployment and dependencies.
5. `public/site.css`, `public/app.js`, `public/sw.js`, `public/_headers` — presentation, progressive enhancement, offline behavior and security headers.
6. `src/pages/` — generated routes and PWA/SEO endpoints.
7. `scripts/` and `.github/workflows/` — automated validation and CI behavior.

Follow imports and actual call paths when necessary. Do not infer behavior from filenames alone.

## 3. Preserve the architectural constitution

The governing objective is maximum useful outcome with minimum code, dependencies, operations and failure points.

- Keep `src/config/site.ts` as the single routine project-editing point.
- Keep Astro and the existing small rendering components as the technical core.
- Keep content, metadata and structured data factual and specific to the actual project.
- Let AI agents perform research, search-intent analysis, content planning, writing and editorial/SEO judgment.
- Keep the template responsible for rendering supplied content and the minimum technical SEO/PWA foundations.
- Do not add an SEO engine, SEO dashboard, keyword database, content-scoring subsystem, CMS, manual SEO workflow, database, service layer or abstraction without a demonstrated requirement.
- Do not add dependencies, configuration files or automation merely because they are conventional.
- Do not duplicate settings already available in the central config.
- Preserve static output, progressive enhancement, accessibility, security and core usability without JavaScript.

A proposed change must state the concrete user or system benefit, its cost in complexity/dependencies/maintenance, and why the benefit cannot be achieved more simply. If the benefit is marginal or speculative, do not implement it.

## 4. Audit in distinct layers

Do not collapse these into one generic "SEO/health check". Mark each layer as PASS, FAIL, PARTIAL or NOT VERIFIED and state the evidence.

### A. Repository and architecture

- Confirm the actual entry points, data flow, configuration ownership and component boundaries.
- Confirm that the homepage is generated and additional information routes match `siteConfig.pages`; do not assume fixed page names or counts. Verify blog index/article routes and RSS only when `siteConfig.blog.enabled` is true.
- Confirm Markdown frontmatter is schema-validated and drafts/future-dated posts are excluded from public routes, RSS and sitemap. When the blog is disabled, verify that blog routes and RSS output are absent.
- Find duplicated configuration, dead code, unused dependencies, hidden coupling and unnecessary abstractions.
- Check that sample/demo content is clearly identified and cannot be mistaken for verified client facts.
- Confirm documentation matches implementation.
- Assess whether a proposed change preserves the minimal-core principle.

### B. Build, types and automated checks

Run the repository's documented checks from a clean, reproducible install where possible:

```sh
npm ci
npm run check
node scripts/smoke-worker.mjs
npm audit
```

Also inspect the package scripts and CI workflow first; adapt only when the current repository defines different commands. Record command, exit status, relevant output and tested commit SHA. A local result does not prove CI passed, and a CI result for another SHA does not validate the current commit.

### C. Generated output and runtime

Inspect the built output and, where available, run the site or Cloudflare Worker locally. Verify actual HTTP responses, not just source code:

- homepage, every configured information page, and (when enabled) blog index and every published article route;
- 404 behavior and indexing directives;
- title, description, canonical and per-page social metadata, including article-specific image overrides;
- JSON-LD validity and factual consistency;
- `robots.txt`, sitemap, optional RSS feed and manifest;
- icons, offline page and service-worker registration/update behavior;
- CSP and security headers;
- status codes, redirects, content types and asset paths.

Check that the sitemap contains only intended canonical indexable URLs and excludes RSS, utility and offline routes. When the blog is enabled, verify that RSS contains only published, non-future articles and each item points to its canonical article URL; when disabled, verify that RSS is not published or advertised. Check that robots rules do not accidentally block intended content. Never report a runtime behavior as verified from static source inspection alone.

### D. Visual, responsive and accessibility QA

When a browser or rendering environment is available, inspect real rendered pages at narrow mobile and desktop widths. Check layout overflow, hierarchy, spacing, typography, image behavior, navigation, contrast, focus visibility, keyboard operation, skip navigation, reduced motion and interactive controls.

If no browser/rendering environment is available, mark visual QA as NOT VERIFIED. Do not infer visual quality from CSS alone.

### E. Technical SEO of the template

Verify implementation and rendered output for:

- crawlable semantic HTML and a coherent heading hierarchy;
- unique, correctly rendered title and meta description;
- canonical URL and absolute URL consistency;
- indexability directives and robots behavior;
- valid sitemap URLs and intended inclusion/exclusion;
- Open Graph/Twitter metadata, social image dimensions/type/absolute URL, conditional RSS discovery and native share/copy behavior;
- JSON-LD syntax, entity identity, page-appropriate types from `src/config/schema-types.ts`, BlogPosting author/date/image properties and consistency with visible content;
- image alt text and crawlable links;
- performance-related implementation risks, including unnecessary JavaScript, render-blocking resources, oversized assets and caching behavior. Check the CI raw asset budgets (100 KB combined CSS / 30 KB combined JavaScript) as regression guardrails only. They are not Core Web Vitals measurements.

Do not treat the presence of metadata or JSON-LD as proof of rankings, indexation or SEO success.

### F. SEO of the actual deployed website

This is a separate audit from the reusable template. First identify the real business, audience, geography, language, services/products and deployed URL. Do not assume demo configuration is a real business.

Assess:

- search demand and query intent using current, attributable evidence;
- whether each important page answers a distinct, useful user need;
- topical coverage, specificity, originality, accuracy and trust;
- whether titles, descriptions and headings accurately represent the page;
- internal linking and information architecture;
- local/business facts, contact details and structured-data eligibility;
- indexation, crawl anomalies, duplicate/canonical issues and search performance when first-party search data is available;
- real user experience and Core Web Vitals when field data or a suitable measurement is available; distinguish CrUX/Search Console field data from Lighthouse/PageSpeed lab data and record date, device, URL and sample limitations;
- competitors and market gaps only when the scope and evidence support the comparison.

Do not invent search volume, ranking positions, traffic, conversions, backlinks, indexation status, Core Web Vitals or competitor findings. LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 are reference targets, not claims about the current site. A passing build or asset budget cannot establish these metrics. Search Console, analytics, crawler, browser and field-performance data must be explicitly identified as unavailable when not connected or supplied. A source-code audit cannot establish Google indexation or ranking.

### G. PWA and security

- Confirm the manifest reflects the configured site identity and valid icon assets.
- Verify service-worker scope, install/activate lifecycle, cache versioning and cleanup boundaries.
- Confirm only intended same-origin GET resources are cached.
- Check offline fallback and ensure the service worker does not make the core site unusable.
- Review CSP and security headers against the actual scripts, styles, assets and deployment platform.
- Check for unsafe HTML injection, untrusted config output, exposed secrets and unnecessary permissions.
- Distinguish source-level review from runtime/browser verification.

## 5. Evidence and severity

Every finding must include:

- **Finding:** concise, specific statement.
- **Evidence:** exact file and line, generated output, command output, HTTP response or external data source.
- **Reproduction:** steps or command, where applicable.
- **Impact:** concrete user, SEO, security, reliability or maintenance consequence.
- **Severity:** Critical / High / Medium / Low.
- **Recommendation:** smallest effective fix.
- **Confidence:** High / Medium / Low.

Severity guide:

- **Critical:** exploitable security issue, data exposure, or complete failure of a core production function.
- **High:** major crawl/indexing failure, broken primary user journey, serious security weakness or build/deployment blocker.
- **Medium:** material defect with a workaround or limited scope.
- **Low:** minor quality, maintainability or polish issue.

Separate confirmed defects from hypotheses and opportunities. Do not inflate severity or report stylistic preferences as bugs.

## 6. Change-control rules

Unless the user explicitly requests implementation:

- Audit only; do not edit files, create commits, push branches or merge pull requests.
- Do not run destructive commands or discard uncommitted work.
- Do not add dependencies or broaden scope to make a finding easier to address.
- Do not refactor working code merely to match personal preference.

When implementation is explicitly requested:

1. Propose the smallest change that resolves the evidenced issue.
2. Preserve unrelated work and existing architecture.
3. Update documentation only when behavior or instructions actually change.
4. Run the relevant checks and report exact results.
5. Never claim checks passed unless their output confirms it.
6. Do not merge a pull request unless the user explicitly authorizes the merge.

## 7. Required audit report

Start with the audited repository, branch, commit SHA, target URL/environment and date. Then report:

1. **Executive result:** overall state and the most consequential findings.
2. **Architecture map:** concise explanation of configuration, rendering, routes, assets and build/deploy flow.
3. **Checks:** PASS / FAIL / PARTIAL / NOT VERIFIED for every audit layer.
4. **Confirmed findings:** severity-ordered, each with evidence and impact.
5. **SEO assessment:** clearly separated into template technical SEO and deployed-site/content SEO.
6. **PWA, security, accessibility and performance:** findings and verification limits.
7. **Not verified:** missing access, tools, data or environments.
8. **Minimal action plan:** ordered fixes, with no speculative expansion.

For any implementation report, use exactly these labels:

- **Changed**
- **Evidence**
- **Validation**
- **Not verified**

Never describe a proposed check as completed, a queued workflow as passed, or an inaccessible production metric as known.
