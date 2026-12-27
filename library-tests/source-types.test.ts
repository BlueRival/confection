// The types that the type check of the source reads. The build writes them, and the check runs before a build, so they are kept in the repository.
import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file: string): string => fs.readFileSync(path.join(ROOT, file), 'utf8');

// The first interface of a component in the file lists its settings, each as "name": type or 'name'?: type.
function settingsIn(types: string, tag: string): string[] {
  const name = tag
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  const body = types.split(`interface ${name} {`)[1]?.split(/^ {4}\}$/mu)[0] ?? '';
  return Array.from(body.matchAll(/^ {8}"(?<setting>\w+)"\??: /gmu), ({ groups }) => groups?.['setting'] ?? '');
}

it('the types in the source hold every setting of every component, and no component that is gone', () => {
  const types = read('src/components.d.ts');
  const components = libraryDescriptionSchema.parse(JSON.parse(read('dist/library.json'))).items.flatMap((item) => item.components);
  const missing = components.flatMap(({ tag, properties }) => {
    const known = new Set(settingsIn(types, tag));
    return properties.filter(({ name }) => !known.has(name)).map(({ name }) => `${tag} ${name}`);
  });
  expect(missing, 'run npm run build:all and commit src/components.d.ts').toEqual([]);
  const tags = Array.from(types.matchAll(/^ {8}"(?<tag>cf-[a-z0-9-]+)": HTML/gmu), ({ groups }) => groups?.['tag'] ?? '');
  expect(tags.toSorted()).toEqual(components.map(({ tag }) => tag).toSorted());
});
