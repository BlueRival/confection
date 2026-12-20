import { describe, expect, it } from 'vitest';
import { printValue } from './print-value.ts';

describe('a value as JavaScript', () => {
  it('writes names without quotes where it can, and texts in single quotes', () => {
    expect(printValue({ name: "Anna's", 'icon-start': 'a "b"\n', count: 2, open: true, none: null })).toBe(
      "{ name: 'Anna\\'s', 'icon-start': 'a \"b\"\\n', count: 2, open: true, none: null }",
    );
  });

  it('reads back as the same value', () => {
    const value = {
      rows: [
        { id: 'a, b: {', tags: [] },
        { id: "it's", tags: ['x', 'y'.repeat(120)] },
      ],
      '1st': {},
      deep: [
        [1, 2],
        ['[', '{'],
      ],
    };
    expect(new Function(`return ${printValue(value)}`)()).toEqual(value);
  });

  it('puts each entry on a line of its own when one line is too long, and keeps short entries whole', () => {
    const row = { id: 'one', label: 'x'.repeat(50) };
    expect(printValue([row, row])).toBe(`[\n  { id: 'one', label: '${'x'.repeat(50)}' },\n  { id: 'one', label: '${'x'.repeat(50)}' }\n]`);
  });

  it('counts what stands before the value, and starts its other lines further in', () => {
    const list = ['x'.repeat(40), 'y'.repeat(40)];
    expect(printValue(list, 20)).toContain('\n');
    expect(printValue(list)).not.toContain('\n');
    expect(printValue(list, 20, '    ')).toBe(`[\n      '${list[0]}',\n      '${list[1]}'\n    ]`);
  });
});
