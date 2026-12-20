import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { previousLibrary, replaceLibrary } from './out-folder.ts';

const PACKAGE = { name: 'ui', confection: { builtWith: '1.0.0' } };
let base = '';
const at = (...parts: string[]): string => path.join(base, ...parts);
const write = (file: string, text: string): void => {
  fs.mkdirSync(path.dirname(at(file)), { recursive: true });
  fs.writeFileSync(at(file), text);
};
// A build that made one script with this name.
const writeBuild = (script: string): void => {
  write('work/package.json', JSON.stringify(PACKAGE));
  write('work/LICENSE', 'license');
  write(`work/dist/${script}`, script);
  write('work/src/source.ts', 'source');
};

beforeEach(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'out-folder-'));
});
afterEach(() => removeWhole(base));

describe('the folder of a library', () => {
  it('may be new or empty', () => {
    fs.mkdirSync(at('empty'));
    expect([previousLibrary(at('new')), previousLibrary(at('empty'))]).toEqual([undefined, undefined]);
  });

  it('may hold the library of the build before', () => {
    write('ui/package.json', JSON.stringify(PACKAGE));
    expect(previousLibrary(at('ui'))).toEqual(PACKAGE);
  });

  it.each([
    { what: 'another package', file: 'ui/package.json', text: '{ "name": "ui" }' },
    { what: 'a package.json that is not JSON', file: 'ui/package.json', text: '{' },
    { what: 'files of the user', file: 'ui/notes.txt', text: 'notes' },
  ])('may not hold $what', ({ file, text }) => {
    write(file, text);
    expect(() => previousLibrary(at('ui'))).toThrow('files in it that Confection did not write');
  });

  it('may not be a file', () => {
    write('ui', 'text');
    expect(() => previousLibrary(at('ui'))).toThrow('is a file');
  });

  it('gets what was built and nothing of the source, and loses what the build before wrote', () => {
    writeBuild('new.js');
    write('ui/dist/old.js', 'old');
    replaceLibrary(at('work'), at('ui'));
    expect(fs.readdirSync(at('ui')).toSorted()).toEqual(['LICENSE', 'dist', 'package.json']);
    expect(fs.readdirSync(at('ui', 'dist'))).toEqual(['new.js']);
  });

  it('keeps what the user added beside the library', () => {
    writeBuild('new.js');
    write('ui/NOTES.md', 'notes');
    replaceLibrary(at('work'), at('ui'));
    expect(fs.readFileSync(at('ui', 'NOTES.md'), 'utf8')).toBe('notes');
  });
});
