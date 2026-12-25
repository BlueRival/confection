// The fonts of a built library: which families its config needs, the text of fonts.css, and the copy of the font files from the stock. A family that
// the system of the reader has (a system font) has no file. The folder of a family is copied without its spec file, so the WOFF2 files, faces.json,
// and LICENSE.txt come out byte for byte as they are in the stock.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { facesFileSchema, fontFaceCss } from '../../lib/font-faces.ts';
import type { StoredFace } from '../../lib/font-faces.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

/** The folder of the fonts in the output, and the stylesheet beside it that declares every font face. */
export const FONTS_FOLDER = 'fonts';
export const FONTS_SHEET = 'fonts.css';

const FACES_FILE = 'faces.json';
// How the name of a spec file ends. The spec file of a family tests its folder in the stock and is not part of the copy.
const SPEC_FILE_END = '.spec.ts';
const HEADER = '/* The font faces of this design system. The font files are in the folder fonts beside this file. */';

// The font of one role in the data of the token engines. A role has a folder when its family has font files.
const roleFontSchema = z.object({ family: z.string(), folder: z.string().optional() });
const engineDataSchema = z.object({ fonts: z.object({ display: roleFontSchema, text: roleFontSchema, mono: roleFontSchema }) });

/** A family that has font files, with the name of its folder in the stock and in the output. */
export interface FontFamily {
  readonly family: string;
  readonly folder: string;
}

/** A family with the faces that its faces.json lists, in the order of that file. */
export interface FamilyFaces extends FontFamily {
  readonly faces: readonly StoredFace[];
}

/** The families that a build needs, in the order display, text, mono, each once. `data` is what the token engines give back. */
export function fontFamiliesOf(data: JsonValue): readonly FontFamily[] {
  const { display, text, mono } = engineDataSchema.parse(data).fonts;
  const named = [display, text, mono].flatMap(({ family, folder }) => (folder === undefined ? [] : [{ family, folder }]));
  return named.filter((font, index) => named.findIndex((other) => other.folder === font.folder) === index);
}

/** The text of fonts.css: the first line, then one @font-face rule for each face of each family. Each rule loads its file from the folder of its family. */
export const fontsCssOf = (families: readonly FamilyFaces[]): string =>
  [
    `${HEADER}\n`,
    ...families.flatMap(({ family, folder, faces }) => faces.map((face) => fontFaceCss(family, face, `${FONTS_FOLDER}/${folder}`))),
  ].join('');

// The folder of a family inside `base`, which must be the folder itself and nothing above or beside it.
function folderIn(base: string, folder: string): string {
  const real = fs.realpathSync(base);
  const target = path.resolve(real, folder);
  if (folder === '' || !target.startsWith(real + path.sep)) {
    throw new BuilderError(`the font folder "${folder}" is not inside ${real}`);
  }
  return target;
}

function facesOf(font: FontFamily, stockFonts: string): FamilyFaces {
  const file = path.join(folderIn(stockFonts, font.folder), FACES_FILE);
  if (!fs.existsSync(file)) {
    throw new BuilderError(`The font family "${font.family}" has no folder with font files in the stock (${file})`);
  }
  return { ...font, faces: facesFileSchema.parse(JSON.parse(fs.readFileSync(file, 'utf8'))).faces };
}

/**
 * Writes the fonts of a build to `to`: fonts.css and, in the folder fonts, a copy of the stock's folder of each family. A build with only system
 * fonts gets an empty folder. A family with no folder in the stock stops the build. Gives the families written.
 */
export function writeFonts(families: readonly FontFamily[], stockFonts: string, to: string): readonly FontFamily[] {
  const withFaces = families.map((font) => facesOf(font, stockFonts));
  const folder = path.join(to, FONTS_FOLDER);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(to, FONTS_SHEET), fontsCssOf(withFaces));
  for (const font of families) {
    fs.cpSync(folderIn(stockFonts, font.folder), folderIn(folder, font.folder), { recursive: true, filter: (from) => !from.endsWith(SPEC_FILE_END) });
  }
  return families;
}
