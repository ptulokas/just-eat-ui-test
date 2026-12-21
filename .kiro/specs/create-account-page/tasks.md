# Implementation Plan: Create Account Page

## Overview

Implement the responsive "Create account" page in the Next.js app at `just-eat/`, in TypeScript, following `design.md`. Order of work: tooling, then the `src/` restructure, then the pure logic modules (each with its table-driven `node --test` test), then the Server Action, then styles and UI components, then the form, routing and pages. All commands run from `just-eat/` as `npx --yes pnpm@12.30.1 <cmd>`. No packages are added beyond `sass` (dev). `fast-check` is not used, so each correctness property is a table-driven test with the boundary inputs listed in the design's Testing Strategy. Pure modules import each other with relative `.ts` paths (no `@/` alias, no `enum`, `namespace` or parameter properties) so `node --test` can run them. Tests are required, not optional.

Before writing Next.js code, check the bundled docs in `just-eat/node_modules/next/dist/docs/` (see `just-eat/AGENTS.md`).

## Tasks

- [ ] 1. Tooling and dependencies
  - [ ] 1.1 Add `sass` as a dev dependency
    - Run `npx --yes pnpm@12.30.1 add -D sass` in `just-eat/`
    - `just-eat/pnpm-workspace.yaml` already sets `allowBuilds` `'@parcel/watcher': false`; keep it. If the install still reports "Ignored build scripts: @parcel/watcher", confirm that the install exit code is 0 and `sass` is present
    - Verify `sass` appears under `devDependencies` in `just-eat/package.json` and that `pnpm-lock.yaml` is updated
    - Do not add any other package
    - _Requirements: 4.2_

  - [ ] 1.2 Bump `@types/node` to `^22`
    - Run `npx --yes pnpm@12.30.1 add -D @types/node@^22`
    - Verify `package.json` shows `@types/node` `^22.x` and no new packages were added
    - _Requirements: 3.2_

  - [ ] 1.3 Add scripts and TypeScript options
    - In `just-eat/package.json` add `"test": "node --test \"src/**/*.test.ts\""` and `"typecheck": "tsc --noEmit"`
    - In `just-eat/tsconfig.json` set `allowImportingTsExtensions: true` and `erasableSyntaxOnly: true` (keep `strict: true` and `noEmit: true`)
    - Confirm the existing `lint` script runs ESLint
    - _Requirements: 3.2, 4.1_

- [ ] 2. Move to the `src/` layout
  - [ ] 2.1 Move `just-eat/app` to `just-eat/src/app`
    - Move the directory with `git mv` so history is kept (`favicon.ico`, `globals.css`, `layout.tsx`, `page.module.css`, `page.tsx`)
    - _Requirements: 4.1_

  - [ ] 2.2 Update the path alias
    - In `just-eat/tsconfig.json` change `paths` from `"@/*": ["./*"]` to `"@/*": ["./src/*"]`
    - Update any `include` entries and imports that referenced the old root-level `app/`
    - _Requirements: 4.1_

  - [ ] 2.3 Remove scaffold content
    - Delete `src/app/page.tsx`, `src/app/page.module.css`, `src/app/globals.css`, and the scaffold `public/*.svg` files (`file`, `globe`, `next`, `vercel`, `window`)
    - Leave `src/app/layout.tsx` and `favicon.ico` in place; the layout is rewritten in task 12.1
    - _Requirements: 1.1, 1.2_

- [ ] 3. Shared types and locale logic
  - [ ] 3.1 Create `src/features/create-account/types.ts`
    - Define `RegistrationInput`, `FieldName`, `FieldErrorKey`, `FieldErrors`, `FormErrorKey`, `ActionResult` exactly as in the design
    - Use only erasable syntax and `import type`
    - _Requirements: 3.1, 3.2_

  - [ ] 3.2 Create `src/i18n/locales.ts`
    - Export `LOCALES`, `Locale`, `DEFAULT_LOCALE`, `isLocale(value: unknown): value is Locale`
    - Implement `negotiateLocale(acceptLanguage)`: parse tags and q-values, ignore malformed entries and `q=0`, match on the primary subtag, highest q wins, ties keep header order, fall back to `en`; never throw
    - _Requirements: 4.1_

  - [ ] 3.3 Write the table-driven test for locale negotiation
    - Create `src/i18n/locales.test.ts` with `node:test` and `node:assert/strict`
    - **Property 8: Locale negotiation returns a supported locale and honors preference**
    - Table: `null`, `''`, `*`, `fi`, `fi-FI`, `en-US,en;q=0.9,fi;q=0.8`, `fi;q=0.9,en;q=0.5`, `de,fr;q=0.8`, `fi;q=0`, `;;q=`, `q=abc`, mixed case; also an `isLocale` table with non-string values
    - **Validates: Requirements 4.1**

