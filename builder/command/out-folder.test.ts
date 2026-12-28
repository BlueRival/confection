import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { previousLibrary, replaceLibrary } from './out-folder.ts';

// As version 0.3 wrote it, which did not list its files.
const PACKAGE = { name: 'ui', confection: { builtWith: '0.3.23' } };
let base = '';
const at = (...parts: string[]): string => path.join(base, ...parts);
const write = (file: string, text: string): void => {
  fs.mkdirSync(path.dirname(at(file)), { recursive: true });
  fs.writeFileSync(at(file), text);
};
// A build that made one script with this name.
const writeBuild = (script: string): void => {
  const ember = { version: 2, type: 'addon', main: './dist/ember/addon-main.cjs' };
  const exports = { './styles.css': './dist/styles.css' };
  write('work/package.json', JSON.stringify({ name: 'ui', exports, 'ember-addon': ember, confection: { builtWith: '0.4.0' } }));
  write('work/LICENSE', 'license');
  write('work/NOTICE', 'notice');
  write(`work/dist/html/${script}`, script);
  write('work/dist/styles.css', 'styles');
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
    write('ui/package.json', JSON.stringify({ name: 'ui', confection: { builtWith: '0.4.0', files: ['html', 'react'] } }));
    write('ui/html/old.js', 'old');
    write('ui/react/old.js', 'old');
    replaceLibrary(at('work'), at('ui'));
    expect(fs.readdirSync(at('ui')).toSorted()).toEqual(['LICENSE', 'NOTICE', 'html', 'package.json', 'styles.css']);
    expect(fs.readdirSync(at('ui', 'html'))).toEqual(['new.js']);
    expect(previousLibrary(at('ui'))).toMatchObject({ name: 'ui', files: ['html', 'NOTICE', 'styles.css'] });
  });

  it('loses the folder dist of a library that version 0.3 wrote', () => {
    writeBuild('new.js');
    write('ui/package.json', JSON.stringify(PACKAGE));
    write('ui/dist/old.js', 'old');
    replaceLibrary(at('work'), at('ui'));
    expect(fs.existsSync(at('ui', 'dist'))).toBe(false);
  });

  it('keeps what the user added beside the library', () => {
    writeBuild('new.js');
    write('ui/package.json', JSON.stringify(PACKAGE));
    write('ui/NOTES.md', 'notes');
    replaceLibrary(at('work'), at('ui'));
    expect(fs.readFileSync(at('ui', 'NOTES.md'), 'utf8')).toBe('notes');
  });

  it('changes nothing when a file of the user has the name of a new one', () => {
    writeBuild('new.js');
    write('ui/package.json', JSON.stringify(PACKAGE));
    write('ui/dist/old.js', 'old');
    write('ui/html/mine.js', 'mine');
    expect(() => replaceLibrary(at('work'), at('ui'))).toThrow('did not write html');
    expect(fs.readFileSync(at('ui', 'html', 'mine.js'), 'utf8')).toBe('mine');
    expect(fs.existsSync(at('ui', 'dist', 'old.js'))).toBe(true);
  });

  it('can be built again after a build that was cut off between the old files and the new ones', () => {
    writeBuild('new.js');
    write('ui/package.json', JSON.stringify({ name: 'ui', confection: { builtWith: '0.4.0', files: ['dist', 'html', 'styles.css'] } }));
    write('ui/html/half.js', 'half');
    replaceLibrary(at('work'), at('ui'));
    expect(fs.readdirSync(at('ui', 'html'))).toEqual(['new.js']);
  });
});
