import { PASSWORD_MAX } from './validation.ts';

/** Returns e.g. `3/12`. The numerator is capped at the maximum length. */
export function formatCounter(value: string): string {
  const length = Math.min([...value].length, PASSWORD_MAX);
  return `${length}/${PASSWORD_MAX}`;
}

export type PasswordToggleState = { visible: boolean };

export function togglePassword(state: PasswordToggleState): PasswordToggleState {
  return { visible: !state.visible };
}

export function describeToggle(state: PasswordToggleState): {
  inputType: 'password' | 'text';
  ariaPressed: boolean;
  labelKey: 'showPassword' | 'hidePassword';
} {
  return state.visible
    ? { inputType: 'text', ariaPressed: true, labelKey: 'hidePassword' }
    : { inputType: 'password', ariaPressed: false, labelKey: 'showPassword' };
}
