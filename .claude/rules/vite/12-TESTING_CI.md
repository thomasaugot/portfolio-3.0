---
paths:
  - "src/**"
  - "e2e/**"
  - ".github/**"
  - "vite.config.*"
  - "playwright.config.*"
---

# TESTING_CI.md — Tests, CI and Deploy Gating (Vite + React)

Every rule here comes from a bug a client found before we did. Load the `write-and-run-tests`
skill for the Vitest/Playwright setup; this file is the contract.

---

## Never against real data, never against Thomas's dev server

- E2E runs on its **own** Vite server: `vite --mode test --port <free port> --strictPort`,
  started by Playwright's `webServer`. `.env.test` points at the LOCAL backend or mocks. Never
  `reuseExistingServer` against `npm run dev`. Never `npm run build` locally, except the throwaway build inside `npm run verify`.
- A global setup **aborts** if the configured backend URL is not a local/test one — before a
  single test runs. Same check in `vitest.setup.ts`.
- External services are **mocked**: email, AI providers, payment, the database API. In E2E,
  `page.route("**/functions/v1/**", …)` / `page.route("**/rest/v1/**", …)` — a test never sends a
  real email, calls a paid API, or writes a real record.

---

## Test data — reset and seed before every run

- E2E and backend tests start from a known state: reset the LOCAL database and apply a fixed
  seed before the run (e.g. `supabase db reset` runs migrations + `seed.sql`). Never run
  against whatever the last run left behind.
- Every test creates the records it needs (named `TEST - <what> <date>`) and never depends on
  another test's records or on test order. Two tests touching the same record = a flaky pair.

---

## Flaky tests — wait for a state, never for time

- `page.waitForTimeout(…)` / `sleep` is **banned**. Wait for what the user would see:
  `expect(locator).toBeVisible()`, `waitForResponse`, `window.__loadingComplete`.
- Wait for the loader with `window.__loadingComplete === true` (PageLoader sets it in its exit
  callback). Waiting for the loader element to DETACH races: it can pass before the loader has
  even mounted, and the test then scrolls/clicks under it.
- Scroll like a person: `page.mouse.wheel`, never `window.scrollTo` — on desktop Lenis owns
  scrolling and a scripted jump drifts. Lenis re-measures a page that grew ~250ms later, so poll
  "scroll until past Npx" instead of one wheel. Compare restored positions with ±2px (sub-pixel).
- `locator.click()` scrolls its target into view first; when the test is about scroll position,
  click with `locator.evaluate((a) => a.click())` so Playwright does not move the page.
- `retries: process.env.CI ? 2 : 0`, `trace: "on-first-retry"`. A test that only passes on a
  retry is a bug to fix (read the trace), never a pass to ignore.

---

## Unit tests (Vitest) — what is worth it

**Every pure logic file ships WITH its unit test, in the same change.** `src/utils/`, `src/i18n/`,
`src/stores/`, `src/services/` → `tests/<same path>.test.ts`. Not later, not "when the testing
step comes", not only the tests this file names. Enforced three times:
- `check-rules.sh` blocks the write of a logic file whose test does not exist;
- `verify-build.sh` (Stop hook) runs `npm test` and `scripts/check-unit-tests.mjs`;
- `npm run verify` runs the same script before a commit, when Thomas says yes.
Exempt: `utils/animations/` (GSAP is not unit-tested) and type declarations. A file that truly
cannot run in Node starts with `// no-unit-test: <reason>` — visible in review, greppable.
Found Nov 2026: a calendar, URL parsing, type-ahead and storage helpers shipped with zero unit
tests because only the explicitly named tests were written.

