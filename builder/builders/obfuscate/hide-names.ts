// The names that only the inside of the library uses, replaced by codes, for a config that asks for an obfuscated library. Minifying shortens the names
// of variables and functions; the name of a member of a class stays as written, because a script cannot tell who reads it. The source can: a member
// that is private is read by its own class alone, as `this.name` or `const { name } = this`. The compile of the renamed source checks the types, so a use that was missed fails
// the build. Decided here, without a file.
import { createHash } from 'node:crypto';

// A private member of an object, at the start of its line. A static member is read through the name of its class, so it is left as written, and a name
// that starts with an underscore has a rule of its own below. The word `constructor` is no name: it is the same in every class.
const PRIVATE_MEMBER = /^(\s*(?:@\w+\([^)]*\)\s*)?private (?:(?:readonly|async|get|set|override) )*)(?!static\b|constructor\b|_)(\w+)/gm;
const OWN_MEMBER = /\b(this\??\.)(\w+)/g;
// The names between the braces of `const { name, other: alias } = this;`, and each name with its alias.
const TAKEN_FROM_THIS = /\{([^{}]*)\}(?= = this;)/g;
const TAKEN_NAME = /(^|,)(\s*)(\w+)(\s*:)?/g;
// A name that starts with an underscore is for the inside of the library alone, wherever it is written. The element of a class (`tab__label`) is none.
const INSIDE_NAME = /(?<![\w$-])_[A-Za-z]\w*/g;

const CODE_LENGTH = 8;
// The code comes from the name alone, so a name has the same code in every file.
const codeOf = (name: string): string => `_${createHash('sha256').update(name).digest('hex').slice(0, CODE_LENGTH)}`;

// The code takes the place of the member; the variable keeps its name.
const hideTaken = (names: string, own: ReadonlySet<string | undefined>): string =>
  names.replace(TAKEN_NAME, (whole, comma: string, space: string, name: string, alias: string | undefined) =>
    own.has(name) ? `${comma}${space}${codeOf(name)}${alias ?? `: ${name}`}` : whole,
  );

/** The text of a source file with a code in place of every name that only the inside of the library uses. */
export function hideNames(text: string): string {
  const own = new Set([...text.matchAll(PRIVATE_MEMBER)].map((found) => found[2]));
  return text
    .replace(INSIDE_NAME, codeOf)
    .replace(PRIVATE_MEMBER, (_whole, before: string, name: string) => before + codeOf(name))
    .replace(TAKEN_FROM_THIS, (_whole, names: string) => `{${hideTaken(names, own)}}`)
    .replace(OWN_MEMBER, (whole, before: string, name: string) => (own.has(name) ? before + codeOf(name) : whole));
}
