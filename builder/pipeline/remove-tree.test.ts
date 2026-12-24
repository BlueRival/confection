import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeInside, removeInsideAsync, removeWhole, removeWholeAsync } from './remove-tree.ts';

let base = '';
const at = (...parts: string[]): string => path.join(base, ...parts);
const make = (...parts: string[]): string => {
  fs.mkdirSync(at(...parts), { recursive: true });
  fs.writeFileSync(at(...parts, 'file.txt'), 'text');
  return at(...parts);
};

beforeEach(() => {
  base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'remove-tree-')));
});
afterEach(() => {
  fs.rmSync(base, { recursive: true, force: true });
});

describe('removeInside', () => {
  it('removes a folder inside the base, with what is in it', () => {
    removeInside(base, make('work', 'deep'));
    expect(fs.existsSync(at('work', 'deep'))).toBe(false);
    expect(fs.existsSync(at('work'))).toBe(true);
  });

  it('does nothing for a path that is not there', () => {
    expect(() => removeInside(base, at('missing'))).not.toThrow();
    expect(() => removeInside(at('no-base'), at('no-base', 'x'))).not.toThrow();
    expect(() => removeInside(base, at('missing', 'deeper'))).not.toThrow();
    expect(() => removeInside(at('no-base'), at('no-base', 'x'))).not.toThrow();
  });

  it.each([
    ['a path beside the base', () => removeInside(make('a'), make('a-other')), 'not inside the base folder'],
    ['the base itself', () => removeInside(make('a'), at('a')), 'not inside the base folder'],
    ['a path that climbs out', () => removeInside(make('a'), at('a', '..', 'b')), 'not inside the base folder'],
    [
      'a link that leaves the base',
      () => {
        make('a');
        make('out', 'x');
        fs.symlinkSync(at('out'), at('a', 'link'));
        removeInside(at('a'), at('a', 'link', 'x'));
      },
      'not inside the base folder',
    ],
    ['an empty path', () => removeInside(base, ''), 'the path to remove is empty'],
    ['an empty base', () => removeInside('', at('x')), 'is empty'],
    ['a base at the top of the disk', () => removeInside(path.sep, at('x')), 'levels below the root'],
    // The folder the link points at is one that is on no machine, and the call stops before it looks for anything in it.
    [
      'a base that is a link to the top of the disk',
      () => {
        fs.symlinkSync(path.sep, at('top'));
        removeInside(at('top'), at('top', 'no-such-folder'));
      },
      'which is not at least',
    ],
    ['a base that is a file', () => removeInside(path.join(make('a'), 'file.txt'), at('a', 'file.txt', 'x')), 'is not a folder'],
  ])('refuses %s', (_what, act, message) => {
    expect(act).toThrow(message);
    expect(fs.existsSync(base)).toBe(true);
  });

  it('removes a path without waiting too', async () => {
    await removeInsideAsync(base, make('work'));
    expect(fs.existsSync(at('work'))).toBe(false);
    await expect(removeInsideAsync(at('no-base'), at('no-base', 'x'))).resolves.toBeUndefined();
  });
});

describe('removeWhole', () => {
  it('removes a folder and what is in it', () => {
    make('whole', 'deep');
    removeWhole(at('whole'));
    expect(fs.existsSync(at('whole'))).toBe(false);
  });

  it('removes a folder without waiting too', async () => {
    make('whole', 'deep');
    await removeWholeAsync(at('whole'));
    expect(fs.existsSync(at('whole'))).toBe(false);
  });

  it('does nothing for a folder that is not there', async () => {
    expect(() => removeWhole(at('missing'))).not.toThrow();
    await expect(removeWholeAsync(at('missing'))).resolves.toBeUndefined();
  });

  it.each([
    ['an empty path', () => removeWhole(''), 'the folder to remove is empty'],
    [
      'a link to a folder',
      () => {
        make('real');
        fs.symlinkSync(at('real'), at('link'));
        removeWhole(at('link'));
      },
      'is not a folder',
    ],
    ['the top of the disk', () => removeWhole(path.sep), 'levels below the root'],
  ])('refuses %s', (_what, act, message) => {
    expect(act).toThrow(message);
  });
});
