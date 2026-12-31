// The form of a postal address, for the examples of the address forms: each country gives its own fields, in its own order.

/** One field of an address. */
export interface AddressField {
  readonly name: string;
  readonly label: string;
  /** How many of the 12 columns the field takes. */
  readonly columns: number;
  /** The part of the address, as the browser knows it, so that it can fill it in. */
  readonly autocomplete?: string;
  readonly hint?: string;
  /** Whether the answer has digits only, so that a phone shows the keys for digits. */
  readonly digits?: boolean;
  /** What the form says when the field is empty. A field without it is optional. */
  readonly missing?: string;
  /** The form of the answer, as a regular expression, and what the form says when the answer has another one. */
  readonly pattern?: readonly [pattern: string, message: string];
  /** The choices, each a value and its label: the field is then a list to choose from. */
  readonly choices?: readonly (readonly [value: string, label: string])[];
}

/** An address form to show: its fields, and the answers and problems that it starts with. */
interface Address {
  readonly name: string;
  readonly legend: string;
  readonly fields: readonly AddressField[];
  readonly values?: Readonly<Record<string, string>>;
  readonly errors?: Record<string, string>;
}

interface Rule {
  [key: string]: string | boolean | Record<string, string>;
}
interface Choices {
  [key: string]: { value: string; label: string }[];
}
interface AddressSample {
  readonly name: string;
  readonly tag: string;
  readonly settings: Record<string, Record<string, Rule> | Record<string, string>>;
  readonly html: string;
  readonly inner: Record<string, Choices>;
}

const ruleOf = ({ missing, pattern }: AddressField): Rule => ({
  ...(missing === undefined ? {} : { required: true }),
  ...(pattern === undefined ? {} : { pattern: pattern[0] }),
  message: { ...(missing === undefined ? {} : { required: missing }), ...(pattern === undefined ? {} : { pattern: pattern[1] }) },
});

const attribute = (name: string, value: string | undefined): string => (value === undefined ? '' : ` ${name}="${value}"`);

function fieldHtml(field: AddressField, value: string | undefined): string {
  const tag = field.choices ? 'cf-select' : 'cf-text-input';
  const shared = [
    attribute('data-columns', String(field.columns)),
    attribute('name', field.name),
    attribute('label', field.label),
    attribute('hint', field.hint),
    field.missing === undefined ? ' optional' : '',
    attribute('autocomplete', field.autocomplete),
    attribute('value', value),
  ].join('');
  const own = field.choices ? ` placeholder="Choose" data-inner="${field.name}"` : attribute('inputmode', field.digits ? 'numeric' : undefined);
  return `      <${tag}${shared}${own}></${tag}>`;
}

/** The sample of one address: a form with its rules, a fieldset that names the address, and the fields in 12 columns. */
export const addressSample = ({ name, legend, fields, values = {}, errors }: Address): AddressSample => ({
  name,
  tag: 'cf-form',
  settings: {
    rules: Object.fromEntries(fields.filter(({ missing, pattern }) => missing ?? pattern).map((field) => [field.name, ruleOf(field)])),
    ...(errors ? { errors } : {}),
  },
  html: `<form>
  <cf-fieldset legend="${legend}">
    <cf-form-layout columns="12">
${fields.map((field) => fieldHtml(field, values[field.name])).join('\n')}
    </cf-form-layout>
  </cf-fieldset>
  <div><cf-button type="submit">Save the address</cf-button></div>
</form>`,
  inner: Object.fromEntries(
    fields.flatMap(({ name: key, choices }) => (choices ? [[key, { options: choices.map(([value, label]) => ({ value, label })) }]] : [])),
  ),
});

/** The two samples that each country has: the empty form, and the form with an address in it. */
export const addressSamples = (legend: string, fields: readonly AddressField[], values: Readonly<Record<string, string>>): AddressSample[] => [
  addressSample({ name: `${legend}, empty`, legend, fields }),
  addressSample({ name: `${legend}, filled in`, legend, fields, values }),
];

/** Choices whose value is their label. */
export const named = (names: string): (readonly [string, string])[] => names.split(', ').map((name) => [name, name]);
