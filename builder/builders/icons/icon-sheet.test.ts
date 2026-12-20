import { expect, it } from 'vitest';
import { encodeSvg, iconSvg, readIconStyle } from './icon-sheet.ts';

it('writes a drawing as a data address that can stand in double quotes', () => {
  expect(encodeSvg('<path fill="#111"\n/>{50%}')).toBe("%3Cpath fill='%23111'/%3E%7B50%25%7D");
});

it('stops at a drawing with a single quote, which would end the text of the address', () => {
  expect(() => encodeSvg(`<path d='M0 0'/>`)).toThrow('an icon drawing holds a single quote');
});

it('stops at token values that lack a token of the icon style', () => {
  expect(() => readIconStyle({ 'icon.stroke-width': '2px' })).toThrow('the token icon.line-cap is missing');
});

const STYLE = { strokeWidth: '2', lineCap: 'round', lineJoin: 'round', cornerRadius: '3', dotCap: 'square' } as const;

it('writes a shape that reads a token of the icon style with the value of the style, and stops at a token a drawing cannot hold', () => {
  expect(iconSvg('<rect style="rx:var(--cf-icon-corner-radius)"/>', STYLE)).toContain('<rect rx="3"/>');
  expect(() => iconSvg('<rect style="rx:var(--cf-icon-glow)"/>', STYLE)).toThrow(
    'an icon shape reads the token icon.glow, which a standalone drawing cannot hold',
  );
});
