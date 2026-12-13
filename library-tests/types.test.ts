// The types of the library, read the way the strictest application reads them: with `skipLibCheck` off, so each types file of the library is checked
// too. With it on, a name that a types file uses and never defines is a silent `any` for the user.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const ANGULAR = path.join(ROOT, 'wrappers', 'angular', 'node_modules');
const ENTRIES = ['', '/define-all', '/react', '/vue', '/angular', '/email', '/tokens', '/hydrate'];

let application = '';

beforeAll(() => {
  application = fs.mkdtempSync(path.join(os.tmpdir(), 'types-'));
  const compilerOptions = {
    noEmit: true, strict: true, skipLibCheck: false, target: 'es2022', lib: ['es2023', 'dom', 'dom.iterable'], module: 'esnext', moduleResolution: 'bundler',
    types: ['node'], typeRoots: [path.join(ROOT, 'node_modules', '@types')],
    paths: { '@angular/*': [path.join(ANGULAR, '@angular', '*')], rxjs: [path.join(ANGULAR, 'rxjs')] },
  };
  fs.writeFileSync(path.join(application, 'tsconfig.json'), JSON.stringify({ compilerOptions, files: ['application.ts'] }));
  fs.writeFileSync(path.join(application, 'application.ts'), ENTRIES.map((entry) => `import 'confection${entry}';\n`).join(''));
  fs.mkdirSync(path.join(application, 'node_modules'));
  fs.symlinkSync(ROOT, path.join(application, 'node_modules', 'confection'));
});

afterAll(() => removeWhole(application));

it('has no error in the types of any entry', () => {
  const checked = spawnSync(path.join(ROOT, 'node_modules', '.bin', 'tsc'), ['-p', application], { encoding: 'utf8' });
  expect(checked.stdout).toBe('');
  expect(checked.status).toBe(0);
});
