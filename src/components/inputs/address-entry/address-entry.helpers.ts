import type { AddressColumns, AddressField, StateOption } from './address-entry.types';

// The 50 states and the District of Columbia.
export const STATES: StateOption[] = [
  ['AL', 'Alabama'],
  ['AK', 'Alaska'],
  ['AZ', 'Arizona'],
  ['AR', 'Arkansas'],
  ['CA', 'California'],
  ['CO', 'Colorado'],
  ['CT', 'Connecticut'],
  ['DE', 'Delaware'],
  ['DC', 'District of Columbia'],
  ['FL', 'Florida'],
  ['GA', 'Georgia'],
  ['HI', 'Hawaii'],
  ['ID', 'Idaho'],
  ['IL', 'Illinois'],
  ['IN', 'Indiana'],
  ['IA', 'Iowa'],
  ['KS', 'Kansas'],
  ['KY', 'Kentucky'],
  ['LA', 'Louisiana'],
  ['ME', 'Maine'],
  ['MD', 'Maryland'],
  ['MA', 'Massachusetts'],
  ['MI', 'Michigan'],
  ['MN', 'Minnesota'],
  ['MS', 'Mississippi'],
  ['MO', 'Missouri'],
  ['MT', 'Montana'],
  ['NE', 'Nebraska'],
  ['NV', 'Nevada'],
  ['NH', 'New Hampshire'],
  ['NJ', 'New Jersey'],
  ['NM', 'New Mexico'],
  ['NY', 'New York'],
  ['NC', 'North Carolina'],
  ['ND', 'North Dakota'],
  ['OH', 'Ohio'],
  ['OK', 'Oklahoma'],
  ['OR', 'Oregon'],
  ['PA', 'Pennsylvania'],
  ['RI', 'Rhode Island'],
  ['SC', 'South Carolina'],
  ['SD', 'South Dakota'],
  ['TN', 'Tennessee'],
  ['TX', 'Texas'],
  ['UT', 'Utah'],
  ['VT', 'Vermont'],
  ['VA', 'Virginia'],
  ['WA', 'Washington'],
  ['WV', 'West Virginia'],
  ['WI', 'Wisconsin'],
  ['WY', 'Wyoming'],
].map(([value, label]) => ({ value: value ?? '', label: label ?? '' }));

// The state that shows before the user chooses one.
export const DEFAULT_STATE = 'NY';

// The ZIP code that a message shows as an example.
export const EXAMPLE_ZIP = '10001';

// The columns of each field in a form of 12: city, state and ZIP code share a line.
export const FIELD_COLUMNS: Required<AddressColumns> = { street: 12, unit: 12, city: 5, state: 4, zip: 3 };

/** The fields that start a line in a form of so many columns: one that no longer fits in the line before it. */
export function lineStarts(columns: number, spans: AddressColumns): ReadonlySet<string> {
  const starts = new Set<string>();
  let left = 0;
  for (const { name } of FIELDS) {
    const span = Math.min(columns, spans[name] ?? FIELD_COLUMNS[name]);
    if (span > left) {
      starts.add(name);
      left = columns;
    }
    left -= span;
  }
  return starts;
}

// The five fields, in order. The messages are the ones in the content rules of the specification.
export const FIELDS: AddressField[] = [
  { name: 'street', label: 'streetAddress', autocomplete: 'address-line1', check: (v) => (v.trim() ? '' : 'enterStreet') },
  { name: 'unit', label: 'unitLine', optional: true, autocomplete: 'address-line2', check: () => '' },
  { name: 'city', label: 'city', autocomplete: 'address-level2', check: (v) => (v.trim() ? '' : 'enterCity') },
  { name: 'state', label: 'state', control: 'select', autocomplete: 'address-level1', check: () => '' },
  {
    name: 'zip',
    label: 'zipCode',
    width: '10',
    inputmode: 'numeric',
    autocomplete: 'postal-code',
    check: (v) => {
      if (!v.trim()) {
        return 'enterZip';
      }
      return /^\d{5}(-\d{4})?$/.test(v.trim()) ? '' : 'enterZipDigits';
    },
  },
];
