// The font files that the stock keeps: what faces.json of a family holds, the name of the folder of a family, and the @font-face rule of one file.
// Everything here is pure: it reads no file and never changes what it is given.
import { z } from 'zod';

/** The two styles that Google Fonts serves. */
const fontStyleSchema = z.enum(['normal', 'italic']);
export type FontStyle = z.infer<typeof fontStyleSchema>;

/** What faces.json says of a face, besides its file. */
const faceFields = {
  style: fontStyleSchema,
  /** A single weight ("400") or a range with a space ("400 800"). */
  weight: z.string(),
  /** The name in the comment above the block ("latin"), or "all" when the block has no comment. */
  subset: z.string(),
  /** The unicode-range of the block, or an empty text when the block has none. */
  unicodeRange: z.string(),
};

/** One face as it is stored in faces.json, with the name of the stored file. */
export const storedFaceSchema = z.object({ ...faceFields, file: z.string() }).readonly();
export type StoredFace = z.infer<typeof storedFaceSchema>;

/** The content of faces.json. */
export const facesFileSchema = z
  .object({ family: z.string(), license: z.string(), source: z.string(), faces: z.array(storedFaceSchema).readonly() })
  .readonly();
export type FacesFile = z.infer<typeof facesFileSchema>;

/** The family name in lower case, with each run of characters that are not a to z or 0 to 9 as one dash. */
export const slugOf = (family: string): string => family.toLowerCase().replace(/[^a-z0-9]+/g, '-');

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
