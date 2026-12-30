// The page of what all charts share: the settings that each of them has, and the formats of data with the charts that take them.
import { describe, expect, it } from 'vitest';
import type { Component, Item, LibraryDescription } from '../../boundaries/library-description.ts';
import { CHART_PALETTES } from '../../config/names.ts';
import { chartPageOf, chartStories } from './chart-story.ts';

const NO_CLASSES = { blocks: [], elements: [], variants: [] };
const setting = (name: string): Component['properties'][number] => ({ name, type: 'string', default: '', description: `About ${name}.` });
const itemOf = (id: string, names: readonly string[], event = 'x-point-focus'): Item => ({
  id,
  title: `The ${id}`,
  category: 'data-visualization',
  classes: NO_CLASSES,
  tokens: [],
  samples: ['1', '2', '3'].map((name) => ({ name, html: '<hr>' })),
  description: 'x',
  components: [
    {
      tag: `x-${id}`,
      description: 'x',
      properties: names.map(setting),
      methods: [],
      slots: [],
      parts: [],
      types: [],
      uses: [],
      events: [{ name: event, detail: 'void', bubbles: true, cancelable: false, composed: true, description: 'x' }],
    },
  ],
});
const libraryOf = (...items: readonly Item[]): LibraryDescription => ({
  prefix: 'x',
  baseClasses: NO_CLASSES,
  icons: ['add'],
  examples: [],
  tokens: [],
  palette: [],
  codeColors: [],
  items,
});

const LIBRARY = libraryOf(
  itemOf('chart', ['data', 'series', 'label', 'stacked']),
  itemOf('scatter-plot', ['data', 'series', 'label', 'xLabel']),
  itemOf('legend', ['items'], 'x-toggle'),
);

describe('the page of what all charts share', () => {
  it('lists the settings that every chart has, and leaves out the data and what only some have', () => {
    expect(chartPageOf(LIBRARY)?.settings).toEqual([{ name: 'label', description: 'About label.' }]);
  });

  it('lists the formats that the library has charts for, each chart with its page', () => {
    expect(chartPageOf(LIBRARY)?.formats.map(({ name, charts }) => [name, charts.map(({ tag }) => tag)])).toEqual([
      ['One value for each label', ['x-chart']],
      ['Several values for each label', ['x-chart']],
      ['Points', ['x-scatter-plot']],
    ]);
    expect(chartPageOf(LIBRARY)?.sample).toEqual([
      { tag: 'x-chart', title: 'Bars', type: 'bar' },
      { tag: 'x-chart', title: 'Lines', type: 'line' },
      { tag: 'x-chart', title: 'Areas', type: 'area' },
    ]);
  });

  it('lists every set of colors with what it is for', () => {
    const palettes = chartPageOf(LIBRARY)?.palettes ?? [];
    expect(palettes.map(({ name }) => name)).toEqual([...CHART_PALETTES]);
    expect(palettes.every(({ use }) => use.endsWith('.'))).toBe(true);
  });

  it('is the first file of the charts, and absent from a library without charts', () => {
    const [story] = chartStories(LIBRARY);
    expect(story?.path).toBe('components/data-visualization/all-charts.stories.js');
    expect(story?.text).toContain("title: 'Components/Data visualization/All charts'");
    expect(chartStories(libraryOf(itemOf('legend', ['items'], 'x-toggle')))).toEqual([]);
  });
});
