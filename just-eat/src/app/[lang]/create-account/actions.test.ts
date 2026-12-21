import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAccountAction } from './actions.ts';

function makeFormData(entries: Record<string, string | File>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(entries)) {
    formData.append(key, value);
  }
  return formData;
}

const valid = { name: 'Matti', email: 'matti@example.com', password: 'secret123', locale: 'en' };
const file = new File(['x'], 'x.txt');

// Feature: create-account-page, Property 6: Server Action returns a typed result and rejects invalid input
const table: Array<[string, Record<string, string | File>, boolean]> = [
  ['valid input', valid, true],
  ['valid input, locale fi', { ...valid, locale: 'fi' }, true],
  ['valid input, no locale', { name: valid.name, email: valid.email, password: valid.password }, true],
  ['name empty', { ...valid, name: '' }, false],
  ['name spaces only', { ...valid, name: '   ' }, false],
  ['name 101 characters', { ...valid, name: 'a'.repeat(101) }, false],
  ['email invalid', { ...valid, email: 'not-an-email' }, false],
  ['email empty', { ...valid, email: '' }, false],
  ['password empty', { ...valid, password: '' }, false],
  ['password 7', { ...valid, password: 'a'.repeat(7) }, false],
  ['password 8', { ...valid, password: 'a'.repeat(8) }, true],
  ['password 12', { ...valid, password: 'a'.repeat(12) }, true],
  ['password 13', { ...valid, password: 'a'.repeat(13) }, false],
  ['name missing', { email: valid.email, password: valid.password }, false],
  ['email missing', { name: valid.name, password: valid.password }, false],
  ['password missing', { name: valid.name, email: valid.email }, false],
  ['all missing', {}, false],
  ['name is a File', { ...valid, name: file }, false],
  ['email is a File', { ...valid, email: file }, false],
  ['password is a File', { ...valid, password: file }, false],
];

for (const [name, entries, shouldSucceed] of table) {
  test(`createAccountAction: ${name}`, async () => {
    const result = await createAccountAction(null, makeFormData(entries));

    assert.equal(typeof result, 'object');
    assert.equal(typeof result.success, 'boolean');
    assert.equal(result.success, shouldSucceed);

    if (result.success) {
      assert.deepEqual(result, { success: true });
    } else {
      // With the stub backend, invalid input always maps to invalidInput.
      assert.deepEqual(result, { success: false, error: 'invalidInput' });
    }
  });
}

test('createAccountAction ignores the previous result', async () => {
  const result = await createAccountAction(
    { success: false, error: 'unknown' },
    makeFormData(valid),
  );
  assert.deepEqual(result, { success: true });
});

test('createAccountAction never echoes the password', async () => {
  const result = await createAccountAction(null, makeFormData({ ...valid, password: 'x'.repeat(8) }));
  assert.ok(!JSON.stringify(result).includes('xxxxxxxx'));
});
