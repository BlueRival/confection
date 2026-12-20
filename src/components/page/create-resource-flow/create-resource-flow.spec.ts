import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './create-resource-flow.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './create-resource-flow.samples.ts';

interface FlowHost extends HTMLElement {
  view: string;
  close: () => Promise<void>;
  open: () => Promise<void>;
}

const LIST = '<p id="list">Existing</p><input slot="fields" name="n" type="text"><textarea slot="fields" name="t"></textarea>';

// Presses Enter in a slotted field. The DOM here does not send an event through a slot, so the event is sent to the element that holds the slot, with the field as its origin.
function enterIn(holder: HTMLElement, field: HTMLElement, more: KeyboardEventInit = {}): Promise<KeyboardEvent> {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, composed: true, key: 'Enter', ...more });
  Object.defineProperty(event, 'composedPath', { value: () => [field] });
  return send(holder, event);
}

// The flow with its list and two fields, and the part of it that a person uses.
async function flow(settings: Record<string, SettingValue> = {}): Promise<{ host: FlowHost; part: (name: string) => HTMLElement }> {
  const host = await mountElement<FlowHost>('cf-create-resource-flow', { heading: 'Alerts', createLabel: 'Create alert', ...settings }, LIST);
  return { host, part: (name) => inside(host, `[part="${name}"]`) };
}

