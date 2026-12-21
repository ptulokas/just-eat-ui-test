import type { ActionResult, RegistrationInput } from './types.ts';

/**
 * Seam for the account backend. This stub always succeeds; a real backend
 * call replaces it later. Once auth exists, session verification belongs here
 * (or in the calling Server Action) before the mutation runs.
 */
export async function registerAccount(input: RegistrationInput): Promise<ActionResult> {
  void input;
  return { success: true };
}
