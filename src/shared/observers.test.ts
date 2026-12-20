// This file runs in Node, which has none of the observers of a browser, as a server that draws a page has none.
import { describe, expect, it } from 'vitest';
import { intersectionObserver, mutationObserver, resizeObserver } from './observers';

const neverCalled = (): never => {
  throw new Error('An observer that watches nothing reported a change');
};
const ELEMENT = {} as Element;

describe('the observers where a page is drawn on a server', () => {
  it('are there for a component to use, and watch nothing', () => {
    for (const observer of [resizeObserver(neverCalled), intersectionObserver(neverCalled)]) {
      observer.observe(ELEMENT);
      observer.unobserve(ELEMENT);
      observer.disconnect();
    }
    const changes = mutationObserver(neverCalled);
    changes.observe(ELEMENT, { attributes: true });
    expect(changes.takeRecords()).toEqual([]);
    changes.disconnect();
  });
});
