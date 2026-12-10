// The kinds of value a config key holds: text, a flag, a hex color, a reference, a choice, a host name, and the other forms the builder needs. Each is a zod
// schema with the wording of its problems, so a key that holds one says only which kind it is. A kind that has a rule on the text checks the rules in order
// and reports the first that fails, so a value has one problem and not several.
import path from 'node:path';
import { z } from 'zod';
import { marks, patternMark } from './marks.ts';
import { describe, nearest, show } from './values.ts';

const wrongKind = (expected: string) => (issue: { readonly input?: unknown }): string => `expected ${expected}, got ${describe(issue.input)}`;

/** Text. A number or true or false that a person meant as text must be quoted, and the message says so. */
export const text = () => z.string({ error: (issue) => `${wrongKind('text')(issue)}. Quote the value if it is meant as text.` });

/** true or false. */
export const flag = () => z.boolean({ error: wrongKind('true or false') });

/** A rule of a form: what the text must pass, and what is said when it does not. */
const ruleSchema = z.tuple([z.function({ input: [z.string()], output: z.boolean() }), z.function({ input: [z.string()], output: z.string() })]);
type Rule = z.infer<typeof ruleSchema>;

function form(rules: readonly Rule[]) {
  return text().check((context) => {
    const failed = rules.find(([passes]) => !passes(context.value));
    if (failed) context.issues.push({ code: 'custom', input: context.value, message: failed[1](context.value) });
  });
}

/** Text that matches a pattern. The hint says what is valid. */
export function pattern(regex: RegExp, hint: string) {
  const schema = form([[(value) => regex.test(value), (value) => `"${value}" is not valid: use ${hint}`]]);
  marks.add(schema, patternMark(regex));
  return schema;
}

const HEX = /^#[0-9A-Fa-f]{6}$/;
const hexMessage = (issue: { readonly input?: unknown }): string => {
  const value = issue.input;
  // An unquoted # starts a comment in YAML, so a color written without quotes arrives as an empty value.
  const hint = value === null ? ' An unquoted # starts a comment, so write the value in quotes.' : '';
  return `expected a hex color such as "#2E6FD8", got ${typeof value === 'string' ? `"${value}"` : describe(value)}.${hint}`;
};
/** A color as 6 hex digits with a #. The token engines read only that form. */
export function hex() {
  const schema = z.string({ error: hexMessage }).regex(HEX, { error: hexMessage });
  marks.add(schema, patternMark(HEX));
  return schema;
}

const IS_ADDRESS = /^https?:\/\//i;

/** A path or an address that the build reads. Which keys hold one is read from here (references.ts). */
export function reference() {
  const schema = form([[(value) => value !== '', () => 'a reference must not be empty']]);
  marks.add(schema, { reference: true });
  return schema;
}

/** One of the values, written as the value or as its text (a person may write `corners: 8` or `corners: "8"`). The value is kept as it was written. */
export function choice<const Values extends readonly [string | number, ...(string | number)[]]>(values: Values) {
  const accepts = (input: unknown): boolean => (typeof input === 'string' || typeof input === 'number') && values.some((allowed) => String(allowed) === String(input));
  const message = (issue: { readonly input?: unknown }): string => {
    const close = typeof issue.input === 'string' ? nearest(issue.input, values.map(String)) : null;
    return `must be one of ${values.join(', ')}; got ${show(issue.input)}${close ? `. Did you mean "${close}"?` : ''}`;
  };
  const schema = z.custom<Values[number] | `${Values[number]}`>(accepts, { error: message });
  marks.add(schema, { choices: values });
  return schema;
}

/** The id of a system or of a product: it is used as the name of a directory. */
export const identifier = () => pattern(/^[A-Za-z0-9][A-Za-z0-9_-]*$/, 'letters, digits, "-" and "_", starting with a letter or digit');

/** One word: letters and digits, with no space. */
export const lettersAndDigits = () => pattern(/^[A-Za-z0-9]+$/, 'letters and digits');

const SITE_NAME = /^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?)*$/;
/** A site, mail domain, or service domain: host names separated by dots, with no scheme, port, or path. */
export const siteName = () => pattern(SITE_NAME, 'a host name such as example.com');

/** An email address: something, an at sign, and something. */
export const emailAddress = () => pattern(/^[^\s@]+@[^\s@]+$/, 'an email address such as name@example.com');

/** An http or https address that the build only reads the parts of. The pattern says how much of the address must be there. */
export const webAddress = (regex: RegExp, hint: string) => form([[(value) => regex.test(value) && URL.canParse(value), (value) => `"${value}" is not valid: use ${hint}`]]);

const SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*:\/\//;
const hasCredentials = (value: string): boolean => {
  const url = URL.canParse(value) ? new URL(value) : undefined;
  return url !== undefined && (url.username !== '' || url.password !== '');
};
// The messages of the output do not show the value: an address may hold a secret.
const OUTPUT_FORMS = 'a directory path, or an absolute http or https address';
/** Where the result goes: a directory (an absolute path, or one relative to the config file), a file address, or an absolute http or https address. */
export const outputTarget = () =>
  form([
    [(value) => value.trim() !== '' && !value.includes('\0'), () => `must be ${OUTPUT_FORMS}`],
    [(value) => !SCHEME.test(value) || /^(https?|file):\/\//i.test(value), () => `has an address scheme that is not supported: use ${OUTPUT_FORMS}`],
    [(value) => !IS_ADDRESS.test(value) || URL.canParse(value), () => `is not a valid address: use ${OUTPUT_FORMS}`],
    [(value) => !hasCredentials(value), () => 'the address has a user name or password in it, which is not supported'],
  ]);

/** A folder of this machine, an absolute path or one relative to the config file. An address of any scheme is refused. The messages do not show the value. */
export const folderPath = () =>
  form([
    [(value) => value.trim() !== '' && !value.includes('\0'), () => 'must be a folder path'],
    [(value) => !SCHEME.test(value), () => 'the value is an address, and a folder path is needed'],
  ]);

/** A path in the output: relative, and not leaving the output. */
export const outputPath = () =>
  form([
    [
      (value) => {
        const normalized = path.posix.normalize(value);
        return !path.posix.isAbsolute(value) && value.split('/').some((part) => part !== '' && part !== '.') && normalized !== '..' && !normalized.startsWith('../');
      },
      (value) => `"${value}" is not a path inside the output: write a relative path that does not leave it`,
    ],
  ]);
