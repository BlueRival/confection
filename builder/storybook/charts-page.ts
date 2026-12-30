// Draws the page of what all charts share: one way to use every chart, a sample to try it with, the settings, and the formats of the data.
import type { ChartPage } from '../builders/storybook/chart-story.ts';
import type { SampleValue } from '../../spec-support/sample.ts';
import { make } from './dom.ts';
import { block, code, listOf, marked, table } from './page-parts.ts';

const SERIES = [
  { key: 'web', label: 'Web' },
  { key: 'phone', label: 'Phone' },
];
const DATA = [
  { label: 'Mon', values: { web: 420, phone: 180 } },
  { label: 'Tue', values: { web: 510, phone: 160 } },
  { label: 'Wed', values: { web: 480, phone: 210 } },
  { label: 'Thu', values: { web: 610, phone: 190 } },
  { label: 'Fri', values: { web: 570, phone: 240 } },
];

/** What a person can switch in the sample: the text of the choice, whether it is on at first, and the setting for each state. */
interface Choice {
  readonly text: string;
  readonly first: boolean;
  readonly settings: (on: boolean) => Readonly<Record<string, SampleValue>>;
}

const CHOICES: readonly Choice[] = [
  { text: 'Tooltip', first: true, settings: (on) => ({ hideTooltip: !on }) },
  { text: 'Table of the data', first: true, settings: (on) => ({ hideTable: !on }) },
  { text: 'Legend', first: true, settings: (on) => ({ hideLegend: !on }) },
  { text: 'Axes', first: true, settings: (on) => ({ hideAxes: !on }) },
  { text: 'Note on a value', first: false, settings: (on) => ({ annotations: on ? [{ at: 'Thu', series: 'web', text: 'Newsletter sent' }] : [] }) },
  { text: 'Reference line', first: false, settings: (on) => ({ references: on ? [{ value: 550, label: 'Goal' }] : [] }) },
];

function checkbox({ text, first }: Choice): { readonly label: HTMLElement; readonly input: HTMLInputElement } {
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = first;
  return { label: make('label', '', input, ` ${text}`), input };
}

function choiceList(names: readonly string[]): HTMLSelectElement {
  const list = document.createElement('select');
  list.append(...names.map((name) => new Option(name)));
  return list;
}

// The sample: one set of data and settings, given to whichever chart is chosen.
function trySample({ sample, palettes }: ChartPage): readonly HTMLElement[] {
  const list = choiceList(sample.map(({ title }) => title));
  const colors = choiceList(palettes.map(({ name }) => name));
  const choices = CHOICES.map((choice) => ({ ...choice, ...checkbox(choice) }));
  const place = make('div', '');
  const draw = (): void => {
    const { tag, type } = sample.find(({ title }) => title === list.value) ?? { tag: 'div' };
    const chart = document.createElement(tag);
    const chosen = choices.map(({ input, settings }) => settings(input.checked));
    Object.assign(
      chart,
      { label: 'Orders this week', summary: 'Friday had the most orders, with 810 in total.', series: SERIES, data: DATA },
      type && { type },
      { palette: colors.value },
      ...chosen,
    );
    place.replaceChildren(chart);
  };
  const controls = make(
    'p',
    'browser-choices',
    make('label', '', 'Chart ', list),
    make('label', '', 'Palette ', colors),
    ...choices.map(({ label }) => label),
  );
  controls.addEventListener('change', draw);
  draw();
  return [
    make('h2', '', 'Try it'),
    make('p', '', 'Choose another chart. The data and the settings stay the same, and only the drawing changes.'),
    controls,
    place,
  ];
}

const first = (prefix: string): readonly HTMLElement[] => [
  make('h2', '', 'Draw a chart'),
  make(
    'p',
    '',
    ...marked(
      `Add the tag \`${prefix}-chart\` to your HTML and set its label. In JavaScript, give each group a key and a display name in \`chart.series\`. Use those keys in \`chart.data\` to set the values.`,
    ),
  ),
  block(
    `<${prefix}-chart label="Orders this week"></${prefix}-chart>`,
    '',
    `const chart = document.querySelector('${prefix}-chart');`,
    "chart.series = [{ key: 'web', label: 'Web' }, { key: 'phone', label: 'Phone' }];",
    "chart.data = [{ label: 'Thu', values: { web: 610, phone: 190 } }];",
  ),
];

const extras = (): readonly HTMLElement[] => [
  make('h2', '', 'Add a note or a line to compare with'),
  make(
    'p',
    '',
    ...marked(
      'A note says something about one value: `at` is the label of the value, and `series` is the key of its series. A reference line marks a number to compare with, such as a budget. A chart that has no place for them in its drawing writes them as text under it.',
    ),
  ),
  block("chart.annotations = [{ at: 'Thu', series: 'web', text: 'Newsletter sent' }];", "chart.references = [{ value: 550, label: 'Goal' }];"),
];