- [ ] 4. Dictionaries
  - [ ] 4.1 Create the `Dictionary` type in `src/i18n/dictionary.ts`
    - Groups: `meta`, `brand`, `page`, `fields`, `submit`, `errors` (`field` keyed by `FieldErrorKey`, `form` keyed by `FormErrorKey`), `status`, `legal` (separate keys for each link so word order can differ), `footer` (`navLabel`, `links` of nine entries, `copyright`)
    - Include the aria-labels, alt strings, password toggle labels (`show`, `hide`) and the password hint
    - _Requirements: 1.3, 2.1, 3.3, 4.1_

  - [ ] 4.2 Create `src/i18n/dictionaries/en.ts`
    - Typed `const en: Dictionary`; copyright is `© 2026 Takeaway.com`; footer links in the order given in requirement 1.3
    - _Requirements: 1.3, 2.1, 3.3, 4.1_

  - [ ] 4.3 Create `src/i18n/dictionaries/fi.ts`
    - Typed `const fi: Dictionary` with the same keys, Finnish copy (for example "Luo tili"); copyright is `© 2026 Takeaway.com`
    - _Requirements: 1.3, 2.1, 3.3, 4.1_

  - [ ] 4.4 Create `src/i18n/get-dictionary.ts`
    - Synchronous `getDictionary(locale: Locale): Dictionary` lookup over the two static objects
    - _Requirements: 4.1_

  - [ ] 4.5 Write the table-driven test for dictionary parity
    - Create `src/i18n/dictionaries/parity.test.ts`
    - **Property 1: Dictionary parity and completeness**
    - Recursively walk both dictionaries: identical key paths, every leaf a non-empty string, nine footer links in each locale, each `copyright` contains `© 2026 Takeaway.com`
    - **Validates: Requirements 1.3, 2.1, 4.1**

  - [ ] 4.6 Write the table-driven test for error-key localization
    - Create `src/i18n/dictionaries/errors.test.ts`
    - **Property 7: Every error key has localized text**
    - Table of every `FieldErrorKey` and `FormErrorKey` value, for both locales: the message exists and is non-empty
    - **Validates: Requirements 3.1, 3.3, 4.1**

- [ ] 5. Validation and form data parsing
  - [ ] 5.1 Create `src/features/create-account/validation.ts`
    - Export `PASSWORD_MIN = 8`, `PASSWORD_MAX = 12`, `NAME_MAX = 100`, and `validateRegistration(input): FieldErrors`
    - Name: trimmed, required, at most 100. Email: trimmed, required, matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Password: not trimmed, length counted in code points (`[...value].length`), 8 to 12
    - _Requirements: 3.1_

  - [ ] 5.2 Write the table-driven test for validation
    - Create `src/features/create-account/validation.test.ts`
    - **Property 4: Validation accepts exactly the valid inputs**
    - Tables: password lengths 0, 1, 7, 8, 9, 11, 12, 13, 50, emoji and combining characters, leading and trailing spaces; names empty, spaces, tabs and newlines, 1, 100, 101 characters, `Åke`, `李`; emails with no `@`, no dot after `@`, inner spaces, double `@`, padded, plus tags, subdomains. Assert the exact error key and that `{}` is returned only when all three fields are valid
    - **Validates: Requirements 3.1**

  - [ ] 5.3 Create `src/features/create-account/parse-form-data.ts`
    - Export `ParsedForm` and `parseRegistrationFormData(formData)`; read `name`, `email`, `password`, `locale` using `typeof === 'string'` guards, reject `File` entries and missing fields, fall back to `DEFAULT_LOCALE`, never throw
    - _Requirements: 3.2_

  - [ ] 5.4 Write the table-driven test for form data parsing
    - Create `src/features/create-account/parse-form-data.test.ts`
    - **Property 5: Form data parsing is total and typed**
    - Table: all fields valid, each field missing in turn, a `File` in place of a string, extra fields, locale `de`, locale missing; assert `ok` is true only when all three are strings and values are returned unchanged
    - **Validates: Requirements 3.2**

