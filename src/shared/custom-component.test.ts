// @vitest-environment happy-dom
// What happens in a component of an application when a part of its template sends an event.
import { describe, expect, it, vi } from 'vitest';
import { act, valuesOf } from './custom-component';
import type { Parts } from './custom-component';

function parts(handlers: Parts['handlers'] = {}): { readonly given: Parts; readonly emit: ReturnType<typeof vi.fn<() => Event>> } {
  const host = document.createElement('x-form');
  host.attachShadow({ mode: 'open' }).innerHTML = '<input name="email">';
  const emit = vi.fn(() => new Event('x-send'));
  return { given: { host: () => host, values: {}, events: { send: emit }, handlers }, emit };
}

describe('valuesOf', () => {
  it('reads and changes the component', () => {
    const component = { sent: false, other: 1 };
    const values = valuesOf(component, ['sent']);
    values['sent'] = true;
    expect(component.sent).toBe(true);
    expect({ ...values }).toEqual({ sent: true });
  });
});

describe('act', () => {
  it('calls the handler with the event, the entry, and what it needs of the component', () => {
    const handler = vi.fn();
    const { given } = parts({ send: handler });
    const event = new Event('click');
    act(given, 'send', { event, item: 'sales' });
    expect(handler).toHaveBeenCalledWith(expect.objectContaining({ event, item: 'sales', host: given.host(), values: given.values }));
    expect(handler.mock.calls[0]?.[0].find('input')).toBe(given.host().shadowRoot?.querySelector('input'));
  });

  it('lets the handler send an event of the component, and no other', () => {
    const { given, emit } = parts({ save: ({ send }) => send('send', 5) });
    act(given, 'save', {});
    expect(emit).toHaveBeenCalledWith(5);
    const wrong = parts({ save: ({ send }) => send('sent') });
    expect(() => act(wrong.given, 'save', {})).toThrow('<x-form> has no event "sent" in its component.json');
  });

  it('sends the event of the name when there is no handler, with the entry or else the detail of the cause', () => {
    const { given, emit } = parts();
    act(given, 'send', { event: new CustomEvent('x-change', { detail: 7 }) });
    act(given, 'send', { event: new Event('click') });
    act(given, 'send', { event: new Event('click'), item: 'sales' });
    expect(emit.mock.calls).toEqual([[7], [undefined], ['sales']]);
  });

  it('does nothing for a moment that no handler waits for', () => {
    const { given, emit } = parts();
    act(given, 'loaded', {});
    expect(emit).not.toHaveBeenCalled();
  });
});
