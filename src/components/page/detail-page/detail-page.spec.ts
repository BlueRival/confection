import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './detail-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './detail-page.samples.ts';

describe('detail-page', () => {
  it('renders cf-detail-page with its defaults', async () => {
    const host = await mount('<cf-detail-page></cf-detail-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('detail page behavior', () => {
  // The DOM here sends no event through a slot, so the event goes to the content region with the tabs as its origin.
  const changeTab = (host: HTMLElement, origin: Element, index: number): Promise<Event> => {
    const event = new CustomEvent('cf-tab-change', { bubbles: true, detail: { index } });
    Object.defineProperty(event, 'target', { value: origin });
    return send(inside(host, '[part="content"]'), event);
  };

  it('takes the selected tab from its own tabs, ignores tabs inside a panel, and passes its tab to the tabs', async () => {
    const host = await mountElement<HTMLElement & { tab: number }>(
      'cf-detail-page',
      { heading: 'Detail' },
      '<cf-tabs></cf-tabs><div><cf-tabs id="inner"></cf-tabs></div>',
    );
    const tabs = host.querySelector('cf-tabs') as HTMLElement;
    await changeTab(host, tabs, 2);
    expect(host.tab).toBe(2);
    await changeTab(host, host.querySelector('#inner') as HTMLElement, 1);
    expect(host.tab).toBe(2);
    host.tab = 0;
    await send(host, new Event('x'));
    expect(Reflect.get(tabs, 'selected')).toBe(0);
  });

  it('shows the status with its tone only when there is one, and the actions only when there are some', async () => {
    const bare = await mountElement('cf-detail-page', { heading: 'Detail' });
    expect([bare.shadowRoot?.querySelector('[part="status"]'), bare.shadowRoot?.querySelector('[part="actions"]')]).toEqual([null, null]);
    const full = await mountElement(
      'cf-detail-page',
      { heading: 'Detail', status: 'Active', statusVariant: 'success' },
      '<button slot="actions">Edit</button>',
    );
    expect([
      inside(full, '[part="status"]').className,
      textsOf(full, '[part="status"]'),
      full.shadowRoot?.querySelector('[part="actions"]') !== null,
    ]).toEqual(['cf-status-pill cf-status-pill--success', ['Active'], true]);
    const odd = await mountElement('cf-detail-page', { heading: 'Detail', status: 'Active', statusVariant: 'purple' });
    expect(inside(odd, '[part="status"]').className).toBe('cf-status-pill');
  });

  it('passes its tab to tabs that the page puts in later', async () => {
    const host = await mountElement('cf-detail-page', { heading: 'Detail', tab: 2 });
    host.innerHTML = '<cf-tabs></cf-tabs>';
    await send(inside(host, '[part="content"] slot'), new Event('slotchange'));
    expect(Reflect.get(present(host.querySelector('cf-tabs')), 'selected')).toBe(2);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['tab'],
  classes: [
    'cf-detail-page__activity',
    'cf-detail-page__activity-item',
    'cf-detail-page__activity-text',
    'cf-detail-page__activity-time',
    'cf-detail-page__columns',
    'cf-detail-page__panel',
    'cf-detail-page__panel-header',
  ],
});
