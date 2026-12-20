import { dateText } from '../language/formats';
import type { Printable } from '../printable';

export const FONT = 13;

// An ISO date becomes "Oct 1" on the axis and "Thu, Oct 1, 2026" in the tooltip and table, in the language of the page. Any other label is
// used as is.
export const short = (label: Printable, language: string): string => dateText(language, label, 'short');

export const long = (label: Printable, language: string): string => dateText(language, label, 'shortFull');
