import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { present } from '../../../../spec-support/present.ts';
import { allInside, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import type { Answer, FormRules } from '../../../shared/form-rules/form-rules.types.ts';
import { samples } from './form.samples.ts';
import './form.tsx';

interface FormHost extends HTMLElement {
  rules: FormRules | string;
  errors: Readonly<Record<string, string>>;
  validate(): Promise<boolean>;
  getAnswers(): Promise<Readonly<Record<string, Answer>>>;
}

const FIELDS = `<form>
  <label for="kind">Kind</label><select id="kind" name="kind"><option value="">Choose</option><option value="home">Home</option><option value="work">Work</option></select>
  <label for="user">User name</label><input id="user" name="user" />
  <div data-field="work"><label for="company">Company</label><input id="company" name="company" /></div>
  <label for="tax">Tax number</label><input id="tax" name="tax" />
  <button>Send</button>
</form>`;
const RULES: FormRules = {
  user: { required: true, minLength: 3 },
  work: { show: { kind: 'work' } },
  company: { required: true },
  tax: { show: { company: true }, required: true },
};

// A form with native fields, which this DOM can send, and what a person does with it.
async function form(rules: FormRules | string = RULES): Promise<{ host: FormHost; element: HTMLFormElement; sent: Event[] }> {
  const host = await mountElement<FormHost>('cf-form', {}, FIELDS);
  host.rules = rules;
  await rendered();
  const element = present(host.querySelector('form'));
  const sent: Event[] = [];
  element.addEventListener('submit', (event) => {
    event.preventDefault();
    sent.push(event);
  });
  return { host, element, sent };
}

const field = (host: HTMLElement, id: string): HTMLInputElement => present(host.querySelector<HTMLInputElement>(`#${id}`));
async function answer(host: HTMLElement, id: string, value: string, type: 'input' | 'change' = 'change'): Promise<void> {
  field(host, id).value = value;
  field(host, id).dispatchEvent(new Event(type, { bubbles: true }));
  await rendered();
}
const messages = (host: HTMLElement): string[] => [...host.querySelectorAll('cf-inline-message')].map((line) => line.textContent);
const listed = (host: HTMLElement): string[] => textsOf(host, '.cf-error-summary__link');

afterEach(() => vi.restoreAllMocks());

describe('form', () => {
  it('keeps the submit from the page while an answer is wrong, names each problem at its field and in the list, and moves the focus there', async () => {
    const { host, element, sent } = await form();
    const invalid = heard(host, 'cf-invalid');
    element.requestSubmit();
    await vi.waitFor(() => expect(listed(host)).toEqual(['User name: enter an answer']));
    expect([sent.length, messages(host), invalid]).toEqual([0, ['User name: enter an answer'], [{ errors: { user: 'User name: enter an answer' } }]]);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '.cf-error-summary'));
    const user = field(host, 'user');
    expect([user.getAttribute('aria-invalid'), user.getAttribute('aria-describedby'), host.querySelector('#user-error') === null]).toEqual([
      'true',
      'user-error',
      false,
    ]);
    allInside(host, '.cf-error-summary__link')[0]?.click();
    expect(document.activeElement).toBe(user);
  });

  it('gives the page one submit when every answer is fine, with the button that was pressed', async () => {
    const { host, element, sent } = await form();
    await answer(host, 'user', 'sam');
    element.requestSubmit(present(element.querySelector('button')));
    await vi.waitFor(() => expect(sent).toHaveLength(1));
    expect([(sent[0] as SubmitEvent).submitter?.textContent, listed(host)]).toEqual(['Send', []]);
  });

  it('tells the page the answers before it sends them, and sends nothing when the page takes them itself', async () => {
    const { host, element, sent } = await form();
    const submitted = heard(host, 'cf-submit');
    host.addEventListener('cf-submit', (event) => event.preventDefault());
    await answer(host, 'user', 'sam');
    element.requestSubmit();
    await vi.waitFor(() => expect(submitted).toHaveLength(1));
    expect([submitted[0], sent.length]).toEqual([{ answers: expect.objectContaining({ user: 'sam' }) }, 0]);
  });

  it('leaves the focus with a person who types before the list of problems is drawn', async () => {
    const { host } = await form();
    await host.validate();
    field(host, 'user').focus();
    await answer(host, 'user', 'S', 'input');
    expect([listed(host).length, document.activeElement?.id]).toEqual([1, 'user']);
  });

  it('checks a field when it is left, on every key once it shows a problem, and takes the message away when it is fixed', async () => {
    const { host } = await form();
    await answer(host, 'user', 'a', 'input');
    expect(messages(host)).toEqual([]);
    await answer(host, 'user', 'a');
    expect(messages(host)).toEqual(['User name: enter 3 characters or more']);
    await answer(host, 'user', 'abc', 'input');
    expect([messages(host), field(host, 'user').hasAttribute('aria-invalid'), field(host, 'user').hasAttribute('aria-describedby')]).toEqual([
      [],
      false,
      false,
    ]);
  });

  it('shows and hides a group and a field by answers, also when one condition depends on another, and keeps the answer of a hidden field', async () => {
    const { host } = await form();
    const hidden = (): boolean[] => [present(host.querySelector('[data-field]')), field(host, 'tax')].map((one) => one.hasAttribute('hidden'));
    expect(hidden()).toEqual([true, true]);
    await answer(host, 'kind', 'work');
    await answer(host, 'company', 'Acme');
    await answer(host, 'tax', '123');
    expect([hidden(), await host.getAnswers()]).toEqual([[false, false], { kind: 'work', user: '', company: 'Acme', tax: '123' }]);
    await answer(host, 'kind', 'home');
    expect([hidden(), await host.getAnswers()]).toEqual([[true, true], { kind: 'home', user: '' }]);
    expect(present(host.querySelector<HTMLElement>('label[for="tax"]')).hidden).toBe(true);
    await answer(host, 'kind', 'work');
    expect([hidden(), field(host, 'company').value, field(host, 'tax').value]).toEqual([[false, false], 'Acme', '123']);
  });

  it('does not check a hidden field, and leaves alone what the page itself hid or blocked', async () => {
    const { host } = await form({ user: { disabled: { kind: 'work' } }, tax: { required: true, show: { kind: 'work' } } });
    field(host, 'user').disabled = true;
    await answer(host, 'kind', 'home');
    expect([await host.validate(), field(host, 'user').disabled]).toEqual([true, true]);
    await answer(host, 'kind', 'work');
    expect(await host.validate()).toBe(false);
  });

  it('checks a field again when the one it is compared with changes', async () => {
    const { host } = await form({ tax: { same: 'user' } });
    await answer(host, 'tax', 'one');
    expect(messages(host)).toEqual(['Tax number: enter the same as in User name']);
    await answer(host, 'user', 'one');
    expect(messages(host)).toEqual([]);
    await answer(host, 'user', 'two');
    expect(messages(host)).toEqual(['Tax number: enter the same as in User name']);
  });

  it('asks the check of the page once for an answer, shows what it says, and says so when it fails', async () => {
    const check = vi.fn(async (name: Answer) => (name === 'sam' ? 'This name is taken' : ''));
    const { host } = await form({ user: { check } });
    await answer(host, 'user', 'sam');
    expect(messages(host)).toEqual(['This name is taken']);
    expect([await host.validate(), check.mock.calls.length]).toEqual([false, 1]);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    check.mockRejectedValueOnce(new Error('offline'));
    await answer(host, 'user', 'ann');
    expect(messages(host)).toEqual(['User name: this could not be checked. Try again.']);
    expect(await host.validate()).toBe(true);
  });

  it('shows the problems that the server found until the answer changes', async () => {
    const { host } = await form();
    host.setAttribute('summary-heading', 'No account was made');
    host.errors = { user: 'This name is taken', nobody: 'No such field' };
    await vi.waitFor(() => expect([messages(host), listed(host)]).toEqual([['This name is taken'], ['This name is taken']]));
    expect(textsOf(host, '.cf-error-summary__heading')).toEqual(['No account was made']);
    await answer(host, 'user', 'samuel', 'input');
    expect([messages(host), listed(host)]).toEqual([[], []]);
  });

  it('is clean again after a reset, and sends a draft without a check', async () => {
    const { host, element, sent } = await form();
    await host.validate();
    element.reset();
    await vi.waitFor(() => expect([messages(host), listed(host)]).toEqual([[], []]));
    const draft = document.createElement('button');
    draft.setAttribute('formnovalidate', '');
    element.append(draft);
    element.requestSubmit(draft);
    expect(sent).toHaveLength(1);
  });

  it('tells mistakes on the console: conditions in a circle, rules that cannot be read, and no form', async () => {
    const told = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { host } = await form({ user: { show: { tax: false } }, tax: { show: { user: true } } });
    await answer(host, 'user', 'a');
    await answer(host, 'tax', 'a');
    host.rules = '{';
    await mountElement('cf-form', {}, '<input name="a" />');
    const said = told.mock.calls.map(([text]) => String(text));
    expect(['circle', 'JSON', 'needs a form'].map((word) => said.some((text) => text.includes(word)))).toEqual([true, true, true]);
  });
});

// The rules and the problems of a server show at the fields and in the list, which the tests above check. The heading shows only with a problem.
checkContract(import.meta.dirname, samples, { settings: ['errors', 'rules', 'summaryHeading'] });
