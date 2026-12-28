// What npm puts into the file that a user installs. It needs a whole build (npm run build:all), as the file holds what was built.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { SOURCE } from '../builder/command/work-folder.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const packSchema = z.array(z.object({ files: z.array(z.object({ path: z.string() })) })).length(1);
const packageSchema = z.object({
  bin: z.object({ confection: z.string() }),
  exports: z.record(z.string(), z.union([z.string(), z.record(z.string(), z.string())])),
  peerDependencies: z.record(z.string(), z.string()),
  peerDependenciesMeta: z.record(z.string(), z.object({ optional: z.boolean() })),
});

let packed: readonly string[] = [];
let manifest: z.infer<typeof packageSchema>;
const has = (file: string): boolean => packed.includes(file) || packed.some((name) => name.startsWith(`${file}/`));

beforeAll(() => {
  // npm lists the files and writes none. Its scripts would build the library again.
  const printed = execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
    maxBuffer: 64 * 1024 * 1024,
  });
  const listed = z.union([z.array(z.json()), z.record(z.string(), z.json())]).parse(JSON.parse(printed));
  packed = packSchema.parse(Array.isArray(listed) ? listed : Object.values(listed))[0]?.files.map((file) => file.path) ?? [];
  manifest = packageSchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')));
});

describe('the file that a user installs', () => {
  it('has everything that the package offers to import', () => {
    const targets = Object.values(manifest.exports).flatMap((target) => (typeof target === 'string' ? [target] : Object.values(target)));
    const missing = targets.map((target) => target.replace(/^\.\//, '').replace(/\/?\*.*$/, '')).filter((target) => !has(target));
    expect(missing).toEqual([]);
  });

  it('has the command, and what the command builds a library from', () => {
    expect(
      [
        manifest.bin.confection,
        ...SOURCE,
        'builder/compiled/stencil.config.js',
        'builder/compiled/angular-component-lib',
        'builder/compiled/runtimes/react/runtime.js',
        'builder/stock',
      ].filter((file) => !has(file)),
    ).toEqual([]);
  });

  it('has the licenses of the software and of the fonts in it', () => {
    expect(['LICENSE', 'NOTICE', 'dist/THIRD-PARTY-LICENSES.txt'].filter((file) => !has(file))).toEqual([]);
    const fonts = [...new Set(packed.filter((file) => /\.(?:woff2|ttf|otf)$/.test(file)).map((file) => path.dirname(file)))];
    expect(fonts.length).toBeGreaterThan(0);
    expect(
      fonts.filter((folder) => !packed.some((file) => /licen[sc]e|ofl/i.test(path.basename(file)) && folder.startsWith(path.dirname(file)))),
    ).toEqual([]);
  });

  it('has no test, no test page and nothing that only the work on Confection needs', () => {
    expect(
      packed.filter(
        (file) =>
          /\.(?:test|spec)\.tsx?$|^(?:framework-tests|library-tests|minify-tests|coverage)\/|^src\/generated\/|\/tsconfig\.json$/.test(file) &&
          file !== 'wrappers/angular/tsconfig.json',
      ),
    ).toEqual([]);
  });

  it('asks nobody to install a framework that the application does not use', () => {
    expect(Object.keys(manifest.peerDependencies).filter((name) => manifest.peerDependenciesMeta[name]?.optional !== true)).toEqual([]);
  });
});
