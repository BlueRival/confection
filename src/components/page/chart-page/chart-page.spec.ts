import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './chart-page-item.tsx';
import './chart-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './chart-page.samples.ts';

describe('chart-page', () => {
  it('renders cf-chart-page with its defaults', async () => {
    const host = await mount('<cf-chart-page></cf-chart-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('chart page behavior', () => {
  it('announces a statement that the reader changed, and not the one it loads with', async () => {
    const host = await mountElement('cf-chart-page', { heading: 'Charts', statement: 'January' });
    expect(textsOf(host, '[part="status"]')).toEqual(['']);
    Reflect.set(host, 'statement', 'February');
    await send(host, new Event('x'));
    expect([textsOf(host, '[part="status"]'), textsOf(host, '[part="statement"]')]).toEqual([['Showing February.'], ['February']]);
    Reflect.set(host, 'statement', '');
    await send(host, new Event('x'));
    expect([textsOf(host, '[part="status"]'), host.shadowRoot?.querySelector('[part="statement"]')]).toEqual([['Showing February.'], null]);
  });

  it('keeps the page when a filter form is submitted, and draws the filters only when there are some', async () => {
    const host = await mountElement('cf-chart-page', { heading: 'Charts', filterLabel: 'Pick' }, '<select slot="filters"></select>');
    const form = inside(host, '[part="filters"]');
    const submit = await send(form, new Event('submit', { bubbles: true, cancelable: true }));
    expect([
      submit.defaultPrevented,
      form.getAttribute('aria-label'),
      (await mountElement('cf-chart-page', { heading: 'Charts' })).shadowRoot?.querySelector('[part="filters"]'),
    ]).toEqual([true, 'Pick', null]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['eyebrow', 'heading', 'lead'],
});
