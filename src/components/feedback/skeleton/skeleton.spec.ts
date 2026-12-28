import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './skeleton.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './skeleton.samples.ts';

// How many of a part the skeleton draws with these settings.
const drawn = async (settings: Record<string, SettingValue>, part: string): Promise<number> =>
  allInside(await mountElement('cf-skeleton', settings), part).length;

// The width and the height that the first shape states.
const styleOf = async (settings: Record<string, SettingValue>): Promise<string[]> => {
  const { style } = inside(await mountElement('cf-skeleton', settings), '.cf-skeleton-shape');
  return [style.inlineSize, style.blockSize];
};

const said = (host: HTMLElement): string[] => textsOf(host, '[part="status"]');

afterEach(() => vi.useRealTimers());

describe('skeleton', () => {
  it('renders cf-skeleton with its defaults, as a decoration that says nothing', async () => {
    const host = await mount('<cf-skeleton></cf-skeleton>');
    expect([host.classList.contains('hydrated'), allInside(host, '.cf-skeleton-shape').length, said(host)]).toEqual([true, 3, []]);
    expect([inside(host, '[part="base"]').hasAttribute('aria-busy'), inside(host, '[part="skeleton"]').getAttribute('aria-hidden')]).toEqual([
      false,
      'true',
    ]);
  });

  it('says what loads, then that it has loaded, and is quiet after two seconds', async () => {
    const host = await mountElement('cf-skeleton', { label: 'Loading orders' }, '<p>Orders</p>');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const busy = (): string | null => inside(host, '[part="base"]').getAttribute('aria-busy');
    expect([said(host), busy(), allInside(host, 'slot').length]).toEqual([['Loading orders'], 'true', 0]);
    Reflect.set(host, 'loaded', true);
    await rendered();
    expect([said(host), busy(), allInside(host, 'slot').length, allInside(host, '[part="skeleton"]').length]).toEqual([['Loaded'], 'false', 1, 0]);
    await vi.advanceTimersByTimeAsync(2000);
    await rendered();
    expect(said(host)).toEqual(['']);
    Reflect.set(host, 'loaded', false);
    await rendered();
    expect(said(host)).toEqual(['Loading orders']);
  });

  it('is quiet when the content was there from the start, and says "Loading" for content without a label', async () => {
    expect(said(await mountElement('cf-skeleton', { loaded: true }, '<p>Orders</p>'))).toEqual(['']);
    expect(said(await mountElement('cf-skeleton', {}, '<p>Orders</p>'))).toEqual(['Loading']);
  });

  it('draws as many as the page asks for, and its own number for a count that is not one', async () => {
    expect([
      await drawn({ shape: 'row' }, '.cf-skeleton__row'),
      await drawn({ shape: 'row', count: 2 }, '.cf-skeleton__row'),
      await drawn({ shape: 'list', count: 0 }, '.cf-skeleton__row'),
      await drawn({ shape: 'card', count: 3 }, '.cf-skeleton__card'),
      await drawn({ shape: 'circle', count: 2 }, '.cf-skeleton-shape--circle'),
    ]).toEqual([5, 2, 4, 3, 2]);
  });

  it('takes a width and a height, and a circle is as high as it is wide', async () => {
    expect([await styleOf({ shape: 'circle', width: '4rem' }), await styleOf({ shape: 'box', height: '8rem' })]).toEqual([
      ['4rem', '4rem'],
      ['', '8rem'],
    ]);
  });

  it('shows the arrangement of the page in place of its own shapes', async () => {
    const host = await mountElement('cf-skeleton', {}, '<i slot="skeleton">mine</i>');
    expect([allInside(host, 'slot[name="skeleton"]').length, allInside(host, '.cf-skeleton-shape').length, said(host)]).toEqual([1, 0, []]);
  });
});

checkContract(import.meta.dirname, samples, { slots: [''], settings: ['height', 'loadedLabel', 'width'] });
