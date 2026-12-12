import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './onboarding-tour.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './onboarding-tour.samples.ts';

interface TourHost extends HTMLElement {
  open: boolean; index: number; steps: object[];
  start: (index?: number) => Promise<void>; next: () => Promise<void>; back: () => Promise<void>; goTo: (index: number) => Promise<void>;
  finish: () => Promise<void>; skip: (reason?: string) => Promise<void>; end: () => Promise<void>;
}

const STEPS = [
  { target: '#find', heading: 'Find', body: 'Search the projects.' },
  { target: '#gone', heading: 'Missing', body: 'This target is not on the page.' },
  { heading: 'Done soon', body: 'The last step.' },
];

// A tour of three steps beside the button that its first step points at, and what it tells the page.
async function tour(settings: Record<string, unknown> = {}): Promise<{ host: TourHost; steps: unknown[]; completes: unknown[]; skips: unknown[]; button: (part: string) => HTMLElement }> {
  const host = await mountElement<TourHost>('bx-onboarding-tour', { steps: STEPS, ...settings });
  document.body.insertAdjacentHTML('beforeend', '<button id="find">Find</button>');
  return { host, steps: heard(host, 'bx-step-change'), completes: heard(host, 'bx-complete'), skips: heard(host, 'bx-skip'), button: (part) => inside(host, `[part="${part}"]`) };
}

afterEach(() => document.querySelector('#find')?.remove());

describe('onboarding-tour', () => {
  it('renders bx-onboarding-tour with its defaults', async () => {
    const host = await mount('<bx-onboarding-tour></bx-onboarding-tour>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('starts at a step, tells the page the step, and puts the focus on the panel', async () => {
    const { host, steps } = await tour();
    await host.start();
    await rendered();
    expect(steps).toEqual([{ index: 0, previousIndex: -1, count: 3, step: STEPS[0] }]);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '[role="dialog"]'));
    await host.start(9);
    await rendered();
    expect([host.index, textsOf(host, '[part="heading"]')]).toEqual([2, ['Done soon']]);
  });

  it('goes forward and back with the buttons, tells the page each step once, and finishes with Done', async () => {
    const { host, steps, completes, button } = await tour();
    await host.start();
    await rendered();
    expect(allInside(host, '[part="back"]')).toHaveLength(0);
    expect(button('next').textContent).toBe('Next');
    await click(button('next'));
    await click(button('back'));
    await click(button('next'));
    await click(button('next'));
    expect(steps.map((one) => (one as { index: number; previousIndex: number }).index)).toEqual([0, 1, 0, 1, 2]);
    expect(steps.map((one) => (one as { previousIndex: number }).previousIndex)).toEqual([-1, 0, 1, 0, 1]);
    expect(button('next').textContent).toBe('Done');
    await click(button('next'));
    expect([host.open, completes, allInside(host, '[role="dialog"]')]).toEqual([false, [{ count: 3 }], []]);
  });

  it('ends early with Skip or Escape, says which and where, and gives the focus back', async () => {
    const { host, skips, completes, button } = await tour();
    const opener = document.body.appendChild(document.createElement('button'));
    opener.focus();
    await host.start(1);
    await rendered();
    await click(button('skip'));
    expect([host.open, skips, document.activeElement]).toEqual([false, [{ reason: 'button', index: 1 }], opener]);
    await host.start();
    await rendered();
    const event = await press(document.body, 'Escape');
    expect([host.open, event.defaultPrevented, skips[1], completes]).toEqual([false, true, { reason: 'escape', index: 0 }, []]);
    await press(document.body, 'Escape');
    expect(skips).toHaveLength(2);
    opener.remove();
  });

  it('moves with the methods, stops at the first step, and ends without an event', async () => {
    const { host, steps, completes, skips } = await tour();
    await host.start();
    await rendered();
    await host.back();
    await rendered();
    expect([host.index, steps.length]).toEqual([0, 1]);
    await host.goTo(2);
    await rendered();
    await rendered();
    expect([host.index, steps.length]).toEqual([2, 2]);
    await host.back();
    await rendered();
    expect(host.index).toBe(1);
    await host.skip();
    await host.start();
    await host.finish();
    await host.start();
    await host.end();
    await rendered();
    expect([host.open, skips, completes]).toEqual([false, [{ reason: 'button', index: 1 }], [{ count: 3 }]]);
  });

  it('tells a screen reader the step, and names the dialog by its heading and text', async () => {
    const { host } = await tour();
    await host.start(2);
    await rendered();
    const panel = inside(host, '[role="dialog"]');
    expect(textsOf(host, '[part="count"]')).toEqual(['Step 3 of 3']);
    expect(inside(host, '[part="count"]').getAttribute('aria-live')).toBe('polite');
    expect(inside(host, `#${panel.getAttribute('aria-labelledby')}`).textContent).toBe('Done soon');
    expect(inside(host, `#${panel.getAttribute('aria-describedby')}`).textContent).toBe('The last step.');
  });

  it('centers a step that has no target or whose target is not on the page, and shows nothing without steps', async () => {
    const { host } = await tour();
    await host.start();
    await rendered();
    expect(host.shadowRoot?.querySelector('.bx-onboarding-tour__panel--centered')).toBeNull();
    expect(inside(host, '[part="ring"]').hidden).toBe(false);
    for (const index of [1, 2]) {
      await host.goTo(index);
      await rendered();
      await rendered();
      expect(inside(host, '.bx-onboarding-tour__panel--centered')).toBeTruthy();
      expect(inside(host, '[part="ring"]').hidden).toBe(true);
    }
    const empty = await mountElement<TourHost>('bx-onboarding-tour');
    await empty.start();
    await rendered();
    expect([empty.open, allInside(empty, '[role="dialog"]')]).toEqual([false, []]);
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
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-onboarding-tour', 'bx-onboarding-tour__actions', 'bx-onboarding-tour__body', 'bx-onboarding-tour__count', 'bx-onboarding-tour__heading',
    'bx-onboarding-tour__panel', 'bx-onboarding-tour__panel--centered', 'bx-onboarding-tour__ring', 'bx-onboarding-tour__skip',
  ],
});
