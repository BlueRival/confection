import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './address-entry.tsx';
import { lineStarts } from './address-entry.helpers.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { allInside, heard, inside, send } from '../../../../spec-support/user.ts';
import { samples } from './address-entry.samples.ts';

interface AddressHost extends HTMLElement {
  formResetCallback(): void;
  formDisabledCallback(disabled: boolean): void;
  values: Record<string, string>;
  errors: Record<string, string>;
  validate(): Promise<boolean>;
}

const FULL = { street: ' 120 Main Street ', unit: '', city: 'Springfield', state: 'CO', zip: '80104' };
const ZIP_HELP = 'Enter a ZIP code with 5 digits, such as 10001';

const address = (settings: Record<string, SettingValue> = {}): Promise<AddressHost> => mountElement<AddressHost>('cf-address-entry', settings);
const field = (host: HTMLElement, name: string): HTMLElement => inside(host, `[part="${name}"]`);
const errorsShown = (host: HTMLElement): Record<string, string> =>
  Object.fromEntries(
    ['street', 'unit', 'city', 'state', 'zip']
      .map((name) => [name, String(Reflect.get(field(host, name), 'error'))])
      .filter(([, message]) => message !== ''),
  );
// The problems that the summary lists, as the page would give them.
const summary = (host: HTMLElement): SettingValue =>
  allInside(host, '.cf-error-summary__link').map((link) => ({ href: link.getAttribute('href') ?? '', message: link.textContent }));

// A person types in a field of the address, as the field inside it reports it.
const typeIn = (host: HTMLElement, name: string, text: string): Promise<Event> => {
  const target = field(host, name);
  Reflect.set(target, 'value', text);
  return send(target, new InputEvent('input', { bubbles: true, composed: true }));
};

// The form that holds the address, and the submit events its listeners hear.
function inForm(host: HTMLElement): { form: HTMLFormElement; submits: SettingValue[]; submit: () => Event } {
  const form = document.createElement('form');
  document.body.replaceChildren(form);
  form.append(host);
  const submits = heard(form, 'submit');
  return {
    form,
    submits,
    submit: () => {
      const event = new Event('submit', { bubbles: true, cancelable: true });
      form.dispatchEvent(event);
      return event;
    },
  };
}

