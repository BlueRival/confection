// The examples of the library: each is made of parts that the library has, and adds none.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const { items, examples, baseClasses, icons, prefix } = libraryDescriptionSchema.parse(
  JSON.parse(fs.readFileSync(path.join(DIST, 'library.json'), 'utf8')),
);
const classes = new Set([
  ...[baseClasses, ...items.map((item) => item.classes)].flatMap(({ blocks, elements, variants }) => [...blocks, ...elements, ...variants]),
  ...icons.map((name) => `${prefix}-icon-${name}`),
]);
const tags = new Set(items.flatMap(({ components }) => components.map(({ tag }) => tag)));
const named = (html: string, names: RegExp): string[] =>
  Array.from(html.matchAll(names), ({ groups }) => groups?.['name'] ?? '').flatMap((name) => name.split(/\s+/u));

describe.each(examples.map((example) => [example.title, example] as const))('the example %s', (title, { samples }) => {
  const html = samples.map((sample) => `<${sample.tag ?? 'div'}>${sample.html}`).join('\n');

  // An email has no class and no tag of the library: mail programs know neither. It has the colors and sizes.
  it('uses only classes, tags and tokens of the library', () => {
    const used = named(html, /\sclass="(?<name>[^"]*)"/gu);
    const usedTags = named(html, new RegExp(`<(?<name>${prefix}-[a-z0-9-]+)`, 'gu'));
    const usedTokens = named(html, new RegExp(`var\\((?<name>--${prefix}-[a-z0-9-]+)`, 'gu'));
    expect([...used, ...usedTags, ...usedTokens]).not.toEqual([]);
    expect(used.filter((name) => !classes.has(name))).toEqual([]);
    expect(usedTags.filter((name) => !tags.has(name))).toEqual([]);
  });

  it('is no item, and is in no file that a page loads', () => {
    expect(items.map((item) => item.title)).not.toContain(title);
    const loaded = ['styles.css', 'html/confection.js'].map((file) => fs.readFileSync(path.join(DIST, file), 'utf8')).join('\n');
    expect(loaded).not.toContain(`${prefix}-${title.toLowerCase().replaceAll(' ', '-')}`);
  });
});

// The names in the scripts of the sample app: a class that is gone changes the look and breaks nothing, so only this test finds it.
it('uses only classes and tags of the library in the sample app', () => {
  const folder = path.resolve(import.meta.dirname, '..', 'site', 'pages', 'overview', 'public', 'app');
  const scripts = fs.readdirSync(folder).filter((name) => name.endsWith('.js'));
  const code = scripts.map((name) => fs.readFileSync(path.join(folder, name), 'utf8')).join('\n');
  const usedTags = named(code, /\bel\(\s*'(?<name>cf-[a-z0-9-]+)'/gu);
  const usedClasses = named(code, /\bclass: ['`](?<name>[^'`$]*)/gu).filter((name) => name.startsWith('cf-'));
  expect([usedTags.length > 0, usedClasses.length > 0]).toEqual([true, true]);
  expect(usedTags.filter((name) => !tags.has(name.replace('cf-', `${prefix}-`)))).toEqual([]);
  expect(usedClasses.filter((name) => !classes.has(name.replace('cf-', `${prefix}-`)))).toEqual([]);
});
