import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './skeleton-loader.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './skeleton-loader.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';

describe('skeleton-loader', () => {
  it('renders bx-skeleton-loader with its defaults', async () => {
    const host = await mount('<bx-skeleton-loader></bx-skeleton-loader>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

afterEach(() => vi.useRealTimers());

describe('how a skeleton loader tells a screen reader', () => {
  it('stays silent at first, announces a change, and clears the message after two seconds', async () => {
    const host = await mountElement('bx-skeleton-loader', { loading: true }, '<p>Done</p>');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    expect([textsOf(host, '[part="status"]'), inside(host, '[part="container"]').getAttribute('aria-busy')]).toEqual([[''], 'true']);
    Reflect.set(host, 'loading', false);
    await rendered();
    expect([textsOf(host, '[part="status"]'), inside(host, '[part="container"]').getAttribute('aria-busy')]).toEqual([['Loaded'], 'false']);
    await vi.advanceTimersByTimeAsync(1999);
    expect(textsOf(host, '[part="status"]')).toEqual(['Loaded']);
    await vi.advanceTimersByTimeAsync(1);
    await rendered();
    expect(textsOf(host, '[part="status"]')).toEqual(['']);
    Reflect.set(host, 'loading', true);
    host.remove();
    await vi.advanceTimersByTimeAsync(2000);
  });

  it('draws the layout of each preset, and the page shapes in place of a preset', async () => {
    const host = await mountElement('bx-skeleton-loader', { loading: true, preset: 'list' });
    expect(allInside(host, '.bx-skeleton-loader__row')).toHaveLength(4);
    Reflect.set(host, 'preset', 'table-rows');
    await rendered();
    expect(allInside(host, '.bx-skeleton-loader__row')).toHaveLength(5);
    Reflect.set(host, 'preset', 'card');
    await rendered();
    expect(allInside(host, '[part="block"]')).toHaveLength(1);
    const own = await mountElement('bx-skeleton-loader', { loading: true }, '<i slot="skeleton">mine</i>');
    expect([allInside(own, 'slot[name="skeleton"]').length, allInside(own, '[part="heading"]').length]).toEqual([1, 0]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['block', 'circle', 'content'],
  slots: [''],
  settings: ['label', 'loadedLabel', 'preset'],
  classes: ['bx-skeleton-loader__card', 'bx-skeleton-loader__layout--rows', 'bx-skeleton-loader__lines'],
});
