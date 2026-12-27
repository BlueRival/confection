import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, sendSlotted } from '../../../../spec-support/user.ts';
import { samples } from './card.samples.ts';

const isSentence = (host: Element) => host.shadowRoot?.querySelector('[part="body"]')?.classList.contains('cf-card__body--text');

describe('card', () => {
  it('renders cf-card with its defaults', async () => {
    const host = await mount('<cf-card></cf-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('lets a body of text flow as a sentence, and spaces the blocks of any other body', async () => {
    expect(isSentence(await mount('<cf-card>Read <a href="#guide">the guide</a> before Friday.</cf-card>'))).toBe(true);
    expect(isSentence(await mount('<cf-card><p>Read the guide.</p> <p>Then ask.</p></cf-card>'))).toBe(false);
  });
});

/** A card with an address, and the clicks that its link got, with the state of the Ctrl key. None of them leaves the page. */
const linked = async (html: string): Promise<{ host: HTMLElement; followed: boolean[] }> => {
  const host = await mountElement('cf-card', { heading: 'Guide', href: '#guide' }, html);
  const followed: boolean[] = [];
  inside(host, '[part="link"]').addEventListener('click', (event) => {
    event.preventDefault();
    followed.push(event.ctrlKey);
  });
  return { host, followed };
};
const found = (host: HTMLElement, selector: string): HTMLElement => host.querySelector<HTMLElement>(selector) ?? host;
const clickIn = (host: HTMLElement, selector: string, more: MouseEventInit = {}): Promise<MouseEvent> =>
  sendSlotted(found(host, selector), new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, ...more }));

describe('a card with an address', () => {
  it('has one link, with the heading as its text, and opens another site in a new tab', async () => {
    const host = await mountElement('cf-card', { heading: 'Guide', href: 'https://example.com', external: true, cue: 'Read it' });
    const link = inside(host, 'h3 a');
    expect([link.getAttribute('href'), link.getAttribute('target'), link.getAttribute('rel')]).toEqual([
      'https://example.com',
      '_blank',
      'noopener noreferrer',
    ]);
    expect(link.textContent).toContain('Guide');
    expect(link.textContent).toContain('(opens in a new tab)');
    expect(inside(host, '[part="cue"]').getAttribute('aria-hidden')).toBe('true');
  });

  it('hands a click on the text beside a button to the link, with its keys, and leaves the click on the button alone', async () => {
    const { host, followed } = await linked('<p>Text</p><button>Save</button>');
    await clickIn(host, 'button');
    expect(followed).toEqual([]);
    await clickIn(host, 'p', { ctrlKey: true });
    await clickIn(host, 'p');
    expect(followed).toEqual([true, false]);
  });

  it('does not follow the link at the end of a text selection, nor when the page handled the click', async () => {
    const { host, followed } = await linked('<p>Text</p>');
    const selected = vi.spyOn(window, 'getSelection').mockReturnValue({ toString: () => 'Text' } as Selection);
    await clickIn(host, 'p');
    selected.mockRestore();
    inside(host, 'slot').addEventListener('click', (event) => event.preventDefault());
    await clickIn(host, 'p');
    expect(followed).toEqual([]);
  });

  it('lifts only the regions that hold a control above the link, also when the control comes later', async () => {
    const { host } = await linked('<p>Text</p><div slot="footer"><button>Save</button></div>');
    const above = (part: string): boolean => inside(host, `[part="${part}"]`).classList.contains('cf-card__region--above');
    expect([above('body'), above('footer')]).toEqual([false, true]);
    found(host, 'p').innerHTML = 'Text with <a href="#more">a link</a>';
    await vi.waitFor(() => expect(above('body')).toBe(true));
  });

  it('tells the developer once that it needs a heading', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await mountElement('cf-card', { href: '#guide' });
    Reflect.set(host, 'variant', 'subtle');
    await vi.waitFor(() => expect(inside(host, 'article').classList.contains('cf-card--subtle')).toBe(true));
    const texts = warn.mock.calls.map(([text]) => text);
    warn.mockRestore();
    expect(texts).toEqual(['cf-card needs a heading when it has an href: it is the text of the link.']);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-card__body--text', 'cf-card__new-tab-icon'],
  settings: ['cue', 'external'],
});
