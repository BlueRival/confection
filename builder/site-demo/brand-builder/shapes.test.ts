import { describe, expect, it } from 'vitest';
import { choicesFor, SHAPES, shapeOf } from './shapes.ts';

const [corners, lines, shadows] = SHAPES;

describe('the choices of shape', () => {
  it.each(SHAPES)('of $label name no value and no word twice, and hold the value of a file that says nothing', ({ choices, unset }) => {
    expect(new Set(choices.map(({ value }) => value)).size).toBe(choices.length);
    expect(new Set(choices.map(({ label }) => label)).size).toBe(choices.length);
    expect(choices.map(({ value }) => value)).toContain(unset);
    expect(choices.every(({ label }) => !label.includes('default'))).toBe(true);
  });

  it('show the value of the brand file, or the one that holds without it', () => {
    const brand = { shape: { corners: 16, lines: 'strong' } };
    expect(SHAPES.map((shape) => shapeOf(brand, shape))).toEqual(['16', 'strong', 'soft']);
    expect(SHAPES.map((shape) => shapeOf({}, shape))).toEqual(['4', 'regular', 'soft']);
  });

  it('keep a value of the file that is none of them, as one more choice', () => {
    expect(corners && choicesFor({ shape: { corners: 12 } }, corners).at(-1)).toEqual({ value: '12', label: '12 (from brand file)' });
    expect(lines && choicesFor({ shape: { corners: 12 } }, lines)).toBe(lines?.choices);
    expect(shadows && choicesFor({}, shadows)).toBe(shadows?.choices);
  });
});
