import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A field that depends on an answer',
    tag: 'cf-form',
    settings: {
      rules: {
        name: { required: true },
        email: { show: { contact: 'email' }, required: true, format: 'email' },
        phone: { show: { contact: 'phone' }, required: true, minLength: 7 },
      },
    },
    html: `<form>
  <cf-text-input name="name" label="Your name"></cf-text-input>
  <cf-radio-group name="contact" label="How should we reach you?" value="email" data-inner="contact"></cf-radio-group>
  <cf-text-input name="email" label="Email address"></cf-text-input>
  <cf-text-input name="phone" label="Phone number"></cf-text-input>
  <div><cf-button type="submit">Send the request</cf-button></div>
</form>`,
    inner: {
      contact: {
        options: [
          { value: 'email', label: 'By email' },
          { value: 'phone', label: 'By phone' },
        ],
      },
    },
  },
  {
    name: 'Two dates and a group of fields',
    tag: 'cf-form',
    settings: {
      rules: {
        start: { required: true },
        end: { required: true, after: { field: 'start' } },
        invoice: { show: { business: true } },
        company: { required: true },
      },
      errors: { end: 'Last day: the room is taken from November 4, 2026. Choose an earlier day.' },
    },
    html: `<form>
  <cf-form-layout>
    <cf-date-picker name="start" label="First day" value="2026-11-02" today="2026-10-30"></cf-date-picker>
    <cf-date-picker name="end" label="Last day" value="2026-11-06" today="2026-10-30"></cf-date-picker>
  </cf-form-layout>
  <cf-checkbox name="business" label="This is a business trip" checked></cf-checkbox>
  <div data-field="invoice">
    <cf-text-input name="company" label="Company on the invoice"></cf-text-input>
  </div>
  <div><cf-button type="submit">Book the room</cf-button></div>
</form>`,
  },
  {
    name: 'Native fields, with problems that the server found',
    tag: 'cf-form',
    settings: {
      summaryHeading: 'Your account was not created',
      rules: { user: { required: true, minLength: 3 }, seats: { required: true, min: 1, max: 50 } },
      errors: { user: 'User name: this name is taken. Choose another one.' },
    },
    html: `<form>
  <cf-form-field label="User name"><input class="cf-text-input" name="user" value="sam" /></cf-form-field>
  <cf-form-field label="Seats"><input class="cf-text-input" name="seats" value="5" inputmode="numeric" /></cf-form-field>
  <div><cf-button type="submit">Create the account</cf-button></div>
</form>`,
  },
];
