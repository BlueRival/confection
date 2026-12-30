import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './stepper-step.tsx';
import './stepper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { samples } from './stepper.samples.ts';

describe('stepper', () => {
  it('renders cf-stepper with its defaults', async () => {
    const host = await mount('<cf-stepper></cf-stepper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('stepper behavior', () => {
  const steps = [
    { label: 'One', href: '#1' },
    { label: 'Two', href: '#2' },
    { label: 'Three', href: '#3' },
    { label: 'Four', href: '#4' },
  ];

  it('gives each step its state, marks only the current step for a screen reader, and links done and error steps', async () => {
    const host = await mountElement('cf-stepper', { steps, current: 3, errorStep: 2 });
    const states = allInside(host, '[part="step"]').map((step) => [step.className.replace(/.*--/, ''), step.getAttribute('aria-current')]);
    expect(states).toEqual([
      ['done', null],
      ['error', null],
      ['current', 'step'],
      ['upcoming', null],
    ]);
    expect(allInside(host, '[part="link"]').map((link) => link.getAttribute('href'))).toEqual(['#1', '#2']);
  });

  it('leaves out the links with noLinks, and reads the child tags and draws again when one changes', async () => {
    const host = await mountElement(
      'cf-stepper',
      { current: 2, noLinks: true },
      '<cf-stepper-step label="A" href="#a"></cf-stepper-step><cf-stepper-step label="B"></cf-stepper-step>',
    );
    expect([textsOf(host, '[part="label"]'), host.shadowRoot?.querySelector('[part="link"]')]).toEqual([['A', 'B'], null]);
    Reflect.set(host, 'noLinks', false);
    await rendered();
    await rendered();
    expect(textsOf(host, '[part="link"]')).toEqual(['A']);
    host.querySelector('cf-stepper-step')?.setAttribute('href', '#z');
    await rendered();
    await rendered();
    expect(inside(host, '[part="link"]').getAttribute('href')).toBe('#z');
  });
});

interface StepperHost extends HTMLElement {
  current: number;
}

const CONTENT = ['One', 'Two', 'Three'].map((label) => `<cf-stepper-step label="${label}"><p>${label} content</p></cf-stepper-step>`).join('');

// A step that holds a form of the page.
const form = (id: string): string => `<cf-stepper-step label="${id}"><form id="${id}"><input name="a"></form></cf-stepper-step>`;

// A stepper of three steps with content, and its buttons.
async function workflow(settings: Record<string, SettingValue> = {}, html = CONTENT) {
  const host = await mountElement<StepperHost>('cf-stepper', settings, html);
  const button = (name: string): HTMLElement => inside(host, `.cf-stepper__${name}`);
  return { host, button, go: () => click(button('continue')), shown: () => inside(host, '[part="panel"] slot').getAttribute('name') };
}

describe('a stepper whose steps hold content', () => {
  it('shows the content of the current step alone, with Continue, and Back from the second step on', async () => {
    const { host, go, shown, button } = await workflow();
    const [continues, changes] = [heard(host, 'cf-continue'), heard(host, 'cf-step-change')];
    expect([shown(), host.shadowRoot?.querySelector('.cf-stepper__back')]).toEqual(['step-0', null]);
    expect(inside(host, '[part="panel"]').getAttribute('aria-label')).toBe('Step 1 of 3: One');
    await go();
    expect([host.current, shown()]).toEqual([2, 'step-1']);
    await click(button('back'));
    expect([host.current, shown()]).toEqual([1, 'step-0']);
    expect([continues, changes]).toEqual([[{ step: 1 }], [{ step: 2 }, { step: 1 }]]);
  });

  it('names the last button for the end, tells the page that the steps are finished, and shows the content for the end', async () => {
    const { host, go, button } = await workflow({ current: 3, finishLabel: 'Place order' }, `${CONTENT}<p slot="done">All done</p>`);
    const finished = heard(host, 'cf-finish');
    expect(button('continue').textContent).toBe('Place order');
    await go();
    expect([host.current, finished.length, inside(host, '[part="panel"] slot').getAttribute('name')]).toEqual([4, 1, 'done']);
    expect(allInside(host, '[part="step"]').every((step) => step.classList.contains('cf-stepper__step--done'))).toBe(true);
    expect(host.shadowRoot?.querySelector('.cf-stepper__continue')).toBeNull();
  });

  it('stays on the step when the page cancels Continue', async () => {
    const { host, go } = await workflow();
    host.addEventListener('cf-continue', (event) => event.preventDefault(), { once: true });
    await go();
    expect(host.current).toBe(1);
    await go();
    expect(host.current).toBe(2);
  });

  it('stays on a step whose form finds a problem, and goes on once, however often Continue is pressed', async () => {
    const { host, go } = await workflow();
    const asked: PromiseWithResolvers<boolean>[] = [];
    const validate = (): Promise<boolean> => {
      asked.push(Promise.withResolvers<boolean>());
      return asked.at(-1)?.promise ?? Promise.resolve(false);
    };
    host.querySelector('cf-stepper-step')?.append(Object.assign(document.createElement('cf-form'), { validate }));
    await go();
    asked[0]?.resolve(false);
    await asked[0]?.promise;
    expect(host.current).toBe(1);
    await go();
    await go();
    asked[1]?.resolve(true);
    await vi.waitFor(() => expect(host.current).toBe(2));
    expect(asked).toHaveLength(2);
  });

  it('never lets the browser send a form inside a step: it means Continue in the step that shows, and nothing in another one', async () => {
    const { host } = await workflow({}, form('one') + form('two'));
    const sendForm = (id: string): Promise<Event> =>
      send(present(host.querySelector(`#${id}`)), new Event('submit', { bubbles: true, cancelable: true }));
    expect((await sendForm('two')).defaultPrevented).toBe(true);
    expect(host.current).toBe(1);
    expect((await sendForm('one')).defaultPrevented).toBe(true);
    await vi.waitFor(() => expect(host.current).toBe(2));
  });

  it('makes a finished step a button that goes back to it, and none with noLinks', async () => {
    const { host } = await workflow({ current: 3 });
    const links = allInside(host, 'button[part="link"]');
    expect(links.map((link) => link.textContent)).toEqual(['One', 'Two']);
    await click(present(links[0]));
    expect(host.current).toBe(1);
    Reflect.set(host, 'noLinks', true);
    Reflect.set(host, 'current', 3);
    await rendered();
    expect(host.shadowRoot?.querySelector('[part="link"]')).toBeNull();
  });

  it('draws the content inside its step when the steps run down, and under the steps when they run across', async () => {
    const down = await workflow({ vertical: true, current: 2 });
    expect(inside(down.host, '[part="panel"]').parentElement?.getAttribute('part')).toBe('step');
    expect(inside(down.host, '[part="panel"]').parentElement?.getAttribute('aria-current')).toBe('step');
    const across = await workflow({ current: 2 });
    expect(inside(across.host, '[part="panel"]').parentElement?.getAttribute('part')).toBeNull();
  });

  it('moves the focus to the new content when its own buttons change the step, and leaves it alone when the page sets the step', async () => {
    const { host, go } = await workflow();
    Reflect.set(host, 'current', 2);
    await rendered();
    expect(host.shadowRoot?.activeElement ?? null).toBeNull();
    await go();
    expect(host.shadowRoot?.activeElement?.getAttribute('part')).toBe('panel');
  });

  it('offers no way back once the steps are finished', async () => {
    const { host } = await workflow({ current: 3 });
    expect(allInside(host, '[part="link"]')).toHaveLength(2);
    Reflect.set(host, 'current', 4);
    await rendered();
    expect(host.shadowRoot?.querySelector('[part="link"]')).toBeNull();
  });

  it('shows no buttons with noActions, so that the page moves the steps itself', async () => {
    const { host, shown } = await workflow({ noActions: true });
    expect([shown(), host.shadowRoot?.querySelector('.cf-stepper__actions')]).toEqual(['step-0', null]);
  });
});

// The first sample stands on a step in the middle, where the button for the end does not show. The content for the end shows in the example "Form in steps".
checkContract(import.meta.dirname, samples, {
  settings: ['finishLabel'],
  slots: ['', 'done'],
});