describe('address-entry', () => {
  it('knows which fields start a line', () => {
    expect([...lineStarts(12, {})]).toEqual(['street', 'unit', 'city']);
    expect([...lineStarts(12, { street: 8, unit: 4 })]).toEqual(['street', 'city']);
    expect([...lineStarts(1, {})]).toEqual(['street', 'unit', 'city', 'state', 'zip']);
  });

  it('gives each field its columns, as the page says or as usual', async () => {
    const host = await address({ columns: 6, fieldColumns: { city: 2 } });
    const spans = ['street', 'city', 'zip'].map((name) => field(host, name).style.getPropertyValue('--_span'));
    expect(spans).toEqual(['12', '2', '3']);
    expect(inside(host, '.cf-form-layout').style.getPropertyValue('--_columns')).toBe('6');
  });

  it('renders cf-address-entry with its defaults', async () => {
    const host = await mount('<cf-address-entry></cf-address-entry>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('checks the five fields on validate, names each problem, and lists them in the summary', async () => {
    const host = await address();
    expect(await host.validate()).toBe(false);
    await send(host, new Event('x'));
    expect(errorsShown(host)).toEqual({ street: 'Enter a street address', city: 'Enter a city', zip: 'Enter a ZIP code' });
    expect(summary(host)).toEqual([
      { href: '#f-street', message: 'Enter a street address' },
      { href: '#f-city', message: 'Enter a city' },
      { href: '#f-zip', message: 'Enter a ZIP code' },
    ]);
    host.values = { ...FULL, zip: '8010' };
    expect(await host.validate()).toBe(false);
    await send(host, new Event('x'));
    expect(errorsShown(host)).toEqual({ zip: ZIP_HELP });
    host.values = { ...FULL, zip: '80104-1234' };
    expect(await host.validate()).toBe(true);
    await send(host, new Event('x'));
    expect([errorsShown(host), summary(host)]).toEqual([{}, []]);
  });

  it('stops the submit of its form for a bad address, tells the page what is wrong, and lets a good address through', async () => {
    const host = await address({ values: { street: '1 Main Street' } });
    const { submits, submit } = inForm(host);
    const invalid = heard(host, 'cf-address-invalid');
    const blocked = submit();
    expect([blocked.defaultPrevented, submits.length]).toEqual([true, 0]);
    expect(invalid).toEqual([{ errors: { city: 'Enter a city', zip: 'Enter a ZIP code' } }]);
    host.values = FULL;
    await send(host, new Event('x'));
    submit();
    await send(host, new Event('x'));
    expect([submits.length, invalid.length]).toEqual([1, 1]);
    expect(errorsShown(host)).toEqual({});
  });

  it('submits the five values trimmed under the field names, and under the name with a hyphen when it has one', async () => {
    const host = await address({ values: FULL });
    const entries = (): Array<[string, string]> =>
      [...(internalsOf(host).value as FormData).entries()].map(([name, value]) => [name, typeof value === 'string' ? value : value.name]);
    expect(entries()).toEqual([
      ['street', '120 Main Street'],
      ['unit', ''],
      ['city', 'Springfield'],
      ['state', 'CO'],
      ['zip', '80104'],
    ]);
    const named = await address({ name: 'billing', values: { zip: '1' } });
    expect((internalsOf(named).value as FormData).get('billing-state')).toBe('NY');
    expect((internalsOf(named).value as FormData).get('billing-zip')).toBe('1');
  });

  it('lets an address stay empty when it is optional, and checks all of it once the person starts it', async () => {
    const host = await address({ optionalAddress: true });
    expect(host.shadowRoot?.querySelector('.cf-form-field__optional')?.textContent).toBe('(optional)');
    expect(await host.validate()).toBe(true);
    host.values = { state: 'CO' };
    expect(await host.validate()).toBe(true);
    host.values = { city: 'Springfield' };
    expect(await host.validate()).toBe(false);
    await send(host, new Event('x'));
    expect(Object.keys(errorsShown(host))).toEqual(['street', 'zip']);
    const required = await address();
    expect(required.shadowRoot?.querySelector('.cf-form-field__optional')).toBeNull();
  });

  it('checks a field with a problem again as the person types, clears the summary when all are fixed, and tells the page once per commit', async () => {
    const host = await address();
    const changes = heard(host, 'change');
    await host.validate();
    await send(host, new Event('x'));
    await typeIn(host, 'street', '1 Main Street');
    expect(errorsShown(host)).toEqual({ city: 'Enter a city', zip: 'Enter a ZIP code' });
    expect(summary(host)).toHaveLength(3);
    await typeIn(host, 'zip', '801');
    expect(errorsShown(host)['zip']).toBe(ZIP_HELP);
    await typeIn(host, 'city', 'Denver');
    await typeIn(host, 'zip', '80104');
    expect([errorsShown(host), summary(host)]).toEqual([{}, []]);
    expect(host.values).toEqual({ state: 'NY', street: '1 Main Street', city: 'Denver', zip: '80104' });
    await typeIn(host, 'unit', 'Apt 2');
    expect(errorsShown(host)).toEqual({});
    await send(field(host, 'city'), new Event('change', { bubbles: true }));
    expect(changes).toHaveLength(1);
  });

  it('shows the errors that the page gives, follows a change to them, and empties the values and the errors on reset', async () => {
    const host = await address({ values: FULL, errors: { city: 'Not served' } });
    expect(errorsShown(host)).toEqual({ city: 'Not served' });
    expect(field(host, 'city').classList.contains('cf-address-entry__field--error')).toBe(true);
    host.errors = { zip: 'Wrong' };
    await send(host, new Event('x'));
    expect([errorsShown(host), summary(host)]).toEqual([{ zip: 'Wrong' }, [{ href: '#f-zip', message: 'Wrong' }]]);
    host.formResetCallback();
    await send(host, new Event('x'));
    expect([host.values, errorsShown(host), Reflect.get(field(host, 'street'), 'value')]).toEqual([{}, {}, '']);
  });

  it('takes back the address when the browser restores the form, and keeps it when the state is not a whole address', async () => {
    const saved = await address({ name: 'billing', values: FULL });
    const host = await address({ name: 'billing' });
    await restoreForm(host, saved);
    const shown = ['street', 'city', 'zip'].map((name) => Reflect.get(field(host, name), 'value'));
    expect([host.values, shown]).toEqual([
      { street: '120 Main Street', unit: '', city: 'Springfield', state: 'CO', zip: '80104' },
      ['120 Main Street', 'Springfield', '80104'],
    ]);
    const half = new FormData();
    half.append('billing-street', '1 Elm Street');
    await restoreForm(host, half);
    expect(host.values.street).toBe('120 Main Street');
  });

  it('turns every field off when it is disabled, and on again when its form enables it', async () => {
    const host = await address({ disabled: true });
    expect(inside<HTMLFieldSetElement>(host, 'fieldset').disabled).toBe(true);
    expect(
      allInside(host, '[part]')
        .filter((one) => Reflect.get(one, 'disabled') === true)
        .map((one) => one.getAttribute('part')),
    ).toEqual(['group', 'street', 'unit', 'city', 'state', 'zip']);
    host.formDisabledCallback(false);
    await send(host, new Event('x'));
    expect(host.hasAttribute('disabled')).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['errors', 'fieldColumns', 'name', 'values'],
});
