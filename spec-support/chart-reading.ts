// How every chart is read with the keyboard, checked the same way for each one: the arrow keys go through its values in order, the tooltip and the
// text for a screen reader say the same value, and Escape hides it. A
// reading of a value that is no longer in the data goes away.
import { brokenIn } from './broken-values.ts';
import { expect, it, vi } from 'vitest';
import { z } from 'zod';
import { rendered } from './mount.ts';
import { mountSample } from './mount-sample.ts';
import type { Sample, SampleValue, SettingValue } from './sample.ts';
import { allInside, heard, inside, point, press, textsOf } from './user.ts';

/**
 * Where a chart differs from the others: the area that takes the keys, what the right arrow
 * does on the last value, and whether the chart says "No data" of a place whose value is gone.
 */
export interface Reading {
  readonly plot?: string;
  readonly atEnd?: 'starts again' | 'stays';
  readonly keepsPlaces?: boolean;
}

// Where a pointer may find a value: at the center of the first circle of the drawing, in the middle of the drawing, and near its top.
function placesIn(host: HTMLElement, plot: string): Array<{ mark: HTMLElement; clientX: number; clientY: number }> {
  const [circle] = allInside(host, `${plot} svg circle`);
  const center = circle ? [{ clientX: Number(circle.getAttribute('cx')), clientY: Number(circle.getAttribute('cy')) }] : [];
  const places = [...center, { clientX: 450, clientY: 120 }, { clientX: 450, clientY: 10 }];
  return allInside(host, `${plot} svg, ${plot} svg *`).flatMap((mark) => places.map((place) => ({ mark, ...place })));
}

const TOLD = z.strictObject({
  index: z.number(),
  label: z.string(),
  series: z.string().optional(),
  value: z.number().nullable().optional(),
  values: z.record(z.string(), z.number().nullable().optional()).optional(),
});

/** The interface that every chart has, whatever its type: the event with one shape, and a setting for each thing that may be shown or left out. */
function checkInterface(samples: readonly Sample[], plot: string): void {
  it('takes notes, reference lines and the settings that leave a part out, and tells the page a value, as every other chart does', async () => {
    const [sample] = samples;
    if (sample === undefined) {
      throw new Error('The chart has no sample');
    }
    const host = await mountSample({ ...sample, settings: { ...sample.settings, annotations: [], references: [] } });
    const told = heard(host, 'cf-point-focus');
    await press(inside(host, plot), 'ArrowRight');
    const reached = TOLD.parse(told[0]);
    expect(allInside(host, '[part="tooltip"]')).toHaveLength(1);
    const read = textsOf(host, '[aria-live="polite"]').join('');
    const set = async (settings: Readonly<Record<string, SettingValue>>): Promise<void> => {
      for (const [name, value] of Object.entries(settings)) {
        Reflect.set(host, name, value);
      }
      await rendered();
    };
    await set({ hideTooltip: true });
    expect([allInside(host, '[part="tooltip"]').length, textsOf(host, '[aria-live="polite"]').join('')]).toEqual([0, read]);
    await set({ hideTable: true, hideLegend: true, hideAxes: true });
    expect(allInside(host, '[part="table"], [part="legend"]')).toHaveLength(0);
    expect(allInside(host, '.cf-chart-axis--bare')).toHaveLength(1);
    await press(inside(host, plot), 'Escape');
    const value = reached.value ?? Object.values(reached.values ?? {}).find((one) => typeof one === 'number') ?? 1;
    await set({
      annotations: [{ at: reached.label, ...(reached.series === undefined ? {} : { series: reached.series }), text: 'Launch' }],
      references: [{ value, label: 'Goal' }],
    });
    const shown = textsOf(host, 'figure').join('');
    expect([shown.includes('Launch'), shown.includes('Goal')]).toEqual([true, true]);
  });
}

