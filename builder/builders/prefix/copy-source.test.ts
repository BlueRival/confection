import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { copySource } from './copy-source.ts';

let base = '';
const write = (relative: string, text: string): void => {
  const file = path.join(base, 'from', relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
const read = (relative: string): string => fs.readFileSync(path.join(base, 'to', relative), 'utf8');

beforeEach(() => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'copy-source-'));
});
afterEach(() => {
  fs.rmSync(base, { recursive: true });
});

describe('copySource', () => {
  it('renames scripts and stylesheets, moves renamed paths, and leaves the rest', () => {
    write('components/a/a.tsx', 'old tag');
    write('components/a/a.css', 'old class');
    write('components/a/a.html', 'old text');
    write('generated/values.ts', 'old value');
    write('components/gone/gone.tsx', 'old gone');
    const from = path.join(base, 'from');
    copySource(from, path.join(base, 'to'), {
      rename: (text) => text.replace('old', 'new'),
      renamePath: (relative) => relative.replace(/\ba\b/g, 'b'),
      asIs: path.join(from, 'generated'),
      isLeftOut: (file) => file.includes(`${path.sep}gone${path.sep}`),
    });
    expect(read('components/b/b.tsx')).toBe('new tag');
    expect(read('components/b/b.css')).toBe('new class');
    expect(read('components/b/b.html')).toBe('old text');
    expect(read('generated/values.ts')).toBe('old value');
    expect(fs.existsSync(path.join(base, 'to', 'components', 'gone'))).toBe(false);
  });
});
