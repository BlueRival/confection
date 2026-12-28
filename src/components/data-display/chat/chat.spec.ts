import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { click, inside, send } from '../../../../spec-support/user.ts';
import { isAtEnd, markRuns } from './chat.helpers.ts';
import './chat.tsx';
import '../chat-message/chat-message.tsx';
import { samples } from './chat.samples.ts';

const message = (more: string): string => `<cf-chat-message ${more}>Text</cf-chat-message>`;

const elements = (html: string): Element[] => {
  const box = document.createElement('div');
  box.innerHTML = html;
  return [...box.children];
};

const add = async (host: HTMLElement, html: string): Promise<void> => {
  host.append(...elements(html));
  await rendered();
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('the messages of one person', () => {
  it('marks a message that follows one of the same person, and starts again after another element', () => {
    const items = elements(
      message('author="Mara"') +
        message('author="Mara"') +
        message('own') +
        message('own author="Ann"') +
        '<hr>' +
        message('own') +
        message('author="Mara"'),
    );
    markRuns(items);
    expect(items.map((item) => item.hasAttribute('continued'))).toEqual([false, true, false, true, false, false, false]);
    items[0]?.setAttribute('author', 'Tomas');
    markRuns(items);
    expect(items[1]?.hasAttribute('continued')).toBe(false);
  });

  it('counts a place near the end as the end', () => {
    expect([252, 251, 300].map((scrollTop) => isAtEnd({ scrollHeight: 500, clientHeight: 200, scrollTop }))).toEqual([true, false, true]);
  });
});

// A chat that is 200 pixels high, with messages of 500 pixels in it.
async function chat(
  html: string,
): Promise<{ host: HTMLElement; list: HTMLElement; resized: () => Promise<void>; scrollTo: (top: number) => Promise<void> }> {
  const resized = mockResizes();
  const host = await mountElement('cf-chat', {}, html);
  const list = inside(host, '[role="log"]');
  Object.defineProperty(list, 'scrollHeight', { value: 500, configurable: true });
  Object.defineProperty(list, 'clientHeight', { value: 200, configurable: true });
  const scrollTo = async (top: number): Promise<void> => {
    list.scrollTop = top;
    await send(list, new Event('scroll'));
  };
  await resized();
  return { host, list, resized, scrollTo };
}

const button = (host: HTMLElement): HTMLElement | null => host.shadowRoot?.querySelector('[part="newest"]') ?? null;

describe('a chat', () => {
  it('stays at the newest message when it grows', async () => {
    const { list, resized } = await chat(message('author="Mara"'));
    expect([list.scrollTop, list.getAttribute('aria-label')]).toEqual([500, 'Conversation']);
    Object.defineProperty(list, 'scrollHeight', { value: 700, configurable: true });
    await resized();
    expect(list.scrollTop).toBe(700);
  });

  it('leaves a user where they read, and has a button that goes to the new message', async () => {
    const { host, list, scrollTo } = await chat(message('author="Mara"'));
    await scrollTo(50);
    expect(button(host)).toBeNull();
    await add(host, message('author="Mara"'));
    expect([list.scrollTop, button(host)?.textContent]).toEqual([50, 'New messages']);
    await click(button(host) ?? host);
    expect([list.scrollTop, button(host), host.shadowRoot?.activeElement === list]).toEqual([500, null, true]);
  });

  it('takes the button away when the user scrolls to the end', async () => {
    const { host, scrollTo } = await chat(message('author="Mara"'));
    await scrollTo(50);
    await add(host, message('author="Mara"'));
    await scrollTo(300);
    expect(button(host)).toBeNull();
  });

  it('shows the message that the user sends, and says nothing about older messages above', async () => {
    const { host, list, scrollTo } = await chat(message('author="Mara"'));
    await scrollTo(50);
    host.prepend(...elements(message('author="Tomas"')));
    await rendered();
    expect([list.scrollTop, button(host)]).toEqual([50, null]);
    await add(host, message('own'));
    expect([list.scrollTop, button(host)]).toEqual([500, null]);
  });
});

// The button is there only while the user reads further up.
checkContract(import.meta.dirname, samples, { parts: ['newest'], classes: ['cf-chat__newest'] });
