import { describe, expect, it } from 'vitest';
import { placeTooltip } from './place-tooltip';

const SIZE = [100, 40] as const;
const BOUNDS = [400, 300] as const;

describe('placeTooltip', () => {
  it('goes above the mark when nothing is there', () => {
    expect(placeTooltip({ anchor: { x: 200, y: 150 }, size: SIZE, bounds: BOUNDS })).toEqual({ x: 150, y: 100 });
  });

  it('goes straight below the mark before it moves sideways, so it stays next to the mark', () => {
    const above = { x0: 190, y0: 110, x1: 210, y1: 125 };
    expect(placeTooltip({ anchor: { x: 200, y: 150 }, size: SIZE, bounds: BOUNDS, labels: [above] })).toEqual({ x: 150, y: 164 });
  });

  it('takes the smallest move sideways when labels stand above and below', () => {
    const labels = [
      { x0: 150, y0: 110, x1: 170, y1: 125 },
      { x0: 150, y0: 170, x1: 170, y1: 185 },
    ];
    expect(placeTooltip({ anchor: { x: 200, y: 150 }, size: SIZE, bounds: BOUNDS, labels })).toEqual({ x: 200, y: 100 });
  });

  it('goes above the mark when labels leave no free place, and below it when there is no room above', () => {
    const labels = [{ x0: 0, y0: 0, x1: 400, y1: 300 }];
    const at = (y: number): unknown => placeTooltip({ anchor: { x: 200, y }, size: SIZE, bounds: BOUNDS, labels });
    expect([at(50), at(49)]).toEqual([
      { x: 150, y: 0 },
      { x: 150, y: 63 },
    ]);
  });
});
