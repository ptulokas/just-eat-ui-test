# 🧪 UI Tech Test Implementation

AI Assisted Next.JS application.

Started from scratch with strict guardrails on what AI can use to minimize the chance of malicious 3rd party modules.

Steering the AI to always localise all the human readable strings in the application.

Created tasks in spec driven development and used agentic AI generation to implement them.

Reviewed and tested all the code and runtime logic.

## Test

Logical node unit tests implemeted around localizations and form validations.

Separated Playwright e2e test suite - tests the UI directly after it's built and running.

## Sonarqube code quality check that runs automatically on every git push to main

Sonarqube score:
[![Quality gate status](https://sonarcloud.io/api/project_badges/measure?project=ptulokas_just-eat-ui-test&metric=alert_status&token=8ae5b4f31e5e4a5c279db5bcf7555113c5bd2d85)](https://sonarcloud.io/summary/new_code?id=ptulokas_just-eat-ui-test)

## Deployed to Vercel for remote testing

It will automatically redirect you to en or fi version depending on your browser language.

https://just-eat-ui-test.vercel.app/


Also to demonstrate basic HTML, CSS and JavaScript knowledge. There's a standalone index.html that implements the UI in the simplest possible way as a single page in the root directory.

See the [standalone index.html](index.html).

The Next.JS app lives under just-eat directory.
AI Assisted Next.JS application.

See the [application README](just-eat/README.md) for setup, scripts and the Playwright end-to-end test demo.