- [ ] 6. Password field logic
  - [ ] 6.1 Create `src/features/create-account/password-field.ts`
    - Export `formatCounter(value)` returning `${min(codePoints, 12)}/12`, `PasswordToggleState`, `togglePassword`, `describeToggle` (returns `inputType`, `ariaPressed`, `labelKey`)
    - _Requirements: 2.2, 2.3_

  - [ ] 6.2 Write the table-driven test for the counter
    - Create `src/features/create-account/password-counter.test.ts`
    - **Property 2: Password counter reflects length and cap**
    - Table: lengths 0, 1, 3 (expects `3/12`), 11, 12, 13, 50, emoji, combining characters; assert the numerator never exceeds 12
    - **Validates: Requirements 2.2**

  - [ ] 6.3 Write the table-driven test for the visibility toggle
    - Create `src/features/create-account/password-toggle.test.ts`
    - **Property 3: Visibility toggle is an involution and consistent**
    - Both states: applying `togglePassword` twice returns the original; `describeToggle` returns `text`, `true`, `hidePassword` when visible and `password`, `false`, `showPassword` otherwise
    - **Validates: Requirements 2.3**

- [ ] 7. Server Action
  - [ ] 7.1 Create `src/features/create-account/register-account.ts`
    - `registerAccount(input): Promise<ActionResult>` stub that resolves `{ success: true }`; comment that a real backend replaces it later and that session verification belongs here once auth exists
    - _Requirements: 3.2_

  - [ ] 7.2 Create `src/app/[lang]/create-account/actions.ts`
    - `'use server'`; `createAccountAction(prev, formData)`: parse, validate, call `registerAccount` in `try/catch`
    - Return `{ success: false, error: 'invalidInput' }` for malformed or invalid input and `{ success: false, error: 'unknown' }` when the seam throws; never return display text, never log or echo the password
    - Import only the pure modules by relative `.ts` paths so it runs under `node --test`
    - _Requirements: 3.1, 3.2, 3.3_

  - [ ] 7.3 Write the table-driven test for the Server Action
    - Create `src/app/[lang]/create-account/actions.test.ts`
    - **Property 6: Server Action returns a typed result and rejects invalid input**
    - Table of `FormData` inputs (valid, each field invalid, missing, `File` entry, boundary passwords 7, 8, 12, 13): assert the action resolves, the result shape matches `ActionResult`, and `success: true` only for valid input
    - **Validates: Requirements 3.1, 3.2**

- [ ] 8. Checkpoint - Logic layer
  - Run `npx --yes pnpm@12.30.1 test` and `npx --yes pnpm@12.30.1 typecheck` in `just-eat/`. Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Styles and assets
  - [ ] 9.1 Create design tokens and mixins
    - `src/styles/_variables.scss` with the tokens listed in the design (colors, radii, `$breakpoint-md: 48em`, focus ring)
    - `src/styles/_mixins.scss` with `from-md` and `focus-ring`
    - Use `@use`, never `@import`
    - _Requirements: 1.1, 1.2, 4.2_

  - [ ] 9.2 Create `src/styles/globals.scss`
    - Box-sizing reset, body font from `var(--font-jet)`, global `.sr-only` class (clip-based, never `display: none`), baseline `:focus-visible` rule; no `outline: none` without a replacement
    - _Requirements: 4.2_

  - [ ] 9.3 Copy fonts and images into `src/assets`
    - Copy `assets/fonts/JETSans-{Regular,Bold,ExtraBold}.woff2` to `just-eat/src/assets/fonts/`
    - Copy `assets/food.png` and `assets/image-narrow.png` to `just-eat/src/assets/images/`
    - _Requirements: 1.1, 1.2_

- [ ] 10. UI components
  - [ ] 10.1 Create the SVG primitives
    - `src/components/ui/JustEatLogo.tsx` (inline SVG from `assets/je-logo.svg`, `role="img"`, label from props) and `src/components/ui/EyeIcon.tsx` (from `assets/EyeOn.svg`, `aria-hidden="true"`, `focusable="false"`)
    - _Requirements: 1.1, 4.1, 4.2_

  - [ ] 10.2 Create `src/components/ui/Button.tsx` with `Button.module.scss`
    - Pill-shaped primary button, bold 1.25rem label for contrast, `:focus-visible` ring from the mixin
    - _Requirements: 2.1, 4.2_

  - [ ] 10.3 Create `src/components/layout/SiteHeader.tsx` with scss module
    - `<header>` with the logo linked to `/${lang}/create-account`; bottom border on mobile, white row on desktop
    - _Requirements: 1.1, 1.2, 4.2_

  - [ ] 10.4 Create `src/components/layout/SiteFooter.tsx` with scss module
    - `<footer>` with `<nav aria-label>`, nine links from the dictionary, and the copyright paragraph; rendered at every width
    - _Requirements: 1.3, 4.1, 4.2_

  - [ ] 10.5 Create `src/components/create-account/HeroPanel.tsx` with scss module
    - Orange panel with diagonal left edge using `clip-path`, `next/image` for `food.png` with `alt=""`, shown at 768px and above only; mobile illustration `image-narrow.png` with `alt=""` hidden at 768px and above
    - _Requirements: 1.1, 1.2, 4.2_

