// Every text a component asks for by key is in the English table, and every text of the table is asked for, so a mistyped key or a text left behind
// is found here rather than on a page.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { english } from './english.ts';

const SOURCE = path.resolve(import.meta.dirname, '..', '..');
// A call that reads a text of the library, under any name it is imported as: textOf(where, 'key'), or a choice of keys such as
// textOf(where, count ? 'some' : 'none').
const ASKED = /\b(?:textOf|textIn|textAround)\([^,()]*(?:\([^()]*\))?, ([^,()]*'\w+'[^,()]*)/g;
// A quoted word that a value is compared with, such as direction === 'none', is not a key.
const KEY = /(?<![=!]==\s)'(\w+)'/g;

// A text written straight into the markup, where no language can reach it: an attribute a person or a screen reader reads, the words beside a
// tag, or a quoted sentence or choice of words inside braces of the markup.
const WRITTEN = new RegExp([
  /\b(?:aria-label|aria-description|aria-roledescription|label|heading|title|placeholder|alt)="([A-Za-z][^"{]*)"/.source,
  /(?<!=)>\s*([A-Za-z][A-Za-z ,.!?']*[A-Za-z.!?])\s*</.source,
  /\{'([A-Za-z][^']*)'\}/.source,
  /\? '([A-Z][a-z][^']*)' : '([A-Z][a-z][^']*)'\}/.source,
].join('|'), 'g');
// Comments are not written on a page.
const COMMENT = /\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm;

const files = (): string[] =>
  fs.readdirSync(SOURCE, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !/\.(spec|test|samples)\.ts$/.test(file) && !file.endsWith(`language${path.sep}english.ts`));
const sources = (): string[] => files().map((file) => fs.readFileSync(path.join(SOURCE, file), 'utf8'));

describe('the English texts', () => {
  const texts = sources();
  const asked = new Set(texts.flatMap((text) => [...text.matchAll(ASKED)].flatMap((found) => [...(found[1] ?? '').matchAll(KEY)].map((key) => key[1] ?? ''))));
  // A key may also be held in a value of the type TextKey, such as the kind of a chart, and read with textOf later.
  const quoted = new Set(texts.flatMap((text) => [...text.matchAll(/'(\w+)'/g)].map((found) => found[1] ?? '')));

  it('have every key a component asks for', () => {
    expect([...asked].filter((key) => !(key in english))).toEqual([]);
  });

  it('are each asked for by a component', () => {
    expect(Object.keys(english).filter((key) => !quoted.has(key))).toEqual([]);
  });

  it('are the only words a component writes, so none is left in English on a page of another language', () => {
    const written = files().filter((file) => file.endsWith('.tsx')).flatMap((file) =>
      [...fs.readFileSync(path.join(SOURCE, file), 'utf8').replace(COMMENT, '').matchAll(WRITTEN)].map((found) => `${file}: ${found.slice(1).filter(Boolean).join(' | ')}`));
    expect(written).toEqual([]);
  });
});
