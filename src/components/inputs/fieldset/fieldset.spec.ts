import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './fieldset.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './fieldset.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('fieldset', () => {
  it('renders cf-fieldset with its defaults', async () => {
    const host = await mount('<cf-fieldset></cf-fieldset>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a fieldset acts on its fields', () => {
  it('disables the fields inside, and enables again only those it disabled', async () => {
    const host = await mountElement('cf-fieldset', { legend: 'Contact' }, '<input id="a"><input id="b" disabled>');
    const [a, b] = [present(host.querySelector<HTMLInputElement>('#a')), present(host.querySelector<HTMLInputElement>('#b'))];
    Reflect.set(host, 'disabled', true);
    await rendered();
    expect([a.disabled, b.disabled]).toEqual([true, true]);
    Reflect.set(host, 'disabled', false);
    await rendered();
    expect([a.disabled, b.disabled]).toEqual([false, true]);
  });

  it('names the group by its legend, and describes it with the hint and the error', async () => {
    const host = await mountElement('cf-fieldset', { legend: 'Contact', hint: 'Pick one', error: 'Choose how' });
    const group = inside(host, '[part="base"]');
    expect([group.getAttribute('role'), group.getAttribute('aria-describedby'), textsOf(host, '[part="error"]')]).toEqual([
      'group',
      'hint error',
      ['Error: Choose how'],
    ]);
    Reflect.set(host, 'error', '');
    await rendered();
    expect([group.getAttribute('aria-describedby'), host.shadowRoot?.querySelector('[part="error"]')]).toEqual(['hint', null]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['headingLevel'],
});
