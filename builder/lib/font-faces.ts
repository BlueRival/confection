// The rules for the font files the factory keeps: reading the answer of Google Fonts, naming and ordering the files,
// and writing the @font-face rule of one file. Everything here is pure: it reads no file, uses no network, and never
// changes what it is given. The command that fetches the files is factory/fetch-fonts.ts.
import { z } from 'zod';
import { parsed } from '../pipeline/schemas.ts';
import { stockFileName } from '../pipeline/stock-folder.ts';

/** The two styles that Google Fonts serves. */
const fontStyleSchema = z.enum(['normal', 'italic']);
export type FontStyle = z.infer<typeof fontStyleSchema>;

/** What a block of the answer and a stored face have in common. */
const faceFields = {
  style: fontStyleSchema,
  /** A single weight ("400") or a range with a space ("400 800"). */
  weight: z.string(),
  /** The name in the comment above the block ("latin"), or "all" when the block has no comment. */
  subset: z.string(),
  /** The unicode-range of the block, or an empty text when the block has none. */
  unicodeRange: z.string(),
};

/** One @font-face block of the answer of Google, with the address of its file. Weight and range are Google's text. */
export const fontFaceBlockSchema = z.object({ ...faceFields, address: z.string() }).readonly();
export type FontFaceBlock = z.infer<typeof fontFaceBlockSchema>;

/** One face as it is stored in faces.json: the block without its address, and the name of the stored file. */
export const storedFaceSchema = z.object({ ...faceFields, file: z.string() }).readonly();
export type StoredFace = z.infer<typeof storedFaceSchema>;

/** The content of faces.json. */
export const facesFileSchema = z.object({ family: z.string(), license: z.string(), source: z.string(), faces: z.array(storedFaceSchema).readonly() }).readonly();
export type FacesFile = z.infer<typeof facesFileSchema>;

/** A family of the font registry (fonts.json), as far as the fetch of its files reads it. A system family has no css2 text. */
const registryFamilySchema = z.object({ css2: z.string().optional(), license: z.string(), system: z.boolean().optional() }).readonly();
export type RegistryFamily = z.infer<typeof registryFamilySchema>;

const registryFileSchema = z.object({ families: z.record(z.string(), registryFamilySchema).readonly() });

/** What the Google Fonts repository answers for a folder: the entries of the folder, of which the name is read. */
const folderEntriesSchema = z.array(z.object({ name: z.string() })).readonly();

/** The first four bytes of every WOFF2 file. */
export const WOFF2_SIGNATURE = 'wOF2';

/**
 * The size of a WOFF2 header. At byte 8 the header holds the length of the whole file in 4 bytes. That length is how a
 * cut-off download is told from a whole file: a size limit cannot do it, because a subset of a few characters is a
 * real font file of a few hundred bytes.
 */
export const WOFF2_HEADER_BYTES = 48;
const WOFF2_LENGTH_AT = 8;

/** The only host that serves the font files. */
const FILE_HOST = 'fonts.gstatic.com';

/** Where the stored fonts come from, as faces.json says it. */
const SOURCE = 'Google Fonts';

/** The comment above a block is optional. A comment only counts when the block follows it directly. */
const BLOCK = /(?:\/\*\s*([^*]*?)\s*\*\/\s*)?@font-face\s*\{([^}]*)\}/g;

/** The family name in lower case, with each run of characters that are not a to z or 0 to 9 as one dash. */
export const slugOf = (family: string): string => family.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** The value of one property in the text between the braces of a block, or undefined when the block has none. */
const valueOf = (body: string, property: string): string | undefined => new RegExp(`(?:^|\\s)${property}\\s*:\\s*([^;}]+)`).exec(body)?.[1]?.trim();

