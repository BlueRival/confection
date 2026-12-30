import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './combobox.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, click, enter, heard, inside, leave, point, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './combobox.samples.ts';

const FRUIT = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'citron', label: 'Citron' },
];

interface ComboHost extends HTMLElement {
  value: string;
  open: boolean;
  options: SettingValue;
  filter: ((query: string) => SettingValue) | null;
}

// The combobox of four fruits, its input, the option that a screen reader is told is active, and what the status region says.
async function fruit(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: ComboHost; input: HTMLInputElement; active: () => string | undefined; said: () => string }> {
  const host = await mountElement<ComboHost>('cf-combobox', { label: 'Fruit', options: FRUIT, ...settings });
  const input = inside<HTMLInputElement>(host, 'input');
  const active = (): string | undefined => {
    const id = input.getAttribute('aria-activedescendant');
    return id === null ? undefined : inside(host, `#${id} .cf-combobox__option-label`).textContent;
  };
  return { host, input, active, said: () => inside(host, '[role="status"]').textContent };
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('combobox', () => {
  it('renders cf-combobox with its defaults', async () => {
    const host = await mount('<cf-combobox></cf-combobox>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('narrows the list to the typed text, highlights the first match, and announces the count', async () => {
    const { host, input, active, said } = await fruit();
    await enter(input, 'c');
    expect([host.open, textsOf(host, '[role="option"]'), active(), said()]).toEqual([true, ['Cherry', 'Citron'], 'Cherry', '2 results available']);
    await enter(input, 'cit');
    expect([textsOf(host, '[role="option"]'), said()]).toEqual([['Citron'], '1 result available']);
    await enter(input, 'zzz');
    expect([textsOf(host, '[role="option"]'), textsOf(host, '.cf-combobox__message'), said(), active()]).toEqual([
      [],
      ['No results found'],
      'No results found',
      undefined,
    ]);
  });

  it('opens and moves with the arrow keys, wraps at the ends, and skips a disabled option', async () => {
    const { host, input, active } = await fruit();
    const steps: Array<string | undefined> = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp']) {
      await press(input, key);
      steps.push(active());
    }
    expect(steps).toEqual(['Apple', 'Cherry', 'Citron', 'Apple', 'Citron']);
    await press(input, 'ArrowUp', { altKey: true });
    expect([host.open, active()]).toEqual([false, undefined]);
    await press(input, 'ArrowUp');
    expect([host.open, active()]).toEqual([true, 'Citron']);
    await press(input, 'Escape');
    await press(input, 'ArrowDown', { altKey: true });
    expect([host.open, active()]).toEqual([true, undefined]);
  });

  it('chooses the active option with Enter, tells the page once, and does nothing when the list is closed', async () => {
    const { host, input } = await fruit();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await press(input, ['ArrowDown', 'ArrowDown', 'Enter']);
    expect([host.value, host.open, input.value, internalsOf(host).value]).toEqual(['cherry', false, 'Cherry', 'cherry']);
    expect([inputs.length, changes.length]).toEqual([1, 1]);
    await press(input, ['ArrowDown', 'Enter']);
    expect([host.value, inputs.length, changes.length]).toEqual(['cherry', 1, 1]);
    await press(input, 'Enter');
    expect([host.open, changes.length]).toEqual([false, 1]);
  });

  it('closes with Escape and keeps the value, and a second Escape clears the field and tells the page', async () => {
    const { host, input } = await fruit({ value: 'apple' });
    const changes = heard(host, 'change');
    await press(input, ['ArrowDown', 'ArrowDown', 'Escape']);
    expect([host.open, host.value, input.value, changes.length]).toEqual([false, 'apple', 'Apple', 0]);
    const second = await press(input, 'Escape');
    expect([host.value, input.value, changes.length, internalsOf(host).value, second.defaultPrevented]).toEqual(['', '', 1, '', true]);
  });

  it('chooses the typed text that names an option when focus leaves, clears the value for empty text, and reverts other text', async () => {
    const { host, input } = await fruit({ value: 'apple' });
    const changes = heard(host, 'change');
    await enter(input, 'CHERRY');
    await leave(input);
    expect([host.value, input.value, host.open, changes.length]).toEqual(['cherry', 'Cherry', false, 1]);
    await enter(input, 'banana');
    await leave(input);
    expect([host.value, input.value, changes.length]).toEqual(['cherry', 'Cherry', 1]);
    await enter(input, 'che');
    await press(input, 'Tab');
    expect([host.value, input.value, host.open, changes.length]).toEqual(['cherry', 'Cherry', false, 1]);
    await enter(input, '  ');
    await leave(input);
    expect([host.value, input.value, changes.length]).toEqual(['', '', 2]);
  });

  it('closes and commits the text on a press outside, and stays open for a press inside', async () => {
    const { host, input } = await fruit();
    await enter(input, 'citron');
    await point(inside(host, '.cf-combobox__popup'), 'pointerdown');
    expect([host.open, host.value]).toEqual([true, '']);
    await point(document.body, 'pointerdown');
    expect([host.open, host.value, input.value]).toEqual([false, 'citron', 'Citron']);
  });

  it('chooses a clicked option but not a disabled one, and does not open when it is disabled', async () => {
    const { host } = await fruit({ required: true });
    expect(internalsOf(host).validationMessage).toBe('Choose an option');
    await click(inside(host, '.cf-combobox__toggle'));
    const [, banana, cherry] = [...present(host.shadowRoot).querySelectorAll<HTMLElement>('[role="option"]')];
    await click(present(banana));
    expect([host.value, host.open]).toEqual(['', true]);
    await click(present(cherry));
    expect([host.value, host.open, internalsOf(host).validationMessage]).toEqual(['cherry', false, '']);
    const off = await fruit({ disabled: true });
    await press(off.input, 'ArrowDown');
    expect(off.host.open).toBe(false);
  });

  it('asks the filter function once after the delay, shows loading, and the newest request wins', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const answers = new Map<string, (found: SettingValue) => void>();
    const asked: string[] = [];
    const filter = (query: string): Promise<SettingValue> =>
      new Promise((resolve) => {
        asked.push(query);
        answers.set(query, resolve);
      });
    const { host, input } = await fruit({ filter, options: [], debounce: 100 });
    await enter(input, 'a');
    await enter(input, 'ap');
    await vi.advanceTimersByTimeAsync(99);
    expect(asked).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    await rendered();
    expect([asked, textsOf(host, '.cf-combobox__message')]).toEqual([['ap'], ['Loading results']]);
    await enter(input, 'ch');
    await vi.advanceTimersByTimeAsync(100);
    answers.get('ch')?.([{ value: 'cherry', label: 'Cherry' }]);
    await vi.advanceTimersByTimeAsync(0);
    answers.get('ap')?.([{ value: 'apple', label: 'Apple' }]);
    await vi.advanceTimersByTimeAsync(0);
    await rendered();
    expect([textsOf(host, '[role="option"]'), textsOf(host, '.cf-combobox__message')]).toEqual([['Cherry'], []]);
  });

  it('asks the filter function for the options when the arrow key opens the list without typing', async () => {
    const asked: string[] = [];
    const filter = (query: string): Promise<SettingValue> => {
      asked.push(query);
      return Promise.resolve([{ value: 'cherry', label: 'Cherry' }]);
    };
    const { host, input } = await fruit({ filter, options: [] });
    await press(input, 'ArrowDown');
    await rendered();
    expect([asked, textsOf(host, '[role="option"]')]).toEqual([[''], ['Cherry']]);
  });

  it('does not ask a filter function that was taken away while the delay ran', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const asked: string[] = [];
    const filter = (query: string): Promise<SettingValue> => {
      asked.push(query);
      return Promise.resolve([]);
    };
    const { host, input } = await fruit({ filter, options: [], debounce: 100 });
    await enter(input, 'a');
    host.filter = null;
    await vi.advanceTimersByTimeAsync(100);
    expect(asked).toEqual([]);
  });

  it('shows the failure text, tells the page with cf-filter-error, and tries again on the next key', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const error = new Error('offline');
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    let down = true;
    const filter = (): Promise<SettingValue> => (down ? Promise.reject(error) : Promise.resolve([{ value: 'apple', label: 'Apple' }]));
    const { host, input, said } = await fruit({ filter, options: [], debounce: 10 });
    const failures = heard(host, 'cf-filter-error');
    await enter(input, 'a');
    await vi.advanceTimersByTimeAsync(10);
    await rendered();
    const text = 'Results could not be loaded. Try again.';
    expect(log).toHaveBeenCalledTimes(1);
    expect(failures).toEqual([{ text, error }]);
    expect([textsOf(host, '.cf-combobox__message'), textsOf(host, '[role="option"]'), said()]).toEqual([[text], [], text]);
    down = false;
    await enter(input, 'ap');
    await vi.advanceTimersByTimeAsync(10);
    await rendered();
    expect([textsOf(host, '.cf-combobox__message'), textsOf(host, '[role="option"]'), failures.length]).toEqual([[], ['Apple'], 1]);
  });

  it('gives cf-filter-error an Error also when the filter fails with something else, which is its cause', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { host, input } = await fruit({ filter: () => Promise.reject('offline'), options: [], debounce: 10 });
    const failures = heard(host, 'cf-filter-error');
    await enter(input, 'a');
    await vi.advanceTimersByTimeAsync(10);
    await rendered();
    expect(failures).toEqual([{ text: 'Results could not be loaded. Try again.', error: new Error('offline', { cause: 'offline' }) }]);
  });
});

