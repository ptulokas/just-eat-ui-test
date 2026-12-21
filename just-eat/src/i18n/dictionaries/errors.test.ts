import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { FieldErrorKey, FormErrorKey } from '../../features/create-account/types.ts';
import { getDictionary } from '../get-dictionary.ts';
import { LOCALES } from '../locales.ts';

const fieldErrorKeys: FieldErrorKey[] = [
  'nameRequired',
  'nameTooLong',
  'emailRequired',
  'emailInvalid',
  'passwordRequired',
  'passwordTooShort',
  'passwordTooLong',
];

const formErrorKeys: FormErrorKey[] = ['invalidInput', 'unknown'];

// Feature: create-account-page, Property 7: Every error key has localized text
for (const locale of LOCALES) {
  const dict = getDictionary(locale);

  for (const key of fieldErrorKeys) {
    test(`${locale}: field error ${key} has text`, () => {
      const message = dict.errors.field[key];
      assert.equal(typeof message, 'string');
      assert.ok(message.trim().length > 0);
    });
  }

  for (const key of formErrorKeys) {
    test(`${locale}: form error ${key} has text`, () => {
      const message = dict.errors.form[key];
      assert.equal(typeof message, 'string');
      assert.ok(message.trim().length > 0);
    });
  }

  test(`${locale}: error dictionaries contain exactly the known keys`, () => {
    assert.deepEqual(Object.keys(dict.errors.field).sort(), [...fieldErrorKeys].sort());
    assert.deepEqual(Object.keys(dict.errors.form).sort(), [...formErrorKeys].sort());
  });
}
