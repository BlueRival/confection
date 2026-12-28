import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './form-step.tsx';
import './multi-step-form.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './multi-step-form.samples.ts';

interface FormHost extends HTMLElement {
  step: number;
  view: string;
  returning: boolean;
  errors: Array<{ href: string; message: string }>;
}

const STEPS =
  '<cf-form-step heading="One"><input name="a" type="text"><input name="b" type="checkbox"></cf-form-step><cf-form-step heading="Two"><input name="c" type="text"></cf-form-step><cf-form-step heading="Three"><input name="d" type="text"></cf-form-step>';
const EXTRA = '<div slot="review">Review</div><p slot="saved">Saved text</p><p slot="done">Done text</p>';

// The form of three steps.
async function steps(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: FormHost; submit: () => Promise<Event>; back: () => HTMLElement; page: () => HTMLElement }> {
  const host = await mountElement<FormHost>('cf-multi-step-form', { heading: 'Request', ...settings }, STEPS + EXTRA);
  return {
    host,
    submit: () => send(inside(host, 'form'), new Event('submit', { bubbles: true, cancelable: true })),
    back: () => inside(host, '.cf-multi-step-form__back'),
    page: () => inside(host, '[part="page"]'),
  };
}

// Presses a key in a slotted field. The DOM here does not send an event through a slot, so the event is sent to the form, with the field as its origin.
const keyIn = (host: HTMLElement, field: HTMLElement, key: string): Promise<Event> => {
  const form = inside(host, 'form');
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, composed: true, key });
  Object.defineProperty(event, 'composedPath', { value: () => [field] });
  return send(form, event);
};

