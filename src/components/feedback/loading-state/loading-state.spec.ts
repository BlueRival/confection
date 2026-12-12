import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './loading-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './loading-state.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';

describe('loading-state', () => {
  it('renders bx-loading-state with its defaults', async () => {
    const host = await mount('<bx-loading-state></bx-loading-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a loading state shows loading', () => {
  it('hides the content and the shapes from a screen reader while it loads, and names what loads', async () => {
    const host = await mountElement('bx-loading-state', { loading: true, shape: 'table', label: 'Loading orders' }, '<p>Orders</p>');
    expect([inside(host, '[part="base"]').getAttribute('aria-busy'), inside(host, '[part="skeleton"]').getAttribute('aria-hidden'), textsOf(host, '[part="status"]')]).toEqual(['true', 'true', ['Loading orders']]);
    expect(allInside(host, '.bx-loading-state__row')).toHaveLength(5);
    Reflect.set(host, 'loading', false);
    await rendered();
    expect([inside(host, '[part="base"]').getAttribute('aria-busy'), host.shadowRoot?.querySelector('[part="skeleton"]'), textsOf(host, '[part="status"]')]).toEqual(['false', null, ['']]);
  });

  it('draws the detail layout, and cards for a shape it does not know', async () => {
    const host = await mountElement('bx-loading-state', { loading: true, shape: 'detail' });
    expect(allInside(host, '.bx-skeleton-shape--panel')).toHaveLength(1);
    Reflect.set(host, 'shape', 'nothing');
    await rendered();
    expect(allInside(host, '.bx-loading-state__item')).toHaveLength(3);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['shape'],
});
