import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove } from '../../../../spec-support/layout.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './tooltip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, point, press } from '../../../../spec-support/user.ts';
import { samples } from './tooltip.samples.ts';

interface TooltipHost extends HTMLElement { open: boolean; text: string; show: () => Promise<void>; hide: () => Promise<void> }

// A tooltip around a button, and its container, which hears the pointer.
async function around(settings: Record<string, unknown> = {}): Promise<{ host: TooltipHost; container: HTMLElement; button: HTMLElement }> {
  const host = await mountElement<TooltipHost>('bx-tooltip', { text: 'Exports the findings', delay: 300, ...settings }, '<button>Export</button>');
  return { host, container: inside(host, '.bx-tooltip'), button: host.querySelector('button')! };
}

// Moves the fake clock on, with a little more so that the renders that follow are drawn, then puts the real clock back.
async function wait(milliseconds: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(milliseconds + 100);
  vi.useRealTimers();
}

afterEach(() => vi.useRealTimers());

describe('tooltip', () => {
  it('renders bx-tooltip with its defaults', async () => {
    const host = await mount('<bx-tooltip></bx-tooltip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('using a tooltip', () => {
  it('opens after the delay when the pointer stays, and closes when it leaves', async () => {
    const { host, container } = await around();
    vi.useFakeTimers();
    container.dispatchEvent(new Event('mouseenter'));
    await vi.advanceTimersByTimeAsync(299);
    expect(host.open).toBe(false);
    await wait(1);
    expect(host.open).toBe(true);
    await point(container, 'mouseleave');
    expect(host.open).toBe(false);
  });

  it('does not open when the pointer leaves before the delay, when it is disabled, or when it has no text', async () => {
    const quick = await around();
    vi.useFakeTimers();
    quick.container.dispatchEvent(new Event('mouseenter'));
    quick.container.dispatchEvent(new Event('mouseleave'));
    await wait(1000);
    expect(quick.host.open).toBe(false);
    for (const settings of [{ disabled: true }, { text: '' }]) {
      const { host, container } = await around(settings);
      vi.useFakeTimers();
      container.dispatchEvent(new Event('mouseenter'));
      await wait(1000);
      await host.show();
      expect(host.open).toBe(false);
    }
  });

  it('closes with Escape, and when the trigger is pressed', async () => {
    const { host, button, container } = await around();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    await press(button, 'Escape');
    expect(host.open).toBe(false);
    await host.show();
    await point(container, 'pointerdown');
    expect(host.open).toBe(false);
  });

  it('opens at once with show and closes with hide, and tells a screen reader nothing about the bubble itself', async () => {
    const { host } = await around();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    expect(inside(host, '.bx-tooltip--open')).toBeTruthy();
    expect(inside(host, '[role="tooltip"]').getAttribute('aria-hidden')).toBe('true');
    await host.hide();
    await rendered();
    expect(host.open).toBe(false);
    expect(host.shadowRoot?.querySelector('.bx-tooltip--open')).toBeNull();
  });

  it('describes the trigger with its text, follows a change of the text, and leaves the description out when decorative', async () => {
    const { host, button } = await around();
    await rendered();
    expect(button.getAttribute('aria-description')).toBe('Exports the findings');
    host.text = 'Exports every finding';
    await rendered();
    await rendered();
    expect(button.getAttribute('aria-description')).toBe('Exports every finding');
    const plain = await around({ decorative: true });
    await rendered();
    expect(plain.button.hasAttribute('aria-description')).toBe(false);
    host.remove();
    expect(button.hasAttribute('aria-description')).toBe(false);
  });

  it('keeps a description that the trigger already has', async () => {
    const host = await mountElement<TooltipHost>('bx-tooltip', { text: 'Exports the findings' }, '<button aria-description="Own text">Export</button>');
    await rendered();
    expect(host.querySelector('button')?.getAttribute('aria-description')).toBe('Own text');
  });
});

describe('where a tooltip opens', () => {
  it.each([
    { where: 'near the bottom of the window, with more room above', placement: 'bottom', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', placement: 'bottom', top: 5000, above: false },
    { where: 'above the window, set to open above', placement: 'top', top: -500, above: true },
  ])('opens $where: above is $above', async ({ placement, top, above }) => {
    const open = (): Promise<HTMLElement> => mount(`<bx-tooltip text="Exports the findings" placement="${placement}" open><button>Export</button></bx-tooltip>`);
    expect(await opensAbove(open, top, { surface: 'bx-tooltip__bubble', above: 'bx-tooltip--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['delay', 'disabled', 'placement'],
  classes: ['bx-tooltip--align-end', 'bx-tooltip--align-start'],
});
