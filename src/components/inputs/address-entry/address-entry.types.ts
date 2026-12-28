// The types of the address entry.
import type { TextKey } from '../../../shared/language/english';

/** One choice of the state select. */
export interface StateOption {
  value: string;
  label: string;
}

/** The five address fields, as texts. A field that is not given is empty. */
export type AddressValues = Partial<Record<'street' | 'unit' | 'city' | 'state' | 'zip', string>>;

/** The problems to show, as messages by field name. */
export type AddressErrors = Partial<Record<'street' | 'unit' | 'city' | 'state' | 'zip', string>>;

/** How many columns each field takes. */
export type AddressColumns = Partial<Record<'street' | 'unit' | 'city' | 'state' | 'zip', number>>;

/** One field of the address. `label` is a key of the language table. `check` returns the key of the error message for a value, or an empty string. */
export interface AddressField {
  name: 'street' | 'unit' | 'city' | 'state' | 'zip';
  label: TextKey;
  optional?: boolean;
  control?: 'select';
  autocomplete: string;
  inputmode?: string;
  width?: string;
  check: (value: string) => TextKey | '';
}
