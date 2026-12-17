// Every text a component asks for by key is in the English table, and every text of the table is asked for, so a mistyped key or a text left behind
// is found here rather than on a page.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { english } from './english.ts';
import { STATE_WORDS } from './state-words.ts';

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
// A capitalized word or phrase in quotes anywhere in the code, which reaches a page however it travels: a column name, a fallback, a word of a state.
// A sentence that starts a template, such as `Showing ${name}`, is caught the same way.
const PHRASE = /'([A-Z][a-z]+(?: [A-Za-z]+)*\.?)'|`([A-Z][a-z]+ [^`$]*)/g;
// An error a function throws is read by the developer who called it wrongly, in English, the language of the code.
const THROWN = /new \w*Error\((?:[^()]|\([^()]*\))*\)/g;
// Quoted capitalized words that are not text: names of keys of the keyboard and of a kind of dragged data, which no person reads.
const NOT_TEXT = new Set(['Escape', 'Enter', 'Home', 'End', 'Tab', 'Shift', 'Backspace', 'Delete', 'Space', 'PageUp', 'PageDown', 'Files']);
// Names written in their own language in every language: the states of the United States, as an address or a map names them, and each language as a language selector names it.
const OWN_NAME_FILES = /((address-entry|choropleth-map)\.helpers|language-selector)\.tsx?$/;
// Files that still write dates, times and numbers in English. They move to the language of the page next; this list only gets shorter.
const DATE_FILES_LEFT = new Set([
  'components/data-visualization/throughput-chart/throughput-chart.helpers.ts', 'components/inputs/calendar/calendar.tsx',
  'components/inputs/date-input/date-input.tsx', 'components/inputs/date-picker/date-picker.tsx', 'components/inputs/date-range-picker/date-range-picker.tsx',
  'components/inputs/date-time-picker/date-time-picker.tsx', 'components/inputs/period-picker/period-picker.helpers.ts',
  'components/inputs/period-picker/period-picker.tsx', 'components/inputs/period-selection/period-selection.helpers.ts',
  'components/inputs/period-selection/period-selection.tsx', 'components/inputs/time-picker/time-picker.tsx',
  'components/inputs/time-range-picker/time-range-picker.tsx', 'shared/chart.helpers.ts', 'shared/column-chart/column-chart.helpers.ts',
  'shared/dates.ts', 'shared/times.ts',
].map((file) => file.split('/').join(path.sep)));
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

  it('leave no capitalized phrase in the code but the state words a setting takes as its value', () => {
    const stray = files().filter((file) => !OWN_NAME_FILES.test(file) && !DATE_FILES_LEFT.has(file) && !file.endsWith(`language${path.sep}state-words.ts`)).flatMap((file) =>
      [...fs.readFileSync(path.join(SOURCE, file), 'utf8').replace(COMMENT, '').replace(THROWN, '').matchAll(PHRASE)].map((found) => found[1] ?? found[2] ?? '')
        .filter((phrase) => !NOT_TEXT.has(phrase) && !phrase.startsWith('Arrow') && !(phrase.toLowerCase() in STATE_WORDS)).map((phrase) => `${file}: ${phrase}`));
    expect(stray).toEqual([]);
  });
});
