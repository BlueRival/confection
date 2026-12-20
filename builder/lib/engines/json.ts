// Writes JSON the way JSON.stringify(value, null, 2) does, plus a final line break. It also writes a Map in
// insertion order, which a plain object cannot do for keys such as "050" that sit next to keys such as "100".

/** What the writer takes in a tree: JSON values, and a Map, which is written as an object. */
export type Writable = string | number | boolean | null | undefined | Container;
type Container = readonly Writable[] | ReadonlyMap<string, Writable> | { readonly [key: string]: Writable };

function scalar(value: string | number | boolean | null | undefined): string {
  const text = JSON.stringify(value);
  if (text === undefined) {
    throw new Error(`Cannot write a ${typeof value} as JSON`);
  }
  return text;
}

// One array, object or Map that is being written: its entries, the next one to write, and its indent.
interface Frame {
  readonly entries: readonly (readonly [string | undefined, Writable])[];
  readonly close: string;
  readonly indent: string;
  next: number;
}

// The entries of a container. An array's entries have no key.
function entriesOf(value: object): (readonly [string | undefined, Writable])[] {
  if (Array.isArray(value)) {
    return value.map((item: Writable) => [undefined, item] as const);
  }
  return value instanceof Map ? [...value] : Object.entries(value);
}

// Writes a scalar, an empty container, or the opening of a container, which then goes on the stack.
function open(value: Writable, indent: string, stack: Frame[]): string {
  if (value === null || typeof value !== 'object') {
    return scalar(value);
  }
  const [start, close] = Array.isArray(value) ? ['[', ']'] : ['{', '}'];
  const entries = entriesOf(value);
  if (entries.length === 0) {
    return start + close;
  }
  stack.push({ entries, close, indent, next: 0 });
  return `${start}\n`;
}

// Writes with an explicit stack, so that nesting is limited by memory, not by the call stack.
function write(value: Writable): string {
  const stack: Frame[] = [];
  const parts = [open(value, '', stack)];
  for (let frame = stack.at(-1); frame !== undefined; frame = stack.at(-1)) {
    const entry = frame.entries[frame.next];
    if (entry === undefined) {
      stack.pop();
      parts.push(`\n${frame.indent}${frame.close}`);
      continue;
    }
    const inner = `${frame.indent}  `;
    const [key, item] = entry;
    parts.push(frame.next === 0 ? '' : ',\n', inner, key === undefined ? '' : `${JSON.stringify(key)}: `);
    frame.next += 1;
    parts.push(open(item, inner, stack));
  }
  return parts.join('');
}

/** The text of an object as JSON.stringify(value, null, 2) writes it, plus a final line break. A Map is written as an object, in insertion order. */
export function toJson(value: Container): string {
  return `${write(value)}\n`;
}
