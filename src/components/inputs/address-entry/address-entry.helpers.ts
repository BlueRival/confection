import { values } from '../../../generated/values';
import type { AddressField, StateOption } from './address-entry.types';

// The 50 states and the District of Columbia.
export const STATES: StateOption[] = [
  ['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'], ['CA', 'California'], ['CO', 'Colorado'],
  ['CT', 'Connecticut'], ['DE', 'Delaware'], ['DC', 'District of Columbia'], ['FL', 'Florida'], ['GA', 'Georgia'],
  ['HI', 'Hawaii'], ['ID', 'Idaho'], ['IL', 'Illinois'], ['IN', 'Indiana'], ['IA', 'Iowa'], ['KS', 'Kansas'],
  ['KY', 'Kentucky'], ['LA', 'Louisiana'], ['ME', 'Maine'], ['MD', 'Maryland'], ['MA', 'Massachusetts'],
  ['MI', 'Michigan'], ['MN', 'Minnesota'], ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'],
  ['NE', 'Nebraska'], ['NV', 'Nevada'], ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'],
  ['NY', 'New York'], ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'], ['OK', 'Oklahoma'],
  ['OR', 'Oregon'], ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'], ['SC', 'South Carolina'], ['SD', 'South Dakota'],
  ['TN', 'Tennessee'], ['TX', 'Texas'], ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'], ['WA', 'Washington'],
  ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming'],
].map(([value, label]) => ({ value: value ?? '', label: label ?? '' }));

// The state that shows before the user chooses one.
export const DEFAULT_STATE = values.place.region;

// The five fields, in order. The messages are the ones in the content rules of the specification.
export const FIELDS: AddressField[] = [
  { name: 'street', label: 'Street address', autocomplete: 'address-line1', check: (v) => (v.trim() ? '' : 'Enter a street address') },
  { name: 'unit', label: 'Apartment, suite, or unit', optional: true, autocomplete: 'address-line2', check: () => '' },
  { name: 'city', label: 'City', autocomplete: 'address-level2', check: (v) => (v.trim() ? '' : 'Enter a city') },
  { name: 'state', label: 'State', control: 'select', autocomplete: 'address-level1', check: () => '' },
  {
    name: 'zip', label: 'ZIP code', width: '10', inputmode: 'numeric', autocomplete: 'postal-code',
    check: (v) => {
      if (!v.trim()) return 'Enter a ZIP code';
      return /^\d{5}(-\d{4})?$/.test(v.trim()) ? '' : `Enter a ZIP code with 5 digits, such as ${values.place.postalCode}`;
    },
  },
];
