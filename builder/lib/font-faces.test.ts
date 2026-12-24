import { expect, it } from 'vitest';
import { fontFaceCss } from './font-faces.ts';

it('names the characters of a face that has a range, and writes no line for a face that has all of them', () => {
  const face = { style: 'normal', weight: '400', file: 'plain.woff2' } as const;
  expect(fontFaceCss('Plain Sans', { ...face, unicodeRange: 'U+0000-00FF' }, 'plain')).toContain('\n  unicode-range: U+0000-00FF;\n}');
  expect(fontFaceCss('Plain Sans', { ...face, unicodeRange: '' }, 'plain')).toContain('src: url("./plain/plain.woff2") format("woff2");\n}');
});
