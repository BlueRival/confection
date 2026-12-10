import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { leavesOut, leftOutOf } from './left-out.ts';

const COMPONENTS = path.join(path.sep, 'source', 'components');
const BANNER = path.join(COMPONENTS, 'brand-identity', 'official-banner', 'official-banner.tsx');
const NEIGHBOR = path.join(COMPONENTS, 'brand-identity', 'official-banner-link', 'official-banner-link.tsx');

describe('a config with no official site', () => {
  const isLeftOut = leftOutOf({ officialSite: false }, COMPONENTS);

  it('leaves out the files of the official banner', () => {
    expect(isLeftOut(BANNER)).toBe(true);
  });

  it('keeps an item whose folder starts with the same name', () => {
    expect(isLeftOut(NEIGHBOR)).toBe(false);
  });

  it('says that it leaves an item out', () => {
    expect(leavesOut({ officialSite: false })).toBe(true);
  });
});

describe('a config with an official site', () => {
  it('keeps the official banner', () => {
    expect(leftOutOf({ officialSite: true }, COMPONENTS)(BANNER)).toBe(false);
    expect(leavesOut({ officialSite: true })).toBe(false);
  });
});
