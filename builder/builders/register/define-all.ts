// The module that registers every component of the library in one call. An application that imports single components keeps only what it imports;
// one that wants everything imports this module. What the module holds is decided here, without a file.

/** The export of the built library that registers one component: `defineCustomElement` and the name of its class. */
const DEFINE_EXPORT = /\bdefineCustomElement[A-Z]\w*/g;

/** The names of the registering functions that the type declarations of the built library export, each once, in order of name. */
export const defineNames = (declarations: string): string[] => [...new Set(declarations.match(DEFINE_EXPORT) ?? [])].sort();

/**
 * The text of define-all.js: one function that calls every registering function. An element that is on the page before that may carry values that a
 * script of the application set. When it becomes a component the defaults of the component replace them, so they are kept aside and set again.
 */
export const defineAllModule = (names: readonly string[]): string =>
  [
    `import { ${names.join(', ')} } from './index.js';`,
    'export function defineAll() {',
    "  const early = [...document.querySelectorAll(':not(:defined)')].map((element) => [element, { ...element }]);",
    ...names.map((name) => `  ${name}();`),
    '  for (const [element, values] of early) Object.assign(element, values);',
    '}',
    '',
  ].join('\n');

/** The text of define-all.d.ts. */
export const DEFINE_ALL_TYPES = '/** Registers every component of the library. A component that is registered already is left as it is. */\nexport declare function defineAll(): void;\n';
