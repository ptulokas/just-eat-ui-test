---
inclusion: always
---

# Technology Stack & Coding Standards

## Core Framework & Language
- **Framework:** Next.js 15+ (App Router only — never use the legacy `pages/` router).
- **Language:** TypeScript 5+ with `strict: true` enabled. Never use `any`; use `unknown` with manual type guards and native TypeScript narrowing.
- **Runtime & Package Manager:** Node.js 22 LTS, `pnpm` (do not generate `npm` or `yarn` lockfiles/commands).

## Dependency Policy (Strict)
- **Zero Unapproved Packages:** Do **not** install or import any 3rd-party packages, icon libraries, validation wrappers, or utility libraries unless explicitly instructed in the prompt.
- **Native First:** Rely strictly on built-in Next.js APIs, React 19 primitives, Node.js native modules (e.g., `node:crypto`, `node:test`), and standard Web APIs (`fetch`, `URLSearchParams`, `FormData`, `Intl`).

## Internationalization (i18n)
- **No Hardcoded Strings:** Never hardcode human-readable text in components, pages, or server actions. This includes UI copy, form validation errors, `aria-label`, `alt` attributes, `placeholder` text, and page `Metadata`.
- **Supported Locales (Initial):** Every user-facing string must be added to both **English (`en`)** and **Finnish (`fi`)** dictionaries immediately upon creation.
- **Custom Zero-Dependency Setup:** Store translation dictionaries as strictly typed TypeScript/JSON files in `src/i18n/dictionaries/en.ts` and `src/i18n/dictionaries/fi.ts` (enforcing identical keys via a shared `Dictionary` type) and resolve strings using our native dictionary helper (`src/i18n/get-dictionary.ts`).

## Frontend & Styling
- **Components:** React 19+. Default to React Server Components (RSC). Only add `'use client'` at the lowest possible leaf component when interactivity or browser hooks (`useState`, `useEffect`) are strictly required.
- **Mobile-First & Responsive Scalability:** Author all base styles for small mobile viewports first (`320px+`), scaling progressively upward using `min-width` breakpoints (`@include respond-to(...)`) rather than `max-width` overrides. Design layouts to adapt seamlessly across mobile, tablet, desktop, and ultra-wide screens without horizontal overflow.
- **Fluid Sizing & Units:** Use relative units (`rem`, `em`, `%`, `dvh`/`svh`) and CSS `clamp()` for typography, spacing, and container widths so interfaces scale smoothly across screen densities and respect user browser font-size preferences (never hardcode `px` for font sizes).
- **CSS Preprocessor:** **Sass** (`sass`) using `@use` and `@forward` module syntax (never use deprecated `@import`).
- **No 3rd-Party CSS Libraries:** Do **not** use Tailwind CSS, utility frameworks, or external component libraries. Write all styling natively inside the application using scoped **Sass Modules** (`*.module.scss`) paired with reusable design tokens/partials (`src/styles/_variables.scss`, `src/styles/_mixins.scss`).
- **Icons & UI:** Build custom reusable UI primitives and inline SVG components natively in `src/components/ui/`.

## Screen Reader Accessibility (WCAG 2.2 AA)
- **Semantic HTML First:** Use native HTML landmarks and elements (`<main>`, `<nav>`, `<header>`, `<button>`, `<a>`, `<dialog>`) before adding ARIA attributes. Never attach click handlers to non-interactive elements like `<div>` or `<span>`.
- **Localized Accessibility Labels:** All `aria-label`, `aria-describedby`, screen-reader-only text, and `alt` attributes must come from the `en` and `fi` translation dictionaries—never hardcode English labels. Ensure the root `<html>` tag dynamically sets the active `lang` attribute (`lang="en"` or `lang="fi"`).
- **Accessible Forms & Errors:** Pair every `<input>`, `<select>`, and `<textarea>` with an explicit `<label htmlFor="...">`. Link validation errors via `aria-describedby`, set `aria-invalid="true"` on invalid fields, and announce dynamic Server Action errors using `role="alert"` or `aria-live="polite"`.
- **Keyboard & Focus Management:** Ensure full keyboard operability (`Tab`, `Enter`, `Space`, `Escape`) for custom interactive components (modals, dropdowns, tabs), trap focus inside open modals, and restore focus on close. Never use `outline: none` in Sass without providing a high-contrast `:focus-visible` indicator.
- **Screen-Reader-Only Utility:** Use a global `.sr-only` Sass utility class (visually hidden while remaining accessible to assistive technology) for icon-only buttons and supplemental context; never use `display: none` or `visibility: hidden` for screen reader text.
- **Decorative vs. Meaningful Media:** Set `aria-hidden="true"` and `focusable="false"` on purely decorative inline SVGs, and provide descriptive, localized `alt` text for meaningful images.

## Backend, Data & Security
- **Data Fetching & Mutations:** Fetch data directly in Server Components. Use Next.js Server Actions for form submissions and data mutations instead of creating REST API routes (`app/api/...`), unless building external webhooks.
- **Validation:** Write explicit, reusable TypeScript type-guard functions and native `FormData` parsers for all Server Action inputs, search params, and environment variables.
- **Database & Auth:** Use only the database driver and auth mechanism already present in `package.json`. Keep all database queries isolated inside `src/db/queries/` and verify user sessions inside every Server Action before executing mutations.

## Error Handling & Testing
- **Error Pattern:** Return typed result objects (`{ success: true, data } | { success: false, error: string }`) from Server Actions rather than throwing unhandled errors to the client.
- **Testing:** Use Node's native test runner (`node --test`) and `node:assert/strict` unless a test runner is already configured in `package.json`.
- **Linting:** ESLint + TypeScript compiler (`tsc --noEmit`). Ensure zero TypeScript or lint errors before completing any task.

## Live Config References
#[[file:package.json]]
#[[file:tsconfig.json]]
