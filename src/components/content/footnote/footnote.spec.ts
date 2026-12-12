import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './footnote-item.tsx';
import './footnote-ref.tsx';
import './footnote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './footnote.samples.ts';

describe('footnote', () => {
  it('renders bx-footnote with its defaults', async () => {
    const host = await mount('<bx-footnote></bx-footnote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('links each reference to its note, and each note back to its reference, with the numbers in order', async () => {
    const host = await mountElement('bx-footnote', { heading: 'Notes' },
      '<bx-footnote-item id="note-1" reference="ref-1">First.</bx-footnote-item><bx-footnote-item id="note-2" reference="ref-2">Second.</bx-footnote-item>');
    const ref = await mountElement('bx-footnote-ref', { note: 'note-2' }, '2');
    const link = inside(ref, 'a');
    expect([link.getAttribute('href'), link.getAttribute('aria-label')]).toEqual(['#note-2', 'Footnote 2']);
    await send(inside(host, 'slot'), new Event('slotchange'));
    const items = [...host.querySelectorAll<HTMLElement>('bx-footnote-item')];
    const backs = items.map((item) => inside(item, '.bx-footnote__backlink'));
    expect(backs.map((back) => back.getAttribute('href'))).toEqual(['#ref-1', '#ref-2']);
    expect(items.map((item) => textsOf(item, '.bx-visually-hidden-text')[0])).toEqual(['Back to reference 1', 'Back to reference 2']);
  });

  it('draws no backlink for a note without a reference, and names the list by its heading', async () => {
    const host = await mountElement('bx-footnote', { heading: 'Notes', headingLevel: 4 }, '<bx-footnote-item>Alone.</bx-footnote-item>');
    expect(allInside(host.querySelector<HTMLElement>('bx-footnote-item')!, '.bx-footnote__backlink')).toHaveLength(0);
    expect(inside(host, 'h4').textContent).toBe('Notes');
    expect(inside(host, 'section').getAttribute('aria-labelledby')).toBe('title');
  });

});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-footnote__backlink', 'bx-footnote__item', 'bx-footnote__ref', 'bx-footnote__text'],
});
