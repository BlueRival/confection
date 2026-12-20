import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './accordion-item.tsx';
import './accordion.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { ready, rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './accordion.samples.ts';

describe('accordion', () => {
  it('renders cf-accordion with its defaults', async () => {
    const host = await mount('<cf-accordion></cf-accordion>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  interface ItemHost extends HTMLElement {
    open: boolean;
    setOpen(open: boolean, emit?: boolean): Promise<void>;
  }
  const FOUR =
    '<cf-accordion-item heading="A"><p>a</p></cf-accordion-item><cf-accordion-item heading="B" open><p>b</p></cf-accordion-item><cf-accordion-item heading="C"><p>c</p></cf-accordion-item>';
  const itemsOf = (host: HTMLElement): ItemHost[] => [...host.querySelectorAll<ItemHost>('cf-accordion-item')];

  it('opens and closes an item on a click, says it in aria-expanded, and tells the page once each time', async () => {
    const host = await mountElement('cf-accordion', {}, FOUR);
    const [first] = itemsOf(host);
    const toggles = heard(host, 'cf-toggle');
    const trigger = inside(present(first), 'button');
    await click(trigger);
    expect([present(first).open, trigger.getAttribute('aria-expanded'), toggles]).toEqual([true, 'true', [{ open: true }]]);
    await click(trigger);
    expect([present(first).open, trigger.getAttribute('aria-expanded'), toggles]).toEqual([false, 'false', [{ open: true }, { open: false }]]);
  });

  it('tells the page only when setOpen is asked to emit and the state changes', async () => {
    const host = await mountElement('cf-accordion', {}, FOUR);
    const [first] = itemsOf(host);
    const toggles = heard(host, 'cf-toggle');
    await present(first).setOpen(true);
    expect([present(first).open, toggles.length]).toEqual([true, 0]);
    await present(first).setOpen(true, true);
    expect(toggles).toHaveLength(0);
    await present(first).setOpen(false, true);
    expect(toggles).toEqual([{ open: false }]);
  });

  it('closes the other items when one opens only with single, and not without it', async () => {
    const free = await mountElement('cf-accordion', {}, FOUR);
    const [a1] = itemsOf(free);
    await present(a1).setOpen(true);
    await rendered();
    expect(itemsOf(free).map((item) => item.open)).toEqual([true, true, false]);
    const single = await mountElement('cf-accordion', { single: true }, FOUR);
    const [a2, b2, c2] = itemsOf(single);
    expect([present(a2).open, present(b2).open, present(c2).open]).toEqual([false, true, false]);
    await click(inside(present(c2), 'button'));
    await rendered();
    expect([present(a2).open, present(b2).open, present(c2).open]).toEqual([false, false, true]);
  });

  it('takes the heading level of its items from the accordion, and opens or closes all with the show all button', async () => {
    const host = await mountElement('cf-accordion', { headingLevel: 5, showAll: true }, FOUR);
    expect(itemsOf(host).map((item) => inside(item, '[role="heading"]').getAttribute('aria-level'))).toEqual(['5', '5', '5']);
    const all = inside(host, '.cf-accordion__toggle-all');
    expect(all.textContent).toContain('Show all sections');
    await click(all);
    await rendered();
    expect([itemsOf(host).map((item) => item.open), all.getAttribute('aria-expanded'), all.textContent]).toEqual([
      [true, true, true],
      'true',
      'Hide all sections',
    ]);
    await click(all);
    await rendered();
    expect(itemsOf(host).map((item) => item.open)).toEqual([false, false, false]);
    expect(allInside(await mountElement('cf-accordion', { showAll: true, single: true }, FOUR), '.cf-accordion__toggle-all')).toHaveLength(0);
  });

  it('takes in the items that the page adds later', async () => {
    const NEW = '<cf-accordion-item heading="D" open><p>d</p></cf-accordion-item>';
    const added = async (settings: Record<string, SettingValue>, html: string): Promise<HTMLElement> => {
      const host = await mountElement('cf-accordion', settings, html);
      host.insertAdjacentHTML('beforeend', NEW);
      await ready(present(itemsOf(host).at(-1)));
      await send(inside(host, '.cf-accordion slot'), new Event('slotchange'));
      return host;
    };
    const single = await added({ single: true }, FOUR);
    expect(itemsOf(single).map((item) => item.open)).toEqual([false, true, false, false]);
    const all = await added({ showAll: true, headingLevel: 5 }, '');
    expect([inside(all, '[part="toggle-all"]').textContent, inside(present(itemsOf(all)[0]), '[role="heading"]').getAttribute('aria-level')]).toEqual(
      ['Hide all sections', '5'],
    );
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['headingLevel', 'single'],
  classes: [
    'cf-accordion__clip',
    'cf-accordion__content',
    'cf-accordion__heading',
    'cf-accordion__item',
    'cf-accordion__item--open',
    'cf-accordion__panel--collapsible',
    'cf-accordion__panel--open',
    'cf-accordion__title',
    'cf-accordion__trigger',
  ],
});
