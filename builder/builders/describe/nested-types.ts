// The types that a declaration names, with their declarations. The Stencil build lists only the types that a setting names itself, so a list of entries
// comes without the type of an entry's own fields. The rest are in the types files of the built library. Decided here, without a file.
import { BuilderError } from '../../pipeline/builder-error.ts';

/** The exported types of the types files: by the place of the file among the sources without its ending, then by name. */
export type Declarations = ReadonlyMap<string, ReadonlyMap<string, string>>;

/** A type that a component names, with the id that the Stencil build gives it: the place of its file and its name. */
export interface NamedType {
  readonly name: string;
  readonly id: string;
  readonly declaration: string;
}

// TypeScript writes a types file with every declaration at the start of a line and its inside indented, so a declaration ends with its first line, or with the
// next line that is not indented.
const DECLARATION = /^export (?:declare )?(?:interface|type) (\w+)\b(?:.*;$|.*(?:\n[ \t].*)*\n\}.*$)/gm;

/** The exported types of one types file, by name. */
export const declarationsIn = (text: string): ReadonlyMap<string, string> =>
  new Map([...text.matchAll(DECLARATION)].map((found) => [found[1] ?? '', found[0]]));

const fileOf = (id: string): string => /(?:^|\/)src\/(.+?)\.tsx?::/.exec(id)?.[1] ?? '';

const namesIn = (declaration: string): string[] => declaration.replace(/\/\*[\s\S]*?\*\/|\/\/.*|'[^'\n]*'|"[^"\n]*"/g, '').match(/\b[A-Z]\w*/g) ?? [];

// The file that a name in a declaration comes from: the file of the declaration itself, or the one other file that has a type of that name.
function homeOf(name: string, from: string, files: Declarations): string | undefined {
  if (files.get(from)?.has(name)) {
    return from;
  }
  const homes = [...files].filter(([, types]) => types.has(name)).map(([file]) => file);
  if (homes.length > 1) {
    throw new BuilderError(`The type ${name} that ${from} names is in more than one file: ${homes.join(', ')}`);
  }
  return homes[0];
}

/** The types given and every type that they name, through every level, each once and in the order of their names. A type of the browser or of TypeScript is not one of them. */
export function typesNamedBy(types: readonly NamedType[], files: Declarations): { readonly name: string; readonly declaration: string }[] {
  const found = new Map(types.map((type) => [type.name, type.declaration]));
  const pending = types.map(({ id, declaration }) => ({ file: fileOf(id), declaration }));
  for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
    for (const name of namesIn(next.declaration)) {
      const file = found.has(name) ? undefined : homeOf(name, next.file, files);
      const declaration = file === undefined ? undefined : files.get(file)?.get(name);
      if (file === undefined || declaration === undefined) {
        continue;
      }
      found.set(name, declaration);
      pending.push({ file, declaration });
    }
  }
  return [...found].map(([name, declaration]) => ({ name, declaration })).toSorted((a, b) => (a.name < b.name ? -1 : 1));
}
