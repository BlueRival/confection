// What the design system adds to an option and what it takes out, tested without a chart engine or a page.
import { describe, expect, it } from 'vitest';
import { stripColors } from './echart.helpers';
import { buildOption, prepareOption, withZoom } from './echart.option';
import type { OptionObject, Tokens } from './echart.types';

const T: Tokens = {
  family: 'Sans',
  categorical: [],
  sequential: ['#s1', '#s2', '#s3'],
  text: '#000',
  textSecondary: '#111',
  inverse: '#fff',
  textInverse: '#eee',
  surface: '#ffffff',
  sunken: '#ddd',
  subtle: '#ccc',
  border: '#bbb',
  strong: '#222',
  sizeSm: 12,
  sizeMd: 14,
  weightMd: 500,
  thin: 1,
  thick: 3,
  s050: 2,
  s100: 4,
  s150: 6,
  s200: 8,
  s300: 12,
  s400: 16,
  radius: 4,
  panelRadius: 8,
  shadow: 'none',
  layer: '1',
  selected: 1,
  hover: 1,
  duration: 300,
  durationFast: 100,
};
const PALETTE = ['#p1', '#p2', '#p3'];
const ctx = (boxWidth = 600) => ({ t: T, palette: PALETTE, boxWidth });

describe('the color settings of an option', () => {
  it('are removed at every depth and reported, while data arrays and other settings stay', () => {
    const data = [1, 2, 3];
    const { value, found } = stripColors({
      color: ['red'],
      series: [{ type: 'line', data, lineStyle: { color: 'red', width: 2 }, label: { color: 'blue', show: true } }],
    });
    expect(found).toBe(true);
    expect(value).toEqual({ series: [{ type: 'line', data, lineStyle: { width: 2 }, label: { show: true } }] });
    const [first] = (value as { series: Array<{ data: number[] }> }).series;
    expect(first?.data).toBe(data);
    expect(stripColors({ series: [] }).found).toBe(false);
  });
});

describe('the option that is drawn', () => {
  it('colors the sequential scale and the first Sankey column from the tokens, and leaves the later columns neutral', () => {
    const { option } = buildOption(
      {
        visualMap: { min: 0, max: 5, inRange: { color: ['red'] } },
        series: [
          {
            type: 'sankey',
            data: [{ name: 'a' }, { name: 'b' }, { name: 'c' }],
            links: [
              { source: 'a', target: 'c' },
              { source: 'b', target: 'c' },
            ],
          },
        ],
      },
      ctx(),
    );
    expect(option.visualMap).toEqual([{ min: 0, max: 5, inRange: { color: ['#s1', '#s2', '#s3'] } }]);
    const [sankey] = option.series as OptionObject[];
    expect(sankey?.data).toEqual([{ name: 'a', itemStyle: { color: '#p1' } }, { name: 'b', itemStyle: { color: '#p2' } }, { name: 'c' }]);
  });
});

describe('an option for several widths', () => {
  it('has its base drawn in full, and each media option only in the parts it changes, all without color settings', () => {
    const built = buildOption(
      {
        baseOption: { legend: { data: ['a'] }, series: [{ type: 'line', color: 'red' }] },
        media: [{ query: { maxWidth: 400 }, option: { legend: { show: false }, visualMap: { min: 0 } } }],
      },
      ctx(),
    );
    expect(built.removedColors).toBe(true);
    expect(built.option.baseOption).toMatchObject({ animation: true, legend: { data: ['a'], itemHeight: T.thick }, series: [{ type: 'line' }] });
    expect(built.option.media).toEqual([
      { query: { maxWidth: 400 }, option: { legend: { show: false }, visualMap: [{ min: 0, inRange: { color: T.sequential } }] } },
    ]);
    expect(built.room).toBeGreaterThan(0);
  });

  it('gives each of several legends the key of a line, and a legend beside bars the usual key', () => {
    const legends = (type: string): unknown =>
      buildOption({ legend: [{ left: 0 }, { right: 0, itemHeight: 9 }], series: [{ type }] }, ctx()).option.legend;
    expect(legends('line')).toEqual([
      { left: 0, itemHeight: T.thick },
      { right: 0, itemHeight: 9 },
    ]);
    expect(legends('bar')).toEqual([{ left: 0 }, { right: 0, itemHeight: 9 }]);
  });
});

describe('the room for the legend and the zoom slider', () => {
  const names = Array.from({ length: 12 }, (_, i) => `Series number ${i}`);

  it('moves the grid below a legend of two rows or more and above a data zoom slider, and keeps the grid settings of the option', () => {
    const tall = prepareOption({ legend: { data: names }, grid: { left: 5 }, series: [] }, ctx(200), true).option;
    expect(Number(Reflect.get(tall.grid as object, 'top'))).toBeGreaterThan(T.s400 + T.s150);
    expect(tall.grid).toMatchObject({ left: 5 });
    const slider = prepareOption({ dataZoom: [{ type: 'slider' }], series: [] }, ctx(), true).option;
    expect(slider.grid).toEqual({ bottom: 24 });
    expect(prepareOption({ series: [] }, ctx(), true).option.grid).toBeUndefined();
  });
});

describe('the zoom range after a redraw', () => {
  it('is put back on the data zoom of the option or of its base option, and an option with no data zoom is returned as it is', () => {
    const range = [{ start: 20, end: 60 }];
    expect(withZoom({ dataZoom: [{ type: 'slider', start: 0, end: 100 }] }, range)).toEqual({ dataZoom: [{ type: 'slider', start: 20, end: 60 }] });
    expect(withZoom({ baseOption: { dataZoom: { type: 'inside' } }, media: [] }, range)).toEqual({
      baseOption: { dataZoom: [{ type: 'inside', start: 20, end: 60 }] },
      media: [],
    });
    const plain = { series: [] };
    expect(withZoom(plain, range)).toBe(plain);
    expect(withZoom({ dataZoom: [{ start: 1 }] }, [])).toEqual({ dataZoom: [{ start: 1 }] });
  });
});
