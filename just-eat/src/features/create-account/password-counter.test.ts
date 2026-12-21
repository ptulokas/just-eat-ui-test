import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatCounter } from './password-field.ts';

// Feature: create-account-page, Property 2: Password counter reflects length and cap
const table: Array<[string, string, string]> = [
  ['length 0', '', '0/12'],
  ['length 1', 'a', '1/12'],
  ['length 3', 'abc', '3/12'],
  ['length 11', 'a'.repeat(11), '11/12'],
  ['length 12', 'a'.repeat(12), '12/12'],
  ['length 13', 'a'.repeat(13), '12/12'],
  ['length 50', 'a'.repeat(50), '12/12'],
  ['3 emoji count as 3', '😀😀😀', '3/12'],
  ['13 emoji capped', '😀'.repeat(13), '12/12'],
  ['combining characters count per code point', 'e\u0301e\u0301', '4/12'],
];

for (const [name, value, expected] of table) {
  test(`formatCounter: ${name}`, () => {
    const result = formatCounter(value);
    assert.equal(result, expected);
    assert.ok(Number(result.split('/')[0]) <= 12);
  });
}
