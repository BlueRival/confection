// The types of the library, read the way the strictest application reads them: with `skipLibCheck` off, so each types file of the library is checked
// too. With it on, a name that a types file uses and never defines is a silent `any` for the user. The same run compiles library-tests/misuse.ts, the
// wrong uses that the types must refuse.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const ANGULAR = path.join(ROOT, 'wrappers', 'angular', 'node_modules');
const ENTRIES = [
  '',
  '/confection',
  '/react',
  '/vue',
  '/angular',
  '/astro',
  '/astro/components',
  '/ember',
  '/solid',
  '/solid-1',
  '/email',
  '/tokens',
  '/hydrate',
];
const MISUSE = 'misuse.ts';
const MARK = /\/\/ does not compile: \S/u;

/** The number of each line that says it does not compile. The first line is 1. */
const markedLines = (text: string): readonly number[] => text.split('\n').flatMap((line, index) => (MARK.test(line) ? [index + 1] : []));

// The output of `tsc --pretty false` has one line for each error, as `<file>(<line>,<column>): error TS<code>: <message>`.
const ERROR = /^(?<file>[^(]+)\((?<line>\d+),\d+\): error /u;

/** The lines of the wrong uses that the compiler refused, each once, and every error elsewhere, whole. */
function readErrors(output: string): { readonly misuse: readonly number[]; readonly elsewhere: readonly string[] } {
  const misuse = new Set<number>();
  const elsewhere: string[] = [];
  for (const line of output.split('\n').filter((one) => / error TS\d+:/u.test(one))) {
    const at = ERROR.exec(line)?.groups;
    if (at?.['file']?.endsWith(MISUSE) === true) {
      misuse.add(Number(at['line']));
    } else {
      elsewhere.push(line);
    }
  }
  return { misuse: [...misuse].toSorted((a, b) => a - b), elsewhere };
}

// The few types of Ember and SolidJS that the library names, in the shape that they give them. Both are only in their trial applications.
const FRAMEWORKS = `declare module '@ember/component/template-only' {
  export interface TemplateOnlyComponent<Signature> { signature: Signature }
}
declare module 'solid-js' {
  export type Component<Settings> = (props: Settings) => object;
  export namespace JSX {
    interface HTMLAttributes<Tag> { id?: string; onClick?: (event: MouseEvent & { currentTarget: Tag }) => void }
  }
}
declare module '@solidjs/web' {
  export namespace JSX {
    interface HTMLAttributes<Tag> { id?: string; onClick?: (event: MouseEvent & { currentTarget: Tag }) => void }
  }
}
`;

let application = '';

beforeAll(() => {
  application = fs.mkdtempSync(path.join(os.tmpdir(), 'types-'));
  const compilerOptions = {
    noEmit: true,
    strict: true,
    skipLibCheck: false,
    target: 'es2022',
    lib: ['es2023', 'dom', 'dom.iterable'],
    module: 'esnext',
    moduleResolution: 'bundler',
    types: ['node'],
    typeRoots: [path.join(ROOT, 'node_modules', '@types')],
    paths: { '@angular/*': [path.join(ANGULAR, '@angular', '*')], rxjs: [path.join(ANGULAR, 'rxjs')] },
  };
  fs.writeFileSync(
    path.join(application, 'tsconfig.json'),
    JSON.stringify({ compilerOptions, files: ['application.ts', 'frameworks.d.ts', MISUSE] }),
  );
  fs.copyFileSync(path.join(import.meta.dirname, MISUSE), path.join(application, MISUSE));
  fs.writeFileSync(path.join(application, 'frameworks.d.ts'), FRAMEWORKS);
  fs.writeFileSync(path.join(application, 'application.ts'), ENTRIES.map((entry) => `import 'confection${entry}';\n`).join(''));
  fs.mkdirSync(path.join(application, 'node_modules'));
  fs.symlinkSync(ROOT, path.join(application, 'node_modules', 'confection'));
});

afterAll(() => removeWhole(application));

let errors: ReturnType<typeof readErrors>;

beforeAll(() => {
  const checked = spawnSync(path.join(ROOT, 'node_modules', '.bin', 'tsc'), ['-p', application, '--pretty', 'false'], { encoding: 'utf8' });
  errors = readErrors(checked.stdout);
});

it('has no error in the types of any entry', () => {
  expect(errors.elsewhere).toEqual([]);
});

it('refuses each wrong use of its types, and nothing else in that file', () => {
  expect(errors.misuse).toEqual(markedLines(fs.readFileSync(path.join(import.meta.dirname, MISUSE), 'utf8')));
});
