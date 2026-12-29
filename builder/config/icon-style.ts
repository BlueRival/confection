// The drawing style of the icons. Every icon shape is drawn once (src/shared/icon), and how its lines are drawn follows the shape of the brand: the
// thickness follows `shape.lines`, and the ends, the joins and the rounding of rectangles follow `shape.corners`. A brand states its lines and corners
// once, and its icons match them, so there is no setting for the icons alone. The data is in builder/stock/icon-style.json: the thickness for each
// choice of lines, the steps of corners, the descriptions of the icon tokens, and the words of a page for the ends and joins. This file checks that
// file and gives it to the rest of the builder. Nothing is read when this file loads: the functions take the table that a stock holds.
// A style reaches the browser and the svg files as the token group `icon` (the border token file, a primitive), so nothing else repeats a value.
import { z } from 'zod';
import { known } from '../pipeline/known.ts';
import { parsed } from '../pipeline/schemas.ts';
import { stockFileName } from '../pipeline/stock-file-name.ts';
import { whenValid } from './structure.ts';

const lineCapSchema = z.enum(['round', 'butt', 'square']);
const lineJoinSchema = z.enum(['round', 'miter', 'bevel']);

const drawing = {
  lineCap: lineCapSchema,
  lineJoin: lineJoinSchema,
  cornerRadius: z.number().nonnegative(),
  // The end of a dot, which an icon draws as a line of no length. A flat end would make the dot vanish, so a style with flat line ends sets a square dot.
  dotCap: z.enum(['round', 'square']),
};

/** How the lines of an icon are drawn. Widths and radius are in units of the 24 by 24 grid. */
export const iconStyleSchema = z.object({ strokeWidth: z.number().positive(), ...drawing }).readonly();
export type IconStyle = z.infer<typeof iconStyleSchema>;

const FILE = stockFileName('icon-style.json');
const text = z.string().min(1);
const width = z.number().positive();

/** A step of corners: the drawing of every brand whose corners are `from` or larger, up to the next step. */
const stepSchema = z.strictObject({ from: z.number().nonnegative(), ...drawing }).readonly();

const iconTableSchema = z
  .strictObject({
    /** The thickness of the lines for each choice of `shape.lines`. */
    strokeWidth: z.strictObject({ fine: width, regular: width, strong: width }).readonly(),
    /** The steps of `shape.corners`, from square to the roundest. */
    corners: z.array(stepSchema).min(1).readonly(),
    /** What each token of the group `icon` is for. */
    tokenDescriptions: z
      .strictObject({ 'stroke-width': text, 'line-cap': text, 'line-join': text, 'corner-radius': text, 'dot-cap': text })
      .readonly(),
    /** The ends and joins as a reader of a page says them. */
    words: z.strictObject({ lineCap: z.record(lineCapSchema, text), lineJoin: z.record(lineJoinSchema, text) }).readonly(),
  })
  .superRefine((file, context) => {
    const starts = file.corners.map((step) => step.from);
    if (starts[0] !== 0) {
      context.addIssue({ code: 'custom', message: `the first step of corners starts at ${starts[0]}, not at 0, so square corners have no drawing` });
    }
    if (starts.some((from, index) => index > 0 && from <= Number(starts[index - 1]))) {
      context.addIssue({ code: 'custom', message: `the steps of corners are not in rising order: ${starts.join(', ')}` });
    }
  }, whenValid);

/** The data of the icon style file, checked. A file that does not fit is a builder error. */
export const parseIconTable = (data: z.core.util.JSONType) => parsed(iconTableSchema, data, FILE);

/** The icon style file, checked: what `parseIconTable` gives. */
export type IconTable = ReturnType<typeof parseIconTable>;

/** The part of the shape of a brand that the icons follow. */
type Shape = { readonly corners: number; readonly lines: keyof IconTable['strokeWidth'] };

/** The style of the icons of a brand: the thickness of its lines, and the drawing of the last step that its corners reach. */
export function iconStyleOf(shape: Shape, table: IconTable): IconStyle {
  const step = known(
    table.corners.findLast((one) => one.from <= shape.corners),
    `shape.corners: the icons have no drawing for corners of ${shape.corners}`,
  );
  const { lineCap, lineJoin, cornerRadius, dotCap } = step;
  return { strokeWidth: table.strokeWidth[shape.lines], lineCap, lineJoin, cornerRadius, dotCap };
}

const dimension = (value: number, description: string) => ({ $type: 'dimension', $value: { value, unit: 'px' }, $description: description }) as const;
const keyword = (value: string, description: string) => ({ $type: 'string', $value: value, $description: description }) as const;

/** The token group `icon` of a style: the engines write it into the border token file. */
export const iconStyleTokens = (style: IconStyle, table: IconTable) => {
  const description = table.tokenDescriptions;
  return {
    icon: {
      'stroke-width': dimension(style.strokeWidth, description['stroke-width']),
      'line-cap': keyword(style.lineCap, description['line-cap']),
      'line-join': keyword(style.lineJoin, description['line-join']),
      'corner-radius': dimension(style.cornerRadius, description['corner-radius']),
      'dot-cap': keyword(style.dotCap, description['dot-cap']),
    },
  };
};

/** The values of a style as the words of a page: numbers as text, the ends and joins as a reader says them. */
export const iconStyleWords = (style: IconStyle, table: IconTable) => ({
  strokeWidth: String(style.strokeWidth),
  lineCap: table.words.lineCap[style.lineCap],
  lineJoin: table.words.lineJoin[style.lineJoin],
  cornerRadius: String(style.cornerRadius),
});
