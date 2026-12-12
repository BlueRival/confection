// The names that only the inside of the library uses, replaced by codes, for a config that asks for an obfuscated library. Minifying shortens the names
// of variables and functions; the name of a member of a class stays as written, because a script cannot tell who reads it. The source can: a member
// that is private is read by its own class alone, as `this.name`. The compile of the renamed source checks the types, so a use that was missed fails
// the build. Decided here, without a file.
import { createHash } from 'node:crypto';

// A private member of an object, at the start of its line. A static member is read through the name of its class, so it is left as written, and a name
// that starts with an underscore has a rule of its own below.
const PRIVATE_MEMBER = /^(\s*(?:@\w+\([^)]*\)\s*)?private (?:(?:readonly|async|get|set|override) )*)(?!static\b|_)(\w+)/gm;
const OWN_MEMBER = /\b(this\??\.)(\w+)/g;
// A name that starts with an underscore is for the inside of the library alone, wherever it is written. The element of a class (`tab__label`) is none.
const INSIDE_NAME = /(?<![\w$-])_[A-Za-z]\w*/g;

const CODE_LENGTH = 8;
// The code comes from the name alone, so a name has the same code in every file.
const codeOf = (name: string): string => `_${createHash('sha256').update(name).digest('hex').slice(0, CODE_LENGTH)}`;

/** The text of a source file with a code in place of every name that only the inside of the library uses. */
export function hideNames(text: string): string {
  const own = new Set([...text.matchAll(PRIVATE_MEMBER)].map((found) => found[2]));
  return text
    .replace(INSIDE_NAME, codeOf)
    .replace(PRIVATE_MEMBER, (_whole, before: string, name: string) => before + codeOf(name))
    .replace(OWN_MEMBER, (whole, before: string, name: string) => (own.has(name) ? before + codeOf(name) : whole));
}
