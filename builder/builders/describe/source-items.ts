// What the source says of an item of the library, for the description of the library: its title, its classes, its samples in the names of a config, and
// the sentence at the top of its stylesheet. Decided here, without a file. The edge that reads the files is read-source-items.ts.
import { sampleSchema } from '../../../spec-support/sample.ts';
import type { Sample } from '../../../spec-support/sample.ts';
import type { Classes } from '../../boundaries/library-description.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

/** The titles that are not the words of the id with a capital first letter. */
const TITLES: Readonly<Record<string, string>> = {
  'burn-down-chart': 'Burn-down chart',
  'burn-up-chart': 'Burn-up chart',
  'drill-down': 'Drill-down',
  echart: 'ECharts chart',
  'in-page-navigation': 'In-page navigation',
  'key-value-list': 'Key-value list',
  'kpi-slide': 'KPI slide',
  'kpi-strip': 'KPI strip',
  'multi-series-line-chart': 'Multi-series line chart',
  'multi-step-form': 'Multi-step form',
  'one-pager': 'One-pager',
  'sign-in-page': 'Sign-in page',
  'three-column-slide': 'Three-column slide',
  'two-column-document': 'Two-column document',
  'two-column-slide': 'Two-column slide',
};

/** The title of an item, from its id. */
export function titleOf(id: string): string {
  const words = id.replaceAll('-', ' ');
  return TITLES[id] ?? words.charAt(0).toUpperCase() + words.slice(1);
}

const COMMENT = /\/\*[\s\S]*?\*\//g;

const isVariant = (name: string): boolean => name.includes('--');

/** The classes that the stylesheets of an item define, by what each names. `prefix` is the prefix of the names in the stylesheets. */
export function classesOf(sheets: readonly string[], prefix: string): Classes {
  const text = sheets.join('\n').replace(COMMENT, '');
  const names = [...new Set([...text.matchAll(new RegExp(`\\.(${prefix}-[A-Za-z0-9_-]+)`, 'g'))].map((found) => found[1] ?? ''))].toSorted();
  const isElement = (name: string): boolean => name.includes('__') && !isVariant(name);
  return {
    blocks: names.filter((name) => !isVariant(name) && !isElement(name)),
    elements: names.filter(isElement),
    variants: names.filter(isVariant),
  };
}

/** The documentation comment of a stylesheet, as one line. */
export function descriptionIn(sheet: string): string | undefined {
  const comment = /\/\*\*([\s\S]*?)\*\//.exec(sheet)?.[1];
  return comment
    ?.replace(/^\s*\*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** A sample in the names of a config. `rename` gives a text of the source in those names; it knows a setting by the way a component reads it. */
export function renameSample(sample: Sample, rename: (text: string) => string): Sample {
  const setting = (name: string): string => rename(`this.${name}`).slice('this.'.length);
  const inNames = <Value>(settings: Readonly<Record<string, Value>>): Record<string, Value> =>
    Object.fromEntries(Object.entries(settings).map(([name, value]) => [setting(name), value]));
  const texts = sampleSchema.parse(JSON.parse(JSON.stringify(sample), (_, value: JsonValue) => (typeof value === 'string' ? rename(value) : value)));
  return {
    ...texts,
    ...(texts.settings && { settings: inNames(texts.settings) }),
    ...(texts.inner && { inner: Object.fromEntries(Object.entries(texts.inner).map(([name, settings]) => [name, inNames(settings)])) }),
  };
}
