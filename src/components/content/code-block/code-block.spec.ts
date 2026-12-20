import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { click, inside, rootOf, send } from '../../../../spec-support/user.ts';
import './code-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { ELLIPSIS, dedent, isWritten, shortenStart } from './code-block.helpers.ts';
import { samples } from './code-block.samples.ts';

describe('code-block', () => {
  it('renders cf-code-block with its defaults', async () => {
    const host = await mount('<cf-code-block></cf-code-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

type CodeBlock = HTMLElement & { copy(): Promise<void> };
const CODE = '\n    one\n      two\n    three\n  ';
const codeOf = (host: HTMLElement): string => inside(host, '[part="code"]').textContent ?? '';

// Puts a mock in place of the clipboard, which takes the text or refuses it.
function mockClipboard(writeText: (text: string) => Promise<void>): void {
  vi.stubGlobal('navigator', { clipboard: { writeText } });
}

const fits = (text: string): boolean => text.length <= 10;

const nameWith = async (settings: Record<string, SettingValue>): Promise<string | null> =>
  inside(await mountElement('cf-code-block', settings, 'a'), '[part="pre"]').getAttribute('aria-label');

describe('a code block', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('copies the code without the indent of the page, says so, and is ready again after two seconds', async () => {
    const written: string[] = [];
    mockClipboard(async (text) => void written.push(text));
    const host = await mountElement<CodeBlock>('cf-code-block', { maxLines: 1 }, CODE);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await host.copy();
    expect(written).toEqual(['one\n  two\nthree']);
    await vi.waitFor(() => expect(inside(host, '[part="status"]').textContent).toBe('Copied'));
    vi.advanceTimersByTime(2000);
    await vi.waitFor(() => expect(inside(host, '[part="status"]').textContent).toBe(''));
  });

  it('does not say that the code is copied when the browser refuses', async () => {
    mockClipboard(() => Promise.reject(new Error('refused')));
    const host = await mountElement<CodeBlock>('cf-code-block', {}, CODE);
    await host.copy();
    await click(inside(host, '[part="copy"]'));
    expect(inside(host, '[part="status"]').textContent).toBe('');
  });

  it('shows the first lines of long code, all of them on request, and the first lines again', async () => {
    const host = await mountElement('cf-code-block', { maxLines: 2 }, CODE);
    const toggle = inside(host, '[part="toggle"]');
    expect([codeOf(host), toggle.textContent, toggle.getAttribute('aria-expanded')]).toEqual(['one\n  two', 'Show all 3 lines', 'false']);
    await click(toggle);
    expect([codeOf(host), toggle.textContent, toggle.getAttribute('aria-expanded')]).toEqual(['one\n  two\nthree', 'Show fewer lines', 'true']);
    await click(toggle);
    expect(codeOf(host)).toBe('one\n  two');
  });

  it('shows the new code when the page changes it', async () => {
    const host = await mountElement('cf-code-block', {}, 'old');
    host.textContent = 'new';
    await vi.waitFor(() => expect(codeOf(host)).toBe('new'));
    await rendered();
  });

  it('cuts the file name again when its box becomes narrow, and then gives the whole name as its title', async () => {
    const resized = mockResizes();
    const host = await mountElement('cf-code-block', { fileName: 'folder/settings.json' }, 'a');
    const file = inside(host, '[part="file"]');
    expect([file.textContent, file.title]).toEqual(['folder/settings.json', '']);
    Object.defineProperty(file, 'clientWidth', { value: 10 });
    Object.defineProperty(file, 'scrollWidth', { get: () => file.textContent.length });
    await resized();
    expect([file.textContent, file.title, file.getAttribute('aria-label')]).toEqual([
      `${ELLIPSIS}gs.json`,
      'folder/settings.json',
      'folder/settings.json',
    ]);
  });

  it('has no button for more lines when every line shows', async () => {
    const host = await mountElement('cf-code-block', { maxLines: 3 }, CODE);
    expect(codeOf(host)).toBe('one\n  two\nthree');
    expect(rootOf(host).querySelector('[part="toggle"]')).toBeNull();
  });

  it('names its scroll region by the file, else by the language', async () => {
    expect(await nameWith({ fileName: 'a.json', language: 'JSON' })).toBe('Code of a.json');
    expect(await nameWith({ language: 'JSON' })).toBe('JSON code');
    expect(await nameWith({})).toBe('Code');
  });

  it('cuts a file name at its start to the longest end that fits', () => {
    expect(shortenStart('short.ts', fits)).toBe('short.ts');
    expect(shortenStart('folder/settings.json', fits)).toBe(`${ELLIPSIS}gs.json`);
    expect(shortenStart('folder/settings.json', () => false)).toBe(`${ELLIPSIS}n`);
    expect(dedent('\n\n')).toBe('');
  });

  it('cuts the file name again when the fonts of the page have loaded, because the new font may be wider', async () => {
    const fonts = new EventTarget();
    Object.defineProperty(document, 'fonts', { configurable: true, value: fonts });
    try {
      const host = await mountElement('cf-code-block', { fileName: 'folder/settings.json' }, 'a');
      const file = inside(host, '[part="file"]');
      Object.defineProperty(file, 'clientWidth', { value: 10 });
      Object.defineProperty(file, 'scrollWidth', { get: () => file.textContent.length });
      await send(fonts, new Event('loadingdone'));
      expect(file.textContent).toBe(`${ELLIPSIS}gs.json`);
    } finally {
      Reflect.deleteProperty(document, 'fonts');
    }
  });
});

describe('the text of the code in a code block', () => {
  it('loses the indent that the page gives it, and keeps the indent inside the code', () => {
    expect(dedent('\n    if (a) {\n      go();\n    }\n  ')).toBe('if (a) {\n  go();\n}');
  });
});

const clipboard = (writeText: (text: string) => Promise<void>): void => {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
};

describe('the write of a code block to the clipboard', () => {
  it('is written when the browser takes the text, and is not when the browser refuses it', async () => {
    const taken: string[] = [];
    clipboard((text) => {
      taken.push(text);
      return Promise.resolve();
    });
    expect(await isWritten('npm ci')).toBe(true);
    expect(taken).toEqual(['npm ci']);
    clipboard(() => Promise.reject(new Error('refused')));
    expect(await isWritten('npm ci')).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['more', 'toggle'],
  slots: [''],
  settings: ['maxLines'],
  classes: [
    'cf-code-block__more',
    'cf-code-block__syntax--comment',
    'cf-code-block__syntax--keyword',
    'cf-code-block__syntax--number',
    'cf-code-block__syntax--property',
    'cf-code-block__syntax--tag',
  ],
});
