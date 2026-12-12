import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './check-your-answers-row.tsx';
import './check-your-answers-section.tsx';
import './check-your-answers.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './check-your-answers.samples.ts';

interface PageHost extends HTMLElement { declared: boolean; showError: boolean }

const ROWS = '<bx-check-your-answers-section heading="Project"><bx-check-your-answers-row name="n" label="Project name" value="Storefront" change-href="#n"></bx-check-your-answers-row><bx-check-your-answers-row name="b" label="Budget" add-label="Add"></bx-check-your-answers-row></bx-check-your-answers-section>';

// The page with one section of two answers, one of them empty.
async function answers(settings: Record<string, unknown> = {}, html = ROWS): Promise<{ host: PageHost; submit: () => Promise<Event>; box: () => HTMLElement }> {
  const host = await mountElement<PageHost>('bx-check-your-answers', { heading: 'Check', ...settings }, html);
  return { host, submit: () => send(inside(host, 'form'), new Event('submit', { bubbles: true, cancelable: true })), box: () => inside(host, 'bx-checkbox') };
}

// The section and its rows, which draw in their own shadow root.
const section = (host: HTMLElement): HTMLElement => host.querySelector<HTMLElement>('bx-check-your-answers-section')!;

describe('check-your-answers', () => {
  it('renders bx-check-your-answers with its defaults', async () => {
    const host = await mount('<bx-check-your-answers></bx-check-your-answers>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('check your answers behavior', () => {
  it('does not submit without the declaration, shows the error and the summary, and submits once it is checked', async () => {
    const { host, submit, box } = await answers({ declarationLabel: 'I agree' });
    const submits = heard(host, 'bx-submit');
    expect((await submit()).defaultPrevented).toBe(true);
    expect([submits.length, host.showError, Reflect.get(box(), 'error')]).toEqual([0, true, 'Select the box to confirm your request']);
    expect(Reflect.get(inside(host, 'bx-error-summary'), 'errors')).toEqual([{ href: '#f-declaration', message: 'Select the box to confirm your request' }]);
    Reflect.set(box(), 'checked', true);
    await send(box(), new Event('change', { bubbles: true }));
    expect([host.declared, host.showError, Reflect.get(box(), 'error')]).toEqual([true, false, '']);
    await submit();
    expect(submits).toHaveLength(1);
    Reflect.set(box(), 'checked', false);
    await send(box(), new Event('change', { bubbles: true }));
    await submit();
    expect([host.declared, submits.length, host.showError]).toEqual([false, 1, true]);
  });

  it('submits without a declaration when none is asked for, and never while busy', async () => {
    const { host, submit } = await answers();
    const submits = heard(host, 'bx-submit');
    expect(host.shadowRoot?.querySelector('bx-checkbox')).toBeNull();
    await submit();
    expect([submits.length, host.showError]).toEqual([1, false]);
    host.setAttribute('busy', '');
    Reflect.set(host, 'busy', true);
    await click(host);
    await submit();
    expect([submits.length, Reflect.get(inside(host, 'bx-button[type="submit"]'), 'loading')]).toEqual([1, true]);
  });

  it('goes back with the Back button, once per press, and shows the button only with a label', async () => {
    const { host } = await answers();
    expect(host.shadowRoot?.querySelector('.bx-multi-step-form__back')).toBeNull();
    const back = await answers({ backLabel: 'Back to step 3' });
    const backs = heard(back.host, 'bx-back');
    const button = inside(back.host, '.bx-multi-step-form__back');
    await click(button);
    expect([backs.length, button.textContent]).toEqual([1, 'Back to step 3']);
  });

  it('lists the answers with Change links, an Add link and a note for an empty answer, and tells the page which one was chosen', async () => {
    const { host } = await answers();
    const changes = heard(host, 'bx-change');
    await click(host);
    expect(textsOf(section(host), 'dt')).toEqual(['Project name', 'Budget']);
    expect(textsOf(section(host), 'dd')).toEqual(['Storefront', 'Change project name', 'Not provided', 'Add budget']);
    const [change, add] = allInside(section(host), 'a');
    expect((await click(change!)).defaultPrevented).toBe(true);
    await click(add!);
    expect(changes).toEqual([{ name: 'n', href: '#n' }, { name: 'b', href: '' }]);
    expect(add!.getAttribute('href')).toBe('#');
  });

  it('shows the progress bar only above 0, and the status message when one is given', async () => {
    const none = await answers();
    expect(none.host.shadowRoot?.querySelector('bx-progress-bar')).toBeNull();
    expect(none.host.shadowRoot?.querySelector('slot[name="status"]')).toBeNull();
    const { host } = await answers({ progress: 60, progressLabel: 'Request' }, `${ROWS}<p slot="status">Changed</p>`);
    const bar = inside(host, 'bx-progress-bar');
    expect([Reflect.get(bar, 'value'), Reflect.get(bar, 'valueText'), Reflect.get(bar, 'label')]).toEqual([60, '60 percent complete', 'Request']);
    expect(host.shadowRoot?.querySelector('slot[name="status"]')).not.toBeNull();
  });

  it('moves the focus to the heading with focusHeading()', async () => {
    const { host } = await answers();
    let focused = 0;
    Reflect.set(inside(host, 'bx-form-page'), 'focusHeading', () => { focused += 1; });
    await Reflect.get(host, 'focusHeading').call(host);
    expect(focused).toBe(1);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['content', 'declaration'],
  slots: ['status'],
  settings: ['declarationError', 'declarationLabel', 'eyebrow', 'heading', 'progress', 'progressLabel'],
  classes: [
    'bx-check-your-answers', 'bx-check-your-answers__action', 'bx-check-your-answers__declaration', 'bx-check-your-answers__empty',
    'bx-check-your-answers__link', 'bx-check-your-answers__list', 'bx-check-your-answers__row', 'bx-check-your-answers__section',
  ],
});