// A combobox whose field has its top edge at the given distance from the top of a window that is 800 pixels tall, with a list that is 300 pixels tall.
const openedAt = async (top: number): Promise<{ wrapper: HTMLElement; popup: HTMLElement }> => {
  const { host } = await fruit();
  const [wrapper, popup] = [inside(host, '.cf-combobox'), inside(host, '.cf-combobox__popup')];
  inside(host, '.cf-combobox__control').getBoundingClientRect = () => new DOMRect(16, top, 200, 40);
  Object.defineProperty(popup, 'offsetHeight', { value: 300 });
  // The room that the stylesheet gives: between the field and the list, and between the list and the edge of the window.
  wrapper.style.setProperty('--_gap', '4px');
  wrapper.style.setProperty('--_edge', '16px');
  vi.stubGlobal('innerHeight', 800);
  host.open = true;
  await rendered();
  await rendered();
  return { wrapper, popup };
};

describe('where the list of a combobox opens', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    { where: 'near the top of the window, with room below', top: 100, above: false, at: '144px' },
    { where: 'near the bottom of the window, with more room above', top: 700, above: true, at: '396px' },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false, at: '5044px' },
    { where: 'above the window, where a person sees neither side', top: -500, above: false, at: '-456px' },
  ])('opens $where: above is $above', async ({ top, above, at }) => {
    const { wrapper, popup } = await openedAt(top);
    expect([wrapper.classList.contains('cf-combobox--above'), popup.style.top, popup.style.inlineSize]).toEqual([above, at, '200px']);
  });

  it('draws the list in the top layer of the page while it is open, where no dialog cuts it off', async () => {
    const { host } = await fruit();
    const popup = inside(host, '.cf-combobox__popup');
    const [show, hide] = [vi.fn(), vi.fn()];
    Object.assign(popup, { showPopover: show, hidePopover: hide });
    host.open = true;
    await rendered();
    host.open = false;
    await rendered();
    expect([popup.getAttribute('popover'), show.mock.calls.length, hide.mock.calls.length]).toEqual(['manual', 1, 1]);
  });

  it('opens and closes with the toggle button, and keeps the focus in the field', async () => {
    const { host, input } = await fruit();
    const toggle = inside(host, '.cf-combobox__toggle');
    await click(toggle);
    expect([host.open, toggle.getAttribute('aria-expanded'), input.getAttribute('aria-expanded')]).toEqual([true, 'true', 'true']);
    await click(toggle);
    expect([host.open, toggle.getAttribute('aria-expanded')]).toEqual([false, 'false']);
  });

  it('keeps the focus in the field while the toggle button or an option is pressed', async () => {
    const { host } = await fruit({ open: true });
    const pressed = [inside(host, '.cf-combobox__toggle'), present(allInside(host, '[role="option"]')[0])];
    for (const target of pressed) {
      expect((await point(target, 'mousedown')).defaultPrevented).toBe(true);
    }
  });

  it('keeps the only enabled option active when the arrow key has nowhere else to go', async () => {
    const { input, active } = await fruit({ options: FRUIT.map((one) => ({ ...one, disabled: one.value !== 'cherry' })) });
    await press(input, ['ArrowDown', 'ArrowDown']);
    expect(active()).toBe('Cherry');
  });

  it('makes no option active when every option is disabled', async () => {
    const { input, active } = await fruit({ options: FRUIT.map((one) => ({ ...one, disabled: true })) });
    await press(input, ['ArrowDown', 'ArrowDown', 'ArrowUp']);
    expect(active()).toBeUndefined();
  });

  it('shows the hint of an option, and finds the option by it', async () => {
    const { host, input } = await fruit({
      options: [
        { value: 'apple', label: 'Apple', hint: 'Grown here' },
        { value: 'cherry', label: 'Cherry' },
      ],
    });
    await enter(input, 'grown');
    expect([textsOf(host, '.cf-combobox__option-label'), textsOf(host, '.cf-combobox__option-hint')]).toEqual([['Apple'], ['Grown here']]);
  });

  it('submits the form when Enter is pressed with the list closed, with the typed name chosen first', async () => {
    const form = await mount<HTMLFormElement>('<form><cf-combobox label="Fruit"></cf-combobox></form>');
    const host = inside<ComboHost>(form, 'cf-combobox');
    Reflect.set(host, 'options', FRUIT);
    await rendered();
    const submit = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    const input = inside<HTMLInputElement>(host, 'input');
    await enter(input, 'Cherry');
    await press(input, 'Escape');
    // The Enter that ends a word of an input method belongs to the input method.
    await press(input, 'Enter', { isComposing: true });
    expect(submit).not.toHaveBeenCalled();
    await press(input, 'Enter');
    expect(submit).toHaveBeenCalledTimes(1);
    expect(internalsOf(host).value).toBe('cherry');
  });

  it('makes the option under the pointer active, and shows a given error as the validity', async () => {
    const { host, input, active } = await fruit({ error: 'Pick a fruit' });
    expect(internalsOf(host).validationMessage).toBe('Pick a fruit');
    await click(inside(host, '.cf-combobox__toggle'));
    const options = allInside(host, '[role="option"]');
    await point(present(options[2]), 'mousemove');
    expect(active()).toBe('Cherry');
    expect(input.getAttribute('aria-activedescendant')).toBe(present(options[2]).id);
  });
});

