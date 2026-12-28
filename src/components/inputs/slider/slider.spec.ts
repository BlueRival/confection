import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './slider.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { enter, heard, inside, point, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './slider.samples.ts';

interface SliderHost extends HTMLElement {
  formResetCallback(): void;
  value: string;
}

// The slider with its range input, and its number field when it has one.
async function slider(settings: Record<string, SettingValue> = {}): Promise<{ host: SliderHost; range: HTMLInputElement; shown: () => string }> {
  const host = await mountElement<SliderHost>('cf-slider', { label: 'Volume', name: 'volume', ...settings });
  return { host, range: inside<HTMLInputElement>(host, '#control'), shown: () => textsOf(host, '[part="value"]')[0] ?? '' };
}
const typeIn = (host: HTMLElement): HTMLInputElement => inside<HTMLInputElement>(host, '[part="number"]');

describe('slider', () => {
  it('renders cf-slider with its defaults', async () => {
    const host = await mount('<cf-slider></cf-slider>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('rests on the midpoint with no value, and keeps a value inside the range and on a step', async () => {
    const { host, range, shown } = await slider({ min: 10, max: 50, step: 10 });
    expect([range.value, shown(), internalsOf(host).value]).toEqual(['30', '30', '30']);
    const seen: string[] = [];
    for (const value of ['0', '999', '24', '26', 'abc']) {
      host.value = value;
      await send(host, new Event('x'));
      seen.push(range.value);
    }
    expect(seen).toEqual(['10', '50', '20', '30', '30']);
    expect(internalsOf(host).value).toBe('30');
  });

  it('tells a screen reader the value with its unit, and shows the scale unless it is hidden', async () => {
    const { range, shown, host } = await slider({ value: '30', unit: 'days', max: 90 });
    expect([range.getAttribute('aria-valuetext'), shown(), textsOf(host, '[part="scale"] span')]).toEqual([
      '30 days',
      '30 days',
      ['0 days', '90 days'],
    ]);
    const percent = await slider({ value: '75', unit: '%' });
    expect([percent.range.getAttribute('aria-valuetext'), textsOf(percent.host, '[part="scale"] span')]).toEqual(['75%', ['0%', '100%']]);
    const bare = await slider({ hideScale: true });
    expect(bare.host.shadowRoot?.querySelector('[part="scale"]')).toBeNull();
  });

  it('follows the thumb, and tells the page of each move and of the commit', async () => {
    const { host, range, shown } = await slider({ showInput: true });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await enter(typeIn(host), 'abc');
    inputs.length = 0;
    await enter(range, '40');
    expect(typeIn(host).value).toBe('40');
    expect([host.value, shown(), internalsOf(host).value, inputs.length, changes.length]).toEqual(['40', '40', '40', 1, 0]);
    await send(range, new Event('change', { bubbles: true }));
    expect([changes.length, host.value]).toEqual([1, '40']);
    expect(inside(host, '.cf-slider__fill').getAttribute('value')).toBe('40');
  });

  it('moves the thumb at once for a number in the range that is typed, and waits for a commit for the rest', async () => {
    const { host, range, shown } = await slider({ showInput: true, unit: 'kg' });
    const field = typeIn(host);
    const inputs = heard(host, 'input');
    await enter(field, '10');
    expect([range.value, shown(), inputs.length]).toEqual(['10', '10 kg', 1]);
    await enter(field, '250');
    await enter(field, '');
    await enter(field, 'abc');
    expect([range.value, field.value, inputs.length]).toEqual(['10', 'abc', 4]);
    expect(field.getAttribute('aria-label')).toBe('Volume, exact value');
  });

  it('keeps the committed number inside the range and on a step, and shows it back in the field', async () => {
    const { host, range } = await slider({ showInput: true, min: 0, max: 100, step: 5 });
    const field = typeIn(host);
    const changes = heard(host, 'change');
    const seen: string[] = [];
    for (const text of ['62', '250', '-4', '1,0', '10', 'abc']) {
      await enter(field, text);
      await send(field, new Event('change', { bubbles: true }));
      const sent = internalsOf(host).value;
      seen.push(`${range.value}/${field.value}/${typeof sent === 'string' ? sent : 'no text'}`);
    }
    expect(seen).toEqual(['60/60/60', '100/100/100', '0/0/0', '0/0/0', '10/10/10', '10/10/10']);
    expect(changes).toHaveLength(6);
  });

  it('reads and writes the number in the field with the decimal mark of the language', async () => {
    const { host, range } = await slider({ showInput: true, min: 0, max: 100, step: 0.5, lang: 'es' });
    const field = typeIn(host);
    await enter(field, '12,5');
    expect(range.value).toBe('12.5');
    await send(field, new Event('change', { bubbles: true }));
    expect([field.value, internalsOf(host).value]).toEqual(['12,5', '12.5']);
  });

  it('goes back to the first value when the form is reset, and cannot be moved when disabled', async () => {
    const { host, range } = await slider({ showInput: true });
    host.setAttribute('value', '20');
    await enter(range, '70');
    await enter(typeIn(host), '8');
    host.formResetCallback();
    await send(host, new Event('x'));
    expect([host.value, typeIn(host).value]).toEqual(['', '50']);
    const off = await slider({ showInput: true, disabled: true });
    expect([off.range.disabled, typeIn(off.host).disabled, off.host.shadowRoot?.querySelector('.cf-slider__rail--disabled') !== null]).toEqual([
      true,
      true,
      true,
    ]);
  });
});

interface RangeHost extends HTMLElement {
  formResetCallback(): void;
  start: string;
  end: string;
}

async function twoHandles(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<RangeHost>('cf-slider', { range: true, label: 'Price', name: 'price', ...settings });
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

const front = async (start: string): Promise<boolean> => (await twoHandles({ start, end: '100' })).low.classList.contains('cf-slider__input--front');

describe('slider with two handles', () => {
  it('rests on both ends of the track with no values', async () => {
    const host = await mount('<cf-slider range></cf-slider>');
    expect(host.classList.contains('hydrated')).toBe(true);
    expect((await twoHandles({ min: 10, max: 50 })).at()).toEqual(['10', '50']);
  });

  it('keeps both numbers on the track and on a step, and the highest never under the lowest', async () => {
    const { host, at } = await twoHandles({ min: 10, max: 50, step: 10 });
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
    const { low, high, shown, host } = await twoHandles({ start: '3', end: '1400', max: 2000, unit: 'days', endLabel: 'longest' });
    expect([low, high].map((one) => [one.getAttribute('aria-label'), one.getAttribute('aria-valuetext')])).toEqual([
      ['Price, lowest', '3 days'],
      ['Price, longest', '1,400 days'],
    ]);
    expect([shown(), textsOf(host, '[part="scale"] span')]).toEqual(['3 to 1,400 days', ['0 days', '2,000 days']]);
  });

  it('follows each thumb, stops it at the other one, and tells the page', async () => {
    const { host, low, high, at, sent } = await twoHandles({ start: '20', end: '60' });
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
    const { host, track, at } = await twoHandles({ start: '20', end: '60' });
    const changes = heard(host, 'change');
    await point(track, 'pointerup', { clientX: 50 });
    await point(track, 'pointercancel', { clientX: 50 });
    expect([at(), changes]).toEqual([['20', '60'], []]);
  });

  it('moves the closer thumb to a press on the track, and follows the pointer until it lets go', async () => {
    const { host, track, at } = await twoHandles({ start: '20', end: '60' });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    const { restore } = placeBoxes({ '.cf-slider__way': [0, 0, 100, 8] });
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
    const { track, at } = await twoHandles({ start: '20', end: '60' });
    const { restore } = placeBoxes({ '.cf-slider__way': [0, 0, 100, 8] });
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
    const saved = await twoHandles({ start: '20', end: '70' });
    const { host, at, sent } = await twoHandles();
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
    const { host, low, at } = await twoHandles();
    await enter(low, '30');
    host.formResetCallback();
    await send(host, new Event('x'));
    expect(at()).toEqual(['0', '100']);
    const off = await twoHandles({ disabled: true });
    await point(off.track, 'pointerdown', { clientX: 40, button: 0 });
    expect([off.at(), off.low.disabled, off.high.disabled]).toEqual([['0', '100'], true, true]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['end', 'endLabel', 'endName', 'name', 'required', 'start', 'startLabel', 'startName'],
  classes: ['cf-slider__input--front', 'cf-slider__number', 'cf-slider__span--disabled'],
});
