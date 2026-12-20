// Writes a value as a person writes it in JavaScript: names without quotes where they need none, texts in single quotes, and a short list or object on
// one line.
import type { SampleValue } from '../../spec-support/sample.ts';
import { LINE_LENGTH } from './markup.ts';

const PLAIN_NAME = /^[A-Za-z_$][\w$]*$/;
// A line of JSON that is laid out: how far in it is, the name before the value, the value, and the comma.
const JSON_LINE = /^( *)(?:("(?:[^"\\]|\\.)*"): )?(.*?)(,?)$/;

/** A text in single quotes. */
export const quoted = (text: string): string => `'${JSON.stringify(text).slice(1, -1).replaceAll('\\"', '"').replaceAll("'", "\\'")}'`;

const word = (json: string): string => (json.startsWith('"') ? quoted(String(JSON.parse(json))) : json);
function writeLine(line: string): string {
  const [, indent = '', name, value = '', comma = ''] = JSON_LINE.exec(line) ?? [];
  if (name === undefined) {
    return `${indent}${word(value)}${comma}`;
  }
  const bare = String(JSON.parse(name));
  return `${indent}${PLAIN_NAME.test(bare) ? bare : quoted(bare)}: ${word(value)}${comma}`;
}

// The lines of a group as one line, or null when they are too long for one. An object has a space inside its braces.
function joined(lines: readonly string[], used: number): string | null {
  const [first = '', ...rest] = lines;
  const last = rest.pop() ?? '';
  const space = first.endsWith('{') ? ' ' : '';
  const line = `${first}${space}${rest.map((one) => one.trim()).join(' ')}${space}${last.trim()}`;
  return line.length + used <= LINE_LENGTH ? line : null;
}

/** Writes a value. `used` is how much of its first line is taken, and `indent` goes before every other line. */
export function printValue(value: SampleValue, used = 0, indent = ''): string {
  const lines: string[] = [];
  // Where each open group starts in the lines. A group that closes becomes one line when it fits, which its own group can then take in.
  const groups: number[] = [];
  for (const line of JSON.stringify(value, null, 2).split('\n').map(writeLine)) {
    lines.push(line);
    if (/[[{]$/.test(line)) {
      groups.push(lines.length - 1);
    }
    if (!/^ *[\]}],?$/.test(line)) {
      continue;
    }
    const from = groups.pop() ?? 0;
    const line1 = joined(lines.slice(from), indent.length + (from === 0 ? used : 0));
    if (line1 !== null) {
      lines.splice(from, lines.length - from, line1);
    }
  }
  return lines.join(`\n${indent}`);
}