const count = async (settings: Record<string, SettingValue>): Promise<number> => allInside((await fruit(settings)).host, '[part="clear"]').length;

describe('the clear button of a combobox', () => {
  it('clears the value and the typed text, tells the page once, and keeps the focus in the field', async () => {
    const { host, input } = await fruit({ clearable: true, value: 'apple' });
    const changes = heard(host, 'change');
    const clear = inside(host, '[part="clear"]');
    expect([clear.getAttribute('aria-label'), (await point(clear, 'mousedown')).defaultPrevented]).toEqual(['Clear Fruit', true]);
    await click(clear);
    expect([host.value, input.value, host.open, changes.length, internalsOf(host).value]).toEqual(['', '', false, 1, '']);
    expect([allInside(host, '[part="clear"]').length, present(host.shadowRoot).activeElement]).toEqual([0, input]);
    await enter(input, 'zz');
    await click(inside(host, '[part="clear"]'));
    expect([input.value, host.open, changes.length]).toEqual(['', false, 1]);
  });

  it('is there only when it is asked for, the field is enabled, and there is something to clear', async () => {
    expect([
      await count({ value: 'apple' }),
      await count({ clearable: true }),
      await count({ clearable: true, value: 'apple', disabled: true }),
    ]).toEqual([0, 0, 0]);
  });
});

