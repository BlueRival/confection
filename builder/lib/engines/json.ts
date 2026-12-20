// Writes JSON the way JSON.stringify(value, null, 2) does, plus a final line break. It also writes a Map in
// insertion order, which a plain object cannot do for keys such as "050" that sit next to keys such as "100".

function scalar(value: unknown): string {
  const text = JSON.stringify(value);
  if (text === undefined) {
    throw new Error(`Cannot write a ${typeof value} as JSON`);
  }
  return text;
}

function write(value: unknown, indent: string): string {
  if (value === null || typeof value !== 'object') {
    return scalar(value);
  }
  const inner = `${indent}  `;
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return '[]';
    }
    return `[\n${value.map((v) => inner + write(v, inner)).join(',\n')}\n${indent}]`;
  }
  const entries: [string, unknown][] = value instanceof Map ? [...value] : Object.entries(value);
  if (entries.length === 0) {
    return '{}';
  }
  return `{\n${entries.map(([k, v]) => `${inner}${JSON.stringify(k)}: ${write(v, inner)}`).join(',\n')}\n${indent}}`;
}

/** The text of an object as JSON.stringify(value, null, 2) writes it, plus a final line break. A Map is written as an object, in insertion order. */
export function toJson(value: object): string {
  return `${write(value, '')}\n`;
}
