import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove } from '../../../../spec-support/layout.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './popover.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, leave, point, press } from '../../../../spec-support/user.ts';
import { samples } from './popover.samples.ts';

interface PopoverHost extends HTMLElement { open: boolean; show: () => Promise<void>; close: (reason?: string) => Promise<void> }

const CONTENT = '<a href="/owner">Owner page</a><button slot="footer">Copy</button>';

// A closed popover with its default trigger, and the events that it sends.
async function closed(settings: Record<string, unknown> = {}): Promise<{ host: PopoverHost; trigger: HTMLElement; panel: HTMLElement; opened: unknown[]; closes: unknown[] }> {
  const host = await mountElement<PopoverHost>('bx-popover', { heading: 'Project owner', ...settings }, CONTENT);
  return { host, trigger: inside(host, '.bx-popover__default-trigger'), panel: inside(host, '[role="dialog"]'), opened: heard(host, 'bx-open'), closes: heard(host, 'bx-close') };
}

describe('popover', () => {
  it('renders bx-popover with its defaults', async () => {
    const host = await mount('<bx-popover></bx-popover>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('using a popover', () => {
  it('opens when the trigger is clicked, moves the focus in, and tells the page once', async () => {
    const { host, trigger, opened } = await closed();
    expect([trigger.getAttribute('aria-expanded'), trigger.getAttribute('aria-haspopup')]).toEqual(['false', 'dialog']);
    await click(trigger);
    expect(host.open).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('aria-controls')).toBe(inside(host, '[role="dialog"]').id);
    expect(opened).toHaveLength(1);
    expect(host.shadowRoot?.activeElement ?? document.activeElement).toBe(host.querySelector('a'));
  });

  it('closes with Escape and gives the focus back to the trigger, and says why', async () => {
    const { host, trigger, closes } = await closed();
    await click(trigger);
    const event = await press(host, 'Escape');
    expect([host.open, event.defaultPrevented, closes]).toEqual([false, true, [{ reason: 'escape' }]]);
    expect(host.shadowRoot?.activeElement).toBe(trigger);
    await press(host, 'Escape');
    expect(closes).toHaveLength(1);
  });

  it('closes with the close button, with the trigger, and with a press outside, each with its reason', async () => {
    const { host, trigger, closes } = await closed({ closable: true });
    await click(trigger);
    await click(trigger);
    expect(host.shadowRoot?.activeElement).not.toBe(trigger);
    await click(trigger);
    await click(inside(host, '[part="close-button"]'));
    await click(trigger);
    await point(host.querySelector('a')!, 'pointerdown');
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(closes).toEqual([{ reason: 'trigger' }, { reason: 'close-button' }, { reason: 'outside' }]);
  });

  it('closes when the focus moves out of it, and stays open when the focus moves inside', async () => {
    const { host, trigger, panel, closes } = await closed();
    await click(trigger);
    await leave(panel, host.querySelector('a'));
    expect(host.open).toBe(true);
    const elsewhere = document.body.appendChild(document.createElement('button'));
    await leave(panel, elsewhere);
    expect([host.open, closes]).toEqual([false, [{ reason: 'focus-out' }]]);
    elsewhere.remove();
  });

  it('opens with show and closes with close, with the reason given or "method"', async () => {
    const { host, closes } = await closed();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    await host.close();
    await rendered();
    await host.show();
    await rendered();
    await host.close('done');
    await rendered();
    await host.close();
    await rendered();
    await host.show();
    await rendered();
    host.open = false;
    await rendered();
    await rendered();
    expect(closes).toEqual([{ reason: 'method' }, { reason: 'done' }, { reason: 'method' }]);
  });

  it('names the panel by its heading, or by its label, and shows the close button only when asked', async () => {
    const titled = await closed({ closable: true, label: 'Ignored' });
    expect(titled.panel.getAttribute('aria-labelledby')).toBe(inside(titled.host, '[part="heading"]').id);
    expect(titled.panel.hasAttribute('aria-label')).toBe(false);
    expect(inside(titled.host, '[part="close-button"]').getAttribute('aria-label')).toBe('Close');
    const labelled = await mountElement<PopoverHost>('bx-popover', { label: 'Project details' }, 'Text');
    const panel = inside(labelled, '[role="dialog"]');
    expect([panel.getAttribute('aria-label'), panel.hasAttribute('aria-labelledby'), labelled.shadowRoot?.querySelector('[part="header"]')]).toEqual(['Project details', false, null]);
  });
});

// The page of a spec file loads no stylesheet, so the lengths that the popover reads from its styles are given here: every length it asks for is 8 pixels.
describe('where a popover opens', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    { where: 'near the bottom of the window, with more room above', placement: 'start', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', placement: 'start', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ placement, top, above }) => {
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'ltr', fontSize: '16px', getPropertyValue: () => '8px' } as unknown as CSSStyleDeclaration);
    const open = (): Promise<HTMLElement> => mount(`<bx-popover heading="Project owner" trigger-label="Details" placement="${placement}" open>The team owns the project.</bx-popover>`);
    expect(await opensAbove(open, top, { surface: 'bx-popover__panel', above: 'bx-popover--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-popover--above'],
});
