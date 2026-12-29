import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { jsonValue } from '../pipeline/schemas.ts';
import { deliveredPackage, filesOfLibrary, isLibrary, libraryPackage, packageName } from './library-package.ts';

// The real package.json: what a library takes from it has to be there.
const confection = jsonValue(fs.readFileSync(path.resolve(import.meta.dirname, '..', '..', 'package.json'), 'utf8'), 'package.json');
const library = (change: Partial<Parameters<typeof libraryPackage>[0]> = {}) =>
  libraryPackage({ name: 'acme-ui', confection, previous: undefined, angular: true, ...change });

describe('the package.json of a library', () => {
  it('offers the files of Confection under the name of the user, and is private until the user changes that', () => {
    expect(library()).toMatchObject({ name: 'acme-ui', version: '0.0.0', private: true, exports: Reflect.get(Object(confection), 'exports') });
    expect(library()).not.toHaveProperty('dependencies');
  });

  it('asks for a framework only where the application uses it', () => {
    const { peerDependencies, peerDependenciesMeta } = library();
    expect(Object.keys(Object(peerDependencies)).toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual([
      '@angular/core',
      '@solidjs/web',
      'astro',
      'ember-source',
      'react',
      'rxjs',
      'solid-js',
      'vue',
    ]);
    expect(peerDependenciesMeta).toEqual(Object.fromEntries(Object.keys(Object(peerDependencies)).map((name) => [name, { optional: true }])));
  });

  it('has nothing of Angular when the library has no Angular wrappers', () => {
    const { exports, peerDependencies } = library({ angular: false });
    expect(Object.keys(Object(exports))).not.toContain('./angular');
    expect(Object.keys(Object(exports))).toContain('./react');
    expect(Object.keys(Object(peerDependencies)).toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual([
      '@solidjs/web',
      'astro',
      'ember-source',
      'react',
      'solid-js',
      'vue',
    ]);
  });

  it('keeps the version and the private setting that the user gave the last build', () => {
    expect(library({ previous: { ...library(), version: '2.1.0', private: false } })).toMatchObject({ version: '2.1.0', private: false });
  });

  it('marks the folder as one that a build may replace', () => {
    expect(isLibrary(library())).toBe(true);
    expect([isLibrary(undefined), isLibrary({ name: 'acme-ui' }), isLibrary(confection)]).toEqual([false, false, false]);
  });
});

describe('the package.json of a library, as the user gets it', () => {
  const FILES = ['fonts', 'html', 'styles.css'];
  const delivered = deliveredPackage(library(), FILES);

  it('offers each file from the folder of the library itself', () => {
    expect(delivered).toHaveProperty(['exports', './styles.css'], './styles.css');
    expect(delivered).toHaveProperty(['exports', './confection'], { types: './html/confection.d.ts', import: './html/confection.js' });
    expect(delivered).toMatchObject({ keywords: ['ember-addon'], 'ember-addon': { version: 2, type: 'addon', main: './ember/addon-main.cjs' } });
    expect(JSON.stringify(delivered)).not.toContain('dist/');
  });

  it('lists what the build wrote, for npm and for the next build', () => {
    expect(delivered).toMatchObject({ files: FILES });
    expect(filesOfLibrary(delivered)).toEqual(FILES);
  });

  it('knows the one folder that a library of version 0.3 and before has', () => {
    expect(filesOfLibrary({ name: 'ui', confection: { builtWith: '0.3.23' } })).toEqual(['dist']);
    expect(filesOfLibrary(undefined)).toEqual([]);
  });
});

describe('the name of a library', () => {
  it.each(['design-system', '@acme/ui', 'ui2'])('may be %s', (name) => {
    expect(packageName(name)).toBe(name);
  });

  it.each(['Design System', '../ui', '.ui', '@acme', '', 'confection'])('may not be "%s"', (name) => {
    expect(() => packageName(name)).toThrow('cannot be the name of the package');
  });
});
