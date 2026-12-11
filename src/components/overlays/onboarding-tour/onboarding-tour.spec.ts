import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './onboarding-tour.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './onboarding-tour.samples.ts';

const TAGS = ['bx-onboarding-tour'];

describe('onboarding-tour', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-onboarding-tour with its defaults', async () => {
    const host = await mount('<bx-onboarding-tour></bx-onboarding-tour>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  // A page may hold the tour inside a part that moves or contains what is fixed to the window. The ring is then placed from the corner of
  // that part, not from the corner of the window.
  it('places the ring from the corner of the frame that holds what the tour fixes', async () => {
    const box = (top: number, left: number, width: number, height: number): DOMRect => new DOMRect(left, top, width, height);
    const measure = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function measured(this: Element) {
      if (this.classList.contains('bx-onboarding-tour')) return box(500, 40, 800, 600);
      return this.id === 'target' ? box(620, 140, 100, 40) : box(0, 0, 0, 0);
    });
    const host = await mount<HTMLElement & { steps: object[]; open: boolean }>('<bx-onboarding-tour></bx-onboarding-tour><button id="target">Export</button>');
    Object.assign(host, { steps: [{ target: '#target', heading: 'Export', body: 'Download the report.' }], open: true });
    await rendered();
    await rendered();
    const ring = host.shadowRoot?.querySelector<HTMLElement>('.bx-onboarding-tour__ring');
    measure.mockRestore();
    expect([ring?.style.getPropertyValue('--_ring-top'), ring?.style.getPropertyValue('--_ring-left')]).toEqual(['120px', '100px']);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-onboarding-tour', 'bx-onboarding-tour__actions', 'bx-onboarding-tour__body', 'bx-onboarding-tour__count', 'bx-onboarding-tour__heading',
    'bx-onboarding-tour__panel', 'bx-onboarding-tour__panel--centered', 'bx-onboarding-tour__ring', 'bx-onboarding-tour__skip',
  ],
});
