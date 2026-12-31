// The page of what all charts share, at the top of the charts in the browser of the library: their common settings and the formats of their data. Taken from
// the description of the library. Decided here, without a file.
import { CHART_PALETTES } from '../../config/names.ts';
import type { Component, LibraryDescription } from '../../boundaries/library-description.ts';
import { senderOf } from './event-story.ts';
import type { Sender } from './event-story.ts';
import { labelOf } from './item-links.ts';
import { literal } from './story-file.ts';
import type { StoryFile } from './story-file.ts';

const CATEGORY = 'data-visualization';
const TITLE = 'All charts';

/** One format of data, with the charts that take it. */
export interface FormatRow {
  readonly name: string;
  readonly holds: string;
  readonly example: string;
  readonly charts: readonly Sender[];
}

/** What the page of the charts draws. */
export interface ChartPage {
  readonly prefix: string;
  /** The settings that every chart has, with what they do. */
  readonly settings: readonly { readonly name: string; readonly description: string }[];
  readonly formats: readonly FormatRow[];
  readonly palettes: readonly { readonly name: string; readonly use: string }[];
  /** The charts of the live sample, with the type of the chart that has more than one. They draw the same data. */
  readonly sample: readonly { readonly tag: string; readonly title: string; readonly type?: string }[];
}

interface Format {
  readonly name: string;
  readonly holds: string;
  readonly example: string;
  readonly items: readonly string[];
}

/** The formats of data, and the items that take each. A chart that is in none of them fails the test of this file. */
export const FORMATS: readonly Format[] = [
  {
    name: 'One value for each label',
    holds:
      'A list of labels, each with one number. A label can be a day, written as YYYY-MM-DD. In `treemap`, a label can have `children` in place of a number, to any depth, and in `pyramid-chart` a level can have them to be split into parts.',
    example: "[{ label: 'Storage', value: 41200 }]",
    items: ['chart', 'funnel-chart', 'pie-chart', 'progress-chart', 'proportion-bar', 'pyramid-chart', 'radial-chart', 'treemap', 'waterfall-chart'],
  },
  {
    name: 'Several values for each label',
    holds:
      'A list of labels, each with a number for every key. The setting `series` gives each key its name: `[{ key, label }]`. In `chart` and `radial-chart`, a series can have its own `type` too.',
    example: "[{ label: '2026-10-01', values: { web: 420, phone: 180 } }]",
    items: ['chart', 'radar-chart', 'radial-chart', 'heatmap'],
  },
  {
    name: 'A range for each label',
    holds: 'The same list, with fixed keys: `low` and `high`, and for a candlestick chart `open` and `close` as well.',
    example: "[{ label: 'Lima', values: { low: 15, high: 27 } }]",
    items: ['range-bar-chart', 'candlestick-chart'],
  },
  {
    name: 'Ranges of time with a status',
    holds: 'A list of the ranges that were not operational, exact to the minute. The settings `start` and `end` say which period the strip shows.',
    example: "[{ start: '2026-09-08T02:10Z', end: '2026-09-08T04:25Z', status: 'outage' }]",
    items: ['status-strip'],
  },
  {
    name: 'A status for each cell',
    holds: 'A list of cells, each with the key of its row, the key of its column, and a status.',
    example: "[{ row: 'login', column: 'monday', status: 'approved' }]",
    items: ['matrix-grid'],
  },
  {
    name: 'Points',
    holds: 'A list of things, each with a number for both directions. A bubble has a `size` as well. `series` names the group that it belongs to.',
    example: "[{ label: 'Billing', x: 12, y: 340, series: 'core' }]",
    items: ['scatter-plot', 'bubble-chart'],
  },
  {
    name: 'Links',
    holds: 'A list of amounts that go from one thing to another.',
    example: "[{ from: 'Visitors', to: 'Trial', value: 1200 }]",
    items: ['alluvial-chart'],
  },
  {
    name: 'Tasks',
    holds: 'A list of things that take time, each with its first and its last day.',
    example: "[{ id: 'design', label: 'Design', start: '2026-10-01', end: '2026-10-14' }]",
    items: ['gantt-chart'],
  },
  {
    name: 'Regions',
    holds: 'A list of countries or states by their code, each with one number.',
    example: "[{ id: 'US', value: 9800 }]",
    items: ['region-map'],
  },
  { name: 'One number', holds: 'No list. The setting `value` holds the number.', example: '72', items: ['gauge'] },
];

