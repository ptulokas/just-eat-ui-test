import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { FieldErrorKey } from './types.ts';
import { validateRegistration } from './validation.ts';

const VALID_NAME = 'Matti';
const VALID_EMAIL = 'matti@example.com';
const VALID_PASSWORD = 'secret123';

// Feature: create-account-page, Property 4: Validation accepts exactly the valid inputs

const passwordTable: Array<[string, string, FieldErrorKey | undefined]> = [
  ['length 0', '', 'passwordRequired'],
  ['length 1', 'a', 'passwordTooShort'],
  ['length 7', 'a'.repeat(7), 'passwordTooShort'],
  ['length 8', 'a'.repeat(8), undefined],
  ['length 9', 'a'.repeat(9), undefined],
  ['length 11', 'a'.repeat(11), undefined],
  ['length 12', 'a'.repeat(12), undefined],
  ['length 13', 'a'.repeat(13), 'passwordTooLong'],
  ['length 50', 'a'.repeat(50), 'passwordTooLong'],
  ['8 emoji (code points)', '😀'.repeat(8), undefined],
  ['12 emoji (code points)', '😀'.repeat(12), undefined],
  ['13 emoji (code points)', '😀'.repeat(13), 'passwordTooLong'],
  ['7 emoji', '😀'.repeat(7), 'passwordTooShort'],
  ['4 base+combining pairs = 8 code points', 'e\u0301'.repeat(4), undefined],
  ['7 code points with combining', 'e\u0301'.repeat(3) + 'a', 'passwordTooShort'],
  ['leading and trailing spaces count (8 total)', '  abcd  ', undefined],
  ['only spaces length 8 is not trimmed', ' '.repeat(8), undefined],
  ['spaces make 13', ' abcdefghijkl ', 'passwordTooLong'],
  ['single space is too short, not required', ' ', 'passwordTooShort'],
];

for (const [name, password, expected] of passwordTable) {
  test(`password: ${name}`, () => {
    const errors = validateRegistration({ name: VALID_NAME, email: VALID_EMAIL, password });
    assert.equal(errors.password, expected);
    assert.equal(errors.name, undefined);
    assert.equal(errors.email, undefined);
    assert.deepEqual(errors, expected === undefined ? {} : { password: expected });
  });
}

const nameTable: Array<[string, string, FieldErrorKey | undefined]> = [
  ['empty', '', 'nameRequired'],
  ['spaces only', '   ', 'nameRequired'],
  ['tabs and newlines', '\t\n \r', 'nameRequired'],
  ['one character', 'A', undefined],
  ['100 characters', 'a'.repeat(100), undefined],
  ['101 characters', 'a'.repeat(101), 'nameTooLong'],
  ['100 characters padded with spaces', ` ${'a'.repeat(100)} `, undefined],
  ['101 characters padded with spaces', ` ${'a'.repeat(101)} `, 'nameTooLong'],
  ['Åke', 'Åke', undefined],
  ['李', '李', undefined],
];

for (const [name, value, expected] of nameTable) {
  test(`name: ${name}`, () => {
    const errors = validateRegistration({
      name: value,
      email: VALID_EMAIL,
      password: VALID_PASSWORD,
    });
    assert.equal(errors.name, expected);
    assert.deepEqual(errors, expected === undefined ? {} : { name: expected });
  });
}

const emailTable: Array<[string, string, FieldErrorKey | undefined]> = [
  ['empty', '', 'emailRequired'],
  ['spaces only', '   ', 'emailRequired'],
  ['no @', 'mattiexample.com', 'emailInvalid'],
  ['no dot after @', 'matti@example', 'emailInvalid'],
  ['dot only before @', 'matti.m@example', 'emailInvalid'],
  ['inner space', 'mat ti@example.com', 'emailInvalid'],
  ['space in domain', 'matti@exam ple.com', 'emailInvalid'],
  ['double @', 'matti@@example.com', 'emailInvalid'],
  ['two @ separated', 'a@b@example.com', 'emailInvalid'],
  ['no local part', '@example.com', 'emailInvalid'],
  ['no domain label before dot', 'matti@.com', 'emailInvalid'],
  ['no tld', 'matti@example.', 'emailInvalid'],
  ['padded', '  matti@example.com  ', undefined],
  ['plus tag', 'matti+tag@example.com', undefined],
  ['subdomain', 'matti@mail.example.co.uk', undefined],
  ['simple', 'a@b.c', undefined],
];

for (const [name, value, expected] of emailTable) {
  test(`email: ${name}`, () => {
    const errors = validateRegistration({
      name: VALID_NAME,
      email: value,
      password: VALID_PASSWORD,
    });
    assert.equal(errors.email, expected);
    assert.deepEqual(errors, expected === undefined ? {} : { email: expected });
  });
}

test('all valid returns an empty object', () => {
  assert.deepEqual(
    validateRegistration({ name: VALID_NAME, email: VALID_EMAIL, password: VALID_PASSWORD }),
    {},
  );
});

test('all invalid reports every field', () => {
  assert.deepEqual(validateRegistration({ name: '', email: '', password: '' }), {
    name: 'nameRequired',
    email: 'emailRequired',
    password: 'passwordRequired',
  });
});
