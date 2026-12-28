import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './check-your-answers-row.tsx';
import './check-your-answers-section.tsx';
import './check-your-answers.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './check-your-answers.samples.ts';

interface PageHost extends HTMLElement {
  declared: boolean;
  showError: boolean;
}

const ROWS =
  '<cf-check-your-answers-section heading="Project"><cf-check-your-answers-row name="n" label="Project name" value="Storefront" change-href="#n"></cf-check-your-answers-row><cf-check-your-answers-row name="b" label="Budget" add-label="Add"></cf-check-your-answers-row></cf-check-your-answers-section>';

// The page with one section of two answers, one of them empty.
async function answers(
  settings: Record<string, SettingValue> = {},
  html = ROWS,
): Promise<{ host: PageHost; submit: () => Promise<Event>; box: () => HTMLElement }> {
  const host = await mountElement<PageHost>('cf-check-your-answers', { heading: 'Check', ...settings }, html);
  return {
    host,
    submit: () => send(inside(host, 'form'), new Event('submit', { bubbles: true, cancelable: true })),
    box: () => inside(host, 'cf-checkbox'),
  };
}

// The section and its rows, which draw in their own shadow root.
const section = (host: HTMLElement): HTMLElement => present(host.querySelector<HTMLElement>('cf-check-your-answers-section'));

describe('check-your-answers', () => {
  it('renders cf-check-your-answers with its defaults', async () => {
    const host = await mount('<cf-check-your-answers></cf-check-your-answers>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('check your answers behavior', () => {
  it('does not submit without the declaration, shows the error and the summary, and submits once it is checked', async () => {
    const { host, submit, box } = await answers({ declarationLabel: 'I agree' });
    const submits = heard(host, 'cf-submit');
    expect((await submit()).defaultPrevented).toBe(true);
    expect([submits.length, host.showError, Reflect.get(box(), 'error')]).toEqual([0, true, 'Select the box to confirm your request']);
    expect(allInside(host, '.cf-error-summary__link').map((link) => ({ href: link.getAttribute('href'), message: link.textContent }))).toEqual([
      { href: '#f-declaration', message: 'Select the box to confirm your request' },
    ]);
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
    const submits = heard(host, 'cf-submit');
    expect(host.shadowRoot?.querySelector('cf-checkbox')).toBeNull();
    await submit();
    expect([submits.length, host.showError]).toEqual([1, false]);
    host.setAttribute('busy', '');
    Reflect.set(host, 'busy', true);
    await click(host);
    await submit();
    expect([submits.length, Reflect.get(inside(host, 'cf-button[type="submit"]'), 'loading')]).toEqual([1, true]);
  });

  it('goes back with the Back button, once per press, and shows the button only with a label', async () => {
    const { host } = await answers();
    expect(host.shadowRoot?.querySelector('.cf-multi-step-form__back')).toBeNull();
    const back = await answers({ backLabel: 'Back to step 3' });
    const backs = heard(back.host, 'cf-back');
    const button = inside(back.host, '.cf-multi-step-form__back');
    await click(button);
    expect([backs.length, button.textContent]).toEqual([1, 'Back to step 3']);
  });

  it('lists the answers with Change links, an Add link and a note for an empty answer, and tells the page which one was chosen', async () => {
    const { host } = await answers();
    const changes = heard(host, 'cf-change');
    await click(host);
    expect(textsOf(section(host), 'dt')).toEqual(['Project name', 'Budget']);
    expect(textsOf(section(host), 'dd')).toEqual(['Storefront', 'Change project name', 'Not provided', 'Add budget']);
    const [change, add] = allInside(section(host), 'a');
    expect((await click(present(change))).defaultPrevented).toBe(true);
    await click(present(add));
    expect(changes).toEqual([
      { name: 'n', href: '#n' },
      { name: 'b', href: '' },
    ]);
    expect(present(add).getAttribute('href')).toBe('#');
  });

  it('shows the progress bar only above 0, and the status message when one is given', async () => {
    const none = await answers();
    expect(none.host.shadowRoot?.querySelector('cf-progress-bar')).toBeNull();
    expect(none.host.shadowRoot?.querySelector('slot[name="status"]')).toBeNull();
    const { host } = await answers({ progress: 60, progressLabel: 'Request' }, `${ROWS}<p slot="status">Changed</p>`);
    const bar = inside(host, 'cf-progress-bar');
    expect([Reflect.get(bar, 'value'), Reflect.get(bar, 'valueText'), Reflect.get(bar, 'label')]).toEqual([60, '60 percent complete', 'Request']);
    expect(host.shadowRoot?.querySelector('slot[name="status"]')).not.toBeNull();
  });

  it('moves the focus to the heading with focusHeading()', async () => {
    const { host } = await answers();
    let focused = 0;
    Reflect.set(inside(host, 'cf-form-page'), 'focusHeading', () => {
      focused += 1;
    });
    await Reflect.get(host, 'focusHeading').call(host);
    expect(focused).toBe(1);
  });
});

describe('the focus of check your answers', () => {
  it('does nothing when the focus is asked for before the page has drawn its form', async () => {
    const host = document.createElement('cf-check-your-answers');
    document.body.replaceChildren(host);
    await expect(Reflect.get(host, 'focusHeading').call(host)).resolves.toBeUndefined();
  });

  it('waits until the page inside has drawn before it moves to the heading', async () => {
    const { host } = await answers();
    const page = inside(host, 'cf-form-page');
    const { promise: gate, resolve: drawn } = Promise.withResolvers<void>();
    const order: string[] = [];
    Reflect.set(page, 'componentOnReady', () => gate);
    Reflect.set(page, 'focusHeading', () => {
      order.push('focus');
    });
    const moving = Reflect.get(host, 'focusHeading').call(host);
    await rendered();
    expect(order).toEqual([]);
    drawn();
    await moving;
    expect(order).toEqual(['focus']);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['status'],
  settings: ['declarationError', 'declarationLabel', 'eyebrow', 'heading', 'progress', 'progressLabel'],
  classes: [
    'cf-check-your-answers__action',
    'cf-check-your-answers__empty',
    'cf-check-your-answers__link',
    'cf-check-your-answers__list',
    'cf-check-your-answers__row',
    'cf-check-your-answers__section',
  ],
});
