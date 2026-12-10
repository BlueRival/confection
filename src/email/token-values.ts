// Puts the light value of each token in place of its reference. An email client does not read custom properties.

const REFERENCE = /var\(\s*(--bx-[a-z0-9-]+)\s*\)/gi;
const propertyName = (dotted: string): string => `--bx-${dotted.replace(/\./g, '-')}`;

/** The map from the name of a custom property to its value, from the token values by dotted name. */
export const tokenMap = (values: Readonly<Record<string, string>>): ReadonlyMap<string, string> =>
  new Map(Object.entries(values).map(([key, value]) => [propertyName(key), String(value)]));

// Rem values become px. Double quotes become single quotes so that a font stack fits inside a style attribute.
function emailValue(value: string): string {
  const rem = /^(-?[0-9]*\.?[0-9]+)rem$/.exec(value);
  if (rem) return `${Math.round(parseFloat(rem[1] ?? '0') * 16 * 100) / 100}px`;
  return value.replace(/"/g, "'");
}

function valueOf(name: string, map: ReadonlyMap<string, string>): string {
  const seen: string[] = [];
  let current = name;
  for (;;) {
    const value = map.get(current);
    if (value === undefined) throw new Error(`Unknown token: var(${current})`);
    const alias = /^\{([a-z0-9.-]+)\}$/i.exec(value);
    if (!alias) return emailValue(value);
    seen.push(current);
    current = propertyName(alias[1] ?? '');
    if (seen.includes(current)) throw new Error(`Token alias loop at ${current}`);
  }
}

/** The html with every token reference replaced by its value. It throws for a token that is not in the map. */
export const resolveTokens = (html: string, map: ReadonlyMap<string, string>): string => html.replace(REFERENCE, (_match, name: string) => valueOf(name, map));

/** The `var(` references that are left in the html. */
export const findUnresolved = (html: string): readonly string[] => html.match(/var\([^)]*\)?/g) ?? [];