// These draw the same data, so a person can compare them on the page.
const SAMPLE: readonly { readonly item: string; readonly title: string; readonly type?: string }[] = [
  { item: 'chart', title: 'Bars', type: 'bar' },
  { item: 'chart', title: 'Lines', type: 'line' },
  { item: 'chart', title: 'Areas', type: 'area' },
  { item: 'radial-chart', title: 'Radial bars', type: 'bar' },
  { item: 'radial-chart', title: 'Radial lines', type: 'line' },
  { item: 'radar-chart', title: 'Radar chart' },
  { item: 'heatmap', title: 'Heatmap' },
];

/** The sets of colors, with what each is for. */
export const PALETTES: Readonly<Record<(typeof CHART_PALETTES)[number], string>> = {
  standard: 'Eight hues that are easy to tell apart. The start setting.',
  brand: 'The colors of the brand first, then hues that go with them.',
  vivid: 'The same hues with as much color as a screen can show.',
  muted: 'The same hues with less color, for a page where the chart is not the main thing.',
  contrast: 'Darker on a light page and lighter on a dark one, for the best contrast.',
  monochrome: 'Shades of the brand color. Best for up to four series.',
  grayscale: 'Shades of gray, for print. Best for up to four series.',
};

// The data has a table of its own, and a chart sets skeletonActive itself.
const NOT_SHARED: readonly string[] = ['data', 'series', 'skeletonActive'];

const settingsOf = (charts: readonly Component[]): ChartPage['settings'] =>
  (charts[0]?.properties ?? [])
    .filter(({ name }) => !NOT_SHARED.includes(name) && charts.every(({ properties }) => properties.some((one) => one.name === name)))
    .map(({ name, description }) => ({ name, description }));

/** What the page of the charts says of a library. A library without charts has no such page. */
export function chartPageOf({ prefix, items }: LibraryDescription): ChartPage | undefined {
  const charts = items.flatMap((item) =>
    item.components
      .filter(({ events }) => item.category === CATEGORY && events.some(({ name }) => name === `${prefix}-point-focus`))
      .map((component) => ({ item, component, sender: senderOf(item, component) })),
  );
  if (charts.length === 0) {
    return undefined;
  }
  const named = (names: readonly string[]): typeof charts => names.flatMap((id) => charts.filter(({ item }) => item.id === id));
  return {
    prefix,
    settings: settingsOf(charts.map(({ component }) => component)),
    formats: FORMATS.map(({ items: ids, ...format }) => ({ ...format, charts: named(ids).map(({ sender }) => sender) })).filter(
      (format) => format.charts.length > 0,
    ),
    palettes: CHART_PALETTES.map((name) => ({ name, use: PALETTES[name] })),
    sample: SAMPLE.flatMap(({ item, title, type }) =>
      named([item]).map(({ component }) => ({ tag: component.tag, title, ...(type === undefined ? {} : { type }) })),
    ),
  };
}

/** The file of the page of the charts. Its name puts it before the pages of the single charts. */
export function chartStories(library: LibraryDescription): readonly StoryFile[] {
  const page = chartPageOf(library);
  return page === undefined
    ? []
    : [
        {
          path: `components/${CATEGORY}/all-charts.stories.js`,
          text: [
            "import { showCharts } from '../../../charts-page.js';",
            '',
            `export default { title: 'Components/${labelOf(CATEGORY)}/${TITLE}', parameters: { controls: { disable: true } } };`,
            '',
            `const page = ${literal(page)};`,
            `export const AllCharts = { name: '${TITLE}', render: () => showCharts(page) };`,
            '',
          ].join('\n'),
        },
      ];
}
