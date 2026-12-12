import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './error-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-state.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside } from '../../../../spec-support/user.ts';

describe('error-state', () => {
  it('renders bx-error-state with its defaults', async () => {
    const host = await mount('<bx-error-state></bx-error-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how an error state is used', () => {
  it('tells the page once per press of Try again, and is an alert only as a region', async () => {
    const host = await mountElement('bx-error-state', { heading: 'Could not load' });
    const retries = heard(host, 'retry');
    await click(inside(host, '[part="retry"]'));
    expect(retries).toEqual([null]);
    expect(inside(host, '[part="base"]').getAttribute('role')).toBe('alert');
    Reflect.set(host, 'variant', 'page');
    Reflect.set(host, 'retrying', true);
    await rendered();
    expect([inside(host, '[part="base"]').hasAttribute('role'), inside(host, '[part="base"]').getAttribute('aria-busy')]).toEqual([false, 'true']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['statusHref', 'variant'],
});
