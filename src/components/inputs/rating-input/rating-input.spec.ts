import { describe, expect, it } from 'vitest';
import { rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './rating-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './rating-input.samples.ts';

checkContract(import.meta.dirname, samples, { settings: ['name', 'value'] });

const radios = (host: HTMLElement): HTMLInputElement[] => allInside(host, 'input') as HTMLInputElement[];
const filled = (host: HTMLElement): number => allInside(host, '.cf-rating-input__star--on').length;
const fills = (host: HTMLElement): string[] => allInside(host, '.cf-rating-input__fill').map((fill) => fill.style.inlineSize);

async function choose(host: HTMLElement, star: number): Promise<void> {
  const radio = present(radios(host)[star - 1]);
  radio.checked = true;
  await send(radio, new Event('input', { bubbles: true, composed: true }));
  await send(radio, new Event('change', { bubbles: true }));
}

const shown = async (value: string): Promise<SettingValue> => {
  const host = await mountElement('cf-rating-input', { value, readonly: true, max: 2 });
  return [fills(host), textsOf(host, '[part="text"]')];
};

describe('rating-input', () => {
  it('fills the stars up to the one the user chooses, says it in words, and gives it to the form', async () => {
    const host = await mountElement('cf-rating-input', { words: ['Poor', 'Fair', 'Good'], max: 3 });
    const changes = heard(host, 'change');
    expect([filled(host), textsOf(host, '[part="text"]'), internalsOf(host).value]).toEqual([0, [], null]);
    await choose(host, 2);
    expect([filled(host), textsOf(host, '[part="text"]'), internalsOf(host).value, changes.length]).toEqual([2, ['2 out of 3, Fair'], '2', 1]);
  });

  it('names each star for a screen reader, with its word when there is one', async () => {
    const host = await mountElement('cf-rating-input', { words: ['Poor'], max: 2 });
    expect(radios(host).map((radio) => radio.getAttribute('aria-label'))).toEqual(['1 out of 2, Poor', '2 out of 2']);
  });

  it('takes the rating away, tells the page, and keeps focus on the stars', async () => {
    const host = await mountElement('cf-rating-input', { value: '4' });
    const events = [heard(host, 'input'), heard(host, 'change')];
    await click(inside(host, '[part="clear"]'));
    expect([Reflect.get(host, 'value'), internalsOf(host).value, filled(host), radios(host).some((radio) => radio.checked)]).toEqual([
      '',
      null,
      0,
      false,
    ]);
    expect(events.map((list) => list.length)).toEqual([1, 1]);
    expect(present(host.shadowRoot).activeElement).toBe(radios(host)[0]);
  });

  it('has no clear button without a rating, when a rating is required, or when it is disabled', async () => {
    for (const settings of [{}, { value: '4', required: true }, { value: '4', disabled: true }]) {
      expect(allInside(await mountElement('cf-rating-input', settings), '[part="clear"]')).toEqual([]);
    }
  });

  it('is invalid while a required rating is not given, and goes back to its first rating on reset', async () => {
    const host = await mountElement('cf-rating-input', { required: true });
    expect(internalsOf(host).validity['valueMissing']).toBe(true);
    await choose(host, 3);
    expect(internalsOf(host).validity['valueMissing']).toBeFalsy();
    (host as HTMLElement & { formResetCallback(): void }).formResetCallback();
    await rendered();
    expect(filled(host)).toBe(0);
  });

  it('shows a rating with part of a star filled, and takes no answer', async () => {
    const host = await mountElement('cf-rating-input', { value: '3.26', readonly: true });
    expect(fills(host)).toEqual(['100%', '100%', '100%', '30%', '0%']);
    expect([textsOf(host, '[part="text"]'), radios(host)]).toEqual([['3.3 out of 5'], []]);
  });

  it('keeps a shown rating between no stars and all stars, and says when there is none', async () => {
    expect(await shown('9')).toEqual([['100%', '100%'], ['2 out of 2']]);
    expect(await shown('-1')).toEqual([['0%', '0%'], ['0 out of 2']]);
    for (const none of ['', 'many']) {
      expect(await shown(none)).toEqual([['0%', '0%'], ['Not rated yet']]);
    }
  });

  it('has from 2 to 10 stars, and 5 when the number makes no sense', async () => {
    for (const [max, stars] of [
      [1, 2],
      [7, 7],
      [50, 10],
      [Number.NaN, 5],
      [0, 5],
    ] as const) {
      expect(radios(await mountElement('cf-rating-input', { max })).length).toBe(stars);
    }
  });
});
