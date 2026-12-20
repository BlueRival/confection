// How a spec file puts an element on the page and waits for it. Every wait is for a signal of the element or of the queue that renders it.
import { writeTask } from '@stencil/core';

const READY = 'hydrated';

// Resolves when the element has rendered for the first time, which it marks with a class on itself.
export function ready(host: Element): Promise<void> {
  if (host.classList.contains(READY)) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!host.classList.contains(READY)) {
        return;
      }
      observer.disconnect();
      resolve();
    });
    observer.observe(host, { attributes: true, attributeFilter: ['class'] });
  });
}

/**
 * Puts the HTML in the page, waits until every custom element at its top that is defined has rendered, and gives the first element. The setup, when
 * given, runs on the elements before they join the page, so their first render already has the settings it gives them.
 */
export async function mount<Host extends HTMLElement = HTMLElement>(html: string, setup?: (holder: Element) => void): Promise<Host> {
  const holder = document.createElement('div');
  holder.innerHTML = html;
  setup?.(holder);
  document.body.replaceChildren(...holder.childNodes);
  const defined = [...document.body.children].filter((child) => customElements.get(child.localName) !== undefined);
  await Promise.all(defined.map(ready));
  const first = document.body.firstElementChild;
  if (first === null) {
    throw new Error('The HTML has no element');
  }
  return first as Host;
}

/** Resolves when the renders that are waiting now are done: it takes its place at the end of the queue that writes them. */
export function rendered(): Promise<void> {
  return new Promise((resolve) => {
    writeTask(() => resolve());
  });
}
