import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describeToggle, togglePassword } from './password-field.ts';
import type { PasswordToggleState } from './password-field.ts';

// Feature: create-account-page, Property 3: Visibility toggle is an involution and consistent
const states: PasswordToggleState[] = [{ visible: false }, { visible: true }];

for (const state of states) {
  test(`togglePassword twice returns the original (visible=${state.visible})`, () => {
    assert.deepEqual(togglePassword(togglePassword(state)), state);
  });

  test(`togglePassword flips visibility (visible=${state.visible})`, () => {
    assert.equal(togglePassword(state).visible, !state.visible);
  });
}

test('describeToggle when visible', () => {
  assert.deepEqual(describeToggle({ visible: true }), {
    inputType: 'text',
    ariaPressed: true,
    labelKey: 'hidePassword',
  });
});

test('describeToggle when hidden', () => {
  assert.deepEqual(describeToggle({ visible: false }), {
    inputType: 'password',
    ariaPressed: false,
    labelKey: 'showPassword',
  });
});
