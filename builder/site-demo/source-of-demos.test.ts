// The number that says what a demo library was made from.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { shownFiles, sourceOf } from './source-of-demos.ts';

let root = '';
const write = (file: string, text: string): void => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), text);
};
const number = (): string => sourceOf(root, path.join(root, 'brand.json'));

beforeEach(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'source-of-demos-')));
  execFileSync('git', ['init', '--quiet'], { cwd: root });
  write('.gitignore', 'src/generated/\n');
  write('brand.json', '{}');
  write('src/button.tsx', 'button');
  write('builder/storybook/overview.ts', 'overview');
});
afterEach(() => removeWhole(root));

describe('what a demo library is made from', () => {
  it('is the library and its browser, without tests, without what a build writes and without the rest of the builder', () => {
    write('src/button.spec.ts', '');
    write('src/generated/tokens.ts', '');
    write('builder/config/colors.ts', '');
    expect(shownFiles(root)).toEqual(['builder/storybook/overview.ts', 'src/button.tsx']);
  });

  it('lists the files by name, whether git has them already or not', () => {
    write('src/a.tsx', '');
    write('src/m.tsx', '');
    execFileSync('git', ['add', '.'], { cwd: root });
    write('src/z.tsx', '');
    write('src/c.tsx', '');
    expect(shownFiles(root)).toEqual(['builder/storybook/overview.ts', 'src/a.tsx', 'src/button.tsx', 'src/c.tsx', 'src/m.tsx', 'src/z.tsx']);
  });

  it('has the same number while nothing changes', () => {
    expect(number()).toBe(number());
  });

  it.each([
    ['the text of a file', 'src/button.tsx', 'other'],
    ['a new file', 'src/card.tsx', ''],
    ['the brand file', 'brand.json', '{"name":"x"}'],
  ])('has another number after a change of %s', (_, file, text) => {
    const before = number();
    write(file, text);
    expect(number()).not.toBe(before);
  });

  it('has another number after a file is gone, also before git knows', () => {
    execFileSync('git', ['add', '.'], { cwd: root });
    const before = number();
    fs.rmSync(path.join(root, 'src', 'button.tsx'));
    expect(number()).not.toBe(before);
  });
});
