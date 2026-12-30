// Writes the custom components into the source that a build works on, each as an item in a group of its own, so every later step of the build takes them like
// the items of the library.
import path from 'node:path';
import { writeAll } from '../make-theme.ts';
import { componentSource } from './component-source.ts';
import { samplesOf } from './definition.ts';
import type { Handlers, ReadComponent } from './read-components.ts';

/** The group of the custom components, which is a folder beside the groups of the library. */
export const CUSTOM_GROUP = 'custom-components';

// From the folder of a component to the folder of the source.
const TO_SOURCE = '../../..';
const SHADOW_BASE = 'shared/shadow-base.css';

function filesOf({ id, definition, pieces, sheets, handlers, styles, guidance }: ReadComponent, prefix: string): Map<string, string> {
  // A stylesheet of this name belongs to the component alone, so its classes are no classes of a page.
  const own = `${id}.host.css`;
  const source = componentSource({
    id,
    prefix,
    definition,
    pieces,
    sheets: [...new Set([SHADOW_BASE, ...sheets])].map((sheet) => `${TO_SOURCE}/${sheet}`).concat(styles === undefined ? [] : [own]),
    hasHandlers: handlers !== undefined,
  });
  return new Map([
    [`${id}.tsx`, source],
    [`${id}.samples.ts`, `export const samples = ${JSON.stringify(samplesOf(`${prefix}-${id}`, definition), null, 2)};\n`],
    ...(handlers === undefined ? [] : handlerFiles(id, handlers)),
    ...(styles === undefined ? [] : [[own, styles] as const]),
    ...(guidance === undefined ? [] : [[`${id}.guidance.md`, guidance] as const]),
  ]);
}

// The script of the handlers, and what it exports, for the type check of the component that imports it.
const handlerFiles = (id: string, { script, names }: Handlers): readonly (readonly [string, string])[] => [
  [`${id}.handlers.js`, script],
  [
    `${id}.handlers.d.ts`,
    [
      `import type { Handling } from '${TO_SOURCE}/shared/custom-component';`,
      ...names.map((name) => `export function ${name}(given: Handling): void;`),
      '',
    ].join('\n'),
  ],
];

/** Writes the components under the folder of a build. */
export function writeComponents(work: string, components: readonly ReadComponent[], prefix: string): void {
  for (const component of components) {
    writeAll(path.join(work, 'src', 'components', CUSTOM_GROUP, component.id), filesOf(component, prefix));
  }
}