describe('multi-step-form', () => {
  it('renders cf-multi-step-form with its defaults', async () => {
    const host = await mount('<cf-multi-step-form></cf-multi-step-form>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('multi-step form behavior', () => {
  it('goes to the next step on Continue, tells the page, and shows the review after the last step', async () => {
    const { host, submit, page } = await steps();
    const [continues, changes] = [heard(host, 'cf-continue'), heard(host, 'cf-step-change')];
    expect([Reflect.get(page(), 'eyebrow'), Reflect.get(page(), 'heading')]).toEqual(['Step 1 of 3', 'One']);
    expect((await submit()).defaultPrevented).toBe(true);
    expect([host.step, host.view, Reflect.get(page(), 'eyebrow'), Reflect.get(page(), 'heading')]).toEqual([1, 'step', 'Step 2 of 3', 'Two']);
    await submit();
    await submit();
    expect([host.step, host.view]).toEqual([2, 'review']);
    expect(continues).toEqual([{ step: 0 }, { step: 1 }, { step: 2 }]);
    expect(changes).toEqual([
      { step: 1, view: 'step', returning: false },
      { step: 2, view: 'step', returning: false },
      { step: 2, view: 'review', returning: false },
    ]);
  });

  it('stays on the step when the page cancels Continue, and clears the errors when the step changes', async () => {
    const { host, submit } = await steps({ errors: [{ href: '#a', message: 'Enter a' }] });
    expect(textsOf(host, '.cf-error-summary__link')).toEqual(['Enter a']);
    host.addEventListener('cf-continue', (event) => event.preventDefault(), { once: true });
    const changes = heard(host, 'cf-step-change');
    await submit();
    expect([host.step, changes.length, host.errors.length]).toEqual([0, 0, 1]);
    await submit();
    expect([host.step, host.errors]).toEqual([1, []]);
  });

  it('stays on a step whose form finds a problem, and goes on once, however often Continue is pressed', async () => {
    const { host, submit } = await steps();
    const asked: PromiseWithResolvers<boolean>[] = [];
    const validate = (): Promise<boolean> => {
      asked.push(Promise.withResolvers<boolean>());
      return asked.at(-1)?.promise ?? Promise.resolve(false);
    };
    const form = Object.assign(document.createElement('cf-form'), { validate });
    host.querySelector('cf-form-step')?.append(form);
    await submit();
    asked[0]?.resolve(false);
    await asked[0]?.promise;
    expect(host.step).toBe(0);
    await submit();
    await submit();
    asked[1]?.resolve(true);
    await vi.waitFor(() => expect(host.step).toBe(1));
    expect(asked).toHaveLength(2);
  });

  it('goes back one step with Back, shows no Back button on the first step, and goes from the review to the last step', async () => {
    const { host, submit, back } = await steps();
    expect(host.shadowRoot?.querySelector('.cf-multi-step-form__back')).toBeNull();
    await submit();
    await click(back());
    expect(host.step).toBe(0);
    await submit();
    await submit();
    await submit();
    expect(host.view).toBe('review');
    await send(inside(host, 'slot[name="review"]'), new CustomEvent('cf-back', { bubbles: true }));
    expect([host.view, host.step]).toEqual(['step', 2]);
  });

  it('shows the progress of the steps, and full progress to a reader who came to change one answer', async () => {
    const { host, submit } = await steps();
    const progress = (): SettingValue[] => [
      Reflect.get(inside(host, 'cf-progress-bar'), 'value'),
      Reflect.get(inside(host, 'cf-progress-bar'), 'valueText'),
    ];
    expect(progress()).toEqual([0, '0 percent complete']);
    await submit();
    expect(progress()).toEqual([33, '33 percent complete']);
    host.returning = true;
    await click(host);
    expect(progress()).toEqual([100, '100 percent complete']);
  });

  it('submits with Enter in a text field only, and not in a checkbox or while a letter is typed', async () => {
    const { host } = await steps();
    const continues = heard(host, 'cf-continue');
    const [text, box] = [present(host.querySelector<HTMLInputElement>('[name="a"]')), present(host.querySelector<HTMLInputElement>('[name="b"]'))];
    await keyIn(host, box, 'Enter');
    await keyIn(host, text, 'a');
    expect(continues).toEqual([]);
    await keyIn(host, text, 'Enter');
    expect(continues).toEqual([{ step: 0 }]);
  });

  it('never lets the browser send a form inside a step: it means Continue in the step that shows, and nothing in another one', async () => {
    const one = '<cf-form-step heading="One"><form id="one"><input name="a"></form></cf-form-step>';
    const two = '<cf-form-step heading="Two"><form id="two"><input name="b"></form></cf-form-step>';
    const review = '<div slot="review"><form id="final"></form></div>';
    const host = await mountElement<FormHost>('cf-multi-step-form', { heading: 'Request' }, one + two + review);
    const sendForm = (id: string): Promise<Event> =>
      send(present(host.querySelector(`#${id}`)), new Event('submit', { bubbles: true, cancelable: true }));
    const requestSubmit = vi.spyOn(inside<HTMLFormElement>(host, 'form'), 'requestSubmit');
    expect((await sendForm('two')).defaultPrevented).toBe(true);
    expect(requestSubmit).not.toHaveBeenCalled();
    expect((await sendForm('one')).defaultPrevented).toBe(true);
    expect(requestSubmit).toHaveBeenCalledOnce();
    host.view = 'review';
    expect((await sendForm('final')).defaultPrevented).toBe(false);
  });

  it('saves for later with the save button, goes to the saved page, and returns to the form with the resume button', async () => {
    const { host } = await steps({ saveLabel: 'Save for later', resumeLabel: 'Resume' });
    const [saves, changes] = [heard(host, 'cf-save'), heard(host, 'cf-step-change')];
    const save = (): HTMLElement => inside(host, 'cf-button[variant="secondary"]');
    host.addEventListener('cf-save', (event) => event.preventDefault(), { once: true });
    await click(save());
    expect([host.view, saves]).toEqual(['step', [{ step: 0 }]]);
    await click(save());
    expect([host.view, changes]).toEqual(['saved', [{ step: 0, view: 'saved', returning: false }]]);
    expect([Reflect.get(inside(host, '[part="page"]'), 'heading'), inside(host, 'slot[name="saved"]').localName]).toEqual([
      'Your request is saved',
      'slot',
    ]);
    await click(inside(host, 'cf-button'));
    expect(host.view).toBe('step');
  });

  it('sends the reader to the step of a changed answer, and returns to the review with Continue or Back', async () => {
    const { host, submit, back } = await steps();
    for (let step = 0; step < 3; step += 1) {
      await submit();
    }
    const change = (name: string): Promise<Event> =>
      send(inside(host, 'slot[name="review"]'), new CustomEvent('cf-change', { bubbles: true, detail: { name } }));
    await change('nothing');
    expect([host.view, host.returning]).toEqual(['review', false]);
    await change('c');
    expect([host.view, host.step, host.returning]).toEqual(['step', 1, true]);
    expect(document.activeElement).toBe(host.querySelector('[name="c"]'));
    await submit();
    expect([host.view, host.returning]).toEqual(['review', false]);
    await change('a');
    await click(back());
    expect([host.view, host.returning]).toEqual(['review', false]);
  });

  it('shows the done page and the review page from the view setting', async () => {
    const { host } = await steps({ view: 'done' });
    expect(inside(host, 'slot[name="done"]')).not.toBeNull();
    host.view = 'review';
    await click(host);
    expect([host.shadowRoot?.querySelector('slot[name="review"]') === null, host.shadowRoot?.querySelector('form')]).toEqual([false, null]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['', 'done', 'saved'],
  settings: ['backLabel', 'heading', 'progressLabel', 'resumeLabel', 'savedHeading', 'stepLabel'],
});
