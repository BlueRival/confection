/** A value that is only written out as text: what a label, a date or a message of a component may be. A missing value is written as an empty text. */
export type Printable = string | number | boolean | null | undefined;

/** A value in the data that a page gives to a component: a text, a number, true or false, a date, nothing, or a list or an object of such values. */
export type FieldValue = Printable | Date | readonly FieldValue[] | { readonly [field: string]: FieldValue };

/** A value of the data as text. A list or an object is written as JSON. */
export const written = (value: FieldValue | object): string =>
  typeof value === 'object' && value !== null && !(value instanceof Date) ? JSON.stringify(value) : String(value ?? '');
