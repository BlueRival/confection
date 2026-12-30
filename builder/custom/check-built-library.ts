// The edge of the check after the compile: it reads what the Stencil build says of every component, and stops with what the custom components get wrong.
import fs from 'node:fs';
import path from 'node:path';
import { stencilDocsSchema } from '../boundaries/stencil-docs.ts';
import { BuilderError } from '../pipeline/builder-error.ts';
import { builtProblems } from './check-built.ts';
import { lineOf } from './problem.ts';
import type { ReadComponent } from './read-components.ts';

/** Checks the components against the library that was compiled under `work`. */
export function checkBuilt(
  work: string,
  components: readonly ReadComponent[],
  { prefix, application }: { readonly prefix: string; readonly application: string },
): void {
  if (components.length === 0) {
    return;
  }
  const docs = stencilDocsSchema.parse(JSON.parse(fs.readFileSync(path.join(work, 'dist', 'docs.json'), 'utf8')));
  const tokens = fs.readFileSync(path.join(work, 'src', 'generated', 'tokens.css'), 'utf8');
  const folders = new Map(components.map(({ id, folder }) => [id, folder]));
  const problems = builtProblems(components, { prefix, built: docs.components, tokens }).map(({ id, file, ...rest }) =>
    lineOf({ ...rest, file: path.relative(application, path.join(folders.get(id) ?? '', file)) }),
  );
  if (problems.length > 0) {
    throw new BuilderError(['The custom components are not valid:', ...problems.map((line) => `  ${line}`)].join('\n'));
  }
}
