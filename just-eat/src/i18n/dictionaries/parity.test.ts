import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOCALES } from '../locales.ts';
import { getDictionary } from '../get-dictionary.ts';

type Leaf = { path: string; value: unknown };

function walk(node: unknown, path: string, out: Leaf[]): void {
  if (Array.isArray(node)) {
    node.forEach((item, index) => walk(item, `${path}[${index}]`, out));
  } else if (typeof node === 'object' && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      walk(value, path === '' ? key : `${path}.${key}`, out);
    }
  } else {
    out.push({ path, value: node });
  }
}

function leaves(locale: (typeof LOCALES)[number]): Leaf[] {
  const out: Leaf[] = [];
  walk(getDictionary(locale), '', out);
  return out;
}

// Feature: create-account-page, Property 1: Dictionary parity and completeness
test('en and fi have identical key paths', () => {
  const [first, ...rest] = LOCALES.map((locale) => leaves(locale).map((leaf) => leaf.path));
  for (const other of rest) {
    assert.deepEqual(other, first);
  }
});

for (const locale of LOCALES) {
  test(`${locale}: every leaf is a non-empty string`, () => {
    const all = leaves(locale);
    assert.ok(all.length > 0);
    for (const { path, value } of all) {
      assert.equal(typeof value, 'string', `${locale}:${path} must be a string`);
      assert.ok((value as string).trim().length > 0, `${locale}:${path} must not be empty`);
    }
  });

  test(`${locale}: footer has nine links`, () => {
    assert.equal(getDictionary(locale).footer.links.length, 9);
  });

  test(`${locale}: copyright contains the 2026 notice`, () => {
    assert.ok(getDictionary(locale).footer.copyright.includes('© 2026 Takeaway.com'));
  });
}
