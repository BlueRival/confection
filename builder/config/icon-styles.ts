// The icon sets: one set of icon shapes drawn in one of seven styles, each with a plain name that says how it looks. Every icon shape is drawn once
// (template/design-system/implementations/custom-elements/src/shared/icons.js) and a style only sets how the lines are drawn. The data is in
// template/design-system/stock/icon-sets.json: the seven names, their styles, the set that a type category gets when the config names none, the descriptions of
// the icon tokens, and the words of a page for the ends and joins. This file checks that file and gives it to the rest of the factory. Nothing is read when this file loads: the functions take the icon sets as their last argument (lib/engines/icon-sets.ts reads them from a registry).
// A style reaches the browser and the svg files as the token group `icon` (the font token file, a primitive), so nothing else repeats a value.
import { z } from 'zod';
import { BuilderError } from '../pipeline/builder-error.ts';
import { parsed } from '../pipeline/schemas.ts';
import { stockFileName } from '../pipeline/stock-folder.ts';
import { CATEGORIES } from './categories.ts';
import { whenValid } from './structure.ts';

const lineCapSchema = z.enum(['round', 'butt', 'square']);
const lineJoinSchema = z.enum(['round', 'miter', 'bevel']);

/** How the lines of an icon are drawn. Widths and radius are in units of the 24 by 24 grid. */
export const iconStyleSchema = z
  .object({
    strokeWidth: z.number().positive(),
    lineCap: lineCapSchema,
    lineJoin: lineJoinSchema,
    cornerRadius: z.number().nonnegative(),
    // The end of a dot, which an icon draws as a line of no length. A flat end would make the dot vanish, so a style with flat line ends sets a square dot.
    dotCap: z.enum(['round', 'square']),
  })
  .readonly();
export type IconStyle = z.infer<typeof iconStyleSchema>;

/** The categories of a typeface that the table of icon sets names. */
export const categorySchema = z.enum(CATEGORIES);
type Category = z.infer<typeof categorySchema>;

const ICON_SETS = 'icon-sets.json';
const FILE = stockFileName(ICON_SETS);
const text = z.string().min(1);

const iconSetsSchema = z
  .strictObject({
    /** The styles by the name of the set. The name is the identity of a set everywhere, and the value of the icon style of the config. */
    sets: z.record(text, iconStyleSchema).refine((sets) => Object.keys(sets).length > 0, 'needs at least one set'),
    /** The set that each type category gets when the config names none, so the icons match the typeface of the text. */
    setOfCategory: z.record(categorySchema, text),
    /** What each token of the group `icon` is for. */
    tokenDescriptions: z.strictObject({ 'stroke-width': text, 'line-cap': text, 'line-join': text, 'corner-radius': text, 'dot-cap': text }).readonly(),
    /** The ends and joins as a reader of a page says them. */
    words: z.strictObject({ lineCap: z.record(lineCapSchema, text), lineJoin: z.record(lineJoinSchema, text) }).readonly(),
  })
  .superRefine((file, context) => {
    const names = Object.keys(file.sets);
    for (const [category, name] of Object.entries(file.setOfCategory)) {
      if (!names.includes(name)) context.addIssue({ code: 'custom', message: `${category} gets "${name}", which is not one of the sets: ${names.join(', ')}` });
    }
  }, whenValid);

const namesSchema = z.tuple([text], text);

/** The data of the icon set file, checked: its parts, and the names of the sets in the order of the file. A file that does not fit is a builder error. */
export function parseIconSets(data: z.core.util.JSONType) {
  const file = parsed(iconSetsSchema, data, FILE);
  return { ...file, names: namesSchema.parse(Object.keys(file.sets)) };
}

/** The icon set file, checked: what `parseIconSets` gives. */
export type IconSets = ReturnType<typeof parseIconSets>;

/** The name of an icon set: one of the names in the icon set file of a stock. */
export type IconSetName = string;

/** The name of a set as a reader sees it: the first letter in upper case. */
export const iconSetDisplayName = (name: IconSetName): string => `${name.charAt(0).toUpperCase()}${name.slice(1)}`;

/** The set that a type category gets by default, in the icon sets given. */
export const iconSetOf = (category: Category, sets: IconSets): IconSetName => sets.setOfCategory[category];

/** The style of a set, in the icon sets given. A name that is not one of the sets is a builder error. */
export function iconStyleOf(name: IconSetName, sets: IconSets): IconStyle {
  const style = sets.sets[name];
  if (style === undefined) throw new BuilderError(`${name} is not one of the icon sets: ${sets.names.join(', ')}`);
  return style;
}

const dimension = (value: number, description: string) => ({ $type: 'dimension', $value: { value, unit: 'px' }, $description: description });
const keyword = (value: string, description: string) => ({ $type: 'string', $value: value, $description: description });

/** The token group `icon` of a style: the engines write it into the font token file. */
export const iconStyleTokens = (style: IconStyle, sets: IconSets) => {
  const description = sets.tokenDescriptions;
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
export const iconStyleWords = (style: IconStyle, sets: IconSets) => ({
  strokeWidth: String(style.strokeWidth),
  lineCap: sets.words.lineCap[style.lineCap],
  lineJoin: sets.words.lineJoin[style.lineJoin],
  cornerRadius: String(style.cornerRadius),
});
