// The module that registers every component of the library in one call. An application that imports single components keeps only what it imports;
// one that wants everything imports this module. What the module holds is decided here, without a file.

/** The export of the built library that registers one component: `defineCustomElement` and the name of its class. */
const DEFINE_EXPORT = /\bdefineCustomElement[A-Z]\w*/g;

/** The names of the registering functions that the type declarations of the built library export, each once, in order of name. */
export const defineNames = (declarations: string): string[] =>
  [...new Set(declarations.match(DEFINE_EXPORT) ?? [])].toSorted((a, b) => (a < b ? -1 : 1));

/** The name of the file of the module, without its ending. */
export const LOADER = 'confection';

/** The text of the module: one function that calls every registering function. */
export const loaderModule = (names: readonly string[]): string =>
  [`import { ${names.join(', ')} } from './index.js';`, 'export function loadConfection() {', ...names.map((name) => `  ${name}();`), '}', ''].join(
    '\n',
  );

/** The types of the module. */
export const LOADER_TYPES =
  '/** Registers every component of the library. A component that is registered already is left as it is. */\nexport declare function loadConfection(): void;\n';
