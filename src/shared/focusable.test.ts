// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { focusable, isEnabled } from './focusable.ts';

const holding = (child: Element): HTMLElement => {
  const host = document.createElement('div');
  host.attachShadow({ mode: 'open' }).append(child);
  return host;
};

const made = (html: string): HTMLElement => {
  document.body.innerHTML = html;
  return document.body.firstElementChild as HTMLElement;
};

describe('the element that takes the focus', () => {
  it('is the one inside nested components, and the control itself otherwise', () => {
    const button = document.createElement('button');
    const inner = holding(button);
    inner.setAttribute('tabindex', '0');
    expect(focusable(holding(inner))).toBe(button);
    expect(focusable(button)).toBe(button);
    const empty = holding(document.createElement('p'));
    expect(focusable(empty)).toBe(empty);
  });

  it('is not one that is hidden or disabled, but may only say that it is disabled', () => {
    expect([
      isEnabled(made('<button></button>')),
      isEnabled(made('<button aria-disabled="true"></button>')),
      isEnabled(made('<button hidden></button>')),
      isEnabled(made('<button disabled></button>')),
    ]).toEqual([true, true, false, false]);
  });
});
