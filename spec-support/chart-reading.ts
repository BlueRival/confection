// How every chart is read with the keyboard, checked the same way for each one: the arrow keys go through its values in order, the tooltip and the
// text for a screen reader say the same value, and Escape hides it. A
// reading of a value that is no longer in the data goes away.
import { expect, it } from 'vitest';
import { rendered } from './mount.ts';
import { mountSample } from './mount-sample.ts';
import type { Sample } from './sample.ts';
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

/** Two tests: the first sample of a chart is read with the keyboard, and with a pointer. */
export function checkReading(samples: readonly Sample[], { plot = '[part="plot"]', atEnd = 'starts again', keepsPlaces = false }: Reading = {}): void {
  it('reads its values with the arrow keys, and shows none after Escape or when the value is gone', async () => {
    const [sample] = samples;
    if (sample === undefined) throw new Error('The chart has no sample');
    const host = await mountSample(sample);
    const told = heard(host, 'bx-point-focus');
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
    if (keepsPlaces || !Array.isArray(sample.settings?.['data'])) return;
    expect(await after('End')).toBe(last);
    Reflect.set(host, 'data', []);
    await rendered();
    expect(reading()).toBe('');
  });

  it('reads the value under the pointer until the pointer leaves', async () => {
    const [sample] = samples;
    if (sample === undefined) throw new Error('The chart has no sample');
    const host = await mountSample(sample);
    const reading = (): string => textsOf(host, '[aria-live="polite"]').join('');
    for (const { mark, clientX, clientY } of placesIn(host, plot)) {
      for (const name of ['pointerenter', 'pointermove']) if (reading() === '') await point(mark, name, { clientX, clientY });
    }
    expect(reading()).not.toBe('');
    await point(inside(host, plot), 'pointerleave');
    expect(reading()).toBe('');
  });
}

/** Presses each key on the plot, and gives the live text after each key and every bx-point-focus detail. */
export async function readKeys(host: HTMLElement, keys: readonly string[]): Promise<{ texts: string[]; told: unknown[] }> {
  const told = heard(host, 'bx-point-focus');
  const texts: string[] = [];
  for (const key of keys) {
    await press(inside(host, '[part="plot"]'), key);
    texts.push(textsOf(host, '[aria-live="polite"]').join(''));
  }
  return { texts, told };
}

/** The index of each bx-point-focus detail. */
export const indexesOf = (told: readonly unknown[]): unknown[] => told.map((detail) => Reflect.get(detail as object, 'index'));
