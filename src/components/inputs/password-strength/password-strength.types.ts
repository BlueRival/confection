/** One rule that a password must meet. */
export interface PasswordRule {
  /** The rule as the user reads it, for example "At least 12 characters". */
  text: string;
  /** A regular expression that is found in a password that meets the rule, for example `.{12,}` or `[0-9]`. */
  pattern: string;
}