describe('a combobox that takes values of its user', () => {
  it('offers the typed text as the last choice, and takes it as the value when it is chosen', async () => {
    const { host, input } = await fruit({ allowCustom: true });
    const changes = heard(host, 'change');
    await enter(input, ' cit ');
    expect(textsOf(host, '[role="option"]')).toEqual(['Citron', 'Use "cit"']);
    await press(input, ['ArrowDown', 'Enter']);
    expect([host.value, input.value, host.open, changes.length, internalsOf(host).value]).toEqual(['cit', 'cit', false, 1, 'cit']);
  });

  it('finds an option by every typed word, in any order, also by its hint and by words that are not shown', async () => {
    const { host, input } = await fruit({
      options: [
        { value: 'new', label: 'New shipment', keywords: 'add parcel' },
        { value: 'list', label: 'Shipments', hint: 'Every delivery' },
        { value: 'theme', label: 'Dark theme' },
      ],
    });
    const found = async (text: string): Promise<(string | null)[]> => {
      await enter(input, text);
      return textsOf(host, '.cf-combobox__option-label');
    };
    expect(await found('shipment new')).toEqual(['New shipment']);
    expect(await found('parcel')).toEqual(['New shipment']);
    expect(await found('deliv ship')).toEqual(['Shipments']);
    expect(await found('ship')).toEqual(['New shipment', 'Shipments']);
    expect(await found('ship zebra')).toEqual([]);
  });

  it('draws the icon of an option before its label, and none for an option without one', async () => {
    const { host } = await fruit({
      open: true,
      options: [
        { value: 'projects', label: 'Projects', icon: 'folder' },
        { value: 'other', label: 'Other' },
      ],
    });
    const options = allInside(host, '[role="option"]');
    expect(options.map((option) => option.firstElementChild?.matches('svg.cf-combobox__option-icon'))).toEqual([true, false]);
  });

  it('leaves every option inactive while a person types when auto-highlight is off, so that Enter keeps the typed text', async () => {
    const { host, input, active } = await fruit({ allowCustom: true, autoHighlight: false });
    await enter(input, 'ch');
    expect([host.open, active()]).toEqual([true, undefined]);
    await press(input, 'Enter');
    expect([host.open, host.value]).toEqual([false, 'ch']);
    await enter(input, 'ci');
    await press(input, 'ArrowDown');
    expect(active()).toBe('Citron');
    await press(input, 'Enter');
    expect(host.value).toBe('citron');
  });

  it('is empty again when the page empties it in answer to a choice, as a command palette does', async () => {
    const { host, input } = await fruit({});
    host.addEventListener('change', () => {
      host.value = '';
    });
    await enter(input, 'ch');
    await press(input, 'Enter');
    expect([host.value, input.value]).toEqual(['', '']);
  });

  it('takes the typed text when focus leaves, and still chooses the option that the text names by its label or its value', async () => {
    const { host, input } = await fruit({ allowCustom: true });
    const left = async (text: string): Promise<string[]> => {
      await enter(input, text);
      await leave(input);
      return [host.value, input.value];
    };
    expect(await left('Mango')).toEqual(['Mango', 'Mango']);
    expect(await left('CHERRY')).toEqual(['cherry', 'Cherry']);
    host.options = [
      { value: 'a1', label: 'Apple' },
      { value: 'b1', label: 'Banana', disabled: true },
    ];
    expect(await left('a1')).toEqual(['a1', 'Apple']);
    expect(await left('b1')).toEqual(['a1', 'Apple']);
  });

  it('never takes the name of a disabled option, and does not offer the text that an option names', async () => {
    const { host, input } = await fruit({ allowCustom: true, value: 'apple' });
    await enter(input, 'banana');
    expect(textsOf(host, '[role="option"]')).toEqual(['Banana']);
    await leave(input);
    expect([host.value, input.value]).toEqual(['apple', 'Apple']);
  });

  it('shows a value of its own that the page gives it', async () => {
    const { input } = await fruit({ allowCustom: true, value: 'Mango' });
    expect(input.value).toBe('Mango');
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-combobox', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([
    await rests({ options: [{ value: 'a', label: 'Apple' }] }),
    await rests({ value: 'a', options: [{ value: 'a', label: 'Apple' }] }),
  ]).toEqual([true, false]);
});

checkContract(import.meta.dirname, samples, {
  parts: ['message'],
  settings: [
    'allowCustom',
    'autoHighlight',
    'customText',
    'debounce',
    'filterErrorText',
    'loadingText',
    'name',
    'noResultsText',
    'optional',
    'valueLabel',
  ],
  classes: [
    'cf-combobox--above',
    'cf-combobox__checkbox',
    'cf-combobox__message',
    'cf-combobox__option--active',
    'cf-combobox__option--multiple',
    'cf-combobox__option-hint',
    'cf-combobox__option--custom',
  ],
});
