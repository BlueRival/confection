import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './error-summary.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './error-summary.samples.ts';

interface SummaryHost extends HTMLElement {
  errors: Array<{ href: string; message: string }>;
  focusSummary(): Promise<void>;
}

const ERRORS = [
  { href: '#name', message: 'Enter a name' },
  { href: '#age', message: 'Enter an age' },
];

// A summary of two errors, beside the two fields that they point to. The field is the one the page keeps in the page.
async function summary(settings: Record<string, SettingValue> = {}): Promise<SummaryHost> {
  const field = document.createElement('input');
  field.id = 'name';
  document.body.replaceChildren(field);
  const host = document.createElement('cf-error-summary');
  Object.assign(host, { errors: ERRORS, ...settings });
  document.body.prepend(host);
  await vi.waitFor(() => expect(host.classList.contains('hydrated')).toBe(true));
  return host as SummaryHost;
}

afterEach(() => vi.restoreAllMocks());

describe('error-summary', () => {
  it('renders cf-error-summary with its defaults', async () => {
    const host = await mount('<cf-error-summary></cf-error-summary>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('lists every error as a link, takes the focus, is an alert, and shows nothing without errors', async () => {
    const host = await summary();
    expect([textsOf(host, '[part="link"]'), allInside(host, '[part="link"]').map((link) => link.getAttribute('href'))]).toEqual([
      ['Enter a name', 'Enter an age'],
      ['#name', '#age'],
    ]);
    expect([host.shadowRoot?.activeElement, inside(host, '[part="summary"]').getAttribute('role'), host.hasAttribute('has-errors')]).toEqual([
      inside(host, '[part="summary"]'),
      'alert',
      true,
    ]);
    expect(textsOf(host, '[part="heading"]')).toEqual(['There is a problem']);
    host.errors = [];
    await vi.waitFor(() => expect(host.shadowRoot?.querySelector('[part="summary"]')).toBeNull());
    expect(host.hasAttribute('has-errors')).toBe(false);
  });

  it('takes the focus again when a new list of errors is set, and when the page asks with focusSummary', async () => {
    const host = await summary();
    const box = inside(host, '[part="summary"]');
    box.blur();
    host.errors = [{ href: '#age', message: 'Enter an age' }];
    await vi.waitFor(() => expect(host.shadowRoot?.activeElement).toBe(inside(host, '[part="summary"]')));
    inside(host, '[part="summary"]').blur();
    host.setAttribute('heading', 'Fix these');
    await vi.waitFor(() => expect(textsOf(host, '[part="heading"]')).toEqual(['Fix these']));
    expect(host.shadowRoot?.activeElement).toBeNull();
    await host.focusSummary();
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '[part="summary"]'));
  });

  it('moves the focus to the field of the link, once, and tells the page the href and the message', async () => {
    const host = await summary();
    const events = heard(host, 'cf-select-error');
    const field = document.getElementById('name');
    const click1 = await click(inside(host, '[part="link"]'));
    expect([events, document.activeElement === field, click1.defaultPrevented]).toEqual([[{ href: '#name', message: 'Enter a name' }], true, true]);
  });

  it('scrolls to the label of the field, and at once for a reader who wants less motion', async () => {
    const host = await summary();
    const field = present(document.getElementById('name'));
    const label = document.createElement('label');
    label.htmlFor = 'name';
    document.body.append(label);
    const scrolled = [field, label].map((one) => vi.spyOn(one, 'scrollIntoView').mockImplementation(() => {}));
    await click(inside(host, '[part="link"]'));
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    await click(inside(host, '[part="link"]'));
    expect(scrolled.map((one) => one.mock.calls.flat())).toEqual([
      [],
      [
        { block: 'center', behavior: 'smooth' },
        { block: 'center', behavior: 'auto' },
      ],
    ]);
  });

  it('leaves the move to the page when the page cancels the event, and does nothing for a link to no field', async () => {
    const host = await summary();
    host.addEventListener('cf-select-error', (event) => event.preventDefault(), { once: true });
    const field = document.getElementById('name');
    await click(inside(host, '[part="link"]'));
    expect(document.activeElement === field).toBe(false);
    const missing = await click(allInside(host, '[part="link"]')[1] as HTMLElement);
    expect([document.activeElement === field, missing.defaultPrevented]).toEqual([false, true]);
  });
});

checkContract(import.meta.dirname, samples);