describe('create-resource-flow', () => {
  it('renders cf-create-resource-flow with its defaults', async () => {
    const host = await mount('<cf-create-resource-flow></cf-create-resource-flow>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('create resource flow behavior', () => {
  it('opens the form from the create button once, and shows the modal or the form page by the form setting', async () => {
    const { host, part } = await flow();
    const opens = heard(host, 'cf-open');
    await click(part('primary-button'));
    await click(part('primary-button'));
    expect([host.view, opens.length, Reflect.get(part('dialog'), 'open')]).toEqual(['form', 1, true]);
    expect(host.shadowRoot?.querySelector('[part="list"]')).not.toBeNull();
    const page = await flow({ form: 'page', trail: [{ text: 'Home', href: '/' }] });
    await page.host.open();
    await click(page.host);
    expect(page.host.shadowRoot?.querySelector('[part="dialog"]')).toBeNull();
    expect([page.host.shadowRoot?.querySelector('[part="list"]'), page.host.shadowRoot?.querySelector('[part="primary-button"]')]).toEqual([
      null,
      null,
    ]);
    expect(Reflect.get(inside(page.host, '[part="breadcrumb"]'), 'trail')).toEqual([
      { text: 'Home', href: '/' },
      { text: 'Alerts', href: '#list' },
      { text: 'Create alert' },
    ]);
    expect(Reflect.get(inside(page.host, '[part="form-header"]'), 'heading')).toBe('Create alert');
  });

  it('closes the form page again before its heading is drawn, and shows the list', async () => {
    const { host, part } = await flow({ form: 'page' });
    await host.open();
    await host.close();
    expect([host.view, part('primary-button') === host.shadowRoot?.activeElement]).toEqual(['list', true]);
  });

  it('closes with close(), tells the page once, shows the list again, and moves the focus to the create button', async () => {
    const { host, part } = await flow({ form: 'page' });
    const closes = heard(host, 'cf-close');
    await host.close();
    expect(closes).toEqual([]);
    await host.open();
    await click(host);
    await host.close();
    expect([host.view, closes.length, host.shadowRoot?.activeElement === part('primary-button')]).toEqual(['list', 1, true]);
    await host.close();
    expect(closes).toHaveLength(1);
  });

  it('cancels from the Cancel button and closes, and keeps the form open when the page cancels the event', async () => {
    const { host, part } = await flow({ form: 'page' });
    const cancels = heard(host, 'cf-cancel');
    await host.open();
    await click(host);
    host.addEventListener('cf-cancel', (event) => event.preventDefault(), { once: true });
    await click(part('cancel-button'));
    expect([host.view, cancels.length]).toEqual(['form', 1]);
    await click(part('cancel-button'));
    expect([host.view, cancels.length]).toEqual(['list', 2]);
  });

  it('tells the page to submit from the form and from Enter in a text field, and not while busy', async () => {
    const { host, part } = await flow({ form: 'page' });
    const submits = heard(host, 'cf-submit');
    await host.open();
    await click(host);
    const submit = await send(part('form'), new Event('submit', { bubbles: true, cancelable: true }));
    expect([submit.defaultPrevented, submits.length]).toEqual([true, 1]);
    const field = present(host.querySelector<HTMLInputElement>('input'));
    await enterIn(part('form'), field);
    expect(submits).toHaveLength(2);
    await enterIn(part('form'), field, { isComposing: true });
    await enterIn(part('form'), present(host.querySelector('textarea')));
    await enterIn(part('form'), field, { key: 'a' });
    expect(submits).toHaveLength(2);
    Reflect.set(host, 'busy', true);
    await click(host);
    await enterIn(part('form'), field);
    await send(part('form'), new Event('submit', { bubbles: true, cancelable: true }));
    expect(submits).toHaveLength(2);
    expect(Reflect.get(part('submit-button'), 'loading')).toBe(true);
  });

  it('submits from the footer button and from Enter in a field of the modal, and not while busy', async () => {
    const { host, part } = await flow();
    const submits = heard(host, 'cf-submit');
    await host.open();
    await click(host);
    await click(part('submit-button'));
    await enterIn(part('dialog'), present(host.querySelector('input')));
    expect(submits).toHaveLength(2);
    expect(part('submit-button').textContent).toBe('Create alert');
    Reflect.set(host, 'busy', true);
    await click(host);
    await click(part('submit-button'));
    expect(submits).toHaveLength(2);
  });

  it('asks the page to cancel when the reader closes the modal, and opens it again when the page keeps it', async () => {
    const { host, part } = await flow();
    const cancels = heard(host, 'cf-cancel');
    await host.open();
    await click(host);
    let shown = 0;
    Reflect.set(part('dialog'), 'show', () => {
      shown += 1;
    });
    host.addEventListener('cf-cancel', (event) => event.preventDefault(), { once: true });
    await send(part('dialog'), new CustomEvent('cf-close', { bubbles: true, composed: true }));
    expect([host.view, cancels.length, shown]).toEqual(['form', 1, 1]);
    await send(part('dialog'), new CustomEvent('cf-close', { bubbles: true, composed: true }));
    expect([host.view, cancels.length]).toEqual(['list', 2]);
    await send(part('dialog'), new CustomEvent('cf-close', { bubbles: true, composed: true }));
    expect(cancels).toHaveLength(2);
  });

  it('treats the list level of the breadcrumb as a cancel, and leaves other levels to the page', async () => {
    const { host } = await flow({ form: 'page', trail: [{ text: 'Home', href: '/home' }] });
    const cancels = heard(host, 'cf-cancel');
    await host.open();
    await click(host);
    const crumb = inside(host, '[part="breadcrumb"]');
    const home = document.createElement('a');
    home.setAttribute('href', '/home');
    crumb.append(home);
    expect((await click(home)).defaultPrevented).toBe(false);
    expect(cancels).toHaveLength(0);
    const list = document.createElement('a');
    list.setAttribute('href', '#list');
    crumb.append(list);
    expect((await click(list)).defaultPrevented).toBe(true);
    expect([host.view, cancels.length]).toEqual(['list', 1]);
  });

  it('says the status, and shows the count under the heading level that follows the title', async () => {
    const { host, part } = await flow({ status: 'Alert created.', countText: '4 alerts', headingLevel: 2 });
    expect([part('status').textContent, part('status').getAttribute('aria-live')]).toEqual(['Alert created.', 'polite']);
    expect([part('count').localName, part('count').textContent]).toEqual(['h3', '4 alerts']);
    expect(host.shadowRoot?.querySelector('[part="count"]')).not.toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['eyebrow', 'heading', 'lead', 'listLabel'],
  classes: ['cf-create-resource-flow__new-badge', 'cf-create-resource-flow__row--new'],
});
