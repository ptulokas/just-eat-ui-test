export type RegistrationInput = { name: string; email: string; password: string };

export type FieldName = keyof RegistrationInput;

export type FieldErrorKey =
  | 'nameRequired'
  | 'nameTooLong'
  | 'emailRequired'
  | 'emailInvalid'
  | 'passwordRequired'
  | 'passwordTooShort'
  | 'passwordTooLong';

export type FieldErrors = Partial<Record<FieldName, FieldErrorKey>>;

export type FormErrorKey = 'invalidInput' | 'unknown';

export type ActionResult = { success: true } | { success: false; error: FormErrorKey };
