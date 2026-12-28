import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './link.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { click, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './link.samples.ts';

describe('link', () => {
  it('renders cf-link with its defaults', async () => {
    const host = await mount('<cf-link></cf-link>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('a link past the menu', () => {
  const added: HTMLElement[] = [];
  const region = (html: string): HTMLElement => {
    document.body.insertAdjacentHTML('beforeend', html);
    const one = document.body.lastElementChild as HTMLElement;
    one.scrollIntoView = vi.fn();
    added.push(one);
    return one;
  };
  afterEach(() => added.splice(0).forEach((one) => one.remove()));

  it('goes to the main content of the page and says so, when it is given nothing', async () => {
    const host = await mount('<cf-link variant="skip"></cf-link>');
    const main = region('<main>Content</main>');
    expect(textsOf(host, 'a')).toEqual(['Skip to main content']);
    expect((await click(inside(host, 'a'))).defaultPrevented).toBe(true);
    expect([document.activeElement, main.getAttribute('tabindex')]).toEqual([main, '-1']);
  });

  it('goes to the element that its address names, and keeps the tabindex of that element', async () => {
    const host = await mount('<cf-link variant="skip" href="#find it">Skip to search</cf-link>');
    region('<main>Content</main>');
    const search = region('<div id="find it" tabindex="0">Search</div>');
    await click(inside(host, 'a'));
    expect([document.activeElement, search.getAttribute('tabindex')]).toEqual([search, '0']);
  });

  it('is a plain link when the page has no such element, or when the address is another page', async () => {
    const host = await mount('<cf-link variant="skip"></cf-link>');
    expect((await click(inside(host, 'a'))).defaultPrevented).toBe(false);
    const other = await mount('<cf-link variant="skip" href="/help">Skip to the help</cf-link>');
    region('<main>Content</main>');
    expect((await click(inside(other, 'a'))).defaultPrevented).toBe(false);
  });
});

// It says something about a section only in a page that has one: the tests of the section do that.
checkContract(import.meta.dirname, samples, { parts: ['section-text'], settings: ['sectionText'] });