| Test | Why |
|---|---|
| Every backend function: valid call, no token (401), bad token, another user's id ignored, each rejection (400/404/429), honeypot, rate limit, upstream failure, missing secret | Their URL is in the public bundle — anyone can call them |
| Database access rules (RLS): per table, anonymous and user B are refused, user A allowed — on the LOCAL stack | When the browser talks to the database, these rules are the only guard (11-SECURITY.md) |
| Locale parity: every language has every key (09-I18N.md) | A missing key is otherwise found by a visitor |
| Every CMS schema `preview` (`select` → `prepare`) returns **string** titles/subtitles (if a CMS is used) | Studio calls string methods on them: a number crashes the whole field editor |
| HTML escaping of every value interpolated into an email | Free text lands in staff inboxes as trusted mail |
| Pure business logic, dates, parsing | See the skill |

Mock the module, not the network: `vi.mock("@/services/…", …)`, the email/AI SDK module.
Give each test its own client IP so rate-limit counters don't leak between tests. Prove a test catches the bug once: reintroduce it, see red, restore.

---

## E2E smoke — every route, every device

Keep the route list in **one** shared file (`e2e/routes.ts`) with the shared `waitForPageReady`.
For every route:

```ts
page.on("pageerror", …)                       // uncaught errors
page.on("response", r => r.status() >= 400 && …) // failed requests: missing assets, broken fallbacks
page.on("console", m => error/warning && …)   // ignore only the project's own debug prefixes
expect(response.status()).toBeLessThan(400)
await page.waitForFunction(() => window.__loadingComplete === true)  // a loader that never finishes fails here
expect(problems).toEqual([])
await expect(page.locator("h1")).toHaveCount(1)
```

Plus, once per run: an unknown URL renders the 404 page (not a blank screen), a deep route
opened directly (not via a click) renders, back/forward restores the scroll position,
switching breakpoints does not reload the page, and with i18n every route × locale renders.

**Security headers and CSP are tested against the deployed PREVIEW URL** (never production):
the Vite dev server does not read `public/_headers`. Assert every header, and zero CSP
violations in the console on every route.

Pre-set the cookie consent in `addInitScript` for tests that click near the bottom of the
page — the banner covers submit buttons.

---

## Accessibility (axe)

`@axe-core/playwright`, tags `wcag2a/2aa/21a/21aa/22aa`, fail on **serious and critical**. Wait
for entrance fades to finish before analysing (axe reads half-faded text as low contrast).
Run it in Chromium only — results don't depend on the engine. An exclusion needs a comment
naming the design decision it waits on; fix the colour token instead whenever possible.

---

## Devices — Safari is not optional

Layout bugs get reported from iPads and iPhones. Chromium at the same width is not Safari.

```ts
projects: [
  { name: "mobile",  use: { ...devices["Desktop Chrome"], viewport: { width: 390,  height: 844 } } },
  { name: "tablet",  use: { ...devices["Desktop Chrome"], viewport: { width: 768,  height: 1024 } } },
  { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  { name: "iphone",             use: { ...devices["iPhone 15"] } },
  { name: "ipad-mini",          use: { ...devices["iPad Mini"] } },
  { name: "ipad-pro-landscape", use: { ...devices["iPad Pro 11 landscape"] } },
  { name: "ipad-13-landscape",  use: { ...devices["iPad Pro 11 landscape"], viewport: { width: 1376, height: 1032 } } },
]
```

**Install every browser the config uses** — `npx playwright install chromium webkit`.
A WebKit project without it fails every Safari test with "Executable doesn't exist".

**Which devices when.** All seven, every time, locally (`npm run test:e2e` or `npm run verify`).
Playwright never runs in CI.

---

## Visual regression — local only

Full-page `toHaveScreenshot` per route and device, tagged `@visual`, run with
`npm run test:visual`. Scroll through the page first so scroll-triggered entrances have
played, mask videos and auto-rotating content, `animations: "disabled"`,
`maxDiffPixelRatio: 0.01`. Baselines are rendered on macOS, so they **never run in `verify`**
(other OS fonts differ): `test:e2e` uses `--grep-invert @visual`. After an intended design
change: `npm run test:visual -- --update-snapshots`, then run once more to prove stability.

