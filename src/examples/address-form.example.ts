import type { Example } from '../../spec-support/sample.ts';

// The 50 states and the District of Columbia.
const STATES: readonly (readonly [string, string])[] = [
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
];

export const example: Example = {
  title: 'Address form',
  group: 'Forms',
  description:
    'A postal address made of general fields: a `fieldset` names the address, a `form-layout` of 12 columns puts short fields on one line, and the rules of the `form` check the answers. The fields, their order and their rules differ by country, so each country is a form of its own: here the United States and the United Kingdom. Each field names its part of the address in `autocomplete`, so the browser fills it in.',
  samples: [
    {
      name: 'United States: city, state and ZIP code share a line',
      tag: 'cf-form',
      settings: {
        rules: {
          street: { required: true, message: 'Enter a street address' },
          city: { required: true, message: 'Enter a city' },
          state: { required: true, message: 'Choose a state' },
          zip: {
            required: true,
            pattern: String.raw`\d{5}(-\d{4})?`,
            message: { required: 'Enter a ZIP code', pattern: 'Enter a ZIP code with 5 digits, such as 10001' },
          },
        },
      },
      html: `<form>
  <cf-fieldset legend="Mailing address">
    <cf-form-layout columns="12">
      <cf-text-input data-columns="12" name="street" label="Street address" autocomplete="address-line1"></cf-text-input>
      <cf-text-input data-columns="12" name="unit" label="Apartment, suite, or unit" optional autocomplete="address-line2"></cf-text-input>
      <cf-text-input data-columns="5" name="city" label="City" autocomplete="address-level2"></cf-text-input>
      <cf-select data-columns="4" name="state" label="State" placeholder="Choose" autocomplete="address-level1" data-inner="state"></cf-select>
      <cf-text-input data-columns="3" name="zip" label="ZIP code" inputmode="numeric" autocomplete="postal-code"></cf-text-input>
    </cf-form-layout>
  </cf-fieldset>
  <div><cf-button type="submit">Save the address</cf-button></div>
</form>`,
      inner: { state: { options: STATES.map(([value, label]) => ({ value, label })) } },
    },
    {
      name: 'United Kingdom: no state, a county that is optional, and a postcode of letters and digits',
      tag: 'cf-form',
      settings: {
        rules: {
          line1: { required: true, message: 'Enter the first line of the address' },
          town: { required: true, message: 'Enter a town or city' },
          postcode: {
            required: true,
            pattern: '[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}',
            message: { required: 'Enter a postcode', pattern: 'Enter a full UK postcode, such as SW1A 2AA' },
          },
        },
      },
      html: `<form>
  <cf-fieldset legend="Delivery address">
    <cf-form-layout columns="12">
      <cf-text-input data-columns="12" name="line1" label="Address line 1" autocomplete="address-line1"></cf-text-input>
      <cf-text-input data-columns="12" name="line2" label="Address line 2" optional autocomplete="address-line2"></cf-text-input>
      <cf-text-input data-columns="6" name="town" label="Town or city" autocomplete="address-level2"></cf-text-input>
      <cf-text-input data-columns="6" name="county" label="County" optional autocomplete="address-level1"></cf-text-input>
      <cf-text-input data-columns="4" name="postcode" label="Postcode" autocomplete="postal-code"></cf-text-input>
    </cf-form-layout>
  </cf-fieldset>
  <div><cf-button type="submit">Save the address</cf-button></div>
</form>`,
    },
    {
      name: 'United States, with what the form found wrong',
      tag: 'cf-form',
      settings: { errors: { street2: 'Enter a street address', zip2: 'Enter a ZIP code with 5 digits, such as 10001' } },
      html: `<form>
  <cf-fieldset legend="Billing address">
    <cf-form-layout columns="12">
      <cf-text-input data-columns="12" name="street2" label="Street address" autocomplete="address-line1"></cf-text-input>
      <cf-text-input data-columns="5" name="city2" label="City" value="Springfield" autocomplete="address-level2"></cf-text-input>
      <cf-text-input data-columns="4" name="state2" label="State" value="Colorado" autocomplete="address-level1"></cf-text-input>
      <cf-text-input data-columns="3" name="zip2" label="ZIP code" value="8010" inputmode="numeric" autocomplete="postal-code"></cf-text-input>
    </cf-form-layout>
  </cf-fieldset>
  <div><cf-button type="submit">Save the address</cf-button></div>
</form>`,
    },
  ],
};