- [ ] 11. Form
  - [ ] 11.1 Create `src/components/create-account/CreateAccountForm.tsx` with scss module
    - `'use client'`; props `locale` and a serializable `copy` object; controlled `name`, `email`, `password`, `visible` state; `useActionState(createAccountAction, null)`
    - `<form noValidate>` with `handleSubmit` running `validateRegistration`, setting errors, and focusing the first invalid field; validation on blur and on change once invalid
    - Labels with `htmlFor`, `aria-invalid`, `aria-describedby` for errors and the password hint, `maxLength={12}`, `autoComplete="new-password"`, `aria-hidden` counter from `formatCounter`, toggle button using `describeToggle` with `aria-controls`, `aria-pressed` and localized `aria-label`
    - Always-present `role="alert"` region for server errors and `role="status"` for success; hidden `locale` input; `aria-busy` while pending; input preserved after errors
    - Sign-in link and legal copy with the three links (placeholder targets), submit button
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2_

- [ ] 12. Routing and pages
  - [ ] 12.1 Rewrite `src/app/[lang]/layout.tsx`
    - `generateStaticParams` returns `en` and `fi`; async layout awaits `props.params` (typed with `LayoutProps<'/[lang]'>`), calls `notFound()` unless `isLocale`, renders `<html lang={lang}>`; `next/font/local` with the three JET Sans files exposed as `--font-jet`; import `styles/globals.scss`
    - Delete the old `src/app/layout.tsx` once this replaces it
    - _Requirements: 4.1, 4.2_

  - [ ] 12.2 Create `src/app/[lang]/create-account/page.tsx` and `page.module.scss`
    - RSC typed with `PageProps<'/[lang]/create-account'>`, `isLocale` guard with `notFound()`, `generateMetadata` from `dict.meta` with `alternates.languages`
    - Compose `SiteHeader`, `<main>` (h1, mobile illustration, sign-in prompt, `CreateAccountForm`, `HeroPanel`) and `SiteFooter`; mobile single column, two-column split from 768px
    - Pass the form only the serializable `copy` strings it needs
    - _Requirements: 1.1, 1.2, 1.3, 2.1, 4.1, 4.2_

  - [ ] 12.3 Create `src/proxy.ts`
    - Export `proxy` and `config.matcher` as in the design; pass through when the first segment is a supported locale, otherwise redirect to `/${locale}${pathname === '/' ? '/create-account' : pathname}` using `negotiateLocale`, keeping the query string
    - _Requirements: 4.1_

- [ ] 13. Final checkpoint - Full verification
  - From `just-eat/`, run each command and fix any failure: `npx --yes pnpm@12.30.1 exec tsc --noEmit`, `npx --yes pnpm@12.30.1 lint` (ESLint), `npx --yes pnpm@12.30.1 test` (`node --test`), and `npx --yes pnpm@12.30.1 build`
  - Confirm the build prerenders both `/en/create-account` and `/fi/create-account`
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- All tasks are required, including test tasks, because the user wants verification.
- Each property test is a table-driven `node --test` test, tagged with a comment `// Feature: create-account-page, Property N: <text>`.
- Each task references the requirement clauses it satisfies.
- Visual, keyboard and screen-reader checks listed in the design are manual and are not tasks here.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2"] },
    { "id": 2, "tasks": ["1.3"] },
    { "id": 3, "tasks": ["2.1"] },
    { "id": 4, "tasks": ["2.2"] },
    { "id": 5, "tasks": ["2.3", "3.1", "3.2"] },
    { "id": 6, "tasks": ["3.3", "4.1", "5.1", "5.3", "6.1", "7.1"] },
    { "id": 7, "tasks": ["4.2", "4.3", "5.2", "5.4", "6.2", "6.3", "7.2"] },
    { "id": 8, "tasks": ["4.4", "7.3"] },
    { "id": 9, "tasks": ["4.5", "4.6"] },
    { "id": 10, "tasks": ["8"] },
    { "id": 11, "tasks": ["9.1", "9.3"] },
    { "id": 12, "tasks": ["9.2", "10.1", "10.2", "10.5"] },
    { "id": 13, "tasks": ["10.3", "10.4"] },
    { "id": 14, "tasks": ["11.1"] },
    { "id": 15, "tasks": ["12.1", "12.3"] },
    { "id": 16, "tasks": ["12.2"] },
    { "id": 17, "tasks": ["13"] }
  ]
}
```
