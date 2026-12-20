import { afterEach, describe, expect, it, vi } from 'vitest';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './onboarding-tour.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './onboarding-tour.samples.ts';
import { deepActiveElement } from './onboarding-tour.helpers.ts';

interface TourHost extends HTMLElement {
  open: boolean;
  index: number;
  steps: object[];
  start: (index?: number) => Promise<void>;
  next: () => Promise<void>;
  back: () => Promise<void>;
  goTo: (index: number) => Promise<void>;
  finish: () => Promise<void>;
  skip: (reason?: string) => Promise<void>;
  end: () => Promise<void>;
}

const STEPS = [
  { target: '#find', heading: 'Find', body: 'Search the projects.' },
  { target: '#gone', heading: 'Missing', body: 'This target is not on the page.' },
  { heading: 'Done soon', body: 'The last step.' },
];

// A tour of three steps beside the button that its first step points at, and what it tells the page.
async function tour(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: TourHost; steps: SettingValue[]; completes: SettingValue[]; skips: SettingValue[]; button: (part: string) => HTMLElement }> {
  const host = await mountElement<TourHost>('cf-onboarding-tour', { steps: STEPS, ...settings });
  document.body.insertAdjacentHTML('beforeend', '<button id="find">Find</button>');
  return {
    host,
    steps: heard(host, 'cf-step-change'),
    completes: heard(host, 'cf-complete'),
    skips: heard(host, 'cf-skip'),
    button: (part) => inside(host, `[part="${part}"]`),
  };
}

afterEach(() => document.querySelector('#find')?.remove());

const box = (top: number, left: number, width: number, height: number): DOMRect => new DOMRect(left, top, width, height);

