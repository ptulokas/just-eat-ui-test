import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOCALES } from '../../i18n/locales.ts';
import { parseRegistrationFormData } from './parse-form-data.ts';

function makeFormData(entries: Record<string, string | File>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(entries)) {
    formData.append(key, value);
  }
  return formData;
}

const valid = { name: 'Matti', email: 'matti@example.com', password: 'secret123' };
const file = new File(['x'], 'x.txt');

// Feature: create-account-page, Property 5: Form data parsing is total and typed
const table: Array<[string, Record<string, string | File>, boolean, string]> = [
  ['all fields valid with locale fi', { ...valid, locale: 'fi' }, true, 'fi'],
  ['all fields valid with locale en', { ...valid, locale: 'en' }, true, 'en'],
  ['locale missing', { ...valid }, true, 'en'],
  ['locale de', { ...valid, locale: 'de' }, true, 'en'],
  ['locale is a File', { ...valid, locale: file }, true, 'en'],
  ['extra fields', { ...valid, locale: 'fi', extra: 'x', other: 'y' }, true, 'fi'],
  ['name missing', { email: valid.email, password: valid.password, locale: 'fi' }, false, 'fi'],
  ['email missing', { name: valid.name, password: valid.password, locale: 'fi' }, false, 'fi'],
  ['password missing', { name: valid.name, email: valid.email, locale: 'fi' }, false, 'fi'],
  ['all missing', {}, false, 'en'],
  ['name is a File', { ...valid, name: file, locale: 'fi' }, false, 'fi'],
  ['email is a File', { ...valid, email: file }, false, 'en'],
  ['password is a File', { ...valid, password: file }, false, 'en'],
  ['empty strings are still strings', { name: '', email: '', password: '' }, true, 'en'],
];

for (const [name, entries, ok, locale] of table) {
  test(`parseRegistrationFormData: ${name}`, () => {
    const result = parseRegistrationFormData(makeFormData(entries));
    assert.equal(result.ok, ok);
    assert.equal(result.locale, locale);
    assert.ok((LOCALES as readonly string[]).includes(result.locale));
    if (result.ok) {
      assert.deepEqual(result.input, {
        name: entries.name,
        email: entries.email,
        password: entries.password,
      });
    }
  });
}