const addressOf = (body: string): string | undefined => /url\(\s*(['"]?)([^'")\s]+)\1\s*\)/.exec(body)?.[2];

/** The families of the parsed font registry, by name. A registry that does not fit is an error that names the file and the family. */
export const registryFamiliesOf = (registry: unknown): Readonly<Record<string, RegistryFamily>> => parsed(registryFileSchema, registry, stockFileName('fonts.json')).families;

/** The names of the entries of the answer of the GitHub contents API for a folder. An answer that is not a list of entries with a name (an error message of GitHub, for one) is an error. */
export const folderNamesOf = (answer: unknown): readonly string[] => parsed(folderEntriesSchema, answer, 'the answer of GitHub for the folder list').map((entry) => entry.name);

/** The CSS default of font-style is normal. Any other word than italic would be a style this code does not handle. */
const styleOf = (body: string): FontStyle => {
  const style = valueOf(body, 'font-style') ?? 'normal';
  if (style !== 'normal' && style !== 'italic') throw new Error(`a font face has the style ${style}, which is neither normal nor italic`);
  return style;
};

const blockOf = (comment: string | undefined, body: string): FontFaceBlock => {
  const address = addressOf(body);
  if (address === undefined) throw new Error('a font face has no font file address');
  return {
    style: styleOf(body),
    // The CSS default of font-weight is normal, which is 400.
    weight: valueOf(body, 'font-weight') ?? '400',
    subset: comment === undefined || comment === '' ? 'all' : comment,
    unicodeRange: valueOf(body, 'unicode-range') ?? '',
    address,
  };
};

/** The blocks of the answer of Google Fonts, in the order of the answer. */
export const facesOfCss = (css: string): readonly FontFaceBlock[] => [...css.matchAll(BLOCK)].map((found) => blockOf(found[1], found[2] ?? ''));

/** The name of the stored file: the slug, the style, the weight with a dash for its space, and the subset. */
export const fileNameOf = (slug: string, face: Pick<FontFaceBlock, 'style' | 'weight' | 'subset'>): string => `${slug}-${face.style}-${face.weight.replaceAll(' ', '-')}-${face.subset}.woff2`;

/** The face as faces.json holds it. The address is left out because the stored file replaces it. */
export const storedFaceOf = (slug: string, block: FontFaceBlock): StoredFace => ({
  style: block.style,
  weight: block.weight,
  subset: block.subset,
  unicodeRange: block.unicodeRange,
  file: fileNameOf(slug, block),
});

/** Normal before italic, then by the first number of the weight. Faces that tie keep the order they came in. */
export const orderedFaces = <T extends { readonly style: FontStyle; readonly weight: string }>(faces: readonly T[]): readonly T[] => {
  const styleRank = (face: T): number => (face.style === 'normal' ? 0 : 1);
  return faces.toSorted((a, b) => styleRank(a) - styleRank(b) || Number.parseInt(a.weight, 10) - Number.parseInt(b.weight, 10));
};

/** The content of faces.json for a family. The faces come out in the order of orderedFaces. */
export const facesFileOf = (family: string, license: string, faces: readonly StoredFace[]): FacesFile => ({ family, license, source: SOURCE, faces: orderedFaces(faces) });

/** The address that answers with the @font-face blocks of a family. The css2 text is the one in the font registry. */
export const cssAddressOf = (css2: string): string => `https://fonts.googleapis.com/css2?family=${css2}&display=swap`;

/** The address of the license text of a family in the public repository of Google Fonts. */
export const licenseAddressOf = (family: string): string => `https://raw.githubusercontent.com/google/fonts/main/ofl/${family.toLowerCase().replaceAll(' ', '')}/OFL.txt`;

const lettersAndDigits = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]/g, '');

/** The folder of the repository whose name is the family name apart from case, spaces, and punctuation. */
export const licenseFolderFor = (folders: readonly string[], family: string): string | undefined => folders.find((folder) => lettersAndDigits(folder) === lettersAndDigits(family));

/** Whether an address is a https address on the one host that serves font files. */
export const isFontFileAddress = (address: string): boolean => {
  try {
    const url = new URL(address);
    return url.protocol === 'https:' && url.hostname === FILE_HOST;
  } catch {
    return false;
  }
};

/** Whether the first bytes are the WOFF2 signature. Only the first four bytes are looked at. */
export const hasWoff2Signature = (head: Uint8Array): boolean => String.fromCharCode(...head.subarray(0, WOFF2_SIGNATURE.length)) === WOFF2_SIGNATURE;

/** Whether the bytes are a whole WOFF2 file: the signature is there and the length the header declares is the size. */
export const isWoff2 = (bytes: Uint8Array): boolean =>
  bytes.length >= WOFF2_HEADER_BYTES && hasWoff2Signature(bytes) && new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(WOFF2_LENGTH_AT) === bytes.length;

/**
 * The @font-face rule that loads one stored file from ./<folder>/<file>. The family name is written in double quotes
 * and must not hold a double quote itself. A face without a range gets no unicode-range line, which means all characters.
 */
export const fontFaceCss = (family: string, face: Pick<StoredFace, 'style' | 'weight' | 'unicodeRange' | 'file'>, folder: string): string => {
  const lines = [
    '@font-face {',
    `  font-family: "${family}";`,
    `  font-style: ${face.style};`,
    `  font-weight: ${face.weight};`,
    '  font-display: swap;',
    `  src: url("./${folder}/${face.file}") format("woff2");`,
    ...(face.unicodeRange === '' ? [] : [`  unicode-range: ${face.unicodeRange};`]),
    '}',
  ];
  return `${lines.join('\n')}\n`;
};

/** One style a family text names, with the weights it covers: one weight, or a range. */
const css2StyleSchema = z.object({ style: fontStyleSchema, from: z.number(), to: z.number() }).readonly();
export type Css2Style = z.infer<typeof css2StyleSchema>;

const REGULAR = 400;

/**
 * The styles and weights that a family text of a Google Fonts css2 address names. The text is the exact statement of
 * what a family offers: "Sample:ital,wght@0,400;0,700;1,400" names the normal 400 and 700 and the italic 400.
 * A text with no axes names the regular weight.
 */
export const stylesOfCss2 = (css2: string): readonly Css2Style[] => {
  const axes = css2.split(':')[1] ?? '';
  if (axes === '') return [{ style: 'normal', from: REGULAR, to: REGULAR }];
  const [names = '', tuples = ''] = axes.split('@');
  const axisNames = names.split(',');
  const italicAt = axisNames.indexOf('ital');
  const weightAt = axisNames.indexOf('wght');
  return tuples.split(';').map((tuple) => {
    const values = tuple.split(',');
    const [from = REGULAR, to = from] = (weightAt < 0 ? String(REGULAR) : (values[weightAt] ?? String(REGULAR))).split('..').map(Number);
    return { style: italicAt >= 0 && values[italicAt] === '1' ? 'italic' : 'normal', from, to };
  });
};

/** A license text as it is stored: every line ends the same way, whatever the source used. */
export const licenseTextOf = (fetched: string): string => fetched.replaceAll('\r\n', '\n');
