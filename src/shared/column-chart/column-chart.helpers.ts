import { dateText } from '../language/formats';

export const FONT = 13;

// An ISO date becomes "Oct 1" on the axis and "Thu, Oct 1, 2026" in the tooltip and table, in the language of the page. Any other label is
// used as is.
export const short = (label: unknown, language: string): string => dateText(language, label, 'short');

export const long = (label: unknown, language: string): string => dateText(language, label, 'shortFull');
