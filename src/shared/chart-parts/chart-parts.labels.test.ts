// The rules of every chart label: no label touches another or a line, none leaves the drawing, and a label that does not fit is cut or left out.
import { describe, expect, it } from 'vitest';
import {
  clearSpans,
  fitLines,
  fitTicks,
  keepInside,
  keepValuesClear,
  pathTouchesBox,
  spreadLabels,
  textWidth,
  thinEvery,
  time,
  wrapOrCut,
} from './chart-parts.labels.ts';

const BOX = { x0: 100, y0: 100, x1: 200, y1: 120 };

describe('the labels of a chart', () => {
  it('reads a date as a day in UTC, so a label never shifts with the time zone of the reader', () => {
    expect(new Date(time('2026-10-01')).toISOString()).toBe('2026-10-01T00:00:00.000Z');
  });

  it('spreads labels that are too close, keeps them in the plot at both ends, and gives them back in the order they came', () => {
    expect(spreadLabels([50, 10, 52], { gap: 20, lo: 0, hi: 200 })).toEqual([50, 10, 70]);
    expect(spreadLabels([95, 98, 99], { gap: 20, lo: 0, hi: 100 })).toEqual([60, 80, 100]);
    expect(spreadLabels([-5, 2], { gap: 20, lo: 0, hi: 100 })).toEqual([0, 20]);
    expect(spreadLabels([], { gap: 20, lo: 0, hi: 100 })).toEqual([]);
  });

  it('finds a line that crosses a label or passes within the gap, and not one that passes outside it', () => {
    expect(
      pathTouchesBox(
        [
          [0, 110],
          [300, 110],
        ],
        BOX,
      ),
    ).toBe(true);
    expect(
      pathTouchesBox(
        [
          [0, 0],
          [300, 220],
        ],
        BOX,
      ),
    ).toBe(true);
    expect(
      pathTouchesBox(
        [
          [0, 125],
          [300, 125],
        ],
        BOX,
      ),
    ).toBe(true);
    expect(
      pathTouchesBox(
        [
          [0, 127],
          [300, 127],
        ],
        BOX,
      ),
    ).toBe(false);
    expect(
      pathTouchesBox(
        [
          [150, 0],
          [150, 90],
        ],
        BOX,
      ),
    ).toBe(false);
    expect(
      pathTouchesBox(
        [
          [0, 0],
          [50, 110],
          [90, 300],
        ],
        BOX,
      ),
    ).toBe(false);
  });

  it('cuts a vertical line where labels stand on it, and leaves it whole beside them', () => {
    expect(clearSpans(150, [0, 200], [BOX])).toEqual([
      [0, 94],
      [126, 200],
    ]);
    expect(clearSpans(150, [0, 200], [BOX, { ...BOX, y0: 110, y1: 150 }])).toEqual([
      [0, 94],
      [156, 200],
    ]);
    expect(clearSpans(50, [0, 200], [BOX])).toEqual([[0, 200]]);
    expect(clearSpans(150, [100, 120], [BOX])).toEqual([]);
  });

  it('moves a label at an edge inside the drawing, and leaves one in the middle where it is', () => {
    expect(keepInside(50, '1,234', [0, 100])).toBe(50);
    const low = keepInside(0, '1,234', [0, 100]);
    expect(low).toBeGreaterThan(0);
    expect(keepInside(100, '1,234', [0, 100])).toBe(100 - low);
  });

  it('keeps the value of the taller bar when two values would touch', () => {
    const at = (x: number, priority: number): { x: number; y: number; text: string; priority: number } => ({ x, y: 50, text: '1,234', priority });
    expect(keepValuesClear([at(0, 1), at(20, 3), at(200, 2)])).toEqual([false, true, true]);
  });

  it('shows fewer ticks on a narrow axis, so their labels keep the gap, and all of them on a wide one', () => {
    expect(fitTicks({ max: 100, left: 0, right: 600, count: 5 })).toEqual([0, 20, 40, 60, 80, 100]);
    const narrow = fitTicks({ max: 100, left: 0, right: 90, count: 5 });
    expect(narrow).toEqual([0, 50, 100]);
    expect(thinEvery([textWidth('100')], 45)).toBe(1);
  });

  it('wraps a name at its spaces, and cuts one that does not fit, with no line longer than the room', () => {
    expect(fitLines('Public safety', 8)).toEqual(['Public', 'safety']);
    expect(fitLines('Transportation', 8)).toBeNull();
    expect(wrapOrCut('Public safety', 8)).toEqual(['Public', 'safety']);
    const cut = wrapOrCut('Transportation and public safety', 8);
    expect(cut.every((line) => line.length <= 8)).toBe(true);
    expect(cut.join('')).toContain('...');
  });
});
