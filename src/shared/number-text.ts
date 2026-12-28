// How a number is written for a reader, in the language of the page, with up to ten decimals: 1,280 and 1,707.5 in English, 1.280 and 1.707,5 in
// Spanish. The slider shows its value this way.
import { numberFormat } from './language/numbers';
import type { Audience } from './language/reader';

export const numberText = (n: number, reader: Audience): string => numberFormat(reader, { maximumFractionDigits: 10 }).format(n);