describe('onboarding-tour', () => {
  it('renders cf-onboarding-tour with its defaults', async () => {
    const host = await mount('<cf-onboarding-tour></cf-onboarding-tour>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('draws nothing and does not fail when the window changes after the page removed every step', async () => {
    const { host } = await tour();
    await host.start();
    await rendered();
    host.steps = [];
    await rendered();
    await send(window, new Event('resize'));
    expect(allInside(host, '[part="panel"]')).toEqual([]);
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
    await host.next();
    await rendered();
    expect(host.index).toBe(2);
    await host.back();
    await rendered();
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
    expect(host.shadowRoot?.querySelector('.cf-onboarding-tour__panel--centered')).toBeNull();
    expect(inside(host, '[part="ring"]').hidden).toBe(false);
    for (const index of [1, 2]) {
      await host.goTo(index);
      await rendered();
      await rendered();
      expect(inside(host, '.cf-onboarding-tour__panel--centered')).toBeTruthy();
      expect(inside(host, '[part="ring"]').hidden).toBe(true);
    }
    const empty = await mountElement<TourHost>('cf-onboarding-tour');
    await empty.start();
    await rendered();
    expect([empty.open, allInside(empty, '[role="dialog"]')]).toEqual([false, []]);
  });

  // A page may hold the tour inside a part that moves or contains what is fixed to the window. The ring is then placed from the corner of
  // that part, not from the corner of the window.
  it('places the ring from the corner of the frame that holds what the tour fixes', async () => {
    const measure = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function measured(this: Element) {
      if (this.classList.contains('cf-onboarding-tour')) {
        return box(500, 40, 800, 600);
      }
      return this.id === 'target' ? box(620, 140, 100, 40) : box(0, 0, 0, 0);
    });
    const host = await mount<HTMLElement & { steps: object[]; open: boolean }>(
      '<cf-onboarding-tour></cf-onboarding-tour><button id="target">Export</button>',
    );
    Object.assign(host, { steps: [{ target: '#target', heading: 'Export', body: 'Download the report.' }], open: true });
    await rendered();
    await rendered();
    const ring = host.shadowRoot?.querySelector<HTMLElement>('.cf-onboarding-tour__ring');
    measure.mockRestore();
    expect([ring?.style.getPropertyValue('--_ring-top'), ring?.style.getPropertyValue('--_ring-left')]).toEqual(['120px', '100px']);
  });

  // The window is 1280 by 800 pixels, the panel is 300 by 200, and the edge and the gap that the tour reads from its styles are 8 pixels.
  it.each([
    { where: 'below its target', placement: 'bottom', left: 500, top: 300, direction: 'ltr', at: ['400px', '348px'] },
    { where: 'above its target', placement: 'top', left: 500, top: 300, direction: 'ltr', at: ['400px', '92px'] },
    { where: 'beside its target, at the end', placement: 'end', left: 500, top: 300, direction: 'ltr', at: ['608px', '220px'] },
    { where: 'beside its target, at the start', placement: 'start', left: 500, top: 300, direction: 'ltr', at: ['192px', '220px'] },
    {
      where: 'at the end, which is the left side of a page that reads from the right',
      placement: 'end',
      left: 500,
      top: 300,
      direction: 'rtl',
      at: ['192px', '220px'],
    },
    {
      where: 'at the opposite side when the side asked for has no room',
      placement: 'end',
      left: 1100,
      top: 300,
      direction: 'ltr',
      at: ['792px', '220px'],
    },
    { where: 'above a target at the bottom of the window', placement: 'bottom', left: 500, top: 700, direction: 'ltr', at: ['400px', '492px'] },
    { where: 'inside the window when its target is at the edge', placement: 'bottom', left: 0, top: 300, direction: 'ltr', at: ['8px', '348px'] },
    {
      where: 'above a target that leaves no side enough room, when that is the larger part',
      placement: 'bottom',
      left: 0,
      top: 150,
      width: 1280,
      height: 600,
      direction: 'ltr',
      at: ['490px', '8px'],
    },
    {
      where: 'below such a target when that is the larger part',
      placement: 'top',
      left: 0,
      top: 50,
      width: 1280,
      height: 600,
      direction: 'ltr',
      at: ['490px', '592px'],
    },
  ])('puts the panel $where', async ({ placement, left, top, width = 100, height = 40, direction, at }) => {
    const layout = placeBoxes({
      '.cf-onboarding-tour': [0, 0, 1280, 800],
      '.cf-onboarding-tour__panel': [0, 0, 300, 200],
      '#find': [left, top, width, height],
    });
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(
      Object.assign(Object.create(null), {
        direction,
        fontSize: '16px',
        getPropertyValue: () => '8px',
      }),
    );
    try {
      const { host } = await tour();
      host.steps = [{ target: document.querySelector('#find'), heading: 'Find', body: 'Search the projects.', placement }];
      await host.start();
      await rendered();
      await rendered();
      const panel = inside(host, '[role="dialog"]');
      const corner = (): string[] => ['--_left', '--_top'].map((name) => panel.style.getPropertyValue(name));
      expect(corner()).toEqual(at);
      layout.places['#find'] = [500, 200, 100, 40];
      await send(window, new Event('scroll'));
      expect(corner()).not.toEqual(at);
    } finally {
      layout.restore();
      vi.restoreAllMocks();
    }
  });
});

describe('the focused element of the onboarding tour', () => {
  it('is found inside shadow roots, down to the element that has the focus', () => {
    const host = document.createElement('div');
    const input = document.createElement('input');
    host.attachShadow({ mode: 'open' }).append(input);
    document.body.replaceChildren(host);
    input.focus();
    // The DOM of the spec run does not give the host the element that is focused in its root, so the root says it.
    Object.defineProperty(host.shadowRoot, 'activeElement', { value: input });
    Object.defineProperty(document, 'activeElement', { value: host, configurable: true });
    try {
      expect(deepActiveElement()).toBe(input);
    } finally {
      Reflect.deleteProperty(document, 'activeElement');
    }
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-onboarding-tour',
    'cf-onboarding-tour__actions',
    'cf-onboarding-tour__body',
    'cf-onboarding-tour__count',
    'cf-onboarding-tour__heading',
    'cf-onboarding-tour__panel',
    'cf-onboarding-tour__panel--centered',
    'cf-onboarding-tour__ring',
    'cf-onboarding-tour__skip',
  ],
});
