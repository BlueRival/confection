import { expect, it } from 'vitest';
import { encodeSvg } from './icon-sheet.ts';

it('writes a drawing as a data address that can stand in double quotes', () => {
  expect(encodeSvg('<path fill="#111"\n/>{50%}')).toBe("%3Cpath fill='%23111'/%3E%7B50%25%7D");
});

it('stops at a drawing with a single quote, which would end the text of the address', () => {
  expect(() => encodeSvg(`<path d='M0 0'/>`)).toThrow('an icon drawing holds a single quote');
});
