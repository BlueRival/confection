// The layout that every element keeps: one file or folder, one spec file, one entry, and nothing of another element inside it.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BASE, COMPONENTS, ENTRIES, libraryElements } from './elements.ts';
import { SAMPLES_END } from './sample.ts';
import { ROOT, SPEC_END } from './spec-root.ts';

const elements = libraryElements();
const SEARCHED = ['src', 'builder'];
const IMPORT = /(import|export)(\s+type)?\s[^;'"]*?from\s*['"](\.{1,2}\/[^'"]+)['"]|import\s*\(?\s*['"](\.{1,2}\/[^'"]+)['"]/g;
const TYPES_END = '.types.ts';

const filesUnder = (folder: string): string[] =>
  fs
    .readdirSync(path.join(ROOT, folder), { recursive: true, encoding: 'utf8' })
    .map((file) => path.join(folder, file))
    .filter((file) => fs.statSync(path.join(ROOT, file)).isFile());

// The file that an import names, with the ending it leaves out.
const fileOf = (from: string, named: string): string => {
  const stated = path.join(path.dirname(from), named);
  return (
    [stated, `${stated}.ts`, `${stated}.tsx`].find((file) => fs.existsSync(path.join(ROOT, file)) && fs.statSync(path.join(ROOT, file)).isFile()) ??
    stated
  );
};

const elementFolderOf = (file: string): string => file.split(path.sep).slice(0, 4).join(path.sep);

// The imports of a file of one element that reach into the folder of another element, other than the types that the other element declares.
function reachesInto(file: string): string[] {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
  return [...text.matchAll(IMPORT)].flatMap((found) => {
    const target = fileOf(file, found[3] ?? found[4] ?? '');
    const inAnother = target.startsWith(COMPONENTS + path.sep) && elementFolderOf(target) !== elementFolderOf(file);
    const typesOnly = found[2] !== undefined && target.endsWith(TYPES_END);
    return inAnother && !typesOnly ? [`${file} -> ${target}`] : [];
  });
}

describe('the elements of the library', () => {
  it('each have a name of their own within their kind', () => {
    const keys = elements.map((element) => `${element.kind}/${element.entry}`);
    expect(keys.filter((key, index) => keys.indexOf(key) !== index)).toEqual([]);
  });

  it('each have one spec file, and there is no other spec file', () => {
    const found = SEARCHED.flatMap(filesUnder)
      .filter((file) => file.endsWith(SPEC_END))
      .toSorted();
    expect(found).toEqual(elements.map((element) => element.spec).toSorted());
  });

  it('each have one file of samples when they are a component, and there is no other file of samples', () => {
    const found = SEARCHED.flatMap(filesUnder)
      .filter((file) => file.endsWith(SAMPLES_END))
      .toSorted();
    const components = elements.filter((element) => element.kind === 'component');
    expect(found).toEqual(components.map((element) => path.join(element.at, `${element.name}${SAMPLES_END}`)).toSorted());
  });

  it('each have one entry, and there is no other entry', () => {
    expect(filesUnder(ENTRIES).toSorted()).toEqual(elements.map((element) => element.entry).toSorted());
  });

  it('each have an entry that names the element and its spec file', () => {
    const wrong = elements.filter((element) => {
      const text = fs.readFileSync(path.join(ROOT, element.entry), 'utf8');
      return !text.includes(`\`${element.at}\``) || !text.includes(`\`${element.spec}\``);
    });
    expect(wrong.map((element) => element.entry)).toEqual([]);
  });

  it('keep to their own folder: a file of one reaches into another only for the types the other declares', () => {
    const sources = filesUnder(COMPONENTS).filter((file) => /\.tsx?$/.test(file) && !file.endsWith(SPEC_END));
    expect(sources.flatMap(reachesInto)).toEqual([]);
  });

  // Chromium takes the role of paragraph away from a `p` that is a flex box in a shadow root, and a screen reader then leaves the message out.
  it('give each message of a wrong field the role of a paragraph', () => {
    const messages = filesUnder('src')
      .filter((file) => file.endsWith('.tsx'))
      .flatMap((file) => fs.readFileSync(path.join(ROOT, file), 'utf8').match(/<p\b[^>]*cf-inline-validation-message[ "'][^>]*>/g) ?? []);
    expect(messages).not.toEqual([]);
    expect(messages.filter((tag) => !tag.includes(' role="paragraph"'))).toEqual([]);
  });

  it('have nothing loose beside their folders', () => {
    const groups = fs.readdirSync(path.join(ROOT, COMPONENTS), { withFileTypes: true }).filter((group) => path.join(COMPONENTS, group.name) !== BASE);
    const inGroups = groups
      .filter((group) => group.isDirectory())
      .flatMap((group) =>
        fs
          .readdirSync(path.join(ROOT, COMPONENTS, group.name), { withFileTypes: true })
          .filter((entry) => !entry.isDirectory())
          .map((entry) => path.join(group.name, entry.name)),
      );
    expect([...groups.filter((group) => !group.isDirectory()).map((group) => group.name), ...inGroups]).toEqual([]);
  });
});
