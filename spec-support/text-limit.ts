// What every field with a limit on its text does, for the spec files of those fields.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mountElement } from './mount-sample.ts';
import { rendered } from './mount.ts';
import { internalsOf } from './setup.ts';
import { enter, inside, send, textsOf } from './user.ts';

interface LimitedHost extends HTMLElement {
  value: string;
}

/** What a person sees and hears of the limit. */
const shows = (host: HTMLElement): Record<string, string> => {
  const text = (part: string): string => textsOf(host, part)[0] ?? '';
  return { count: text('[part="count"]'), cut: text('[part="cut"]'), error: text('#error').replace('Error: ', '') };
};

export function checkTextLimit(tag: string): void {
  const limited = async (characterCount: string, overLimit: string): Promise<{ host: LimitedHost; type: (text: string) => Promise<Event> }> => {
    const host = await mountElement<LimitedHost>(tag, { label: 'Note', maxlength: 5, characterCount, overLimit });
    const box = inside<HTMLInputElement>(host, '#control');
    return { host, type: (text) => enter(box, text) };
  };

  describe(`the limit on the text of ${tag}`, () => {
    afterEach(() => {
      vi.useRealTimers();
    });

    const [ERROR, OVER, CUT] = ['Shorten this to 5 characters or fewer', '3 characters too many', '3 characters were cut off'];
    it.each([
      { characterCount: 'off', overLimit: 'warn', fits: '', long: { count: '', cut: '', error: ERROR }, value: 'abcdefgh' },
      {
        characterCount: 'always',
        overLimit: 'warn',
        fits: '2 characters remaining',
        long: { count: OVER, cut: '', error: ERROR },
        value: 'abcdefgh',
      },
      { characterCount: 'over', overLimit: 'warn', fits: '', long: { count: OVER, cut: '', error: ERROR }, value: 'abcdefgh' },
      { characterCount: 'off', overLimit: 'stop', fits: '', long: { count: '', cut: CUT, error: '' }, value: 'abcde' },
      {
        characterCount: 'always',
        overLimit: 'stop',
        fits: '2 characters remaining',
        long: { count: '0 characters remaining', cut: CUT, error: '' },
        value: 'abcde',
      },
      { characterCount: 'over', overLimit: 'stop', fits: '', long: { count: '', cut: CUT, error: '' }, value: 'abcde' },
    ])('with the count $characterCount and the limit $overLimit', async ({ characterCount, overLimit, fits, long, value }) => {
      const { host, type } = await limited(characterCount, overLimit);
      await type('abc');
      expect(shows(host)).toEqual({ count: fits, cut: '', error: '' });
      await type('abcdefgh');
      expect([shows(host), host.value, inside<HTMLInputElement>(host, '#control').value]).toEqual([long, value, value]);
      await type('abc');
      expect(shows(host)).toEqual({ count: fits, cut: '', error: '' });
    });

    it('is not valid while the text is too long, and keeps the error of the page before its own', async () => {
      const { host, type } = await limited('off', 'warn');
      await type('abcdefgh');
      expect(internalsOf(host).validationMessage).toBe(ERROR);
      Reflect.set(host, 'error', 'Say it in one word');
      await rendered();
      expect([shows(host)['error'], internalsOf(host).validationMessage]).toEqual(['Say it in one word', 'Say it in one word']);
      Reflect.set(host, 'error', '');
      await type('abc');
      expect(internalsOf(host).validationMessage).toBe('');
    });

    it('says at once what was cut, and how much is left only after a pause', async () => {
      const { host, type } = await limited('always', 'stop');
      const spoken = (): string => textsOf(host, '[aria-live]')[0] ?? '';
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      await type('abcdefgh');
      expect(spoken()).toBe(CUT);
      await type('abc');
      expect(spoken()).toBe('');
      vi.advanceTimersByTime(1000);
      await rendered();
      expect(spoken()).toBe('2 characters remaining');
    });

    it('cuts nothing while a character is being composed, and cuts when it is done', async () => {
      const { host } = await limited('off', 'stop');
      const box = inside<HTMLInputElement>(host, '#control');
      box.value = 'abcdefgh';
      await send(box, new InputEvent('input', { bubbles: true, composed: true, isComposing: true }));
      expect(host.value).toBe('abcdefgh');
      await send(box, new CompositionEvent('compositionend', { bubbles: true, composed: true }));
      expect([host.value, shows(host)['cut']]).toEqual(['abcde', CUT]);
      await send(box, new InputEvent('input', { bubbles: true, composed: true }));
      expect(shows(host)['cut']).toBe(CUT);
    });
  });
}