/** Five tests: the interface of every chart, the first sample of a chart is read with the keyboard, and with a pointer, and every sample is drawn with unusual data. */
export function checkReading(
  samples: readonly Sample[],
  { plot = '[part="plot"]', atEnd = 'starts again', keepsPlaces = false }: Reading = {},
): void {
  checkInterface(samples, plot);

  it('draws the first line of each text where the text is placed', async () => {
    for (const sample of samples) {
      const host = await mountSample(sample);
      // A `dy` on the first line replaces the `dy` of the text around it, which then stands too high.
      expect(allInside(host, 'text[dy] > tspan[dy="0"]:first-child')).toEqual([]);
    }
  });

  it('reads its values with the arrow keys, and shows none after Escape or when the value is gone', async () => {
    const [sample] = samples;
    if (sample === undefined) {
      throw new Error('The chart has no sample');
    }
    const host = await mountSample(sample);
    const told = heard(host, 'cf-point-focus');
    const reading = (): string => textsOf(host, '[aria-live="polite"]').join('');
    const after = async (keys: string | string[]): Promise<string> => {
      await press(inside(host, plot), keys);
      return reading();
    };
    expect(reading()).toBe('');
    const first = await after('ArrowRight');
    expect(first).not.toBe('');
    expect(allInside(host, '[part="tooltip"]')).toHaveLength(1);
    const second = await after('ArrowRight');
    expect(second).not.toBe(first);
    expect(await after('ArrowLeft')).toBe(first);
    const last = await after('End');
    expect(last).not.toBe(first);
    expect(await after('ArrowRight')).toBe(atEnd === 'stays' ? last : first);
    expect(await after('Home')).toBe(first);
    expect(await after('Escape')).toBe('');
    expect(allInside(host, '[part="tooltip"]')).toHaveLength(0);
    expect(told.length > 0).toBe(true);
    if (keepsPlaces || !Array.isArray(sample.settings?.['data'])) {
      return;
    }
    expect(await after('End')).toBe(last);
    Reflect.set(host, 'data', []);
    await rendered();
    expect(reading()).toBe('');
  });

  it('reads the value under the pointer until the pointer leaves, and the value that a finger touches', async () => {
    const [sample] = samples;
    if (sample === undefined) {
      throw new Error('The chart has no sample');
    }
    const host = await mountSample(sample);
    const reading = (): string => textsOf(host, '[aria-live="polite"]').join('');
    const found: ReturnType<typeof placesIn> = [];
    for (const { mark, clientX, clientY } of placesIn(host, plot)) {
      for (const name of ['pointerenter', 'pointermove']) {
        if (reading() !== '') {
          continue;
        }
        await point(mark, name, { clientX, clientY });
        if (reading() !== '') {
          found.push({ mark, clientX, clientY });
        }
      }
    }
    const [place] = found;
    if (place === undefined) {
      throw new Error('No place of the chart gives a reading');
    }
    const read = reading();
    await point(inside(host, plot), 'pointerleave');
    expect(reading()).toBe('');
    // A finger enters and goes down in one place, and sends no move.
    for (const name of ['pointerenter', 'pointerdown']) {
      await point(place.mark, name, place);
    }
    expect(reading()).toBe(read);
  });

  it('draws data with a missing, zero or negative value, and a single row', async () => {
    const broken: string[] = [];
    for (const sample of samples) {
      broken.push(...(await brokenBy(sample, plot)).map((found) => `${sample.name}: ${found}`));
    }
    expect(broken).toEqual([]);
  });
}

type Row = { readonly [key: string]: SampleValue };
const isRow = (row: SampleValue | undefined): row is Row => typeof row === 'object' && row !== null && !Array.isArray(row);

// The row with the change made to its value, or to each of its values when it has several.
function withValues(row: SampleValue, change: (value: SampleValue) => SampleValue): SampleValue {
  if (!isRow(row)) {
    return typeof row === 'number' ? change(row) : row;
  }
  const inner = row['values'];
  const changed: Record<string, SampleValue> = { ...row };
  if (isRow(inner)) {
    changed['values'] = Object.fromEntries(Object.entries(inner).map(([key, value]) => [key, change(value ?? null)]));
  }
  if ('value' in row) {
    changed['value'] = change(row['value'] ?? null);
  }
  return changed;
}

const negative = (value: SampleValue): SampleValue => (typeof value === 'number' ? -value : value);

// The data a page may have besides the usual: each by name, made from the data of a sample.
const UNUSUAL: Readonly<Record<string, (data: readonly SampleValue[]) => SampleValue[]>> = {
  'the first value is missing': (data) => data.map((row, i) => (i === 0 ? withValues(row, () => null) : row)),
  'the last value is missing': (data) => data.map((row, i) => (i === data.length - 1 ? withValues(row, () => null) : row)),
  'every value is missing': (data) => data.map((row) => withValues(row, () => null)),
  'every value is zero': (data) => data.map((row) => withValues(row, () => 0)),
  'values are negative': (data) => data.map((row, i) => (i % 2 === 0 ? withValues(row, negative) : row)),
  'there is one row': (data) => data.slice(0, 1),
};

/** The unusual data that the chart of the sample does not draw, or draws with a place or a text that could not be computed, also while its first value is read. */
export async function brokenBy(sample: Sample, plot: string): Promise<string[]> {
  const data = sample.settings?.['data'];
  if (!Array.isArray(data)) {
    return [];
  }
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  const broken: string[] = [];
  for (const [name, change] of Object.entries(UNUSUAL)) {
    errors.mockClear();
    const host = await mountSample(sample, { data: change(data) });
    const area = allInside(host, plot)[0];
    if (area !== undefined) {
      await press(area, 'ArrowRight');
    }
    const [error] = errors.mock.calls;
    const found = error === undefined ? brokenIn(host.shadowRoot?.innerHTML ?? '')[0] : String(error);
    if (found !== undefined) {
      broken.push(`${name}: ${found}`);
    }
  }
  errors.mockRestore();
  return broken;
}

/** Presses each key on the plot, and gives the live text after each key and every cf-point-focus detail. */
export async function readKeys(host: HTMLElement, keys: readonly string[]): Promise<{ texts: string[]; told: SettingValue[] }> {
  const told = heard(host, 'cf-point-focus');
  const texts: string[] = [];
  for (const key of keys) {
    await press(inside(host, '[part="plot"]'), key);
    texts.push(textsOf(host, '[aria-live="polite"]').join(''));
  }
  return { texts, told };
}

const detailSchema = z.object({ index: z.json() });

/** The index of each cf-point-focus detail. */
export const indexesOf = (told: readonly SettingValue[]): SampleValue[] => told.map((detail) => detailSchema.parse(detail).index);
