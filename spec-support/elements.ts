// The elements of the library, and where each has its files. An element is one whole part that a build delivers: a token group, a font family, the
// icons, a component, or a layout. Each is one file or one folder, with one spec file beside it or in it and one entry in `elements/`. This is the one place that
// says where they are; the test beside this file holds the source to it.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SPEC_END } from './spec-root.ts';

export type ElementKind = 'tokens' | 'font' | 'icons' | 'base' | 'component';

/** One element. Every path is from the root of the library. */
export interface LibraryElement {
  readonly kind: ElementKind;
  readonly name: string;
  /** The file or the folder that is the element. */
  readonly at: string;
  readonly spec: string;
  /** The entry of the element in `elements/`. */
  readonly entry: string;
}

export const ENTRIES = 'elements';
export const COMPONENTS = path.join('src', 'components');
const STOCK_TOKENS = path.join('builder', 'stock', 'tokens');
const ENGINES = path.join('builder', 'lib', 'engines');
const STOCK_FONTS = path.join('builder', 'stock', 'fonts');
const ICONS = path.join('src', 'shared', 'icon');
/** The folder among the groups that is one element itself: the stylesheet every page of a build starts from. */
export const BASE = path.join(COMPONENTS, 'base');
// A token group of the stock: one file, or the file of the light theme, from which the engines make the dark one.
const STOCK_GROUP = /^([a-z-]+)(\.light)?\.tokens\.json$/;
// A token group that the engines make: the module that makes it.
const ENGINE_GROUP = /^([a-z-]+)\.tokens\.ts$/;

const foldersIn = (folder: string): string[] =>
  fs
    .readdirSync(path.join(ROOT, folder), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .toSorted();

const filesIn = (folder: string): string[] =>
  fs
    .readdirSync(path.join(ROOT, folder), { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .toSorted();

function tokenGroupsIn(folder: string, pattern: RegExp): LibraryElement[] {
  return filesIn(folder).flatMap((file) => {
    const name = pattern.exec(file)?.[1];
    if (name === undefined) {
      return [];
    }
    return [
      {
        kind: 'tokens' as const,
        name,
        at: path.join(folder, file),
        spec: path.join(folder, `${name}.tokens${SPEC_END}`),
        entry: path.join(ENTRIES, 'tokens', `${name}.md`),
      },
    ];
  });
}

const tokenGroups = (): LibraryElement[] => [
  ...foldersIn(STOCK_TOKENS).flatMap((tier) => tokenGroupsIn(path.join(STOCK_TOKENS, tier), STOCK_GROUP)),
  ...tokenGroupsIn(ENGINES, ENGINE_GROUP),
];

const fonts = (): LibraryElement[] =>
  foldersIn(STOCK_FONTS).map((name) => ({
    kind: 'font',
    name,
    at: path.join(STOCK_FONTS, name),
    spec: path.join(STOCK_FONTS, name, `${name}${SPEC_END}`),
    entry: path.join(ENTRIES, 'fonts', `${name}.md`),
  }));

const icons = (): LibraryElement[] => [
  { kind: 'icons', name: 'icon', at: ICONS, spec: path.join(ICONS, `icon${SPEC_END}`), entry: path.join(ENTRIES, 'icons', 'icon.md') },
];

const base = (): LibraryElement[] => [
  { kind: 'base', name: 'base', at: BASE, spec: path.join(BASE, `base${SPEC_END}`), entry: path.join(ENTRIES, 'base', 'base.md') },
];

const components = (): LibraryElement[] =>
  foldersIn(COMPONENTS)
    .filter((group) => path.join(COMPONENTS, group) !== BASE)
    .flatMap((group) =>
      foldersIn(path.join(COMPONENTS, group)).map((name) => {
        const at = path.join(COMPONENTS, group, name);
        return {
          kind: 'component' as const,
          name,
          at,
          spec: path.join(at, `${name}${SPEC_END}`),
          entry: path.join(ENTRIES, 'components', group, `${name}.md`),
        };
      }),
    );

/** Every element of the library: the token groups, the font families, the icons, the base stylesheet, then the components and layouts by group and name. */
export const libraryElements = (): LibraryElement[] => [...tokenGroups(), ...fonts(), ...icons(), ...base(), ...components()];
