import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './slider.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { enter, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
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

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'required'],
  classes: ['cf-slider__number'],
});
