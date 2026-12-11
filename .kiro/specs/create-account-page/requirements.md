# Requirements Document

## Introduction

Build a responsive "Create account" registration page matching the provided desktop and mobile layouts, adhering strictly to the `.kiro/steering/tech.md` standards (zero 3rd-party packages, scoped Sass Modules, English/Finnish i18n, and WCAG 2.2 AA accessibility).

## Glossary

- **System**: The Create account page of the Next.js application, including its form, layout, and Server Action.
- **Server_Action**: The Next.js Server Action that receives the submitted registration form data.
- **Dictionary**: The typed English (`en`) and Finnish (`fi`) translation files located in `src/i18n/dictionaries/`.

## Requirements

### Requirement 1: Responsive Page Layout & Branding

**User Story:** As a visitor, I want to view a clean, responsive registration page across desktop and mobile devices, so that I can easily create an account on any screen size.

#### Acceptance Criteria

1. WHEN the user views the page on a desktop viewport (>= 768px), THE System SHALL render a two-column split layout featuring the header logo and registration form on the left, and a diagonal orange brand panel with the food bowl hero illustration on the right
2. WHEN the user views the page on a mobile viewport (< 768px), THE System SHALL render a single-column centered layout displaying the brand logo, the "Create account" heading, a compact grocery/takeaway bag illustration above the sign-in prompt, and a full-width form
3. THE System SHALL render a dark charcoal footer containing navigation links (Recommend a restaurant, Signup a restaurant, Jobs, Terms of use, Privacy statement, Colophon, Cookie statement, Bug bounty, News) and the copyright notice "© 2026 Takeaway.com"

### Requirement 2: Registration Form & Password Visibility Toggle

**User Story:** As a new user, I want to enter my name, email, and password with clear character feedback and visibility controls, so that I can accurately complete my registration.

#### Acceptance Criteria

1. THE System SHALL display labeled inputs for Name, Email, and Password, a primary pill-shaped Create account submit button, an "Already have an account? Sign in" link, and legal consent copy linking to Terms and Conditions, Points Collection Terms and Conditions, and Privacy Statement and Cookies Policy
2. WHEN the user types into the Password field, THE System SHALL update the live character counter above the top-right corner of the input in current/12 format (e.g., 3/12)
3. WHEN the user clicks or activates the eye icon button inside the Password field, THE System SHALL toggle the input type between password and text and update the button's localized aria-label and aria-pressed state

### Requirement 3: Form Validation & Submission

**User Story:** As a new user, I want immediate, clear validation feedback and typed submission handling, so that I know if any field is missing or invalid before my account is created.

#### Acceptance Criteria

1. WHEN the user submits the form with an empty Name, an invalid Email format, or a Password outside the required length, THE System SHALL prevent submission, mark invalid inputs with aria-invalid="true", and display localized inline error messages linked via aria-describedby
2. WHEN the user submits valid form data, THE System SHALL invoke the Server_Action, validate the input with native TypeScript type guards, and return a typed result of the form `{ success: true } | { success: false, error: string }`
3. IF the Server_Action returns an error, THEN THE System SHALL announce the localized error message via a role="alert" region without losing user input

### Requirement 4: Internationalization & Screen Reader Accessibility

**User Story:** As a Finnish or English speaker, including a user relying on screen readers or keyboard navigation, I want all page content, labels, and states to be localized and accessible, so that I can use the page in my language and with my assistive technology.

#### Acceptance Criteria

1. THE System SHALL source all visible text, placeholders, validation errors, aria-label attributes, alt texts, and page Metadata from the Dictionary
2. THE System SHALL use semantic HTML landmarks (`<header>`, `<main>`, `<footer>`), explicit `<label htmlFor="...">` associations, aria-hidden="true" on decorative SVGs, and high-contrast :focus-visible outlines styled strictly via Sass Modules (`*.module.scss`)
