// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { canFocus, deepActiveElement } from './focus.ts';

const put = (html: string): Element[] => {
  document.body.innerHTML = html;
  return [...document.body.querySelectorAll('[data-it]')];
};

describe('what can take focus', () => {
  it('is a control, a link with an address, and an element in the order of the Tab key, and nothing else', () => {
    expect(put('<button data-it></button><a href="#x" data-it></a><input data-it><div tabindex="0" data-it></div>').map(canFocus)).toEqual([
      true,
      true,
      true,
      true,
    ]);
    expect(put('<a data-it></a><input type="hidden" data-it><div data-it></div><div tabindex="-1" data-it></div>').map(canFocus)).toEqual([
      false,
      false,
      false,
      false,
    ]);
  });

  it('is never an element that is disabled, hidden, or inert, itself or through what holds it', () => {
    expect(
      put(
        '<button disabled data-it></button><button hidden data-it></button><button inert data-it></button><div inert><p><button data-it></button></p></div>',
      ).map(canFocus),
    ).toEqual([false, false, false, false]);
  });

  it('is a component that passes focus on to a control inside it, and is found inside that component', () => {
    const [first, second] = put('<x-one data-it></x-one><x-two data-it></x-two>');
    if (!first || !second) {
      throw new Error('The page has no elements');
    }
    const root = first.attachShadow({ mode: 'open', delegatesFocus: true });
    // The mock page has the method and not this property of its result.
    Object.defineProperty(root, 'delegatesFocus', { value: true });
    second.attachShadow({ mode: 'open' }).innerHTML = '<button>Two</button>';
    expect([canFocus(first), canFocus(second)]).toEqual([true, false]);
    const button = second.shadowRoot?.querySelector('button');
    button?.focus();
    expect(deepActiveElement()).toBe(button);
  });
});
