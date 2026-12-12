import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './detail-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './detail-page.samples.ts';

describe('detail-page', () => {
  it('renders bx-detail-page with its defaults', async () => {
    const host = await mount('<bx-detail-page></bx-detail-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('detail page behavior', () => {
  // The DOM here sends no event through a slot, so the event goes to the content region with the tabs as its origin.
  const changeTab = (host: HTMLElement, origin: Element, index: number): Promise<Event> => {
    const event = new CustomEvent('bx-tab-change', { bubbles: true, detail: { index } });
    Object.defineProperty(event, 'target', { value: origin });
    return send(inside(host, '[part="content"]'), event);
  };

  it('takes the selected tab from its own tabs, ignores tabs inside a panel, and passes its tab to the tabs', async () => {
    const host = await mountElement<HTMLElement & { tab: number }>('bx-detail-page', { heading: 'Detail' }, '<bx-tabs></bx-tabs><div><bx-tabs id="inner"></bx-tabs></div>');
    const tabs = host.querySelector('bx-tabs') as HTMLElement;
    await changeTab(host, tabs, 2);
    expect(host.tab).toBe(2);
    await changeTab(host, host.querySelector('#inner') as HTMLElement, 1);
    expect(host.tab).toBe(2);
    host.tab = 0;
    await send(host, new Event('x'));
    expect(Reflect.get(tabs, 'selected')).toBe(0);
  });

  it('shows the status with its tone only when there is one, and the actions only when there are some', async () => {
    const bare = await mountElement('bx-detail-page', { heading: 'Detail' });
    expect([bare.shadowRoot?.querySelector('[part="status"]'), bare.shadowRoot?.querySelector('[part="actions"]')]).toEqual([null, null]);
    const full = await mountElement('bx-detail-page', { heading: 'Detail', status: 'Active', statusVariant: 'success' }, '<button slot="actions">Edit</button>');
    expect([inside(full, '[part="status"]').className, textsOf(full, '[part="status"]'), full.shadowRoot?.querySelector('[part="actions"]') !== null]).toEqual(['bx-status-pill bx-status-pill--success', ['Active'], true]);
    const odd = await mountElement('bx-detail-page', { heading: 'Detail', status: 'Active', statusVariant: 'purple' });
    expect(inside(odd, '[part="status"]').className).toBe('bx-status-pill');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['tab'],
  classes: [
    'bx-detail-page__activity', 'bx-detail-page__activity-item', 'bx-detail-page__activity-text', 'bx-detail-page__activity-time',
    'bx-detail-page__columns', 'bx-detail-page__panel', 'bx-detail-page__panel-header', 'bx-detail-page__sections',
  ],
});