---

## Scripts

```json
"test": "vitest run",
"test:e2e": "playwright test --grep-invert @visual",
"test:visual": "playwright test --grep @visual"
```

Unit tests live in `tests/`, mirroring the source path (`src/i18n/x.ts` → `tests/i18n/x.test.ts`);
E2E lives in `e2e/`. Tests read the disk (`node:fs`) and run in Node, but `tsconfig.app.json` is
browser-only and only includes `src/`. Give tests their own tsconfig, referenced by the root
`tsconfig.json` so `tsc -b` still type-checks them:

```jsonc
// tsconfig.test.json
{ "extends": "./tsconfig.app.json",
  "compilerOptions": { "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.test.tsbuildinfo", "types": ["vite/client", "node"] },
  "include": ["src", "tests"] }

// tsconfig.json → references: add { "path": "./tsconfig.test.json" }
```

---

## Tests run before the commit, when Thomas says yes — `npm run verify`

Thomas, Nov 2026: "deploying is deploying. Tests are ran before we commit and push, so before we
even trigger the CI." And: "never Playwright during CI."

**Before every commit + push, ASK Thomas whether to run the tests.** Every time; a past answer
does not carry over.

| Answer | Then |
|---|---|
| Yes | `npm run verify`. Anything red is fixed, then commit and push. |
| No | Commit and push straight away. No test of any kind. |

Never run the suite on your own as part of a commit or push, and never add a git hook
(pre-commit, pre-push) that does.

`npm run verify` (`scripts/verify.mjs`) runs, stopping at the first red step:

| Step | Command |
|---|---|
| Lint | `eslint .` (zero errors) |
| Types | `npx tsc -b` |
| Unit tests | `vitest run` + `scripts/check-unit-tests.mjs` |
| Database tests | RLS + function tests against the LOCAL backend, when the project has one |
| Production build | `vite build --mode test --outDir <tmp>` — the one case where building locally is allowed; never `dist/`, deleted after |
| Bundle size | the `size-limit` budgets from `package.json`, measured on that build |
| No secret in the bundle | grep the build for `service_role` / JWT-looking strings |
| E2E | `playwright test --grep-invert @visual`, every spec, all seven devices |

Lighthouse and visual regression stay manual (`npm run test:visual`), never in verify.

## CI only deploys

A push to `main` runs the deploy and nothing else: no lint, no typecheck, no unit test, no
build check, no Playwright, no Lighthouse — not even "non-blocking" ones. There is no `ci.yml`;
`deploy.yml` is triggered directly:

```yaml
# deploy.yml
on:
  push:
    branches: [main]
  workflow_dispatch:      # redeploy by hand
concurrency:
  group: deploy-<project>
  cancel-in-progress: false   # a newer push waits; never kill a deploy halfway
```

The deploy job builds and uploads itself (e.g. `wrangler pages deploy dist`, `netlify deploy
--prod`, `vercel deploy --prod`) with a host token stored as a repository secret.

**Turn OFF the host's automatic deploy on push.** Cloudflare Pages, Netlify and Vercel all
deploy every push by default, straight from their own Git integration. Disable "automatic
production deployments" in the host's settings so the workflow above is the only path to
production.

---

## Before calling it done

- [ ] `npm run lint` and `npx tsc -b` clean
- [ ] `npm test` green locally, plus only the E2E specs that cover what changed
- [ ] Visual baselines updated if the design changed, and stable on a second run
- [ ] New route added to `e2e/routes.ts`; new browser engine installed locally

---

## E2E: only the specs for what changed

- When tests run (before a commit, when Thomas says yes): lint, types, unit tests and the build
  as usual, plus **only the E2E specs that cover what changed** (`npx playwright test <spec>`).
  A change that touches no screen runs no E2E.
- **Never the whole E2E suite**: it takes around 10 minutes. Thomas, Dec 2026: "only run the
  specs for what changed from now on".
