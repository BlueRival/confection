import { describe, expect, it } from 'vitest';
import { layoutOf } from './gauge.layout.ts';
import type { EdgeLabel } from './gauge.layout.ts';

const EDGES: readonly EdgeLabel[] = [
  { text: '0%', angle: Math.PI, end: true },
  { text: '50%', angle: Math.PI / 2, end: false },
  { text: '90%', angle: Math.PI * 0.1, end: false },
  { text: '100%', angle: 0, end: true },
];
const banded = { size: 'md', edges: EDGES, reading: '82%', name: 'Watch' } as const;

describe('the layout of a gauge', () => {
  it('has the size it is given where there is room, and before the width is known', () => {
    const wide = { radius: 136, thickness: 20, height: 184, readingUp: 26, nameUp: 4 };
    expect(layoutOf({ ...banded, width: 400 })).toEqual(wide);
    expect(layoutOf({ ...banded, width: 0 })).toEqual(wide);
    expect(layoutOf({ ...banded, size: 'other', width: 400 })).toEqual(wide);
  });

  it('is smaller in a narrow box, with a thinner arc, a smaller number, and the name of the band below', () => {
    const { radius, thickness, height, readingSize = 0, readingUp, nameUp } = layoutOf({ ...banded, width: 160 });
    expect(radius).toBeLessThan(50);
    expect(thickness).toBe(8);
    expect(readingSize).toBeLessThan(32);
    expect([readingUp, nameUp]).toEqual([4, -48]);
    expect(height).toBe(Math.round(radius) + 70);
  });

  it('puts only the number inside when there are no bands, and never makes it too small to read', () => {
    const [ends, reading] = [EDGES.filter(({ end }) => end), '1,234,567 kWh'];
    expect(layoutOf({ size: 'md', edges: ends, reading: '30%', width: 400 })).toMatchObject({ readingUp: 4 });
    expect(layoutOf({ size: 'md', edges: ends, reading, width: 100 })).toMatchObject({ readingSize: 12, readingUp: 4 });
  });

  it('keeps a dial in a box that is too narrow for its labels', () => {
    expect(layoutOf({ ...banded, width: 60 }).radius).toBe(24);
  });
});
