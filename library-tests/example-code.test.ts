// The code that the documentation shows for each sample, read by the compiler of each framework. It also proves that each sample gives its components
// only values of the types that the library declares, because Angular checks every value.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { transform } from 'esbuild';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { compileScript, compileTemplate, parse } from 'vue/compiler-sfc';
import { DESCRIPTION_FILE, libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';
import { exampleCode } from '../builder/docs-site/example-code.ts';
import type { CodeFile, ExampleCode } from '../builder/docs-site/example-code.ts';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ANGULAR = path.join(ROOT, 'wrappers', 'angular', 'node_modules');

let examples: readonly { readonly name: string; readonly code: ExampleCode }[] = [];
let work = '';

beforeAll(() => {
  const { items } = libraryDescriptionSchema.parse(JSON.parse(fs.readFileSync(path.join(DIST, DESCRIPTION_FILE), 'utf8')));
  const components = new Map(items.flatMap((item) => item.components.map((component) => [component.tag, component])));
  examples = items.flatMap((item) =>
    item.samples.map((sample, index) => ({ name: `${item.id}-${index + 1}`, code: exampleCode(sample, components) })),
  );
  work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'examples-')));
});
afterAll(() => removeWhole(work));

const only = (files: readonly CodeFile[]): string => files[0]?.code ?? '';

function vueErrors(code: string): string[] {
  const { descriptor, errors } = parse(code);
  const bindings = descriptor.scriptSetup === null ? {} : (compileScript(descriptor, { id: 'example' }).bindings ?? {});
  const compilerOptions = { bindingMetadata: bindings };
  const template = compileTemplate({ source: descriptor.template?.content ?? '', filename: 'Example.vue', id: 'example', compilerOptions });
  // The compiler reads a name that the script does not declare from `_ctx`.
  return [...errors, ...template.errors, ...template.code.matchAll(/_ctx\.\w+/g)].map(String);
}

it('is code that React takes', async () => {
  await Promise.all(
    examples.map(async ({ name, code }) => {
      await transform(only(code.React), { loader: 'jsx', jsx: 'automatic', sourcefile: `${name}.jsx` });
    }),
  );
});

it('is code that Vue takes, with every name declared', () => {
  expect(examples.flatMap(({ name, code }) => vueErrors(only(code.Vue)).map((error) => `${name}: ${error}`))).toEqual([]);
});

it('is code that Angular takes, with every value of the type of its setting', () => {
  for (const { name, code } of examples) {
    fs.mkdirSync(path.join(work, name));
    for (const file of code.Angular) {
      fs.writeFileSync(path.join(work, name, file.name), file.code);
    }
  }
  const compilerOptions = {
    noEmit: true,
    strict: true,
    skipLibCheck: true,
    target: 'es2022',
    lib: ['es2022', 'dom'],
    module: 'es2022',
    moduleResolution: 'bundler',
    experimentalDecorators: true,
    types: [],
    paths: {
      '@angular/*': [path.join(ANGULAR, '@angular', '*')],
      rxjs: [path.join(ANGULAR, 'rxjs')],
      'design-system/angular': [path.join(DIST, 'angular', 'components.d.ts')],
    },
  };
  fs.writeFileSync(path.join(work, 'tsconfig.json'), JSON.stringify({ compilerOptions, angularCompilerOptions: { strictTemplates: true } }));
  const checked = spawnSync(path.join(ANGULAR, '.bin', 'ngc'), ['-p', work], { encoding: 'utf8' });
  expect(`${checked.stdout}${checked.stderr}`).toBe('');
  expect(checked.status).toBe(0);
});
