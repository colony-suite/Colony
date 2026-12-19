export const PASSWORD_RULES = [
  '8+ characters',
  'A lowercase letter',
  'An uppercase letter',
  'A number',
  'A special symbol',
] as const;

/** One boolean per entry of PASSWORD_RULES. */
export function passwordChecks(v: string): boolean[] {
  return [v.length >= 8, /[a-z]/.test(v), /[A-Z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)];
}
