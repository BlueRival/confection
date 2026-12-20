import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './form-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send } from '../../../../spec-support/user.ts';
import { samples } from './form-page.samples.ts';

describe('form-page', () => {
  it('renders cf-form-page with its defaults', async () => {
    const host = await mount('<cf-form-page></cf-form-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('form page behavior', () => {
  afterEach(() => vi.unstubAllGlobals());

  // Mounts the page with two action buttons, the second one made full width by its author. Gives the page and a way to set its width.
  async function withActions(): Promise<{ host: HTMLElement; buttons: Element[]; resizeTo: (width: number) => Promise<void> }> {
    const callbacks: ResizeObserverCallback[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          callbacks.push(callback);
        }
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      },
    );
    let width = 600;
    const host = await mountElement(
      'cf-form-page',
      { heading: 'Form' },
      '<cf-button slot="actions">Save</cf-button><cf-button slot="actions" full-width>Cancel</cf-button><a slot="actions" href="#x">Link</a>',
    );
    host.getBoundingClientRect = () => ({ width }) as DOMRect;
    return {
      host,
      buttons: [...host.querySelectorAll('cf-button')],
      resizeTo: async (next) => {
        width = next;
        for (const notify of callbacks) {
          notify([], {} as ResizeObserver);
        }
        await rendered();
      },
    };
  }

  it('makes the action buttons full width below 480 pixels and lets go again when the page is wide, but keeps a width the author gave', async () => {
    const { buttons, resizeTo } = await withActions();
    const full = () => buttons.map((button) => button.hasAttribute('full-width'));
    await resizeTo(600);
    expect(full()).toEqual([false, true]);
    await resizeTo(479);
    expect(full()).toEqual([true, true]);
    await resizeTo(480);
    expect(full()).toEqual([false, true]);
  });

  it('moves the focus to the heading with focusHeading, and draws the aside only when it has content', async () => {
    const host = await mountElement<HTMLElement & { focusHeading: () => Promise<void> }>(
      'cf-form-page',
      { heading: 'Form', asideHeading: '' },
      '<p slot="aside">Help</p>',
    );
    await host.focusHeading();
    expect([host.shadowRoot?.activeElement === inside(host, '[part="title"]'), inside(host, '[part="aside"]').getAttribute('aria-label')]).toEqual([
      true,
      'Help',
    ]);
    const bare = await mountElement('cf-form-page', { heading: 'Form' });
    expect(bare.shadowRoot?.querySelector('[part="aside"]')).toBeNull();
  });

  // The page sits in another component that forwards its own slot into the actions, so nothing changes among the children of the page itself.
  it('makes an action button full width too when it arrives through the slot of a component around the page', async () => {
    const { host, resizeTo } = await withActions();
    const around = document.createElement('div');
    document.body.append(around);
    around.attachShadow({ mode: 'open' }).append(host);
    host.insertAdjacentHTML('beforeend', '<slot slot="actions"></slot>');
    await rendered();
    await resizeTo(400);
    around.innerHTML = '<cf-button>Delete</cf-button>';
    await send(inside(host, 'slot[name="actions"]'), new Event('slotchange'));
    expect(around.firstElementChild?.hasAttribute('full-width')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['asideHeading'],
  classes: ['cf-form-page__action', 'cf-form-page__aside-list'],
});
