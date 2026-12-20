import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './period-selection.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './period-selection.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, enter, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';

describe('period-selection', () => {
  it('renders cf-period-selection with its defaults', async () => {
    const host = await mount('<cf-period-selection></cf-period-selection>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const submit = (host: HTMLElement): Promise<Event> => send(inside(host, 'form'), new Event('submit', { bubbles: true, cancelable: true }));
async function choose(host: HTMLElement, period: string): Promise<void> {
  const select = inside(host, '[part="select"]');
  Reflect.set(select, 'value', period);
  await send(select, new Event('change', { bubbles: true }));
}

describe('how a person chooses a period', () => {
  it('applies a preset at once, tells the page the dates once, and says what it shows', async () => {
    const host = await mountElement('cf-period-selection', { today: '2026-03-18' });
    const changes = heard(host, 'cf-period-change');
    await choose(host, 'last-month');
    expect(changes).toEqual([{ start: '2026-02-01', end: '2026-02-28', label: 'February 2026 (last month)', period: 'last-month' }]);
    expect([textsOf(host, '[part="statement"]'), textsOf(host, '[part="status"]')]).toEqual([
      ['February 2026 (last month)'],
      ['Showing February 2026 (last month).'],
    ]);
    await choose(host, 'last-month');
    expect(changes).toHaveLength(1);
  });

  it('keeps the period until a custom range is right, lists the problems, and then applies the range', async () => {
    const host = await mountElement('cf-period-selection', { today: '2026-03-18' });
    const changes = heard(host, 'cf-period-change');
    const before = textsOf(host, '[part="statement"]');
    await choose(host, 'custom');
    expect(textsOf(host, '[part="statement"]')).toEqual(before);
    expect((await submit(host)).defaultPrevented).toBe(true);
    const summary = inside(host, '[part="error-summary"]');
    expect([Reflect.get(summary, 'heading'), changes, textsOf(host, '[part="statement"]')]).toEqual([
      'Fix 2 problems before you apply the period',
      [],
      before,
    ]);
    await enter(inside(host, '#period-from'), '01/05/2026');
    await enter(inside(host, '#period-to'), '01/20/2026');
    await submit(host);
    expect(changes).toEqual([{ start: '2026-01-05', end: '2026-01-20', label: 'January 5, 2026 to January 20, 2026', period: 'custom' }]);
    expect([allInside(host, '[part="error-summary"]'), textsOf(host, '[part="status"]')]).toEqual([
      [],
      ['Showing January 5, 2026 to January 20, 2026.'],
    ]);
  });

  it('shows the problem of a range given by the page, and forgets the dates when a preset is chosen', async () => {
    const host = await mountElement('cf-period-selection', { today: '2026-03-18', period: 'custom', from: '03/10/2026', to: '03/01/2026' });
    expect(Reflect.get(inside(host, '#period-from'), 'error')).toBe('The start date must be on or before the end date');
    await choose(host, 'month');
    expect([Reflect.get(host, 'from'), Reflect.get(host, 'to'), allInside(host, '[part="error-summary"]')]).toEqual(['', '', []]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['error-summary'],
  settings: ['from', 'period', 'timeZone', 'to'],
});
