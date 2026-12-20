// type: the fonts of the three roles.
import { z } from 'zod';
import { CATEGORIES } from './categories.ts';
import { choice, pattern, text } from './kinds.ts';
import { kindUnion, section, whenValid } from './structure.ts';

// A role needs a category or a family. With only a family the engines read the category.
const fontRole = section({ category: choice(CATEGORIES).optional(), family: text().optional() }).superRefine((role, context) => {
  if (role.category === undefined && role.family === undefined) {
    context.addIssue({ code: 'custom', message: 'needs a category, a family, or both' });
  }
}, whenValid);

export const type = section(
  {
    display: fontRole,
    text: fontRole,
    mono: fontRole,
    site: kindUnion({ text: text(), map: z.record(z.string(), z.unknown()) }, 'text or a map', false).optional(),
    host: choice(['google', 'self']).optional(),
    // The icons follow the typeface of the text role. A brand that wants another set names it. The names are a fact of the stock, so the config only asks for a
    // name, and normalizeConfig (lib/engines/config.ts) checks it against the icon sets of the stock it is given.
    iconStyle: pattern(/\S/, 'the name of an icon set of the stock').optional(),
  },
  { removed: { sizeScaleOrder: 'it moved to compat.fontSizeOrder' } },
);
