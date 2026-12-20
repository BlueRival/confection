// How a number is written for a reader, in the language of the page, with up to ten decimals: 1,280 and 1,707.5 in English, 1.280 and 1.707,5 in
// Spanish. The slider shows its value this way.
import { numberFormat } from './language/formats';

export const numberText = (n: number, language: string): string => numberFormat(language, { maximumFractionDigits: 10 }).format(n);
