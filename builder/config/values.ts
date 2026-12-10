// Small functions on plain values that the config modules share. The JavaScript modules of the builder import them from factory/lib/util.mjs.

/** True for a map of keys: not null and not a list. */
export const isMap = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);

/** The key path of a child as text: `identity.name`, `family.products.0.id`. */
export const joinPath = (parent: string, key: string | number): string => (parent === '' ? String(key) : `${parent}.${key}`);

/** What a value is, in the words a message uses. */
export function describe(value: unknown): string {
  if (value === null) return 'an empty value';
  if (value === undefined) return 'nothing';
  if (Array.isArray(value)) return 'a list';
  switch (typeof value) {
    case 'object':
      return 'a map';
    case 'string':
      return 'text';
    case 'number':
    case 'bigint':
      return 'a number';
    case 'boolean':
      return 'true or false';
    default:
      return 'a value of another kind';
  }
}

/** A value as a message shows it: text in quotes, a number or true or false as it is, anything else by its kind. */
export function show(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return describe(value);
}

const at = (numbers: readonly number[], index: number): number => numbers[index] ?? 0;

/** The number of single-character edits between two words, ignoring case. */
export function editDistance(a: string, b: string): number {
  const x = a.toLowerCase();
  const y = b.toLowerCase();
  let previous = Array.from({ length: y.length + 1 }, (_, index) => index);
  for (let i = 1; i <= x.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= y.length; j += 1) {
      const cost = x[i - 1] === y[j - 1] ? 0 : 1;
      current[j] = Math.min(at(previous, j) + 1, at(current, j - 1) + 1, at(previous, j - 1) + cost);
    }
    previous = current;
  }
  return at(previous, y.length);
}

/** The closest candidate, or null when none is close enough to be a likely typo. On a tie the candidate closest in length wins. */
export function nearest(word: string, candidates: readonly string[]): string | null {
  const limit = Math.max(2, Math.floor(word.length / 2));
  let best: string | null = null;
  let bestDistance = Infinity;
  let bestLengthGap = Infinity;
  for (const candidate of candidates) {
    const lengthGap = Math.abs(candidate.length - word.length);
    // Two words differ by at least the difference of their lengths: a candidate this far is never close enough, and is not compared.
    if (lengthGap > limit) continue;
    const distance = editDistance(word, candidate);
    if (distance < bestDistance || (distance === bestDistance && lengthGap < bestLengthGap)) {
      best = candidate;
      bestDistance = distance;
      bestLengthGap = lengthGap;
    }
  }
  return best !== null && bestDistance <= limit ? best : null;
}

// How deep the lists and maps of a config file may nest. The parsers of YAML and JSON read a level with a call, so a text that is deeper than the stack takes
// would end in a RangeError without a place in the file. A config nests a few levels, so this is far above any real file and far below the stack.
export const MAX_NESTING = 100;
