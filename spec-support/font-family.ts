// What the test of every font family checks: the list of its faces, its font files and its license.
import fs from 'node:fs';
import path from 'node:path';
import { facesFileSchema } from '../builder/lib/font-faces.ts';

/** What is wrong with the folder of a font family. Nothing, when each face has its file, each font file has its face, and the license is there. */
export function faultsOfFontFamily(folder: string): string[] {
  const { faces, license } = facesFileSchema.parse(JSON.parse(fs.readFileSync(path.join(folder, 'faces.json'), 'utf8')));
  const named = new Set(faces.map(({ file }) => file));
  const stored = new Set(fs.readdirSync(folder).filter((file) => file.endsWith('.woff2')));
  const licenseText = fs.readFileSync(path.join(folder, 'LICENSE.txt'), 'utf8').trim();
  return [
    ...(faces.length === 0 ? ['no faces'] : []),
    ...[...named].filter((file) => !stored.has(file)).map((file) => `no font file ${file}`),
    ...[...stored].filter((file) => !named.has(file)).map((file) => `no face names ${file}`),
    ...(license === '' || licenseText === '' ? ['no license'] : []),
  ];
}
