// The tokens that the stylesheets of an item read, and the CSS properties they are read for. Decided here, without a file.
import type { TokenUse } from '../../boundaries/token-description.ts';

// A comment, and a declaration: the name before a colon, and the value up to the end of the declaration. The text before a brace is a selector, not a value.
const COMMENT = /\/\*[\s\S]*?\*\//g;
const DECLARATION = /([\w-]+)\s*:\s*([^;{}]*)(?=[;}])/g;
const READ = /var\(\s*(--[\w-]+)/g;

/** One var() of a stylesheet: the custom property that it reads, and the property of the declaration that it stands in. */
interface Read {
  readonly name: string;
  readonly by: string;
}

const readsIn = (sheet: string): Read[] =>
  [...sheet.replace(COMMENT, '').matchAll(DECLARATION)].flatMap(([, by = '', value = '']) =>
    [...value.matchAll(READ)].map(([, name = '']) => ({ name, by })),
  );

// The CSS properties that a property is read for: itself, or for a custom property those that read it, through other custom properties too. Each custom property is gone through once, so a ring ends.
function cssPropertiesOf(start: string, reads: readonly Read[]): string[] {
  const seen = new Set([start]);
  // A set gives the members that are added to it while it is gone through.
  for (const property of seen) {
    if (property.startsWith('--')) {
      for (const { name, by } of reads) {
        if (name === property) {
          seen.add(by);
        }
      }
    }
  }
  return [...seen].filter((property) => !property.startsWith('--'));
}

const byCountThenName = (a: readonly [string, number], b: readonly [string, number]): number => b[1] - a[1] || (a[0] < b[0] ? -1 : 1);

const counted = (names: readonly string[]): [string, number][] =>
  [...Map.groupBy(names, (name) => name)].map(([name, all]): [string, number] => [name, all.length]).toSorted(byCountThenName);

/** The tokens that the stylesheets of one item read, the most used first. `tokens` gives the name of each token by its custom property. */
export function tokenUsesOf(sheets: readonly string[], tokens: ReadonlyMap<string, string>): TokenUse[] {
  const reads = sheets.flatMap(readsIn);
  const uses = reads.flatMap(({ name, by }) => {
    const token = tokens.get(name);
    return token === undefined ? [] : [{ token, properties: cssPropertiesOf(by, reads) }];
  });
  return counted(uses.map((use) => use.token)).map(([name, count]) => ({
    name,
    uses: count,
    properties: counted(uses.filter((use) => use.token === name).flatMap((use) => use.properties)).map(([property]) => property),
  }));
}
