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

// The icon of each element inside the link, in order: null for the text.
const icons = (host: HTMLElement): (string | null)[] => [...inside(host, 'a').children].map((one) => one.getAttribute('data-icon'));

describe('the arrow of a link', () => {
  it('stands after the text, pointing on, with the setting alone or with "end"', async () => {
    expect(icons(await mount('<cf-link arrow href="#next">Next</cf-link>'))).toEqual([null, 'arrow-right']);
    expect(icons(await mount('<cf-link arrow="end" href="#next">Next</cf-link>'))).toEqual([null, 'arrow-right']);
  });

  it('stands before the text, pointing back, with "start"', async () => {
    const host = await mount('<cf-link arrow="start" variant="standalone" href="#projects">Back to Projects</cf-link>');
    expect(icons(host)).toEqual(['arrow-left', null]);
    expect(inside(host, '[data-icon]').classList.contains('cf-link__icon--start')).toBe(true);
  });

  it('is left out without the setting', async () => {
    expect(icons(await mount('<cf-link href="#next">Next</cf-link>'))).toEqual([null]);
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
