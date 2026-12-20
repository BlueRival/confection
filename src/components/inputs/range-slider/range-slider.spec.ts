import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './range-slider.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { enter, heard, inside, point, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './range-slider.samples.ts';

interface RangeHost extends HTMLElement {
  formResetCallback(): void;
  start: string;
  end: string;
}

async function range(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<RangeHost>('cf-range-slider', { label: 'Price', name: 'price', ...settings });
  const [low, high] = [inside<HTMLInputElement>(host, '[part="start"]'), inside<HTMLInputElement>(host, '[part="end"]')];
  const sent = (): Array<[string, FormDataEntryValue]> => [...(internalsOf(host).value as FormData).entries()];
  return {
    host,
    low,
    high,
    sent,
    at: () => [low.value, high.value],
    track: inside(host, '[part="track"]'),
    shown: () => textsOf(host, '[part="value"]')[0],
  };
}

const front = async (start: string): Promise<boolean> => (await range({ start, end: '100' })).low.classList.contains('cf-range-slider__input--front');

describe('range slider', () => {
  it('renders cf-range-slider with its defaults, over the whole track', async () => {
    const host = await mount('<cf-range-slider></cf-range-slider>');
    expect(host.classList.contains('hydrated')).toBe(true);
    expect((await range({ min: 10, max: 50 })).at()).toEqual(['10', '50']);
  });

  it('keeps both numbers on the track and on a step, and the highest never under the lowest', async () => {
    const { host, at } = await range({ min: 10, max: 50, step: 10 });
    const seen: string[][] = [];
    for (const [start, end] of [
      ['24', '36'],
      ['0', '999'],
      ['40', '20'],
      ['abc', ''],
    ] as const) {
      Object.assign(host, { start, end });
      await send(host, new Event('x'));
      seen.push(at());
    }
    expect(seen).toEqual([
      ['20', '40'],
      ['10', '50'],
      ['40', '40'],
      ['10', '50'],
    ]);
  });

  it('names each thumb, and shows both numbers with the unit once', async () => {
    const { low, high, shown, host } = await range({ start: '3', end: '1400', max: 2000, unit: 'days', endLabel: 'longest' });
    expect([low, high].map((one) => [one.getAttribute('aria-label'), one.getAttribute('aria-valuetext')])).toEqual([
      ['Price, lowest', '3 days'],
      ['Price, longest', '1,400 days'],
    ]);
    expect([shown(), textsOf(host, '[part="scale"] span')]).toEqual(['3 to 1,400 days', ['0 days', '2,000 days']]);
  });

  it('follows each thumb, stops it at the other one, and tells the page', async () => {
    const { host, low, high, at, sent } = await range({ start: '20', end: '60' });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await enter(low, '35');
    expect([host.start, at()]).toEqual(['35', ['35', '60']]);
    await enter(low, '80');
    await enter(low, '90');
    expect([host.start, at()]).toEqual(['60', ['60', '60']]);
    await enter(high, '10');
    expect([host.end, at(), sent()]).toEqual([
      '60',
      ['60', '60'],
      [
        ['price-start', '60'],
        ['price-end', '60'],
      ],
    ]);
    await send(high, new Event('change', { bubbles: true }));
    expect([inputs.length, changes.length]).toEqual([4, 1]);
  });

  it('puts the first thumb on top past the middle, where it is the one that can still move', async () => {
    expect([await front('40'), await front('100')]).toEqual([false, true]);
  });

  it('tells the page of no change when the pointer is released on the track without a press', async () => {
    const { host, track, at } = await range({ start: '20', end: '60' });
    const changes = heard(host, 'change');
    await point(track, 'pointerup', { clientX: 50 });
    await point(track, 'pointercancel', { clientX: 50 });
    expect([at(), changes]).toEqual([['20', '60'], []]);
  });

  it('moves the closer thumb to a press on the track, and follows the pointer until it lets go', async () => {
    const { host, track, at } = await range({ start: '20', end: '60' });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    const { restore } = placeBoxes({ '.cf-range-slider__way': [0, 0, 100, 8] });
    track.setPointerCapture = () => undefined;
    const seen: string[][] = [];
    for (const [name, clientX] of [
      ['pointerdown', 30],
      ['pointermove', 35],
      ['pointerup', 35],
      ['pointermove', 5],
      ['pointerdown', 90],
      ['pointerup', 90],
      ['pointerdown', 10],
    ] as const) {
      await point(track, name, { clientX, button: 0 });
      seen.push(at());
    }
    restore();
    expect(seen).toEqual([
      ['30', '60'],
      ['35', '60'],
      ['35', '60'],
      ['35', '60'],
      ['35', '90'],
      ['35', '90'],
      ['10', '90'],
    ]);
    expect([inputs.length, changes.length]).toEqual([4, 2]);
  });

  it('measures a press from the right on a page that reads from the right, and takes only the main button of the pointer', async () => {
    const { track, at } = await range({ start: '20', end: '60' });
    const { restore } = placeBoxes({ '.cf-range-slider__way': [0, 0, 100, 8] });
    track.setPointerCapture = () => undefined;
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(Object.assign(Object.create(null), { direction: 'rtl', getPropertyValue: () => '' }));
    try {
      await point(track, 'pointerdown', { clientX: 10, button: 2 });
      expect(at()).toEqual(['20', '60']);
      await point(track, 'pointerdown', { clientX: 10, button: 0 });
      expect(at()).toEqual(['20', '90']);
    } finally {
      restore();
      vi.restoreAllMocks();
    }
  });

  it('takes back its numbers when the browser restores the form, and keeps them when the state holds no numbers', async () => {
    const saved = await range({ start: '20', end: '70' });
    const { host, at, sent } = await range();
    await restoreForm(host, saved.host);
    expect([at(), sent()]).toEqual([
      ['20', '70'],
      [
        ['price-start', '20'],
        ['price-end', '70'],
      ],
    ]);
    await restoreForm(host, '40');
    expect(at()).toEqual(['20', '70']);
  });

  it('goes back to the first values when the form is reset, and does not move when disabled', async () => {
    const { host, low, at } = await range();
    await enter(low, '30');
    host.formResetCallback();
    await send(host, new Event('x'));
    expect(at()).toEqual(['0', '100']);
    const off = await range({ disabled: true });
    await point(off.track, 'pointerdown', { clientX: 40, button: 0 });
    expect([off.at(), off.low.disabled, off.high.disabled]).toEqual([['0', '100'], true, true]);
  });
});

checkContract(import.meta.dirname, samples, { settings: ['name', 'required', 'startName', 'endName'] });
