import { expect, it } from 'vitest';
import { cssRatio } from './ratio.ts';

it.each([
  ['16x9', '16 / 9'],
  ['9x16', '9 / 16'],
  ['5x2', '5 / 2'],
  ['1.91x1', '1.91 / 1'],
])('gives the shape %s', (ratio, css) => {
  expect(cssRatio(ratio)).toBe(css);
});

it.each(['', 'wide', '16:9', '0x9', '16x0', '-4x3', '16x9;color:red'])('gives 16 by 9 for "%s"', (ratio) => {
  expect(cssRatio(ratio)).toBe('16 / 9');
});
