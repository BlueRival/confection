import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './multiselect.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { allInside, click, enter, heard, inside, leave, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './multiselect.samples.ts';

const FRUIT = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'citron', label: 'Citron' },
];

interface MultiHost extends HTMLElement {
  values: string[];
  value: string;
  open: boolean;
}

// The multiselect of four fruits, its input, the chosen values as the form gets them, and what the status region says.
async function fruit(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: MultiHost; input: HTMLInputElement; sent: () => string[]; said: () => string }> {
  const host = await mountElement<MultiHost>('cf-multiselect', { label: 'Fruit', name: 'fruit', options: FRUIT, ...settings });
  const sent = (): string[] => {
    const data = internalsOf(host).value;
    return data instanceof FormData ? data.getAll('fruit').map(String) : [];
  };
  return { host, input: inside<HTMLInputElement>(host, 'input'), sent, said: () => inside(host, '[role="status"]').textContent };
}

describe('multiselect', () => {
  it('renders cf-multiselect with its defaults', async () => {
    const host = await mount('<cf-multiselect></cf-multiselect>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it.each([
    { values: ['a', 'b'], noun: 'teams', nounOne: 'team', text: '2 teams selected' },
    { values: ['a'], noun: 'teams', nounOne: 'team', text: '1 team selected' },
    { values: ['a'], noun: 'teams', nounOne: '', text: '1 selected' },
    { values: ['a', 'b'], noun: '', nounOne: '', text: '2 selected' },
  ])('counts $values.length chosen with the nouns "$noun" and "$nounOne" as "$text"', async ({ values, noun, nounOne, text }) => {
    const host = await mount<HTMLElement & { values: string[]; noun: string; nounOne: string }>('<cf-multiselect></cf-multiselect>');
    Object.assign(host, { values, noun, nounOne });
    await rendered();
    expect(host.shadowRoot?.querySelector('.cf-multiselect__count')?.textContent).toBe(text);
  });

  it('adds each chosen option as a tag, keeps the list open, and removes an option that is chosen again', async () => {
    const { host, input, sent, said } = await fruit({ noun: 'fruits', nounOne: 'fruit' });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await press(input, ['ArrowDown', 'Enter', 'ArrowDown', 'Enter']);
    expect([host.values, host.open, sent(), textsOf(host, '.cf-multiselect__tag-label')]).toEqual([
      ['apple', 'cherry'],
      true,
      ['apple', 'cherry'],
      ['Apple', 'Cherry'],
    ]);
    expect([inputs.length, changes.length, said(), textsOf(host, '.cf-multiselect__count')]).toEqual([
      2,
      2,
      'Cherry selected. 2 selected.',
      ['2 fruits selected'],
    ]);
    const options = allInside(host, '[role="option"]');
    expect(options.map((o) => o.getAttribute('aria-selected'))).toEqual(['true', 'false', 'true', 'false']);
    await click(present(options[0]));
    expect([host.values, said(), changes.length, textsOf(host, '.cf-multiselect__count')]).toEqual([
      ['cherry'],
      'Apple removed. 1 selected.',
      3,
      ['1 fruit selected'],
    ]);
    expect(inside(host, '[role="listbox"]').getAttribute('aria-multiselectable')).toBe('true');
  });

  it('removes a tag with its button, with Backspace in an empty field, and with Delete on the tag', async () => {
    const { host, input, sent, said } = await fruit({ values: ['apple', 'cherry', 'citron'] });
    const changes = heard(host, 'change');
    await click(inside(host, '[aria-label="Remove Cherry"]'));
    expect([host.values, said()]).toEqual([['apple', 'citron'], 'Cherry removed. 2 selected.']);
    await press(input, 'Backspace');
    expect([host.values, sent(), changes.length]).toEqual([['apple'], ['apple'], 2]);
    await enter(input, 'ap');
    await press(input, 'Backspace');
    expect([host.values, changes.length]).toEqual([['apple'], 2]);
    await enter(input, '');
    await press(inside(host, '[aria-label="Remove Apple"]'), 'Delete');
    expect([host.values, textsOf(host, '.cf-multiselect__tag-label'), textsOf(host, '.cf-multiselect__count'), changes.length]).toEqual([
      [],
      [],
      [],
      3,
    ]);
  });

  it('moves the focus between the tags with the arrow keys, and back to the field from the last one', async () => {
    const { host, input } = await fruit({ values: ['apple', 'cherry'] });
    const focused = (): string | null | undefined =>
      host.shadowRoot?.activeElement?.getAttribute('aria-label') ?? host.shadowRoot?.activeElement?.localName;
    const steps: Array<string | null | undefined> = [];
    input.focus();
    input.setSelectionRange(0, 0);
    for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'ArrowRight', 'ArrowRight']) {
      await press(present(present(host.shadowRoot).activeElement), key);
      steps.push(focused());
    }
    expect(steps).toEqual(['Remove Cherry', 'Remove Apple', 'Remove Apple', 'Remove Cherry', 'input']);
  });

  it('goes back to the field when a person types on a tag, and leaves Tab and Escape to the page', async () => {
    const { host, input } = await fruit({ values: ['apple'] });
    const tag = inside(host, '[aria-label="Remove Apple"]');
    tag.focus();
    expect([
      (await press(tag, 'Tab')).defaultPrevented,
      (await press(tag, 'Escape')).defaultPrevented,
      (await press(tag, 'F5')).defaultPrevented,
    ]).toEqual([false, false, false]);
    expect(host.shadowRoot?.activeElement).toBe(tag);
    await press(tag, 'c');
    expect([host.shadowRoot?.activeElement === input, host.values]).toEqual([true, ['apple']]);
  });

  it('narrows the list as the user types, and drops text that was not chosen when focus leaves', async () => {
    const { host, input } = await fruit({ values: ['apple'] });
    const changes = heard(host, 'change');
    await enter(input, 'ci');
    expect([host.open, textsOf(host, '[role="option"]')]).toEqual([true, ['Citron']]);
    await leave(input);
    expect([host.open, input.value, host.values, changes.length]).toEqual([false, '', ['apple'], 0]);
    await enter(input, 'cherry');
    await leave(input);
    expect([host.values, input.value, changes.length]).toEqual([['apple'], '', 0]);
    await press(input, ['ArrowDown', 'ArrowDown', 'Enter']);
    expect([host.values, input.value]).toEqual([['apple', 'cherry'], '']);
  });

  it('is not valid without a choice when it is required, and takes values and a reset from the form', async () => {
    const host = await mount<MultiHost>('<cf-multiselect label="Fruit" name="fruit" required value="apple, cherry"></cf-multiselect>', (holder) => {
      Reflect.set(present(holder.firstElementChild), 'options', FRUIT);
    });
    const sent = (): string[] => {
      const data = internalsOf(host).value;
      return data instanceof FormData ? data.getAll('fruit').map(String) : [];
    };
    expect([host.values, textsOf(host, '.cf-multiselect__tag-label'), internalsOf(host).validationMessage]).toEqual([
      ['apple', 'cherry'],
      ['Apple', 'Cherry'],
      '',
    ]);
    await click(inside(host, '[aria-label="Remove Apple"]'));
    await click(inside(host, '[aria-label="Remove Cherry"]'));
    expect([host.values, sent(), internalsOf(host).validationMessage]).toEqual([[], [], 'Choose an option']);
    Reflect.apply(Reflect.get(host, 'formResetCallback'), host, []);
    await rendered();
    expect([host.values, sent()]).toEqual([
      ['apple', 'cherry'],
      ['apple', 'cherry'],
    ]);
  });

  it('takes back its choices when the browser restores the form, and keeps them when the state holds no list', async () => {
    const saved = await fruit({ values: ['cherry', 'apple'] });
    const { host, sent } = await fruit({ values: ['banana'] });
    await restoreForm(host, saved.host);
    expect([host.values, sent(), textsOf(host, '.cf-multiselect__tag-label')]).toEqual([
      ['cherry', 'apple'],
      ['cherry', 'apple'],
      ['Cherry', 'Apple'],
    ]);
    await restoreForm(host, 'banana');
    expect(host.values).toEqual(['cherry', 'apple']);
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-multiselect', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([
    await rests({ options: [{ value: 'a', label: 'Apple' }] }),
    await rests({ values: ['a'], options: [{ value: 'a', label: 'Apple' }] }),
  ]).toEqual([true, false]);
});

it('keeps the focus in the field when the mouse goes down on the remove button of a tag', async () => {
  const { host } = await fruit({ values: ['cherry'] });
  const event = await send(inside(host, '[aria-label="Remove Cherry"]'), new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
  expect(event.defaultPrevented).toBe(true);
});

checkContract(import.meta.dirname, samples, {
  parts: ['message'],
  settings: ['debounce', 'filterErrorText', 'loadingText', 'name', 'noResultsText', 'nounOne', 'optional', 'valueLabel'],
});
