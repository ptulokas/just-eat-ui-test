'use server';

import { parseRegistrationFormData } from '../../../features/create-account/parse-form-data.ts';
import { registerAccount } from '../../../features/create-account/register-account.ts';
import type { ActionResult } from '../../../features/create-account/types.ts';
import { validateRegistration } from '../../../features/create-account/validation.ts';

export async function createAccountAction(
  prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  void prev;

  const parsed = parseRegistrationFormData(formData);
  if (!parsed.ok) {
    return { success: false, error: 'invalidInput' };
  }

  if (Object.keys(validateRegistration(parsed.input)).length > 0) {
    return { success: false, error: 'invalidInput' };
  }

  try {
    return await registerAccount(parsed.input);
  } catch {
    return { success: false, error: 'unknown' };
  }
}
