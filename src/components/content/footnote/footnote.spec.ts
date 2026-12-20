import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './footnote-item.tsx';
import './footnote-ref.tsx';
import './footnote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './footnote.samples.ts';

describe('footnote', () => {
  it('renders cf-footnote with its defaults', async () => {
    const host = await mount('<cf-footnote></cf-footnote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('links each reference to its note, and each note back to its reference, with the numbers in order', async () => {
    const host = await mountElement(
      'cf-footnote',
      { heading: 'Notes' },
      '<cf-footnote-item id="note-1" reference="ref-1">First.</cf-footnote-item><cf-footnote-item id="note-2" reference="ref-2">Second.</cf-footnote-item>',
    );
    const ref = await mountElement('cf-footnote-ref', { note: 'note-2' }, '2');
    const link = inside(ref, 'a');
    expect([link.getAttribute('href'), link.getAttribute('aria-label')]).toEqual(['#note-2', 'Footnote 2']);
    await send(inside(host, 'slot'), new Event('slotchange'));
    const items = [...host.querySelectorAll<HTMLElement>('cf-footnote-item')];
    const backs = items.map((item) => inside(item, '.cf-footnote__backlink'));
    expect(backs.map((back) => back.getAttribute('href'))).toEqual(['#ref-1', '#ref-2']);
    expect(items.map((item) => textsOf(item, '.cf-visually-hidden-text')[0])).toEqual(['Back to reference 1', 'Back to reference 2']);
  });

  it('draws no backlink for a note without a reference, and names the list by its heading', async () => {
    const host = await mountElement('cf-footnote', { heading: 'Notes', headingLevel: 4 }, '<cf-footnote-item>Alone.</cf-footnote-item>');
    expect(allInside(present(host.querySelector<HTMLElement>('cf-footnote-item')), '.cf-footnote__backlink')).toHaveLength(0);
    expect(inside(host, 'h4').textContent).toBe('Notes');
    expect(inside(host, 'section').getAttribute('aria-labelledby')).toBe('title');
  });

  it('names a reference by its number again when the page changes the number', async () => {
    const ref = await mountElement('cf-footnote-ref', { note: 'note-2' }, '2');
    ref.textContent = ' 3 ';
    await send(inside(ref, 'slot'), new Event('slotchange'));
    expect(inside(ref, 'a').getAttribute('aria-label')).toBe('Footnote 3');
  });
});

describe('the notes of a footnote list', () => {
  it('are numbered only when the slot of the list changes, not for a slotchange of something else', async () => {
    const host = await mountElement('cf-footnote', { heading: 'Notes' }, '<cf-footnote-item id="note-1" reference="ref-1">First.</cf-footnote-item>');
    const note = present(host.querySelector('cf-footnote-item'));
    Reflect.set(note, 'number', 7);
    await send(note, new Event('slotchange', { bubbles: true }));
    expect(Reflect.get(note, 'number')).toBe(7);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-footnote__backlink', 'cf-footnote__item', 'cf-footnote__ref', 'cf-footnote__text'],
});
