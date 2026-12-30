import { describe, expect, it } from 'vitest';
import { mount, ready, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, inside } from '../../../../spec-support/user.ts';
import './key-value-list-row.tsx';
import './key-value-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './key-value-list.samples.ts';

describe('key-value-list', () => {
  it('renders cf-key-value-list with its defaults', async () => {
    const host = await mount('<cf-key-value-list></cf-key-value-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const LIST = 'cf-key-value-list';
const skeletonRows = (host: HTMLElement): number => allInside(host, '[data-skeleton-row]').length;
const settle = async (): Promise<void> => {
  await rendered();
  await rendered();
};

const rowClasses = (host: HTMLElement): string[] => allInside(host, '[part=row]').map((row) => row.className);

describe('a list inside a value', () => {
  it('draws the label above the list between the tags of a row, and names that list as a group with the label', async () => {
    const host = await mountElement(
      LIST,
      {},
      '<cf-key-value-list-row label="Plan">Standard</cf-key-value-list-row><cf-key-value-list-row label="Owner"><cf-key-value-list><cf-key-value-list-row label="Team">Records</cf-key-value-list-row></cf-key-value-list></cf-key-value-list-row>',
    );
    await settle();
    expect(rowClasses(host)).toEqual(['cf-key-value-list__row', 'cf-key-value-list__row cf-key-value-list__row--group']);
    const inner = present(host.querySelector(LIST));
    expect([inner.getAttribute('role'), inner.getAttribute('aria-label')]).toEqual(['group', 'Owner']);
    expect([host.getAttribute('role'), allInside(host, '[part=value]')[1]?.hasAttribute('data-whole')]).toEqual([null, false]);
  });

  it('draws a row of the setting that has rows of its own as a list inside the value, to any depth', async () => {
    const rows = [
      { label: 'Plan', value: 'Standard' },
      {
        label: 'Owner',
        rows: [
          { label: 'Team', value: 'Records' },
          { label: 'Contact', rows: [{ label: 'Email', value: 'records@example.com' }] },
        ],
      },
    ];
    const host = await mountElement(LIST, { rows });
    await settle();
    expect(rowClasses(host)).toEqual(['cf-key-value-list__row', 'cf-key-value-list__row cf-key-value-list__row--group']);
    const inner = inside(host, LIST);
    await settle();
    expect([inner.getAttribute('role'), inner.getAttribute('aria-label'), rowClasses(inner)]).toEqual([
      'group',
      'Owner',
      ['cf-key-value-list__row', 'cf-key-value-list__row cf-key-value-list__row--group'],
    ]);
    expect(inside(inner, LIST).getAttribute('aria-label')).toBe('Contact');
    expect(inside(inside(inner, LIST), '[part=value]').textContent).toBe('records@example.com');
  });
});

describe('skeleton mode, through key-value-list', () => {
  it('draws the skeleton rows while the flag is set: busy to assistive technology, hidden and inert inside, and back to the data when the flag goes', async () => {
    const host = await mountElement(LIST, { rows: [{ label: 'Region', value: 'central-1' }] });
    expect([host.hasAttribute('aria-busy'), skeletonRows(host)]).toEqual([false, 0]);
    host.setAttribute('skeleton', '');
    await settle();
    const drawing = inside(host, '[part="skeleton"]');
    expect([host.getAttribute('aria-busy'), skeletonRows(host), drawing.getAttribute('aria-hidden'), drawing.hasAttribute('inert')]).toEqual([
      'true',
      5,
      'true',
      true,
    ]);
    host.removeAttribute('skeleton');
    await settle();
    expect([host.hasAttribute('aria-busy'), skeletonRows(host), allInside(host, '[part="row"]').length]).toEqual([false, 0, 1]);
  });

  it('draws the number of rows that skeleton-rows gives, and 5 when it is not a whole number of 0 or more', async () => {
    const counts: number[] = [];
    for (const rows of [2, 0, -1, 1.5]) {
      const host = await mountElement(LIST, { skeletonRows: rows });
      host.setAttribute('skeleton', '');
      await settle();
      counts.push(skeletonRows(host));
    }
    expect(counts).toEqual([2, 0, 5, 5]);
  });

  it('is set by the method: on, cascading, loaded for everything inside, and removed', async () => {
    const host = await mountElement(LIST);
    const set = async (...args: SettingValue[]): Promise<string | null> => {
      await Reflect.get(host, 'skeleton').call(host, ...args);
      return host.getAttribute('skeleton');
    };
    expect([await set(true), await set(true, { cascade: true }), await set(false, { cascade: true }), await set(false)]).toEqual([
      'on',
      'cascade',
      'off',
      null,
    ]);
  });

  it('reaches a component inside only when the flag cascades, and the nearest flag wins, also for one added later', async () => {
    const inner = '<cf-key-value-list></cf-key-value-list>';
    await mount(`<cf-key-value-list skeleton="on">${inner}</cf-key-value-list><cf-key-value-list skeleton="cascade">${inner}</cf-key-value-list>
      <cf-key-value-list skeleton="cascade"><cf-key-value-list skeleton="off"></cf-key-value-list></cf-key-value-list>`);
    await Promise.all([...document.body.querySelectorAll(LIST)].map(ready));
    await settle();
    const [own, cascading, loaded] = [...document.body.children] as HTMLElement[];
    const busy = (host: HTMLElement): boolean => host.querySelector(LIST)?.hasAttribute('aria-busy') ?? false;
    expect([busy(present(own)), busy(present(cascading)), busy(present(loaded))]).toEqual([false, true, false]);
    const later = document.createElement(LIST);
    present(cascading).append(later);
    await ready(later);
    await settle();
    expect(later.getAttribute('aria-busy')).toBe('true');
  });

  it('lets a click reach no listener while it is a skeleton', async () => {
    const host = await mountElement(LIST);
    host.setAttribute('skeleton', '');
    await settle();
    const clicks: number[] = [];
    host.addEventListener('click', () => clicks.push(1));
    const event = await click(inside(host, '[part="skeleton"]'));
    expect([clicks, event.defaultPrevented]).toEqual([[], true]);
    host.removeAttribute('skeleton');
    await settle();
    await click(host);
    expect(clicks).toEqual([1]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skeleton'],
  slots: [''],
  settings: ['skeletonRows'],
});
