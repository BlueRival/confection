// The rules of a form as the page gives them: an object, or its JSON text. A mistake in them is told on the console, because a rule that is not known would
// otherwise let every answer pass.
import type { FieldRules, FormRules, Limit } from './form-rules.types';

const KNOWN: ReadonlySet<string> = new Set<keyof FieldRules>([
  'required',
  'show',
  'disabled',
  'minLength',
  'maxLength',
  'min',
  'max',
  'after',
  'before',
  'format',
  'pattern',
  'same',
  'check',
  'message',
]);

const canRead = (pattern: string): boolean => {
  try {
    return new RegExp(`^(?:${pattern})$`, 'u') instanceof RegExp;
  } catch {
    return false;
  }
};

/** The mistakes in the rules, each as one sentence. */
export const mistakesIn = (rules: FormRules): string[] =>
  Object.entries(rules).flatMap(([name, own]) => [
    ...Object.keys(own).flatMap((rule) => (KNOWN.has(rule) ? [] : [`"${name}" has the rule "${rule}", which does not exist.`])),
    ...(own.pattern === undefined || canRead(own.pattern) ? [] : [`"${name}" has a pattern that is no regular expression.`]),
  ]);

/** The rules of a form. A text that is no JSON gives none, with an error. */
export function readRules(given: FormRules | string | undefined): { rules: FormRules; mistakes: string[] } {
  if (typeof given !== 'string') {
    const rules = given ?? {};
    return { rules, mistakes: mistakesIn(rules) };
  }
  try {
    const rules: FormRules = given.trim() === '' ? {} : JSON.parse(given);
    return { rules, mistakes: mistakesIn(rules) };
  } catch {
    return { rules: {}, mistakes: ['the rules are not valid JSON.'] };
  }
}

const fieldIn = (limit: Limit | undefined): string[] => (typeof limit === 'object' ? [limit.field] : []);

/** The names of the other fields that the answer of a field is compared with. */
export const comparedWith = (rules: FieldRules): string[] => [
  ...[rules.min, rules.max, rules.after, rules.before].flatMap(fieldIn),
  ...(rules.same === undefined ? [] : [rules.same]),
];
