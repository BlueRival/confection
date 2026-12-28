// How the brand writes dates, times and numbers. A preset sets every value, and each value can be given after it. A page and a component can differ from it with
// the attribute data-formats, in the text that formatsText makes here. What each preset holds is in the library (src/shared/language/reader.ts), because a
// page names presets too.
import { z } from 'zod';
import { choice, pattern } from './kinds.ts';
import { section } from './structure.ts';

const MONTH_NAMES = 'January February March April May June July August September October November December'.split(' ');

export const FORMAT_PRESETS = ['us', 'canada-en', 'canada-fr', 'uk', 'europe', 'iso'] as const;
export const FORMAT_TIMES = ['24h', 'AM/PM', 'am/pm', 'a.m./p.m.', 'A.M./P.M.'] as const;
export const FORMAT_THOUSANDS = [',', '.', "'", 'space', 'none'] as const;

const DATE = /^(?=.*Y)(?=.*M)(?=.*D)(YYYY|M{1,4}|DD?)([ ./-]|, )(YYYY|M{1,4}|DD?)([ ./-]|, )(YYYY|M{1,4}|DD?)$/;

export const formats = section({
  preset: choice(FORMAT_PRESETS).optional(),
  // A date in figures, as it is shown and typed in a field.
  date: pattern(DATE, 'the letters of a year, a month and a day with a mark between them, such as YYYY-MM-DD or D MMM YYYY').optional(),
  time: choice(FORMAT_TIMES).optional(),
  decimal: choice(['.', ',']).optional(),
  thousands: choice(FORMAT_THOUSANDS).optional(),
  weekStart: choice(['sunday', 'monday', 'saturday']).optional(),
  currency: pattern(/^[A-Z]{3}$/, 'the three letters of a currency, such as CAD').optional(),
  fiscalYearStart: pattern(new RegExp(`^(${MONTH_NAMES.join('|')})$`), 'a full English month name, such as July').default('January'),
  units: choice(['metric', 'us']).optional(),
});

/** The formats as the text that a page writes in data-formats: "uk; time: 24h". */
export function formatsText({ preset, ...own }: z.infer<typeof formats>): string {
  const single = Object.entries(own).flatMap(([name, value]) => (value === undefined ? [] : [`${name}: ${value}`]));
  return [...(preset === undefined ? [] : [preset]), ...single].join('; ');
}
