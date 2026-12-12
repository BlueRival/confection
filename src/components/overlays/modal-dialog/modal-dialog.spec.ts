import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { lockScroll, unlockScroll } from '../../../shared/scroll-lock.ts';
import './modal-dialog.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './modal-dialog.samples.ts';

describe('modal-dialog', () => {
  it('renders bx-modal-dialog with its defaults', async () => {
    const host = await mount('<bx-modal-dialog></bx-modal-dialog>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

// A new style sheet in a document makes the browser work out the style of every element of the page again, so a lock must not add one each time.
describe('the scroll lock of the page', () => {
  it('adds its style sheet to the document once, however many times the page is locked', () => {
    lockScroll();
    const first = [...document.adoptedStyleSheets];
    unlockScroll();
    const open = [...document.adoptedStyleSheets];
    lockScroll();
    const second = [...document.adoptedStyleSheets];
    unlockScroll();
    expect(first.length).toBeGreaterThan(0);
    expect(open.map((sheet) => first.indexOf(sheet))).toEqual(first.map((_sheet, place) => place));
    expect(second.map((sheet) => first.indexOf(sheet))).toEqual(first.map((_sheet, place) => place));
  });

  it('locks the page until the last surface that locked it lets go', () => {
    const locked = (): boolean => document.documentElement.getAttributeNames().some((name) => name.endsWith('-scroll-locked'));
    lockScroll();
    lockScroll();
    unlockScroll();
    const one = locked();
    unlockScroll();
    expect([one, locked()]).toEqual([true, false]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['persistent'],
});
