// Every text a component asks for by key is in the English table, and every text of the table is asked for, so a mistyped key or a text left behind
// is found here rather than on a page.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { english } from './english.ts';

const SOURCE = path.resolve(import.meta.dirname, '..', '..');
// A call that reads a text of the library, under any name it is imported as: textOf(where, 'key'), or a choice of keys such as
// textOf(where, count ? 'some' : 'none').
const ASKED = /\b(?:textOf|textIn)\([^,()]*(?:\([^()]*\))?, ([^,()]*'\w+'[^,()]*)/g;
// A quoted word that a value is compared with, such as direction === 'none', is not a key.
const KEY = /(?<![=!]==\s)'(\w+)'/g;

const sources = (): string[] =>
  fs.readdirSync(SOURCE, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !/\.(spec|test|samples)\.ts$/.test(file))
    .map((file) => fs.readFileSync(path.join(SOURCE, file), 'utf8'));

describe('the English texts', () => {
  const asked = new Set(sources().flatMap((text) => [...text.matchAll(ASKED)].flatMap((found) => [...(found[1] ?? '').matchAll(KEY)].map((key) => key[1] ?? ''))));

  it('have every key a component asks for', () => {
    expect([...asked].filter((key) => !(key in english))).toEqual([]);
  });

  it('are each asked for by a component', () => {
    expect(Object.keys(english).filter((key) => !asked.has(key))).toEqual([]);
  });
});
