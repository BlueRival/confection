// @vitest-environment happy-dom
// Where an event of the library ends, and which component it names as its source. The components here are plain ones made for the test. The specs of the
// components show the same for the real ones.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { declares, deliver, endOf } from './event-delivery';

// What Stencil gives every component.
function component(name: string, stopsEvents = false): HTMLElement {
  const made = document.createElement(`x-${name}`);
  Object.assign(made, { __stencil__getHostRef: () => ({}), stopsEvents });
  return made;
}

const nest = (...elements: HTMLElement[]): void => {
  elements.reduce((outer, inner) => {
    outer.append(inner);
    return inner;
  }, document.body);
};

const sent = (from: Element, name = 'x-done'): Event => {
  const event = new CustomEvent(name, { bubbles: true, composed: true });
  deliver(from, event);
  return event;
};

function hearing(...targets: EventTarget[]): EventTarget[] {
  const heard: EventTarget[] = [];
  targets.forEach((one) => one.addEventListener('x-done', () => heard.push(one)));
  return heard;
}

const sourceOf = (event: Event | undefined): Element | undefined => event && Reflect.get(event, 'source');

// An act of a person ends with a timer.
beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout'] }));
afterEach(() => {
  vi.runAllTimers();
  vi.useRealTimers();
});

describe('the end of an event', () => {
  it('is the outermost component, and the page above hears nothing', () => {
    const [shell, page, button] = [component('shell'), document.createElement('div'), component('button')];
    nest(shell, page, button);
    const heard = hearing(document.body, document, shell, page, button);
    sent(button);
    expect(heard).toEqual([button, page, shell]);
  });

  it('is the component itself when it stands alone', () => {
    const button = component('button');
    nest(document.createElement('section'), button);
    const heard = hearing(document.body, button);
    sent(button);
    expect(heard).toEqual([button]);
  });

  it('is the first component around it that stops events, which hears it', () => {
    const [shell, form, field] = [component('shell'), component('form', true), component('field')];
    nest(shell, form, field);
    const heard = hearing(shell, form, field);
    sent(field);
    expect(heard).toEqual([field, form]);
  });

  it('is further up for an event of the stopping component itself', () => {
    const [shell, form] = [component('shell'), component('form', true)];
    nest(shell, form);
    expect(endOf(form, 'x-done')).toBe(shell);
  });

  it('is found through a shadow root and a slot', () => {
    const [dialog, button] = [component('dialog'), component('button')];
    dialog.attachShadow({ mode: 'open' }).append(button);
    document.body.append(dialog);
    expect(endOf(button, 'x-done')).toBe(dialog);
    const [panel, slotted] = [component('panel', true), component('field')];
    const slot = document.createElement('slot');
    panel.attachShadow({ mode: 'open' }).append(slot);
    Object.defineProperty(slotted, 'assignedSlot', { value: slot });
    document.body.append(slotted);
    expect(endOf(slotted, 'x-done')).toBe(panel);
  });

  it('is the drawing of a component that sends the same event itself, which then speaks for its parts', () => {
    const [bar, part, content] = [component('bar'), component('part'), component('content')];
    declares(bar, 'x-change');
    declares(bar, 'x-click');
    const root = bar.attachShadow({ mode: 'open' });
    root.append(part);
    bar.append(content);
    document.body.append(bar);
    expect(endOf(part, 'x-change')).toBe(root);
    expect(endOf(part, 'x-open')).toBe(bar);
    expect(endOf(part, 'x-click')).toBe(bar);
    expect(endOf(content, 'x-change')).toBe(bar);
  });

  it('is the drawing of a component that stops events, for the parts that it draws', () => {
    const [contact, button] = [component('contact', true), component('button')];
    const root = contact.attachShadow({ mode: 'open' });
    root.append(button);
    document.body.append(contact);
    expect(endOf(button, 'x-click')).toBe(root);
  });

  it('does not end another event of the same name that is sent on the way', () => {
    const [shell, button] = [component('shell'), component('button')];
    nest(shell, button);
    const heard = hearing(document.body);
    button.addEventListener('x-done', () => shell.dispatchEvent(new Event('x-done', { bubbles: true })), { once: true });
    sent(button);
    expect(heard).toEqual([document.body]);
  });
});

describe('the source of an event', () => {
  it('is the component that sent it, when a script caused it', () => {
    const [dialog, button] = [component('dialog'), component('button')];
    nest(dialog, button);
    expect(sourceOf(sent(button))).toBe(button);
    expect(sourceOf(sent(dialog))).toBe(dialog);
  });

  it('is the smallest component that the person used, for an event of a component around it', () => {
    const [dialog, button, icon] = [component('dialog'), component('button'), document.createElement('i')];
    nest(dialog, button, icon);
    sent(dialog);
    const events: Event[] = [];
    icon.addEventListener('click', () => events.push(sent(dialog)));
    icon.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    expect(sourceOf(events[0])).toBe(button);
    vi.runAllTimers();
    expect(sourceOf(sent(dialog))).toBe(dialog);
  });

  it('is the component itself when the person used something outside it', () => {
    const [dialog, opener] = [component('dialog'), component('button')];
    document.body.append(dialog, opener);
    sent(dialog);
    const events: Event[] = [];
    opener.addEventListener('click', () => events.push(sent(dialog)));
    opener.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    expect(sourceOf(events[0])).toBe(dialog);
  });

  it('stays the same when the act moves the focus', () => {
    const [dialog, button] = [component('dialog'), component('button')];
    nest(dialog, button);
    sent(dialog);
    const events: Event[] = [];
    button.addEventListener('click', () => {
      dialog.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
      events.push(sent(dialog));
    });
    button.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    expect(sourceOf(events[0])).toBe(button);
  });
});
