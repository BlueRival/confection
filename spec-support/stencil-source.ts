// How a spec file gets the component it tests. A spec file imports the source file of a component, and gets the module that the compile of the spec
// files made for the tag of that file, which defines the tag. spec-support/global-setup.ts runs that compile before the spec files run.
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { deliverEvents } from '../builder/builders/register/event-delivery.ts';
import { SOURCE, SPEC_COMPILED, SPEC_END, SPEC_GENERATED } from './spec-root.ts';

// The tag that a component file gives its component.
const TAG = /@Component\(\{\s*tag:\s*'([a-z0-9-]+)'/;

function compiledOf(file: string): string {
  const tag = TAG.exec(fs.readFileSync(file, 'utf8'))?.[1];
  if (tag === undefined) {
    throw new Error(`${file} declares no component, so a spec file cannot import it as one`);
  }
  return path.join(SPEC_COMPILED, `${tag}.js`);
}

/** The Vite plugin that gives a spec file the compiled component in place of each component file it imports. */
export function stencilSource(): Plugin {
  return {
    name: 'stencil-source',
    enforce: 'pre',
    resolveId(source, importer) {
      if (importer === undefined || !importer.endsWith(SPEC_END) || !source.startsWith('.') || !source.endsWith('.tsx')) {
        return null;
      }
      const file = path.resolve(path.dirname(importer), source);
      return file.startsWith(SOURCE + path.sep) ? compiledOf(file) : null;
    },
  };
}

/** The part of Stencil that runs with the components, which Vitest must read through its plugins for `deliveredEvents`. */
export const RUNTIME = /@stencil\/core\/internal\/client\//;

/** The Vite plugin that sends the events of the components as the built library does. */
export function deliveredEvents(): Plugin {
  return {
    name: 'delivered-events',
    enforce: 'pre',
    transform: (text, id) => (RUNTIME.test(id) && id.includes('/index.js') ? { code: deliverEvents(text), map: null } : null),
  };
}

/** The Vite plugin that gives a module of the source the files that were generated for the spec files, in place of those of the last build. */
export function generatedSource(): Plugin {
  const generated = path.join(SOURCE, 'generated') + path.sep;
  return {
    name: 'generated-source',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (importer === undefined || !source.startsWith('.')) {
        return null;
      }
      const file = path.resolve(path.dirname(importer), source);
      return file.startsWith(generated) ? this.resolve(path.join(SPEC_GENERATED, file.slice(generated.length)), importer, { skipSelf: true }) : null;
    },
  };
}