const settings = ({ settings: rows }: ChartPage): readonly HTMLElement[] => [
  make('h2', '', 'Settings of every chart'),
  make('p', '', 'The tooltip, the table, the legend and the axes are there unless you leave them out.'),
  table(
    ['Setting', 'What it does'],
    rows.map(({ name, description }) => [[code(name)], marked(description)]),
  ),
];

// The same drawings in every set of colors: the series, the steps of an amount, and the states.
const MANY = Array.from({ length: 8 }, (_, i) => ({ key: `s${i + 1}`, label: `Series ${i + 1}` }));
const MANY_DATA = ['Mon', 'Tue', 'Wed'].map((label, day) => ({
  label,
  values: Object.fromEntries(MANY.map(({ key }, i) => [key, 20 + ((i * 7 + day * 11) % 23)])),
}));
const HEAT = ['North', 'South'].map((label, row) => ({ label, values: Object.fromEntries(MANY.map(({ key }, i) => [key, i * 10 + row * 6])) }));

// A strip of 11 days with one block of each status.
const STATE_DATA = ['degraded', 'partial', 'outage', 'maintenance', 'nodata'].map((status, i) => {
  const day = `2026-10-${String(2 * i + 2).padStart(2, '0')}`;
  return { start: day, end: day, status };
});

const drawn = (tag: string, values: Readonly<Record<string, SampleValue>>): HTMLElement => Object.assign(document.createElement(tag), values);

const paletteCard = (prefix: string, { name, use }: ChartPage['palettes'][number]): HTMLElement => {
  const quiet = { palette: name, hideTable: true, size: 'sm' };
  return make(
    'div',
    'browser-palette',
    make('h3', '', code(name)),
    make('p', '', use),
    drawn(`${prefix}-chart`, { ...quiet, label: `Series in ${name}`, series: MANY, data: MANY_DATA, stacked: true }),
    drawn(`${prefix}-heatmap`, { ...quiet, label: `Amounts in ${name}`, series: MANY, data: HEAT }),
    drawn(`${prefix}-status-strip`, { ...quiet, label: `States in ${name}`, start: '2026-10-01', end: '2026-10-11', data: STATE_DATA }),
  );
};

const colors = ({ prefix, palettes }: ChartPage): readonly HTMLElement[] => [
  make('h2', '', 'Choose the colors'),
  make(
    'p',
    '',
    ...marked(
      'A palette is a set of colors for series, amounts and states. Every palette is made from the colors of the brand, in light and dark. `chart.defaultPalette` in the brand file sets the palette of all charts, `palette` sets it for one chart, and `color` in a series gives that series one of the eight colors of the palette. Without a `color`, the first series takes the first color, the second series the second, and so on, in every chart.',
    ),
  ),
  block("chart.palette = 'vivid';", "chart.series = [{ key: 'web', label: 'Web', color: 3 }, { key: 'phone', label: 'Phone' }];"),
  make('div', 'browser-palettes', ...palettes.map((palette) => paletteCard(prefix, palette))),
];

const formats = ({ formats: rows }: ChartPage): readonly HTMLElement[] => [
  make('h2', '', 'Formats of the data'),
  make(
    'p',
    '',
    ...marked(
      'Find your chart in the last column and check which fields it needs. Use `data` for a list and `value` for the gauge. Use `null` for a missing value.',
    ),
  ),
  table(
    ['Format', 'What it holds', 'Example', 'Charts'],
    rows.map(({ name, holds, example, charts }) => [[name], marked(holds), [code(example)], listOf(charts)]),
  ),
];

const event = (prefix: string): readonly HTMLElement[] => [
  make('h2', '', 'When a chart value gets focus'),
  make(
    'p',
    '',
    ...marked(
      `Every chart sends \`${prefix}-point-focus\` when the pointer or the arrow keys reach a value. \`detail\` holds the \`label\`, and the \`series\` and the \`value\` when there is one. Where several series are read together, \`values\` holds the number of each.`,
    ),
  ),
  block(`chart.addEventListener('${prefix}-point-focus', (event) => {`, '  console.log(event.detail.label, event.detail.value);', '});'),
];

/** The page of what all charts share. */
export const showCharts = (page: ChartPage): HTMLElement =>
  make(
    'div',
    'browser-page',
    make('h1', '', 'All charts'),
    make(
      'p',
      '',
      'Confection draws charts from the data you supply. This page shows which settings the charts share and which data formats each chart accepts.',
    ),
    ...first(page.prefix),
    ...(page.sample.length > 0 ? trySample(page) : []),
    ...settings(page),
    ...extras(),
    ...colors(page),
    ...formats(page),
    ...event(page.prefix),
  );
