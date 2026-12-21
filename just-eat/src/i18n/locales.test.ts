import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_LOCALE, LOCALES, isLocale, negotiateLocale } from './locales.ts';

// Feature: create-account-page, Property 8: Locale negotiation returns a supported locale and honors preference
const negotiationTable: Array<[string, string | null | undefined, string]> = [
  ['null', null, 'en'],
  ['undefined', undefined, 'en'],
  ['empty', '', 'en'],
  ['whitespace', '   ', 'en'],
  ['wildcard', '*', 'en'],
  ['fi', 'fi', 'fi'],
  ['fi-FI', 'fi-FI', 'fi'],
  ['en before fi by q', 'en-US,en;q=0.9,fi;q=0.8', 'en'],
  ['fi higher q', 'fi;q=0.9,en;q=0.5', 'fi'],
  ['fi higher q, listed second', 'en;q=0.5,fi;q=0.9', 'fi'],
  ['unsupported only', 'de,fr;q=0.8', 'en'],
  ['fi with q=0', 'fi;q=0', 'en'],
  ['fi q=0 but en supported', 'fi;q=0,en;q=0.1', 'en'],
  ['malformed ;;q=', ';;q=', 'en'],
  ['malformed q=abc', 'q=abc', 'en'],
  ['malformed q value ignored entry', 'fi;q=abc,en;q=0.2', 'en'],
  ['mixed case', 'FI-fi', 'fi'],
  ['mixed case q', 'DE,Fi;Q=0.7', 'fi'],
  ['tie keeps header order (fi first)', 'fi,en', 'fi'],
  ['tie keeps header order (en first)', 'en,fi', 'en'],
  ['wildcard then fi', '*;q=0.5,fi;q=0.4', 'fi'],
  ['garbage', ',,,;;;===', 'en'],
  ['out of range q', 'fi;q=5', 'en'],
];

for (const [name, header, expected] of negotiationTable) {
  test(`negotiateLocale: ${name}`, () => {
    const result = negotiateLocale(header);
    assert.equal(result, expected);
    assert.ok((LOCALES as readonly string[]).includes(result));
  });
}

test('negotiateLocale falls back to DEFAULT_LOCALE', () => {
  assert.equal(DEFAULT_LOCALE, 'en');
  assert.equal(negotiateLocale('xx'), DEFAULT_LOCALE);
});

const isLocaleTable: Array<[string, unknown, boolean]> = [
  ['en', 'en', true],
  ['fi', 'fi', true],
  ['EN uppercase', 'EN', false],
  ['de', 'de', false],
  ['empty string', '', false],
  ['null', null, false],
  ['undefined', undefined, false],
  ['number', 1, false],
  ['object', {}, false],
  ['array', ['en'], false],
  ['boolean', true, false],
];

for (const [name, value, expected] of isLocaleTable) {
  test(`isLocale: ${name}`, () => {
    assert.equal(isLocale(value), expected);
  });
}
