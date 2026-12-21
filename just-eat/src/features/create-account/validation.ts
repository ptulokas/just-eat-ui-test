import type { FieldErrors, RegistrationInput } from './types.ts';

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 12;
export const NAME_MAX = 100;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Length in Unicode code points, so it matches the password counter. */
function codePointLength(value: string): number {
  return [...value].length;
}

/** Returns `{}` when the input is valid. */
export function validateRegistration(input: RegistrationInput): FieldErrors {
  const errors: FieldErrors = {};

  const name = input.name.trim();
  if (name.length === 0) {
    errors.name = 'nameRequired';
  } else if (name.length > NAME_MAX) {
    errors.name = 'nameTooLong';
  }

  const email = input.email.trim();
  if (email.length === 0) {
    errors.email = 'emailRequired';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'emailInvalid';
  }

  const passwordLength = codePointLength(input.password);
  if (passwordLength === 0) {
    errors.password = 'passwordRequired';
  } else if (passwordLength < PASSWORD_MIN) {
    errors.password = 'passwordTooShort';
  } else if (passwordLength > PASSWORD_MAX) {
    errors.password = 'passwordTooLong';
  }

  return errors;
}
