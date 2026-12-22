# Just Eat – Create Account

A responsive, localized (English and Finnish) "Create account" page built with Next.js 16 (App Router), React 19, TypeScript and Sass Modules. A valid submission goes through a Server Action and lands on a placeholder home page.

## Requirements

- Node.js 22.18 or later (the unit tests run TypeScript directly with `node --test`)
- pnpm. If it isn't installed globally, prefix the commands with `npx --yes pnpm@12.30.1` instead of `pnpm`.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to `/en/create-account` or `/fi/create-account` based on your browser language.

| Route | Page |
| --- | --- |
| `/en/create-account`, `/fi/create-account` | Registration form |
| `/en/home`, `/fi/home` | Placeholder page shown after a successful sign-up |

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server on port 3000 |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check (`tsc --noEmit`) |
| `pnpm test` | Unit tests (`node --test`, `src/**/*.test.ts`) |
| `pnpm test:e2e` | Playwright end-to-end tests, headless |
| `pnpm test:e2e:headed` | End-to-end tests in a visible browser, one at a time |
| `pnpm test:e2e:ui` | Playwright UI mode |
| `pnpm test:e2e:debug` | Playwright Inspector, step through each action |

## End-to-end tests (UI test demo)

The Playwright tests in `e2e/` drive the real app in Chromium. Playwright builds the app and starts it on port 3100, so it doesn't clash with a dev server on port 3000. If something is already running on 3100, it is reused.

First-time setup (downloads Chromium once):

```bash
pnpm exec playwright install chromium
```

### Watch the tests run

Run the whole suite in a visible browser:

```bash
pnpm test:e2e:headed
```

Run a single file on desktop only, which is the easiest to follow:

```bash
pnpm test:e2e:headed submit.spec.ts --project=desktop-chromium
```

Step through a test action by action in the Playwright Inspector:

```bash
pnpm test:e2e:debug submit.spec.ts --project=desktop-chromium
```

To slow every action down while demoing, temporarily add `launchOptions: { slowMo: 500 }` to the `use` block in `playwright.config.ts`.

### UI mode

```bash
pnpm test:e2e:ui
```

UI mode shows recorded snapshots rather than a live browser. Tick **Single worker**, then click an individual test (not the file) to see its actions and before/after snapshots once it has run.

### Projects

Every test runs in two projects:

- `desktop-chromium`: Desktop Chrome, 1440×900
- `mobile-chromium`: Pixel 7 emulation

Pick one with `--project=<name>`.

### What the tests cover

| File | Checks |
| --- | --- |
| `routing.spec.ts` | `/` redirects by browser language; unsupported locales return 404 |
| `create-account.spec.ts` | Landmarks, heading, labelled inputs, sign-in and legal links, footer links and copyright, `lang` attribute and page title, in English and Finnish |
| `password.spec.ts` | Character counter (`0/12` → `3/12`, capped at 12); show/hide toggle updates the input type, `aria-pressed` and `aria-label` |
| `validation.spec.ts` | Empty, invalid email and short password errors; `aria-invalid` and `aria-describedby`; typed values kept |
| `submit.spec.ts` | Valid submission goes to `/{lang}/home` and the back link returns to the form |
| `layout.spec.ts` | Desktop shows the food image and keeps the form clear of the orange panel; mobile shows the bag illustration |
| `a11y-focus.spec.ts` | Tab order through the form and a visible 2px focus outline |

Test copy is imported from the dictionaries in `src/i18n/dictionaries/`, so text changes don't break the tests unless behaviour changes.

### Reports

After a run, open the HTML report:

```bash
pnpm exec playwright show-report
```

Reports and traces are written to `playwright-report/` and `test-results/` (both git-ignored). On CI, failed tests are retried up to twice, and a trace is recorded on the first retry.

## Project structure

```text
src/
  app/[lang]/create-account/   Page, Server Action
  app/[lang]/home/             Placeholder home page
  components/                  UI primitives, layout, create-account form
  features/create-account/     Validation, form parsing, password logic
  i18n/                        Locales and en/fi dictionaries
  styles/                      Sass tokens, mixins, globals
  proxy.ts                     Locale redirect
e2e/                           Playwright tests
```

## Code quality

`sonar-project.properties` configures a SonarQube scan. Run it from this folder with your server URL and token:

```bash
sonar-scanner -Dsonar.host.url=http://localhost:9000 -Dsonar.token=$SONAR_TOKEN
```
