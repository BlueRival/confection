// signature: the band.
import { choice, hex, pattern, text } from './kinds.ts';
import { kindUnion, list, section } from './structure.ts';

/** The most colors that the band can have. */
export const MOST_BAND_STOPS = 6;

const stopText = pattern(/^(#[0-9A-Fa-f]{6}|brand:.+)$/, 'a hex color such as "#4AEADC", or brand:<name>');
const stop = kindUnion(
  { text: stopText, map: section({ hex: hex(), name: text().optional() }) },
  'a hex color, brand:<name>, or a map with hex and name',
);

export const signature = section({
  band: section({
    name: text().optional(),
    style: choice(['gradient', 'stripes', 'none']).optional(),
    description: text().optional(),
    note: text().optional(),
    stops: list(stop, { min: 1, max: MOST_BAND_STOPS }).optional(),
  }).optional(),
});
