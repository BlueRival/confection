// What the source of the library offers to a custom component: its tags, and its classes with the stylesheets that hold them.
import fs from 'node:fs';
import path from 'node:path';
import { renamePrefix } from '../builders/prefix/rename.ts';
import { listFiles } from '../pipeline/sorted-files.ts';
import { SOURCE_PREFIX } from '../theme.ts';

/** The names of the library, in the prefix of a config. */
export interface SourceNames {
  readonly tags: ReadonlySet<string>;
  /** The stylesheets that hold each class, as paths under the folder of the source. */
  readonly sheets: ReadonlyMap<string, readonly string[]>;
}

const TAG = /^ {2}tag: '([a-z][a-z0-9-]*)'/gm;
const COMMENT = /\/\*[\s\S]*?\*\//g;
const HOST_SHEET = '.host.css';

const tagsIn = (file: string): string[] => [...fs.readFileSync(file, 'utf8').matchAll(TAG)].map(([, tag = '']) => tag);

function classesIn(file: string): string[] {
  const text = fs.readFileSync(file, 'utf8').replace(COMMENT, '');
  return [...new Set([...text.matchAll(/\.([a-z][A-Za-z0-9_-]*)/g)].map(([, name = '']) => name))].filter((name) =>
    name.startsWith(`${SOURCE_PREFIX}-`),
  );
}

/** Reads the names of the library from its source. */
export function readSourceNames(source: string, prefix: string): SourceNames {
  const inPrefix = (name: string): string => renamePrefix(name, SOURCE_PREFIX, prefix);
  const isSheet = (file: string): boolean => file.endsWith('.css') && !file.endsWith(HOST_SHEET) && !file.startsWith(path.join(source, 'generated'));
  const held = listFiles(source, isSheet).flatMap((file) =>
    classesIn(file).map((name) => ({ name: inPrefix(name), file: path.relative(source, file) })),
  );
  return {
    tags: new Set(
      listFiles(path.join(source, 'components'), (file) => file.endsWith('.tsx'))
        .flatMap(tagsIn)
        .map(inPrefix),
    ),
    sheets: new Map([...Map.groupBy(held, ({ name }) => name)].map(([name, all]) => [name, all.map(({ file }) => file)])),
  };
}

// The name of the element that a class belongs to: cf-stack for cf-stack--loose and for cf-stack__item.
const blockOf = (name: string): string => name.split(/__|--/)[0] ?? name;

/** The stylesheets that the classes need. A class can stand in the sheet of another element too; the sheet named after it is its own. */
export function sheetsOf(classes: readonly string[], { sheets }: SourceNames, prefix: string): readonly string[] {
  const needed = classes.flatMap((name) => {
    const files = sheets.get(name) ?? [];
    const own = files.filter((file) => path.basename(file, '.css') === blockOf(name).slice(prefix.length + 1));
    return own.length > 0 ? own : files.slice(0, 1);
  });
  return [...new Set(needed)].toSorted((one, other) => one.localeCompare(other, 'en'));
}
