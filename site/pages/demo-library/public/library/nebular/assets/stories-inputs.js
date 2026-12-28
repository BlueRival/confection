import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>ne,Sample2:()=>i,Sample3:()=>a,__namedExportsOrder:()=>re,default:()=>te}),te,ne,i,a,re;function ie(){return(ie=e((()=>{n(),te={render:r,title:`Components/Inputs/Address entry`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},columns:{control:`number`,name:`columns`,description:`The number of columns, from 1 to 12, as a form layout has them. With 1 every field has its own line.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`12`}}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the item off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},errors:{control:`object`,name:`errors`,description:`The problems to show, as messages by field name.`,table:{category:`Settings`,type:{summary:`AddressErrors`,detail:`export type AddressErrors = Partial<Record<'street' | 'unit' | 'city' | 'state' | 'zip', string>>;`},defaultValue:{summary:`{}`}}},fieldColumns:{control:`object`,name:`fieldColumns`,description:"How many of the columns each field takes, by field name. A field that is left out keeps its usual number: 12 for `street` and `unit`, 5 for `city`, 4 for `state`, 3 for `zip`.",table:{category:`Settings`,type:{summary:`AddressColumns`,detail:`export type AddressColumns = Partial<Record<'street' | 'unit' | 'city' | 'state' | 'zip', number>>;`},defaultValue:{summary:`{}`}}},legend:{control:`text`,name:`legend`,description:'The text of the legend of the group. Without it, the text `mailingAddress` of the language of the page: "Mailing address" in English.',table:{category:`Settings`,type:{summary:`string`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optionalAddress:{control:`boolean`,name:`optionalAddress`,description:`Lets the address stay empty. An address the user has not started has no errors.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},values:{control:`object`,name:`values`,description:`The values of the address fields: street, unit, city, state, and zip.`,table:{category:`Settings`,type:{summary:`AddressValues`,detail:`export type AddressValues = Partial<Record<'street' | 'unit' | 'city' | 'state' | 'zip', string>>;`},defaultValue:{summary:`{}`}}},"cf-address-entry event cf-address-invalid":{name:`cf-address-invalid`,description:"When the form is submitted and the address has problems. The submit is stopped. Detail: `{ errors }`, the messages by field name.",control:!1,table:{category:`Events`,type:{summary:`{ errors: Partial<Record<"street" | "unit" | "city" | "state" | "zip", string>>; }`}}},"cf-address-entry method validate":{name:`validate`,description:`Checks the five fields and shows the problems. Resolves to true when the address is fine.`,control:!1,table:{category:`Methods`,type:{summary:`validate() => Promise<boolean>`}}}},parameters:{docs:{description:{component:"The fields that collect one United States postal address: street, unit, city, state, and ZIP code, in a group named by the legend. The element checks the fields when its form is submitted. When a field has a problem, it stops the submit event, shows an error summary and a message at each field, and moves focus to the summary. The `submit` event of the form reaches the page only for a valid address. The user's text is not changed, and a form submits the five values, trimmed, under the field names (`street`, `unit`, `city`, `state`, `zip`), each with the `name` attribute and a hyphen in front when `name` is set.\n\n`<cf-address-entry>`"}},confection:{guidance:`## When to use

- A form needs a mailing, billing, or physical address in the United States, such as a shopper mailing address or the site address of an account.
- A form needs a home address to decide which service applies.

## When not to use

- A form that collects an address outside the United States: this version does not cover international addresses.
- A form that only needs a city, or ZIP code: ask for that one field.
- A form that must find the closest store: use a search field and a list of results.
- A lookup that completes an address as the user types: the first release has no address lookup.

## Content rules

1. Labels are "Street address", "Apartment, suite, or unit", "City", "State", and "ZIP code". The element fixes them. The legend is the one text a page sets, with the \`legend\` attribute.
2. The optional field is marked with "(optional)" in its label. Required fields carry no marker.
3. Error messages: "Enter a street address", "Enter a city", "Enter a ZIP code", "Enter a ZIP code with 5 digits, such as 80203".
4. Hints are not used on the fields. The legend names the kind of address.
5. A read-only address shows the street and unit on the first line and the city, state, and ZIP code on the second line, as the Postal Service prints them: "100 Example Street, Suite 400" then "New York, NY 10001".

6. City, state, and ZIP code share a line where there is room. \`columns\` and \`field-columns\` change that, as in [\`form-layout\`](?path=/docs/components-layout-primitives-form-layout--docs); with \`columns="1"\` every field has its own line.

## Accessibility

- 1.3.1 Info and relationships: the fields are in a \`fieldset\` with a \`legend\`. The element draws no heading, so the page picks the heading above it.
- 1.3.5 Identify input purpose: each field has the \`autocomplete\` token for its purpose.
- 3.3.2 Labels or instructions: each field has a visible label above it.
- 3.3.7 Redundant entry: a form that already holds the address offers it again by selecting it, and does not ask the user to type it again.
- 2.5.8 Target size: the controls are at least 44 px high on \`narrow\`.
- ARIA pattern: None.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the fields.
- [\`form-layout\`](?path=/docs/components-layout-primitives-form-layout--docs): columns for the fields of any other form.
- [\`check-your-answers\`](?path=/docs/components-page-check-your-answers--docs): shows the address as one value.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): the read-only form.`,components:{"cf-address-entry":{attributes:{columns:`columns`,disabled:`disabled`,legend:`legend`,name:`name`,optionalAddress:`optional-address`},defaults:{columns:12,disabled:!1,errors:{},fieldColumns:{},name:``,optionalAddress:!1,values:{}}}},events:[`cf-address-invalid`]}}},ne={name:`Empty mailing address`,args:{columns:12,disabled:!1,errors:{},fieldColumns:{},name:``,optionalAddress:!1,values:{},innerHTML:``},parameters:{confection:{tag:`cf-address-entry`}}},i={name:`Filled in, with a custom legend`,args:{columns:12,disabled:!1,errors:{},fieldColumns:{},name:`billing`,optionalAddress:!1,values:{street:`120 Main Street`,unit:`Suite 400`,city:`Springfield`,state:`CO`,zip:`80104`},legend:`Billing address`,innerHTML:``},parameters:{confection:{tag:`cf-address-entry`}}},a={name:`With problems in two fields`,args:{columns:12,disabled:!1,errors:{street:`Enter a street address`,zip:`Enter a ZIP code with 5 digits, such as 80104`},fieldColumns:{},name:``,optionalAddress:!1,values:{street:``,city:`Springfield`,zip:`8010`},innerHTML:``},parameters:{confection:{tag:`cf-address-entry`}}},re=[`Sample1`,`Sample2`,`Sample3`],ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
  "name": "Empty mailing address",
  "args": {
    "columns": 12,
    "disabled": false,
    "errors": {},
    "fieldColumns": {},
    "name": "",
    "optionalAddress": false,
    "values": {},
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-address-entry"
    }
  }
}`,...ne.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Filled in, with a custom legend",
  "args": {
    "columns": 12,
    "disabled": false,
    "errors": {},
    "fieldColumns": {},
    "name": "billing",
    "optionalAddress": false,
    "values": {
      "street": "120 Main Street",
      "unit": "Suite 400",
      "city": "Springfield",
      "state": "CO",
      "zip": "80104"
    },
    "legend": "Billing address",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-address-entry"
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "With problems in two fields",
  "args": {
    "columns": 12,
    "disabled": false,
    "errors": {
      "street": "Enter a street address",
      "zip": "Enter a ZIP code with 5 digits, such as 80104"
    },
    "fieldColumns": {},
    "name": "",
    "optionalAddress": false,
    "values": {
      "street": "",
      "city": "Springfield",
      "zip": "8010"
    },
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-address-entry"
    }
  }
}`,...a.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>se,default:()=>oe}),oe,o,s,c,se;function ce(){return(ce=e((()=>{n(),oe={render:r,title:`Components/Inputs/Calendar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},end:{control:`text`,name:`end`,description:`The last date of the range in range mode, as an ISO date. It is empty after the first click of a range.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},max:{control:`text`,name:`max`,description:`The latest date that can be chosen, as an ISO date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date that can be chosen, as an ISO date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},months:{control:`number`,name:`months`,description:`How many months show side by side, from 1 to 3.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},plain:{control:`boolean`,name:`plain`,description:`Draws the calendar without its own border and padding, for use inside a popup.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},range:{control:`boolean`,name:`range`,description:`Chooses a range of dates in place of one date.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The first date of the range in range mode, as an ISO date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The chosen date in single mode, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},view:{control:`text`,name:`view`,description:`The first month shown, as year-month. The default is the month of the chosen date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-calendar event cf-select":{name:`cf-select`,description:"When the user chooses a date. `detail.value` in single mode. `detail.start` and `detail.end` in range mode, where `end` is empty after the first click of a range.",control:!1,table:{category:`Events`,type:{summary:`CalendarSelectDetail`}}},"cf-calendar method focusDate":{name:`focusDate`,description:`Moves keyboard focus into the grid, onto the date in the Tab order.`,control:!1,table:{category:`Methods`,type:{summary:`focusDate() => Promise<void>`}}},"cf-calendar method reveal":{name:`reveal`,description:`Shows the month of a date and makes it the date in the Tab order, without moving focus.`,control:!1,table:{category:`Methods`,type:{summary:`reveal(date?: string) => Promise<void>`}}}},parameters:{docs:{description:{component:'A month grid for choosing one date or a range of dates. Follows the Date Picker Dialog pattern of the WAI-ARIA Authoring Practices: the grid is a `role="grid"` with one tab stop, and the arrow keys move by day. `value` holds the chosen date in single mode. `start` and `end` hold the range when `range` is set. Dates are ISO strings such as `2026-10-30`. The title of a month opens a choice of months and years, so a date many years away is a few clicks. `isDateDisabled` is a function that takes an ISO date and returns true when the date cannot be chosen.\n\n`<cf-calendar>`'}},confection:{guidance:`## When to use

- Choose a date near today, or a date where the day of the week matters: a maintenance window, a review date, a reporting period.
- Choose a range of dates, such as a reporting period, with the range highlighted.
- Show the available and unavailable dates of a booking or scheduling task.
- Sit inside [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs), [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs), and [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs), which add a text field around it.

## When not to use

- The page needs a field that submits a date: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs). The calendar alone submits nothing.
- The page shows events by day, such as a schedule: a calendar chooses dates and does not lay out events.

## Content rules

1. The title is the full month name and the 4-digit year: "October 2026".
2. Each day has an accessible name with the weekday and the full date: "Friday, October 30, 2026". Today adds ", today".
3. The buttons read "Previous month" and "Next month". The title is a button too: it opens the months and the years, so a date 30 years back takes four clicks.
4. A page that limits dates says why in text near the calendar: "Reviews start on business days."
5. Dates are written as ISO dates in code, and as full dates in text.

## Accessibility

- 1.3.1 Info and relationships: the grid is a table with column headings, and each month's grid is named by its title.
- 1.4.1 Use of color: selected, today, in range, and unavailable each differ by shape or weight. A selected day is filled, today has a ring and a number in the brand color, a range is a band with round ends, an unavailable day has a line through it.
- 1.4.11 Non-text contrast: the ring, the fill, and the focus ring meet 3:1 in both modes.
- 2.1.1 Keyboard: the grid has one Tab stop. The arrow keys move by a day or a week, Home and End to the first or last day of the week, Page Up and Page Down by a month, and with Shift by a year. Enter and Space choose the focused day.
- 2.4.3 Focus order: one Tab stop in the grid, with arrow keys inside it. The choice of a month and a year has one for the months and one for the years. After a month is chosen the focus goes on to its days, and Escape brings it back to the title.
- 2.5.8 Target size: each day is 40 by 40 px.
- 4.1.3 Status messages: the month title is a polite live region.
- ARIA pattern: Date Picker Dialog, grid part, of the WAI-ARIA Authoring Practices.

## Related items

- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs): a text field with a calendar button.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): 2 date fields and a 2-month calendar.
- [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs): reporting periods with presets.
- [\`date-input\`](?path=/docs/components-inputs-date-input--docs): 3 fields for a date the user knows.`,components:{"cf-calendar":{attributes:{end:`end`,max:`max`,min:`min`,months:`months`,plain:`plain`,range:`range`,start:`start`,timeZone:`time-zone`,today:`today`,value:`value`,view:`view`},defaults:{end:``,max:``,min:``,months:1,plain:!1,range:!1,start:``,timeZone:``,today:``,value:``,view:``}}},events:[`cf-select`]}}},o={name:`Single date`,args:{end:``,max:``,min:``,months:1,plain:!1,range:!1,start:``,timeZone:``,today:`2026-10-30`,value:`2026-11-12`,view:`2026-11-12`,innerHTML:``},parameters:{confection:{tag:`cf-calendar`}}},s={name:`Date range over two months`,args:{end:`2026-11-06`,max:``,min:``,months:2,plain:!1,range:!0,start:`2026-10-24`,timeZone:``,today:`2026-10-30`,value:``,view:`2026-10-24`,innerHTML:``},parameters:{confection:{tag:`cf-calendar`}}},c={name:`Earliest and latest date, no border`,args:{end:``,max:`2026-10-30`,min:`2026-07-01`,months:1,plain:!0,range:!1,start:``,timeZone:``,today:`2026-10-15`,value:`2026-10-20`,view:`2026-10-20`,innerHTML:``},parameters:{confection:{tag:`cf-calendar`}}},se=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Single date",
  "args": {
    "end": "",
    "max": "",
    "min": "",
    "months": 1,
    "plain": false,
    "range": false,
    "start": "",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "2026-11-12",
    "view": "2026-11-12",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-calendar"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Date range over two months",
  "args": {
    "end": "2026-11-06",
    "max": "",
    "min": "",
    "months": 2,
    "plain": false,
    "range": true,
    "start": "2026-10-24",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "view": "2026-10-24",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-calendar"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Earliest and latest date, no border",
  "args": {
    "end": "",
    "max": "2026-10-30",
    "min": "2026-07-01",
    "months": 1,
    "plain": true,
    "range": false,
    "start": "",
    "timeZone": "",
    "today": "2026-10-15",
    "value": "2026-10-20",
    "view": "2026-10-20",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-calendar"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var le=t({Sample1:()=>l,Sample2:()=>u,Sample3:()=>d,__namedExportsOrder:()=>de,default:()=>ue}),ue,l,u,d,de;function et(){return(et=e((()=>{n(),ue={render:r,title:`Components/Inputs/Character count`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},for:{control:`text`,name:`for`,description:`The id of the field to count.`,table:{category:`Settings`,type:{summary:`string`}}},limit:{control:`number`,name:`limit`,description:`The most characters allowed. It takes the place of the maxlength of the field.`,table:{category:`Settings`,type:{summary:`number`}}},"cf-character-count slot ":{name:`default`,description:"The field to count, when the count wraps it instead of naming it with `for`.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"The remaining characters under a field. It counts the field it names with `for`, or the field it wraps. The limit is the `limit` attribute, or else the `maxlength` of the field.\n\n`<cf-character-count>`"}},confection:{guidance:`## When to use

- A system downstream accepts only so many characters: a ticket title, a records field, or a summary that appears in a list.
- The limit is a real constraint. The count states a limit that exists, so do not use it to suggest a length.
- The limit is on a [\`text-input\`](?path=/docs/components-inputs-text-input--docs), a [\`textarea\`](?path=/docs/components-inputs-textarea--docs), or any other field with a text value.

## When not to use

- The field has no limit.
- The limit is in words or lines. This item counts characters only.
- The field is a [\`textarea\`](?path=/docs/components-inputs-textarea--docs) and the page needs only the count under the box. The [\`textarea\`](?path=/docs/components-inputs-textarea--docs) has a built-in count.

## Content rules

1. The text is "N characters remaining" or "N characters too many". For 1, it is "1 character remaining".
2. Say the limit in the field's hint when it is not obvious: "Up to 80 characters."
3. Do not count down from a limit the user does not need. The count shows from the first character.
4. When over the limit, the field error states the fix: "Shorten the title by 12 characters".

## Accessibility

- 1.3.1 Info and relationships: the field has its own label. The count is supporting text under it.
- 3.3.1 Error identification: the over state is a text message, "N characters too many", so it is not color alone.
- 4.1.3 Status messages: the hidden polite message announces the count after a pause and only near the limit, so the user does not hear a message on each key press.
- 1.4.3 Contrast: both count colors meet 4.5:1 against the surface in both modes.
- ARIA pattern: a live region (\`aria-live="polite"\`) in a hidden paragraph. No ARIA role is added.

## Related items

- [\`textarea\`](?path=/docs/components-inputs-textarea--docs): has a built-in count that follows the same rules.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the most common field that needs a count.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs): the component behind the hidden message.`,components:{"cf-character-count":{attributes:{for:`for`,limit:`limit`},defaults:{}}},events:[]}}},l={name:`Count for a field by id`,args:{for:`sample-description`,limit:60,innerHTML:``},parameters:{confection:{tag:`cf-character-count`}}},u={name:`Wrapping a text field`,args:{limit:40,innerHTML:`<cf-text-input
  label="Short description"
  value="Portal for individual returns"
  hint="Appears in the project list."
></cf-text-input>`},parameters:{confection:{tag:`cf-character-count`}}},d={name:`Over the limit`,args:{limit:30,innerHTML:`<cf-text-input
  label="Short description"
  value="Portal for individual and business returns"
></cf-text-input>`},parameters:{confection:{tag:`cf-character-count`}}},de=[`Sample1`,`Sample2`,`Sample3`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Count for a field by id",
  "args": {
    "for": "sample-description",
    "limit": 60,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-character-count"
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Wrapping a text field",
  "args": {
    "limit": 40,
    "innerHTML": "<cf-text-input\\n  label=\\"Short description\\"\\n  value=\\"Portal for individual returns\\"\\n  hint=\\"Appears in the project list.\\"\\n></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-character-count"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "Over the limit",
  "args": {
    "limit": 30,
    "innerHTML": "<cf-text-input\\n  label=\\"Short description\\"\\n  value=\\"Portal for individual and business returns\\"\\n></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-character-count"
    }
  }
}`,...d.parameters?.docs?.source}}}})))()}var tt=t({Sample1:()=>f,Sample2:()=>p,Sample3:()=>m,__namedExportsOrder:()=>rt,default:()=>nt}),nt,f,p,m,rt;function it(){return(it=e((()=>{n(),nt={render:r,title:`Components/Inputs/Checkbox group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},inline:{control:`boolean`,name:`inline`,description:`Lays the options out in one row. It applies to short lists without select all.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The checkboxes, each with a value, a label, and optionally a hint and a disabled flag.`,table:{category:`Settings`,type:{summary:`CheckboxGroupOption[]`,detail:`export interface CheckboxGroupOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},selectAll:{control:`boolean`,name:`selectAll`,description:`Adds a checkbox that checks every enabled option, and unchecks them all when they are all checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},selectAllLabel:{control:`text`,name:`selectAllLabel`,description:'The label of the checkbox that selects all. Without it, the text `selectAll` of the language of the page: "Select all" in English.',table:{category:`Settings`,type:{summary:`string`}}},value:{control:`object`,name:`value`,description:`The chosen values. The attribute is a comma-separated list.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}}},parameters:{docs:{description:{component:"A group of options of which any number are chosen. The group is a fieldset with a legend, each option is a native checkbox, and the group submits every chosen value under its one `name`.\n\n`<cf-checkbox-group>`"}},confection:{guidance:`## When to use

- Ask a question with several valid answers at once: which environments a project needs, which accounts can see a report, which alerts to send.
- Ask for confirmation of several separate statements, where each statement needs its own answer.

## When not to use

- Exactly one answer is valid: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), or [\`select\`](?path=/docs/components-inputs-select--docs) for 7 or more options.
- A single option turns on or off right away, such as a setting: use [\`switch\`](?path=/docs/components-inputs-switch--docs).
- One statement needs one yes or no, such as "I accept the terms": use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs).
- The list is longer than about 10 options or the user must search it: use [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs).

## Content rules

1. The legend asks the question in sentence case with no colon: "Which environments do you need?"
2. Each label names one option in a few words. Do not start labels with a verb unless the option is an action.
3. Order options in the order users expect: lifecycle order, size order, or alphabetical. Do not order by popularity.
4. A hint under the legend says how many answers are valid: "Select all that apply."
5. The select all label is "Select all". Do not change it to "Everything" or "All of the above".
6. The error states the fix: "Select at least one environment".
7. Do not use the group to choose between options that exclude each other.

## Accessibility

- 1.3.1 Info and relationships: the options sit in a \`fieldset\` with a \`legend\`, so a screen reader announces the question with each option. The hint and error are joined by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the fix, starts with "Error:" for screen readers, and shows an icon and a bar, so the state is not color alone.
- 3.3.2 Labels or instructions: every group has a visible legend, except where the context names it.
- 2.5.8 Target size: the row of each option is at least 24 px tall and the whole row is the click target.
- 1.4.11 Non-text contrast: the box border meets 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- ARIA pattern: native \`fieldset\`, \`legend\`, and \`input type="checkbox"\`. No ARIA role is added. The select all option uses the native mixed state of a checkbox.

## Related items

- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the single option that the group repeats.
- [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs): the grouping element under the group.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the hint and error structure.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`switch\`](?path=/docs/components-inputs-switch--docs), [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs): other ways to choose.`,components:{"cf-checkbox-group":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,inline:`inline`,label:`label`,name:`name`,optional:`optional`,required:`required`,selectAll:`select-all`,selectAllLabel:`select-all-label`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!1,label:``,name:``,optional:!1,options:[],required:!1,selectAll:!1,value:[]}}},events:[]}}},f={name:`Options with one chosen`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Select all that apply.`,inline:!1,label:`Which environments do you need?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!0,selectAll:!1,value:[`dev`],innerHTML:``},parameters:{confection:{tag:`cf-checkbox-group`}}},p={name:`Inline, with an error`,args:{disabled:!1,error:`Select at least one environment`,hideLabel:!1,hint:``,inline:!0,label:`Which environments do you need?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!0,selectAll:!1,value:[],innerHTML:``},parameters:{confection:{tag:`cf-checkbox-group`}}},m={name:`With select all and hints`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!1,label:`Which alerts should we send you?`,name:``,optional:!1,options:[{value:`budget`,label:`Budget alerts`,hint:`An email at 50, 90, and 100 percent of the monthly budget.`},{value:`findings`,label:`Security findings`,hint:`An email for each high or critical finding.`},{value:`changes`,label:`Access changes`,hint:`An email when someone is added to or removed from the project.`},{value:`invoices`,label:`Invoices`,disabled:!0}],required:!1,selectAll:!0,value:[`budget`],innerHTML:``},parameters:{confection:{tag:`cf-checkbox-group`}}},rt=[`Sample1`,`Sample2`,`Sample3`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Options with one chosen",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Select all that apply.",
    "inline": false,
    "label": "Which environments do you need?",
    "name": "",
    "optional": false,
    "options": [
      {
        "value": "dev",
        "label": "Development"
      },
      {
        "value": "test",
        "label": "Test"
      },
      {
        "value": "prod",
        "label": "Production"
      }
    ],
    "required": true,
    "selectAll": false,
    "value": [
      "dev"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-checkbox-group"
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Inline, with an error",
  "args": {
    "disabled": false,
    "error": "Select at least one environment",
    "hideLabel": false,
    "hint": "",
    "inline": true,
    "label": "Which environments do you need?",
    "name": "",
    "optional": false,
    "options": [
      {
        "value": "dev",
        "label": "Development"
      },
      {
        "value": "test",
        "label": "Test"
      },
      {
        "value": "prod",
        "label": "Production"
      }
    ],
    "required": true,
    "selectAll": false,
    "value": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-checkbox-group"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "With select all and hints",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "inline": false,
    "label": "Which alerts should we send you?",
    "name": "",
    "optional": false,
    "options": [
      {
        "value": "budget",
        "label": "Budget alerts",
        "hint": "An email at 50, 90, and 100 percent of the monthly budget."
      },
      {
        "value": "findings",
        "label": "Security findings",
        "hint": "An email for each high or critical finding."
      },
      {
        "value": "changes",
        "label": "Access changes",
        "hint": "An email when someone is added to or removed from the project."
      },
      {
        "value": "invoices",
        "label": "Invoices",
        "disabled": true
      }
    ],
    "required": false,
    "selectAll": true,
    "value": [
      "budget"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-checkbox-group"
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}var at=t({Sample1:()=>h,Sample2:()=>g,Sample3:()=>_,__namedExportsOrder:()=>st,default:()=>ot}),ot,h,g,_,st;function ct(){return(ct=e((()=>{n(),ot={render:r,title:`Components/Inputs/Checkbox`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},checked:{control:`boolean`,name:`checked`,description:`Whether the box is checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},indeterminate:{control:`boolean`,name:`indeterminate`,description:`Shows the mixed state, for a box that stands for a group that is partly checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The value sent with the form while the box is checked.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"on"`}}}},parameters:{docs:{description:{component:`One option that is turned on or off, with its label to the right and an optional hint under the label. It submits its value when it is checked.

\`<cf-checkbox>\``}},confection:{guidance:`## When to use

- The user agrees to a statement or turns on one option, and the choice is saved when the form is submitted.
- The user chooses any number of options from a short list, such as the alerts to receive.
- A parent option controls a set of child options and shows when only some are on (the mixed state).

## When not to use

- Exactly one option must be chosen from a list: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The setting takes effect at once with no submit: use [\`switch\`](?path=/docs/components-inputs-switch--docs).
- The list has more than about 7 options: use a [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs).

## Content rules

1. The label states the option so that checking it means yes: "Send me budget alerts".
2. Start every label in a group with the same kind of word, and keep them short.
3. A label for agreeing states the commitment: "I confirm the data classification is correct".
4. The hint says what happens when the box is on, not how to use the box.
5. The legend of a group asks a question or names the choice: "Which alerts do you want?".
6. The error states the problem and the fix: "Confirm the data classification to continue".
7. Mark the options that are optional with "(optional)". Do not mark required options with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the checkbox. The hint and error are joined by \`aria-describedby\`. A group is a \`fieldset\` with a \`legend\`.
- 1.4.1 Use of color: the check and the minus show the state in addition to color.
- 1.4.11 Non-text contrast: the box border meets 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the whole row is the target, at least 24 by 24 px.
- 3.3.1 Error identification: the error states the problem, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- ARIA pattern: native \`input type="checkbox"\`. The mixed state uses the native \`indeterminate\` property, which assistive technology reports as "mixed".

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the structure of a label, hint, and error. A checkbox draws its own label to the right.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the error message.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs): exactly one choice. [\`switch\`](?path=/docs/components-inputs-switch--docs): a setting that applies at once.`,components:{"cf-checkbox":{attributes:{checked:`checked`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,indeterminate:`indeterminate`,label:`label`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:``,indeterminate:!1,label:``,name:``,optional:!1,required:!1,value:`on`}}},events:[]}}},h={name:`Unchecked, with a hint`,args:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:`An email at 50, 90, and 100 percent of the monthly budget.`,indeterminate:!1,label:`Send me budget alerts`,name:``,optional:!1,required:!1,value:`budget-alerts`,innerHTML:``},parameters:{confection:{tag:`cf-checkbox`}}},g={name:`Checked and mixed`,args:{checked:!0,disabled:!1,error:``,hideLabel:!1,hint:``,indeterminate:!0,label:`All alerts`,name:``,optional:!0,required:!1,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-checkbox`}}},_={name:`Required, with an error`,args:{checked:!1,disabled:!1,error:`Confirm the data classification to continue`,hideLabel:!1,hint:``,indeterminate:!1,label:`I confirm the data classification is correct`,name:``,optional:!1,required:!0,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-checkbox`}}},st=[`Sample1`,`Sample2`,`Sample3`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Unchecked, with a hint",
  "args": {
    "checked": false,
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "An email at 50, 90, and 100 percent of the monthly budget.",
    "indeterminate": false,
    "label": "Send me budget alerts",
    "name": "",
    "optional": false,
    "required": false,
    "value": "budget-alerts",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-checkbox"
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Checked and mixed",
  "args": {
    "checked": true,
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "indeterminate": true,
    "label": "All alerts",
    "name": "",
    "optional": true,
    "required": false,
    "value": "on",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-checkbox"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Required, with an error",
  "args": {
    "checked": false,
    "disabled": false,
    "error": "Confirm the data classification to continue",
    "hideLabel": false,
    "hint": "",
    "indeterminate": false,
    "label": "I confirm the data classification is correct",
    "name": "",
    "optional": false,
    "required": true,
    "value": "on",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-checkbox"
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}var lt=t({Sample1:()=>v,Sample2:()=>y,Sample3:()=>b,__namedExportsOrder:()=>dt,default:()=>ut}),ut,v,y,b,dt;function en(){return(en=e((()=>{n(),ut={render:r,title:`Components/Inputs/Clock face`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the clock. Without it, the text `time` of the language of the page: "Time" in English.',table:{category:`Settings`,type:{summary:`string`}}},max:{control:`text`,name:`max`,description:`The latest time that can be chosen, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"23:59"`}}},min:{control:`text`,name:`min`,description:`The earliest time that can be chosen, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"00:00"`}}},plain:{control:`boolean`,name:`plain`,description:`Draws the clock without its own border and padding, for use inside a popup.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},step:{control:`select`,options:[`10`,`15`,`30`,`5`],name:`step`,description:`The minutes between two numbers of the minute dial: 5, 10, 15, or 30.`,table:{category:`Settings`,type:{summary:`MinuteStep`,detail:`export type MinuteStep = 5 | 10 | 15 | 30;`},defaultValue:{summary:`5`}}},value:{control:`text`,name:`value`,description:`The chosen time, as hh:mm in 24 hours. Empty when no time is chosen.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-clock-face event cf-select":{name:`cf-select`,description:"When the user chooses a time. `detail.value` is the time as hh:mm in 24 hours.",control:!1,table:{category:`Events`,type:{summary:`ClockFaceSelectDetail`}}}},parameters:{docs:{description:{component:'A clock for choosing a time of day. The person chooses the hour on the dial, then the minute. The numbers are a `role="listbox"` with one tab stop, and the arrow keys move around the dial. `value` holds the time as hh:mm in 24 hours, such as `14:30`. It stays empty until both the hour and the minute are chosen.\n\n`<cf-clock-face>`'}},confection:{guidance:`## When to use

- Choose a time by touch, where large numbers are easier than typing: a kiosk, a tablet, a phone.
- Choose a time that is a round number of minutes, such as the start of an appointment or a reminder.
- Show which hours can be chosen, with the others crossed out.

## When not to use

- The page needs a field that submits a time: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs). The clock alone submits nothing.
- The user types the time, or needs an exact minute such as 9:37: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs). The dial shows every fifth minute.
- The user needs a start and an end time: use [\`time-range-picker\`](?path=/docs/components-inputs-time-range-picker--docs).
- The user chooses a few open times of one day: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), with one choice for each time.

## Content rules

1. Name the clock for the time it sets: "Start time", "Reminder".
2. Times read the way the language of the page writes them: "2:30 p.m." in American English, "14:30" in Spanish. A language that counts 24 hours has no a.m. or p.m. choice; its dial shows 0 to 11 on the outer ring and 12 to 23 on the inner ring. In code times are always hh:mm in 24 hours: "14:30".
3. A page that limits the times says why in text near the clock: "Visits are from 8:30 a.m. to 5:00 p.m."
4. Show the time zone in text near the clock when people in other time zones use the page.

## Accessibility

- 1.3.1 Info and relationships: the clock is a group named by its label and the chosen time. Each dial is a list named "Hours" or "Minutes".
- 1.4.1 Use of color: the chosen number is filled and the hand points at it. A number that cannot be chosen has a line through it.
- 1.4.11 Non-text contrast: the fill, the hand, and the focus ring meet 3:1 in both modes.
- 2.1.1 Keyboard: the dial has one Tab stop. The arrow keys move around the dial, Home and End go to the first and last number, and Enter and Space choose. After an hour is chosen, focus moves to the minutes.
- 2.5.7 Dragging movements: nothing needs a drag. Every number is a click or a tap.
- 2.5.8 Target size: each number is 40 by 40 px.
- 4.1.2 Name, role, value: each number is named with its whole time, such as "2:30 p.m."
- ARIA pattern: Listbox, of the WAI-ARIA Authoring Practices.

## Related items

- [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs): a text field with a list of times.
- [\`time-range-picker\`](?path=/docs/components-inputs-time-range-picker--docs): a start and an end time.
- [\`date-time-picker\`](?path=/docs/components-inputs-date-time-picker--docs): a date and a time in one answer.
- [\`calendar\`](?path=/docs/components-inputs-calendar--docs): the same kind of surface for dates.`,components:{"cf-clock-face":{attributes:{label:`label`,max:`max`,min:`min`,plain:`plain`,step:`step`,value:`value`},defaults:{max:`23:59`,min:`00:00`,plain:!1,step:5,value:``}}},events:[`cf-select`]}}},v={name:`With a time`,args:{max:`23:59`,min:`00:00`,plain:!1,step:5,value:`14:30`,label:`Start time`,innerHTML:``},parameters:{confection:{tag:`cf-clock-face`}}},y={name:`Empty, with an earliest and a latest time`,args:{max:`17:00`,min:`08:30`,plain:!1,step:15,value:``,label:`Visit time`,innerHTML:``},parameters:{confection:{tag:`cf-clock-face`}}},b={name:`No border`,args:{max:`23:59`,min:`00:00`,plain:!0,step:5,value:`07:00`,label:`Reminder`,innerHTML:``},parameters:{confection:{tag:`cf-clock-face`}}},dt=[`Sample1`,`Sample2`,`Sample3`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "With a time",
  "args": {
    "max": "23:59",
    "min": "00:00",
    "plain": false,
    "step": 5,
    "value": "14:30",
    "label": "Start time",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-clock-face"
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Empty, with an earliest and a latest time",
  "args": {
    "max": "17:00",
    "min": "08:30",
    "plain": false,
    "step": 15,
    "value": "",
    "label": "Visit time",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-clock-face"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "No border",
  "args": {
    "max": "23:59",
    "min": "00:00",
    "plain": true,
    "step": 5,
    "value": "07:00",
    "label": "Reminder",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-clock-face"
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}var tn=t({Sample1:()=>x,Sample2:()=>S,Sample3:()=>C,__namedExportsOrder:()=>rn,default:()=>nn}),nn,x,S,C,rn;function an(){return(an=e((()=>{n(),nn={render:r,title:`Components/Inputs/Combobox`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},allowCustom:{control:`boolean`,name:`allowCustom`,description:`Whether the typed text may be the value when it names no option.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},clearable:{control:`boolean`,name:`clearable`,description:`Shows a button that clears the field while it holds a value or text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},customText:{control:`text`,name:`customText`,description:'With `allow-custom`, the choice that takes the typed text. `{text}` stands for the text. Without it, the text `useText` of the language of the page: "Use "{text}"" in English.',table:{category:`Settings`,type:{summary:`string`}}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`250`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:!1,name:`filter`,description:`A function that gets the typed text and returns the choices, in place of matching in the list.`,table:{category:`Settings`,type:{summary:`ComboFilter | null`,detail:`(query: string) => ComboResults | Promise<ComboResults>`}}},filterErrorText:{control:`text`,name:`filterErrorText`,description:'The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English.',table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loadingText:{control:`text`,name:`loadingText`,description:'The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English.',table:{category:`Settings`,type:{summary:`string`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`ComboEntry[]`,detail:`export type ComboEntry = ComboOption | ComboGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:`The name of the value column in the table of the data.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-combobox event cf-filter-error":{name:`cf-filter-error`,description:"When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.",control:!1,table:{category:`Events`,type:{summary:`{ text: string; error: Error; }`}}}},parameters:{docs:{description:{component:"An editable combobox with a list of suggestions. The user types, the list narrows to the matching options, and the user chooses one. The control submits the value of the chosen option. Follows the Editable Combobox With List Autocomplete pattern of the WAI-ARIA Authoring Practices. `options` is a list of `{ value, label, hint, group, disabled }`. `filter` is an optional function that takes the typed text and returns the options, or a Promise of them, for a list that lives on a server. While the Promise is pending the list shows a loading message. When the function throws or the Promise rejects, the popup shows `filter-error-text` and no list, the status region announces it, the element fires `cf-filter-error`, and the error is written to the console. The next key tries again. A value that is not in `options` shows `value-label` until the user chooses another. With `allow-custom` the user may also keep the typed text as the value. The list then ends with a choice that takes the text as it stands, and leaving the field takes it too. Text that names an option always chooses that option.\n\n`<cf-combobox>`"}},confection:{guidance:'## When to use\n\n- The answer is one of 7 or more options, and users know part of the name: an account, a project, a region.\n- The list is long, or lives on a server and loads as the user types.\n- Options have a name that users recognize better by typing than by scrolling.\n- Most answers are on a known list and a new one is also fine, such as a job title or a city: set `allow-custom`.\n\n## When not to use\n\n- The answer is one of fewer than 7 options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs). Up to about 15 options with no search: use [`select`](?path=/docs/components-inputs-select--docs).\n- The answer can be several options: use [`multiselect`](?path=/docs/components-inputs-multiselect--docs).\n- The answer is free text with no list to suggest from: use [`text-input`](?path=/docs/components-inputs-text-input--docs).\n- The answer is a time of day: use [`time-picker`](?path=/docs/components-inputs-time-picker--docs).\n- The field searches content and not an answer: use [`global-search`](?path=/docs/components-navigation-global-search--docs).\n\n## Content rules\n\n1. The label names the answer in sentence case with no colon: "Account", "Service project".\n2. The hint says what to type: "Start typing the name of the account."\n3. Option names are the full names, with the short name or owner in the hint line.\n4. The no-results message says what happened and what to do: "No projects match. Check the spelling or search by account."\n5. The loading message is "Loading results".\n6. The failure message says what happened and what to do: "Results could not be loaded. Try again."\n7. The error states the fix: "Choose an account from the list".\n8. With `allow-custom`, the hint says that a new answer is fine: "Choose a team or type a new one."\n9. Do not use placeholder text for instructions. It disappears when the user types.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`. Groups are `role="group"`.\n- 1.4.1 Use of color: the chosen option has a check. The active option has the focus ring.\n- 2.1.1 Keyboard: typing narrows the list. Arrow Down and Arrow Up open the list and move through the options. Enter chooses the active option. Escape closes the open list, and clears the field when the list is closed. The clear button does the same for a pointer or touch, and is named after the field: "Clear Team".\n- 2.4.7 Focus visible: the input keeps focus, and the active option shows the focus ring.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.\n- 4.1.2 Name, role, value: the input has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, and `aria-activedescendant`. The list has `role="listbox"` and each option `role="option"` with `aria-selected`.\n- 4.1.3 Status messages: the result count and the no-results message are announced politely.\n- ARIA pattern: Editable Combobox With List Autocomplete of the WAI-ARIA Authoring Practices.\n\n## Related items\n\n- [`multiselect`](?path=/docs/components-inputs-multiselect--docs): a combobox that chooses several options.\n- [`select`](?path=/docs/components-inputs-select--docs): the native list for a short set.\n- [`time-picker`](?path=/docs/components-inputs-time-picker--docs): a combobox for times of day.\n- [`form-field`](?path=/docs/components-inputs-form-field--docs), [`text-input`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.\n- [`no-results-state`](?path=/docs/components-feedback-no-results-state--docs): the larger message for an empty list of records.',components:{"cf-combobox":{attributes:{allowCustom:`allow-custom`,clearable:`clearable`,customText:`custom-text`,debounce:`debounce`,disabled:`disabled`,error:`error`,filterErrorText:`filter-error-text`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,loadingText:`loading-text`,name:`name`,noResultsText:`no-results-text`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,value:`value`,valueLabel:`value-label`},defaults:{allowCustom:!1,clearable:!1,debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,value:``,valueLabel:``}}},events:[`cf-filter-error`]}}},x={name:`With a value and a button that clears it`,args:{allowCustom:!1,clearable:!0,debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Start typing the name of the team.`,label:`Team`,name:``,open:!1,optional:!1,options:[{value:`records`,label:`Records team`},{value:`storefront`,label:`Storefront team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`research`,label:`Research team`}],placeholder:``,required:!0,value:`records`,valueLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-combobox`}}},S={name:`Open list, with a name that the user typed`,args:{allowCustom:!0,clearable:!0,debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Team`,name:``,open:!0,optional:!1,options:[{value:`records`,label:`Records team`},{value:`storefront`,label:`Storefront team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`research`,label:`Research team`}],placeholder:`Find or add a team`,required:!1,value:`Design team`,valueLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-combobox`}}},C={name:`Open, grouped, with an error`,args:{allowCustom:!1,clearable:!1,debounce:250,disabled:!1,error:`Choose a team from the list`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Team`,name:``,open:!0,optional:!1,options:[{group:`Customer facing`,options:[{value:`storefront`,label:`Storefront team`},{value:`support`,label:`Support team`}]},{group:`Internal`,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`research`,label:`Research team`}]}],placeholder:``,required:!1,value:``,valueLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-combobox`}}},rn=[`Sample1`,`Sample2`,`Sample3`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "With a value and a button that clears it",
  "args": {
    "allowCustom": false,
    "clearable": true,
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Start typing the name of the team.",
    "label": "Team",
    "name": "",
    "open": false,
    "optional": false,
    "options": [
      {
        "value": "records",
        "label": "Records team"
      },
      {
        "value": "storefront",
        "label": "Storefront team"
      },
      {
        "value": "billing",
        "label": "Billing team"
      },
      {
        "value": "support",
        "label": "Support team"
      },
      {
        "value": "research",
        "label": "Research team"
      }
    ],
    "placeholder": "",
    "required": true,
    "value": "records",
    "valueLabel": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combobox"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Open list, with a name that the user typed",
  "args": {
    "allowCustom": true,
    "clearable": true,
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Team",
    "name": "",
    "open": true,
    "optional": false,
    "options": [
      {
        "value": "records",
        "label": "Records team"
      },
      {
        "value": "storefront",
        "label": "Storefront team"
      },
      {
        "value": "billing",
        "label": "Billing team"
      },
      {
        "value": "support",
        "label": "Support team"
      },
      {
        "value": "research",
        "label": "Research team"
      }
    ],
    "placeholder": "Find or add a team",
    "required": false,
    "value": "Design team",
    "valueLabel": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combobox"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Open, grouped, with an error",
  "args": {
    "allowCustom": false,
    "clearable": false,
    "debounce": 250,
    "disabled": false,
    "error": "Choose a team from the list",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Team",
    "name": "",
    "open": true,
    "optional": false,
    "options": [
      {
        "group": "Customer facing",
        "options": [
          {
            "value": "storefront",
            "label": "Storefront team"
          },
          {
            "value": "support",
            "label": "Support team"
          }
        ]
      },
      {
        "group": "Internal",
        "options": [
          {
            "value": "records",
            "label": "Records team"
          },
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "research",
            "label": "Research team"
          }
        ]
      }
    ],
    "placeholder": "",
    "required": false,
    "value": "",
    "valueLabel": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combobox"
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}var on=t({Sample1:()=>w,Sample2:()=>T,Sample3:()=>E,__namedExportsOrder:()=>cn,default:()=>sn}),sn,w,T,E,cn;function ln(){return(ln=e((()=>{n(),sn={render:r,title:`Components/Inputs/Date input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in. The value bday fills the three fields from the birth date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest date accepted, as an ISO date such as 1984-04-27.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date accepted, as an ISO date such as 1984-04-27.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"Three fields for a date the user already knows, such as a birth date or a renewal date: month, day, and year. The fields sit in one fieldset with one legend. The control submits an ISO date, such as `1984-04-27`, or nothing while the date is incomplete.\n\n`<cf-date-input>`"}},confection:{guidance:'## When to use\n\n- Ask for a date the user knows without looking at a calendar: a date of birth, a renewal date, a hire date, a date on a document.\n- Ask for a date far from today, where moving through a calendar month by month is slow.\n- Ask for a date on a customer form, where typing is more reliable on every device than a calendar.\n\n## When not to use\n\n- The date is near today and the weekday matters, such as a maintenance window: use [`date-picker`](?path=/docs/components-inputs-date-picker--docs).\n- The user picks a start and an end date: use [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs), or [`period-picker`](?path=/docs/components-inputs-period-picker--docs) for a reporting period.\n- The user enters a time of day: use [`time-picker`](?path=/docs/components-inputs-time-picker--docs).\n- The user enters a month and year only, such as a card expiry: use 2 [`text-input`](?path=/docs/components-inputs-text-input--docs) fields.\n\n## Content rules\n\n1. The legend names the date in sentence case with no colon: "Date of birth", "Last day you worked".\n2. The hint gives an example in the order of the fields, with spaces: "For example, 4 27 1984".\n3. The labels are "Month", "Day", and "Year".\n4. The error states the problem and the fix: "The date must include a month", "Enter a real date, for example 4 27 1984", "Enter a year with 4 digits, for example 1984".\n5. Mark the dates that are optional with "(optional)". Do not mark required dates with an asterisk.\n6. Set `autocomplete="bday"` for a date of birth, so the browser fills the 3 fields.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the 3 fields are in a `fieldset` with a `legend`. Each field has its own `label`. The hint and error are joined to the group by `aria-describedby`.\n- 1.3.5 Identify input purpose: `autocomplete="bday"` maps to `bday-month`, `bday-day`, and `bday-year`.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"` on every field.\n- 3.3.2 Labels or instructions: the legend and the example are visible at all times.\n- 1.4.11 Non-text contrast: each field border meets 3:1 in both modes.\n- 2.4.7 Focus visible: the focus ring meets 3:1.\n- 2.5.8 Target size: each field is at least 40 px tall.\n- ARIA pattern: native `fieldset` and `input`. No ARIA role is added.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the legend, hint, and error structure.\n- [`text-input`](?path=/docs/components-inputs-text-input--docs): the field used 3 times.\n- [`date-picker`](?path=/docs/components-inputs-date-picker--docs): a date field with a calendar, for dates near today.\n- [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs), [`period-picker`](?path=/docs/components-inputs-period-picker--docs): a start and an end date.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.',components:{"cf-date-input":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{autocomplete:``,disabled:!1,error:``,hideLabel:!1,hint:``,label:``,max:``,min:``,name:``,optional:!1,required:!1,value:``}}},events:[]}}},w={name:`Date of birth`,args:{autocomplete:`bday`,disabled:!1,error:``,hideLabel:!1,hint:`For example, 04 07 1986.`,label:`Date of birth`,max:``,min:``,name:`birth`,optional:!1,required:!1,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-input`}}},T={name:`With a value and limits`,args:{autocomplete:``,disabled:!1,error:``,hideLabel:!1,hint:``,label:`Start date`,max:`2027-03-31`,min:`2026-10-01`,name:``,optional:!1,required:!0,value:`2026-11-12`,innerHTML:``},parameters:{confection:{tag:`cf-date-input`}}},E={name:`With an error`,args:{autocomplete:``,disabled:!1,error:`Enter a real date, such as 03 01 2027`,hideLabel:!1,hint:``,label:`Renewal date`,max:``,min:``,name:``,optional:!1,required:!1,value:`2026-02-30`,innerHTML:``},parameters:{confection:{tag:`cf-date-input`}}},cn=[`Sample1`,`Sample2`,`Sample3`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Date of birth",
  "args": {
    "autocomplete": "bday",
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "For example, 04 07 1986.",
    "label": "Date of birth",
    "max": "",
    "min": "",
    "name": "birth",
    "optional": false,
    "required": false,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-input"
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "With a value and limits",
  "args": {
    "autocomplete": "",
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Start date",
    "max": "2027-03-31",
    "min": "2026-10-01",
    "name": "",
    "optional": false,
    "required": true,
    "value": "2026-11-12",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-input"
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "With an error",
  "args": {
    "autocomplete": "",
    "disabled": false,
    "error": "Enter a real date, such as 03 01 2027",
    "hideLabel": false,
    "hint": "",
    "label": "Renewal date",
    "max": "",
    "min": "",
    "name": "",
    "optional": false,
    "required": false,
    "value": "2026-02-30",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-input"
    }
  }
}`,...E.parameters?.docs?.source}}}})))()}var un=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>er,default:()=>dn}),dn,D,O,k,er;function tr(){return(tr=e((()=>{n(),dn={render:r,title:`Components/Inputs/Date picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},example:{control:`text`,name:`example`,description:`An example of a valid date, shown as a hint. The default is July 1, 2026 in the format of the page's language: 07/01/2026 in English.`,table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Makes the field fill the width of its container.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-date-picker method close":{name:`close`,description:"Closes the calendar. With `restoreFocus`, focus returns to the button that opened it.",control:!1,table:{category:`Methods`,type:{summary:`close(options?: { restoreFocus?: boolean; }) => Promise<void>`}}},"cf-date-picker method getProblem":{name:`getProblem`,description:`What is wrong with the typed date, in words that state the fix. It is empty when nothing is wrong. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}},"cf-date-picker method show":{name:`show`,description:`Opens the calendar and moves focus into it, unless the field is disabled or the calendar is open.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{docs:{description:{component:"A text field for a date typed as MM/DD/YYYY, with a button that opens a calendar. Typing is always allowed and checked. The control submits an ISO date, such as `2026-10-30`. Follows the Date Picker Dialog pattern of the WAI-ARIA Authoring Practices. `isDateDisabled` is a function that takes an ISO date and returns true when the date cannot be chosen.\n\n`<cf-date-picker>`"}},confection:{guidance:`## When to use

- Ask for a date near today, where the weekday or the position in the month helps: a maintenance window, a review date, a due date.
- Ask for a date that some days cannot be chosen, such as weekends and company holidays.
- Ask for a date inside a range, such as a billing period that ends on a known date.

## When not to use

- The user knows the date and types it, such as a date of birth: use [\`date-input\`](?path=/docs/components-inputs-date-input--docs).
- The user picks a start and an end date: use [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs), or [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs) for a reporting period.
- The page only shows a month and no field submits it: use [\`calendar\`](?path=/docs/components-inputs-calendar--docs).
- The user enters a time of day: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs).

## Content rules

1. The label names the date in sentence case with no colon: "Maintenance window start date".
2. The control adds the format after the hint, so the hint does not repeat it.
3. The button reads "Choose date", and "Change date, October 30, 2026" when a date is set.
4. Errors state the problem and the fix: "Enter a real date in the format MM/DD/YYYY, for example 07/01/2026", "Enter a date on or after 10/30/2026", "November 26, 2026 is not available. Enter a different date."
5. Say why a date is not available in the hint: "Weekends and company holidays are not available."
6. Mark the dates that are optional with "(optional)".

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 3.3.2 Labels or instructions: the format is visible in the hint at all times.
- 2.1.1 Keyboard: typing alone completes the task. The calendar is an additional way to choose.
- 2.4.3 Focus order: the popup opens inside the control's order. Closing returns focus to the button.
- 2.5.8 Target size: the button and each day are at least 32 px, and the input is 40 px tall.
- 4.1.2 Name, role, value: the button names its action and states \`aria-expanded\`. The popup is a \`dialog\` named "Choose date".
- ARIA pattern: Date Picker Dialog of the WAI-ARIA Authoring Practices. The popup does not trap focus. Tab leaves the control and closes the popup.

## Related items

- [\`calendar\`](?path=/docs/components-inputs-calendar--docs): the month grid in the popup.
- [\`date-input\`](?path=/docs/components-inputs-date-input--docs): 3 fields for a date the user knows.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): a start and an end date.
- [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs): a time of day.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.`,components:{"cf-date-picker":{attributes:{disabled:`disabled`,error:`error`,example:`example`,floatingLabel:`floating-label`,fullWidth:`full-width`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,open:`open`,optional:`optional`,required:`required`,timeZone:`time-zone`,today:`today`,value:`value`},defaults:{disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:``,label:``,max:``,min:``,name:``,open:!1,optional:!1,required:!1,timeZone:``,today:``,value:``}}},events:[]}}},D={name:`Closed, with a value`,args:{disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:`Choose a business day.`,label:`Review date`,max:``,min:``,name:``,open:!1,optional:!1,required:!1,timeZone:``,today:`2026-10-30`,value:`2026-11-16`,innerHTML:``},parameters:{confection:{tag:`cf-date-picker`}}},O={name:`Open, full width`,args:{disabled:!1,error:``,floatingLabel:!1,fullWidth:!0,hideLabel:!1,hint:``,label:`Due date`,max:`2027-01-29`,min:`2026-10-30`,name:``,open:!0,optional:!1,required:!1,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-picker`}}},k={name:`Open, with an error`,args:{disabled:!1,error:`Choose a date on or after October 30, 2026`,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:``,label:`Start date`,max:``,min:`2026-10-30`,name:``,open:!0,optional:!1,required:!0,timeZone:``,today:`2026-10-30`,value:`2026-09-01`,innerHTML:``},parameters:{confection:{tag:`cf-date-picker`}}},er=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Closed, with a value",
  "args": {
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "fullWidth": false,
    "hideLabel": false,
    "hint": "Choose a business day.",
    "label": "Review date",
    "max": "",
    "min": "",
    "name": "",
    "open": false,
    "optional": false,
    "required": false,
    "timeZone": "",
    "today": "2026-10-30",
    "value": "2026-11-16",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-picker"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Open, full width",
  "args": {
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "fullWidth": true,
    "hideLabel": false,
    "hint": "",
    "label": "Due date",
    "max": "2027-01-29",
    "min": "2026-10-30",
    "name": "",
    "open": true,
    "optional": false,
    "required": false,
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-picker"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Open, with an error",
  "args": {
    "disabled": false,
    "error": "Choose a date on or after October 30, 2026",
    "floatingLabel": false,
    "fullWidth": false,
    "hideLabel": false,
    "hint": "",
    "label": "Start date",
    "max": "",
    "min": "2026-10-30",
    "name": "",
    "open": true,
    "optional": false,
    "required": true,
    "timeZone": "",
    "today": "2026-10-30",
    "value": "2026-09-01",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-picker"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var nr=t({Sample1:()=>A,Sample2:()=>j,Sample3:()=>M,__namedExportsOrder:()=>ir,default:()=>rr}),rr,A,j,M,ir;function ar(){return(ar=e((()=>{n(),rr={render:r,title:`Components/Inputs/Date range picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},end:{control:`text`,name:`end`,description:`The last date of the range, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},endLabel:{control:`text`,name:`endLabel`,description:'The label of the end date field. Without it, the text `endDate` of the language of the page: "End date" in English.',table:{category:`Settings`,type:{summary:`string`}}},endName:{control:`text`,name:`endName`,description:`The name the end date is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},example:{control:`text`,name:`example`,description:`An example of a valid date, shown as a hint. The default is July 1, 2026 in the format of the page's language: 07/01/2026 in English.`,table:{category:`Settings`,type:{summary:`string`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxDays:{control:`number`,name:`maxDays`,description:`The most days the range may span, both ends counted. 0 means no limit.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},maxMessage:{control:`text`,name:`maxMessage`,description:`The error shown when a typed date is after the latest date allowed.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The first date of the range, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},startLabel:{control:`text`,name:`startLabel`,description:'The label of the start date field. Without it, the text `startDate` of the language of the page: "Start date" in English.',table:{category:`Settings`,type:{summary:`string`}}},startName:{control:`text`,name:`startName`,description:`The name the start date is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:"Not used by the range picker, which keeps its dates in `start` and `end`.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-date-range-picker method close":{name:`close`,description:"Closes the calendar. With `restoreFocus`, focus returns to the button that opened it.",control:!1,table:{category:`Methods`,type:{summary:`close(options?: { restoreFocus?: boolean; }) => Promise<void>`}}},"cf-date-range-picker method getProblems":{name:`getProblems`,description:`The problem of the start field and of the end field as text, each empty when the field has none. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblems() => Promise<{ start: string; end: string; }>`}}},"cf-date-range-picker method show":{name:`show`,description:`Opens the calendar from the Start or the End field and moves focus into it.`,control:!1,table:{category:`Methods`,type:{summary:`show(which?: RangeEnd) => Promise<void>`}}},"cf-date-range-picker method validate":{name:`validate`,description:`Shows the problems now, and moves focus to the first field with one. Returns true when the range is acceptable.`,control:!1,table:{category:`Methods`,type:{summary:`validate(options?: { focus?: boolean; }) => Promise<boolean>`}}}},parameters:{docs:{description:{component:"Two date fields, Start and End, and one calendar that shows 2 months and highlights the range. Typing is always allowed and checked. The control submits 2 ISO dates under the names `<name>-start` and `<name>-end`, or under `start-name` and `end-name` when those are set. The end is never before the start.\n\n`<cf-date-range-picker>`"}},confection:{guidance:`## When to use

- Ask for a period that the user chooses freely: a billing period for an export, a date range for findings.
- Ask for a period where seeing the days between the dates helps, such as a leave or a project phase.
- Sit inside [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs) as its custom range.

## When not to use

- The user picks a reporting period for a page: use [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs), which adds presets.
- The user needs 1 date: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs), or [\`date-input\`](?path=/docs/components-inputs-date-input--docs) for a date the user knows.
- The period is always a whole month or the Example Company fiscal year: use a [\`select\`](?path=/docs/components-inputs-select--docs).
- The page only shows days and no field submits them: use [\`calendar\`](?path=/docs/components-inputs-calendar--docs).

## Content rules

1. The legend names the range in sentence case with no colon: "Billing period".
2. The labels are "Start date" and "End date", or "From" and "To" where [\`period-selection\`](?path=/docs/components-inputs-period-selection--docs) uses them.
3. The control adds the format after the hint: "Use the format MM/DD/YYYY, for example 07/01/2026."
4. Errors state the problem and the fix: "Enter a start date in the format MM/DD/YYYY, for example 07/01/2026", "The end date must be on or after the start date", "The range cannot be longer than 90 days. Choose a shorter range."
5. Say why a limit exists in the hint: "Billing data is complete through October 28, 2026."

## Accessibility

- 1.3.1 Info and relationships: the 2 fields are in a \`fieldset\` with a \`legend\`. Each field has a \`label\`. The hint is joined to both fields and the group by \`aria-describedby\`, and each message to its field.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\` on its field.
- 1.4.1 Use of color: the start and end are filled, the days between are a band, and the end being picked is an outline.
- 2.1.1 Keyboard: typing alone completes the task. The calendar is an additional way to choose.
- 2.4.3 Focus order: closing the popup returns focus to the button that opened it.
- 2.5.8 Target size: each day and button is at least 32 px.
- 4.1.3 Status messages: the status line in the popup is a polite live region.
- ARIA pattern: Date Picker Dialog of the WAI-ARIA Authoring Practices, with a range. The popup does not trap focus. Tab leaves the control and closes the popup.

## Related items

- [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs): reporting period presets with a custom range.
- [\`calendar\`](?path=/docs/components-inputs-calendar--docs): the month grid in the popup.
- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs): 1 date with a calendar.
- [\`date-input\`](?path=/docs/components-inputs-date-input--docs): 3 fields for a date the user knows.
- [\`period-selection\`](?path=/docs/components-inputs-period-selection--docs): the component for reporting periods.`,components:{"cf-date-range-picker":{attributes:{disabled:`disabled`,end:`end`,endLabel:`end-label`,endName:`end-name`,error:`error`,example:`example`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,maxDays:`max-days`,maxMessage:`max-message`,min:`min`,name:`name`,open:`open`,optional:`optional`,required:`required`,start:`start`,startLabel:`start-label`,startName:`start-name`,timeZone:`time-zone`,today:`today`,value:`value`},defaults:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:``,label:``,max:``,maxDays:0,maxMessage:``,min:``,name:``,open:!1,optional:!1,required:!1,start:``,startName:``,timeZone:``,today:``,value:``}}},events:[]}}},A={name:`Closed, with a range`,args:{disabled:!1,end:`2026-11-06`,endName:``,error:``,hideLabel:!1,hint:``,label:`Reporting period`,max:``,maxDays:0,maxMessage:``,min:``,name:``,open:!1,optional:!1,required:!1,start:`2026-10-24`,startName:``,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-range-picker`}}},j={name:`Open, empty`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:`Up to 14 days.`,label:`Booking dates`,max:``,maxDays:14,maxMessage:`Choose a range of 14 days or fewer`,min:`2026-10-30`,name:``,open:!0,optional:!1,required:!1,start:``,startName:``,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-range-picker`}}},M={name:`Custom labels, open`,args:{disabled:!1,end:`2026-11-20`,endName:`closes`,error:``,hideLabel:!1,hint:``,label:`Access window`,max:``,maxDays:0,maxMessage:``,min:``,name:``,open:!0,optional:!1,required:!1,start:`2026-11-02`,startName:`opens`,timeZone:``,today:`2026-10-30`,value:``,startLabel:`Opens`,endLabel:`Closes`,innerHTML:``},parameters:{confection:{tag:`cf-date-range-picker`}}},ir=[`Sample1`,`Sample2`,`Sample3`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Closed, with a range",
  "args": {
    "disabled": false,
    "end": "2026-11-06",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Reporting period",
    "max": "",
    "maxDays": 0,
    "maxMessage": "",
    "min": "",
    "name": "",
    "open": false,
    "optional": false,
    "required": false,
    "start": "2026-10-24",
    "startName": "",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-range-picker"
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Open, empty",
  "args": {
    "disabled": false,
    "end": "",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hint": "Up to 14 days.",
    "label": "Booking dates",
    "max": "",
    "maxDays": 14,
    "maxMessage": "Choose a range of 14 days or fewer",
    "min": "2026-10-30",
    "name": "",
    "open": true,
    "optional": false,
    "required": false,
    "start": "",
    "startName": "",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-range-picker"
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Custom labels, open",
  "args": {
    "disabled": false,
    "end": "2026-11-20",
    "endName": "closes",
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Access window",
    "max": "",
    "maxDays": 0,
    "maxMessage": "",
    "min": "",
    "name": "",
    "open": true,
    "optional": false,
    "required": false,
    "start": "2026-11-02",
    "startName": "opens",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "startLabel": "Opens",
    "endLabel": "Closes",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-range-picker"
    }
  }
}`,...M.parameters?.docs?.source}}}})))()}var or=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>cr,default:()=>sr}),sr,N,P,F,cr;function lr(){return(lr=e((()=>{n(),sr={render:r,title:`Components/Inputs/Date time picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},dateLabel:{control:`text`,name:`dateLabel`,description:'The label of the date field. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest date and time that can be chosen, such as 2026-12-18T17:00.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date and time that can be chosen, such as 2026-10-30T09:00.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},step:{control:`number`,name:`step`,description:`The minutes between the times in the list: 15, 30, or 60.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`30`}}},timeLabel:{control:`text`,name:`timeLabel`,description:'The label of the time field. Without it, the text `time` of the language of the page: "Time" in English.',table:{category:`Settings`,type:{summary:`string`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The date and time, as 2026-10-30T09:30 with the time in 24 hours. Empty until both are chosen.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zone:{control:`text`,name:`zone`,description:`The short label of the time zone, shown in the time field, such as "UTC".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zoneName:{control:`text`,name:`zoneName`,description:`The long name of the time zone, such as "Central European Time".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A date picker and a time picker in one group, for one moment such as the start of a maintenance window. Both accept typing, and each has a popup to choose from. The control submits one value, such as `2026-10-30T09:30`, and only when both the date and the time are there and within the limits.\n\n`<cf-date-time-picker>`"}},confection:{guidance:`## When to use

- Ask for one moment that has a date and a time: the start of a maintenance window, an appointment, a scheduled report.
- Ask for a moment within limits, such as the opening hours of the first and the last day of a booking period.

## When not to use

- Only the date matters: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs).
- Only the time matters, because the day is known: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs).
- The user chooses a range of dates: use [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs).
- The user chooses a start and an end time on one day: use [\`time-range-picker\`](?path=/docs/components-inputs-time-range-picker--docs).
- The page shows a moment and asks for nothing: write the date and time as text.

## Content rules

1. The legend names the moment in sentence case with no colon: "Maintenance window start".
2. The labels are "Date" and "Time". Use longer labels only where the page has more than one of these controls.
3. State the time zone with \`zone\` and \`zoneName\` whenever the people who answer can be in more than one zone. The submitted value has no time zone in it.
4. Errors state the fix: "Enter a time to go with the date", "Enter a date and time on or after October 30, 2026, 9:00 a.m."
5. Say why a limit exists in the hint: "The office is open from 8 a.m. to 5 p.m."

## Accessibility

- 1.3.1 Info and relationships: the two fields are in a \`fieldset\` with a \`legend\`. Each field has its own \`label\`, hint, and error. The hint and the error of the pair are joined to the group by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: a field says what is wrong with its own text. The group says what is wrong with the two together, after the user leaves the group. Each message starts with "Error:" for screen readers.
- 2.1.1 Keyboard: typing alone completes the task. The calendar and the list of times are additional ways to choose.
- 2.4.3 Focus order: the date comes before the time. Closing the calendar returns focus to the button that opened it.
- 3.2.2 On input: choosing a date does not move focus to the time.

## Related items

- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs), [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs): the two fields this control is made of.
- [\`time-range-picker\`](?path=/docs/components-inputs-time-range-picker--docs): a start and an end time on one day.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): a first and a last date.`,components:{"cf-date-time-picker":{attributes:{dateLabel:`date-label`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,required:`required`,step:`step`,timeLabel:`time-label`,timeZone:`time-zone`,today:`today`,value:`value`,zone:`zone`,zoneName:`zone-name`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,label:``,max:``,min:``,name:``,optional:!1,required:!1,step:30,timeZone:``,today:``,value:``,zone:``,zoneName:``}}},events:[]}}},N={name:`Empty, required`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Choose a time when few people use the system.`,label:`Maintenance window start`,max:``,min:``,name:``,optional:!1,required:!0,step:30,timeZone:``,today:`2026-10-14`,value:``,zone:`UTC`,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-date-time-picker`}}},P={name:`With a value`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,label:`Appointment`,max:`2026-12-18T17:00`,min:`2026-10-15T08:00`,name:``,optional:!1,required:!1,step:15,timeZone:``,today:`2026-10-14`,value:`2026-10-30T09:30`,zone:``,zoneName:``,dateLabel:`Appointment date`,timeLabel:`Appointment time`,innerHTML:``},parameters:{confection:{tag:`cf-date-time-picker`}}},F={name:`With an error`,args:{disabled:!1,error:`Choose a date and time in the future`,hideLabel:!1,hint:``,label:`Report run`,max:``,min:``,name:``,optional:!1,required:!1,step:30,timeZone:``,today:`2026-10-14`,value:`2026-10-12T22:00`,zone:``,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-date-time-picker`}}},cr=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Empty, required",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Choose a time when few people use the system.",
    "label": "Maintenance window start",
    "max": "",
    "min": "",
    "name": "",
    "optional": false,
    "required": true,
    "step": 30,
    "timeZone": "",
    "today": "2026-10-14",
    "value": "",
    "zone": "UTC",
    "zoneName": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-time-picker"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "With a value",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Appointment",
    "max": "2026-12-18T17:00",
    "min": "2026-10-15T08:00",
    "name": "",
    "optional": false,
    "required": false,
    "step": 15,
    "timeZone": "",
    "today": "2026-10-14",
    "value": "2026-10-30T09:30",
    "zone": "",
    "zoneName": "",
    "dateLabel": "Appointment date",
    "timeLabel": "Appointment time",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-time-picker"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "With an error",
  "args": {
    "disabled": false,
    "error": "Choose a date and time in the future",
    "hideLabel": false,
    "hint": "",
    "label": "Report run",
    "max": "",
    "min": "",
    "name": "",
    "optional": false,
    "required": false,
    "step": 30,
    "timeZone": "",
    "today": "2026-10-14",
    "value": "2026-10-12T22:00",
    "zone": "",
    "zoneName": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-date-time-picker"
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}var ur=t({Sample1:()=>I,Sample2:()=>L,Sample3:()=>R,__namedExportsOrder:()=>ei,default:()=>dr}),dr,I,L,R,ei;function ti(){return(ti=e((()=>{n(),dr={render:r,title:`Components/Inputs/Error summary`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},errors:{control:`object`,name:`errors`,description:`The errors to list. Each has the href of its field and the message. Set as a property, not an attribute.`,table:{category:`Settings`,type:{summary:`Array<{ href: string; message: string }>`},defaultValue:{summary:`[]`}}},heading:{control:`text`,name:`heading`,description:'The text of the heading. Without it, the text `problem` of the language of the page: "There is a problem" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-error-summary event cf-select-error":{name:`cf-select-error`,description:"When the user activates an error link. Cancelable. Detail: `{ href, message }`. Cancel it to handle the move to the field yourself.",control:!1,table:{category:`Events`,type:{summary:`{ href: string; message: string; }`}}},"cf-error-summary method focusSummary":{name:`focusSummary`,description:`Moves focus to the summary box. The page calls this after a failed submit that leaves the same summary in place.`,control:!1,table:{category:`Methods`,type:{summary:`focusSummary() => Promise<void>`}}}},parameters:{docs:{description:{component:`A box at the top of a form that lists every error, each as a link to its field. It takes focus when errors appear, so a screen reader reads the problem first.

\`<cf-error-summary>\``}},confection:{guidance:`## When to use

- The user submits a form and one or more answers fail validation.
- A form has more than one field, so the user needs a list of what to fix and a quick way to reach each field.

## When not to use

- The page shows a problem that is not about a field: use [\`error-callout\`](?path=/docs/components-callouts-error-callout--docs).
- The form has one field: show the [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs) on the field and move focus to it.
- Validation runs while the user types: show only the inline message. Show the summary after a submit.
- A message reports success or progress: use [\`toast\`](?path=/docs/components-feedback-toast--docs) or [\`callout\`](?path=/docs/components-callouts-callout--docs).

## Content rules

1. The heading is "There is a problem" unless a more specific heading helps the user.
2. Each message names the field and the problem, and states the fix: "Enter a project name". Do not write "Invalid input".
3. Use the same message here and on the field.
4. Do not repeat the heading as the first line of the list.
5. Do not put long text or instructions in the summary. It lists what to fix and links to it.

## Accessibility

- 3.3.1 Error identification: every error is named in text and links to its field.
- 3.3.3 Error suggestion: each message states the fix.
- 1.4.1 Use of color: the icon, the heading, and the underlined links carry the meaning in addition to color.
- 1.4.3 Contrast: the heading and links in [\`color.status.error.text\`](?path=/story/tokens-colors--all) meet 4.5:1 on [\`color.status.error.background\`](?path=/story/tokens-colors--all).
- 2.4.3 Focus order: focus goes to the summary, then Tab goes through the links, then to the form.
- 2.4.7 Focus visible: the box and every link show the focus ring.
- 4.1.3 Status messages: \`role="alert"\` announces the summary when it appears.
- ARIA pattern: Alert of WAI-ARIA Authoring Practices, with focus moved to the box as GOV.UK does.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the message on each field. The summary repeats these messages.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`textarea\`](?path=/docs/components-inputs-textarea--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs), [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`switch\`](?path=/docs/components-inputs-switch--docs): the fields the links point to.
- [\`error-callout\`](?path=/docs/components-callouts-error-callout--docs): a problem that is not about a field.`,components:{"cf-error-summary":{attributes:{heading:`heading`},defaults:{errors:[]}}},events:[`cf-select-error`]}}},I={name:`Three problems`,args:{errors:[{href:`#project-name`,message:`Enter a project name`},{href:`#owner`,message:`Choose an owner from the list`},{href:`#budget`,message:`Enter a monthly budget as a number`}],innerHTML:``},parameters:{confection:{tag:`cf-error-summary`}}},L={name:`Custom heading`,args:{errors:[{href:`#zip`,message:`Enter a ZIP code with 5 digits`},{href:`#city`,message:`Enter a city`}],heading:`Fix these before you submit`,innerHTML:``},parameters:{confection:{tag:`cf-error-summary`}}},R={name:`One problem`,args:{errors:[{href:`#email`,message:`Enter an email address, such as name@example.org`}],heading:`The form was not saved`,innerHTML:``},parameters:{confection:{tag:`cf-error-summary`}}},ei=[`Sample1`,`Sample2`,`Sample3`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Three problems",
  "args": {
    "errors": [
      {
        "href": "#project-name",
        "message": "Enter a project name"
      },
      {
        "href": "#owner",
        "message": "Choose an owner from the list"
      },
      {
        "href": "#budget",
        "message": "Enter a monthly budget as a number"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-summary"
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Custom heading",
  "args": {
    "errors": [
      {
        "href": "#zip",
        "message": "Enter a ZIP code with 5 digits"
      },
      {
        "href": "#city",
        "message": "Enter a city"
      }
    ],
    "heading": "Fix these before you submit",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-summary"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "One problem",
  "args": {
    "errors": [
      {
        "href": "#email",
        "message": "Enter an email address, such as name@example.org"
      }
    ],
    "heading": "The form was not saved",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-summary"
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var ni=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>ii,default:()=>ri}),ri,z,B,V,ii;function ai(){return(ai=e((()=>{n(),ri={render:r,title:`Components/Inputs/Fieldset`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the item off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},hint:{control:`text`,name:`hint`,description:`The help the user needs before answering.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},legend:{control:`text`,name:`legend`,description:`The question or the name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`normal`,`page-heading`],name:`size`,description:`The look of the legend: normal, or page-heading to draw it as the heading of the page.`,table:{category:`Settings`,type:{summary:`'normal' | 'page-heading'`},defaultValue:{summary:`"normal"`}}},"cf-fieldset slot ":{name:`default`,description:`The fields.`,control:!1,table:{category:`Slots`}},"cf-fieldset slot row":{name:`row`,description:`Fields that are one answer, such as a start time and an end time. They sit in a row from the default range.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A fieldset groups the fields that answer one question or belong together under one legend. The legend, hint, and error are attributes. The fields are the content between the tags. A native `fieldset` in a shadow root does not group the controls that a page puts between the tags, so this element is a group named by the legend, and the hint and error describe it. The group names every field inside it for assistive technology. With `disabled`, every control between the tags is disabled, as a native fieldset does.\n\n`<cf-fieldset>`"}},confection:{guidance:'## When to use\n\n- Several fields answer one question: the parts of an address, a start and end time, a name in parts.\n- A set of related checkboxes or radio buttons needs a shared question. [`radio-group`](?path=/docs/components-inputs-radio-group--docs) and [`checkbox-group`](?path=/docs/components-inputs-checkbox-group--docs) already render a fieldset, so use this item for the groups they do not cover.\n- The question is also the page heading. A single-question page puts the heading in the legend.\n\n## When not to use\n\n- Fields are related only by topic. Use a heading, such as [`section-heading`](?path=/docs/components-text-styles-section-heading--docs), and separate fields.\n- A group of radio buttons or checkboxes. Use [`radio-group`](?path=/docs/components-inputs-radio-group--docs) or [`checkbox-group`](?path=/docs/components-inputs-checkbox-group--docs).\n- A group that the user collapses or expands. Use [`disclosure`](?path=/docs/components-data-display-disclosure--docs) or [`accordion`](?path=/docs/components-data-display-accordion--docs).\n- A group of unrelated buttons. Use [`button-group`](?path=/docs/components-actions-button-group--docs).\n\n## Content rules\n\n1. The legend is a question or a plain name in sentence case with no colon: "Mailing address".\n2. Use the page heading legend only when the group is the only content of the page. Use one per page.\n3. Do not repeat the legend in the label of the first field. A label such as "Street address" is enough.\n4. A hint says how to answer the whole group: "Use the address where you receive mail."\n5. A fieldset needs 2 or more fields. A legend over one field is a label.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the legend names the group in the accessibility tree, and the hint and error describe it.\n- 3.3.2 Labels or instructions: every group has a visible legend.\n- 2.4.6 Headings and labels: a page heading legend holds a heading element, so the page has a heading that is also the group name. The `heading-level` attribute (1 to 6, default 1) sets its level.\n- 3.3.1 Error identification: the group error starts with "Error:" for screen readers and shows an icon and a bar.\n- ARIA pattern: group. The tag draws a `div` with `role="group"`, named by the legend with `aria-labelledby` and described by the hint and error with `aria-describedby`. A native `fieldset` in a shadow root does not group the controls that a page puts between the tags. When a page writes the fields itself, a native `fieldset` and `legend` is the right markup.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure of one field. A form field can itself be a fieldset.\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs), [`checkbox-group`](?path=/docs/components-inputs-checkbox-group--docs): groups of choices that render a fieldset.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): lists errors from every group at the top of the form.\n- [`date-input`](?path=/docs/components-inputs-date-input--docs): a group of day, month, and year fields.',components:{"cf-fieldset":{attributes:{disabled:`disabled`,error:`error`,headingLevel:`heading-level`,hint:`hint`,legend:`legend`,size:`size`},defaults:{disabled:!1,error:``,headingLevel:1,hint:``,legend:``,size:`normal`}}},events:[]}}},z={name:`With a hint`,args:{disabled:!1,error:``,headingLevel:1,hint:`The name on the account.`,legend:`Contact name`,size:`normal`,innerHTML:`<cf-form-field label="First name">
  <input class="cf-text-input" name="first" value="Dana">
</cf-form-field>
<cf-form-field label="Last name">
  <input class="cf-text-input" name="last" value="Reyes">
</cf-form-field>`},parameters:{confection:{tag:`cf-fieldset`}}},B={name:`Page heading legend with an error`,args:{disabled:!1,error:`Enter a first and a last name`,headingLevel:1,hint:``,legend:`Contact name`,size:`page-heading`,innerHTML:`<cf-form-field label="First name">
  <input class="cf-text-input" name="first" value="Dana">
</cf-form-field>
<cf-form-field label="Last name">
  <input class="cf-text-input" name="last" value="Reyes">
</cf-form-field>`},parameters:{confection:{tag:`cf-fieldset`}}},V={name:`Disabled, with a row`,args:{disabled:!0,error:``,headingLevel:1,hint:``,legend:`Maintenance window`,size:`normal`,innerHTML:`<cf-form-field slot="row" label="Starts">
  <input class="cf-text-input" value="02:00">
</cf-form-field>
<cf-form-field slot="row" label="Ends">
  <input class="cf-text-input" value="04:00">
</cf-form-field>`},parameters:{confection:{tag:`cf-fieldset`}}},ii=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "With a hint",
  "args": {
    "disabled": false,
    "error": "",
    "headingLevel": 1,
    "hint": "The name on the account.",
    "legend": "Contact name",
    "size": "normal",
    "innerHTML": "<cf-form-field label=\\"First name\\">\\n  <input class=\\"cf-text-input\\" name=\\"first\\" value=\\"Dana\\">\\n</cf-form-field>\\n<cf-form-field label=\\"Last name\\">\\n  <input class=\\"cf-text-input\\" name=\\"last\\" value=\\"Reyes\\">\\n</cf-form-field>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-fieldset"
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Page heading legend with an error",
  "args": {
    "disabled": false,
    "error": "Enter a first and a last name",
    "headingLevel": 1,
    "hint": "",
    "legend": "Contact name",
    "size": "page-heading",
    "innerHTML": "<cf-form-field label=\\"First name\\">\\n  <input class=\\"cf-text-input\\" name=\\"first\\" value=\\"Dana\\">\\n</cf-form-field>\\n<cf-form-field label=\\"Last name\\">\\n  <input class=\\"cf-text-input\\" name=\\"last\\" value=\\"Reyes\\">\\n</cf-form-field>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-fieldset"
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Disabled, with a row",
  "args": {
    "disabled": true,
    "error": "",
    "headingLevel": 1,
    "hint": "",
    "legend": "Maintenance window",
    "size": "normal",
    "innerHTML": "<cf-form-field slot=\\"row\\" label=\\"Starts\\">\\n  <input class=\\"cf-text-input\\" value=\\"02:00\\">\\n</cf-form-field>\\n<cf-form-field slot=\\"row\\" label=\\"Ends\\">\\n  <input class=\\"cf-text-input\\" value=\\"04:00\\">\\n</cf-form-field>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-fieldset"
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var oi=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ci,default:()=>si}),si,H,U,W,ci;function li(){return(li=e((()=>{n(),si={render:r,title:`Components/Inputs/File upload`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},accept:{control:`text`,name:`accept`,description:`The accepted file types, as a comma-separated list of extensions such as .pdf and types such as image/png.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},files:{control:`object`,name:`files`,description:`The files with no error, in the order they were added. The control sets it; read it, do not set it.`,table:{category:`Settings`,type:{summary:`File[]`},defaultValue:{summary:`[]`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxSize:{control:`number`,name:`maxSize`,description:`The size limit of one file, in megabytes. 0 means no limit.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},multiple:{control:`boolean`,name:`multiple`,description:`Lets the user choose more than one file.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-file-upload method addFiles":{name:`addFiles`,description:`Adds files, as if the user had chosen or dropped them. A single-file control keeps the newest file.`,control:!1,table:{category:`Methods`,type:{summary:`addFiles(incoming: File[]) => Promise<void>`}}}},parameters:{docs:{description:{component:`A control that attaches one or more files. A drop zone holds the native file button. Each chosen file is listed with its size, a Remove button, and an error when its type or size is not accepted. Only files with no error submit.

\`<cf-file-upload>\``}},confection:{guidance:`## When to use

- A request or application needs documents: a signed approval, an architecture review, a spreadsheet of costs.
- The accepted types and the largest size are known, so the control can check them before the form is sent.
- Users attach several files and need to see and remove each one.

## When not to use

- The user imports data into a table or a chart. Use the import pattern of that screen.
- The file is large, such as a video or a data set of many gigabytes. Use a transfer service and link to it.
- The user downloads a file: use [\`combo-button\`](?path=/docs/components-actions-combo-button--docs) or [\`link\`](?path=/docs/components-actions-link--docs).

## Content rules

1. The label names the attachment: "Supporting documents".
2. The hint says which documents to attach: "Attach the signed approval and the architecture review."
3. The limits line lists the types and the size: "PDF, JPG, or PNG. Up to 10 MB each."
4. The text of the file button comes from the browser, such as "Choose Files". The control does not change it.
5. A file error states the problem and the fix: "This file is 14 MB. The limit is 10 MB." and "This file type is not accepted. Choose a PDF, JPG, or PNG file."
6. The Remove button reads "Remove" and carries the file name in hidden text.
7. The required error states the fix: "Choose at least one file".

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the file input. The hint and error are joined by \`aria-describedby\`. The chosen files are a list named "Chosen files".
- 2.1.1 Keyboard: the file button and every Remove button work with the keyboard. Dragging is optional.
- 2.5.7 Dragging movements: the file button gives a way to add files with no drag.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each file error states the problem and the fix, starts with "Error:" for screen readers, and shows an icon and a bar, so the state is not color alone.
- 4.1.3 Status messages: the polite status message announces each file that is added or removed.
- 4.1.2 Name, role, value: each Remove button has the name "Remove <file name>". Its visible text "Remove" is part of that name.
- 1.4.11 Non-text contrast: the dashed border meets 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- ARIA pattern: native \`input type="file"\`. The zone is a decorated container with no role.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`button\`](?path=/docs/components-actions-button--docs): the Remove button and the model for the file button.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the error messages.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): shows an upload in progress, in a screen that sends files before the form submits.`,components:{"cf-file-upload":{attributes:{accept:`accept`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,maxSize:`max-size`,multiple:`multiple`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{accept:``,disabled:!1,error:``,files:[],hideLabel:!1,hint:``,label:``,maxSize:0,multiple:!1,name:``,optional:!1,required:!1,value:``}}},events:[]}}},H={name:`Single file`,args:{accept:`.pdf`,disabled:!1,error:``,files:[],hideLabel:!1,hint:`One PDF, up to 5 MB.`,label:`Upload your report`,maxSize:5,multiple:!1,name:``,optional:!1,required:!1,value:``,innerHTML:``},parameters:{confection:{tag:`cf-file-upload`}}},U={name:`Several images, required`,args:{accept:`.png,.jpg`,disabled:!1,error:``,files:[],hideLabel:!1,hint:`PNG or JPG, up to 2 MB each.`,label:`Attach photos`,maxSize:2,multiple:!0,name:``,optional:!1,required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-file-upload`}}},W={name:`With an error`,args:{accept:``,disabled:!1,error:`Select a file to upload`,files:[],hideLabel:!1,hint:``,label:`Upload your report`,maxSize:0,multiple:!1,name:``,optional:!1,required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-file-upload`}}},ci=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Single file",
  "args": {
    "accept": ".pdf",
    "disabled": false,
    "error": "",
    "files": [],
    "hideLabel": false,
    "hint": "One PDF, up to 5 MB.",
    "label": "Upload your report",
    "maxSize": 5,
    "multiple": false,
    "name": "",
    "optional": false,
    "required": false,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-file-upload"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Several images, required",
  "args": {
    "accept": ".png,.jpg",
    "disabled": false,
    "error": "",
    "files": [],
    "hideLabel": false,
    "hint": "PNG or JPG, up to 2 MB each.",
    "label": "Attach photos",
    "maxSize": 2,
    "multiple": true,
    "name": "",
    "optional": false,
    "required": true,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-file-upload"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "With an error",
  "args": {
    "accept": "",
    "disabled": false,
    "error": "Select a file to upload",
    "files": [],
    "hideLabel": false,
    "hint": "",
    "label": "Upload your report",
    "maxSize": 0,
    "multiple": false,
    "name": "",
    "optional": false,
    "required": true,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-file-upload"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ui=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>ea,default:()=>di}),di,G,K,q,ea;function ta(){return(ta=e((()=>{n(),di={render:r,title:`Components/Inputs/Filter bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`number`,name:`count`,description:`The number of results the page shows now.`,table:{category:`Settings`,type:{summary:`number`}}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},noun:{control:`text`,name:`noun`,description:'What the results are, in the plural, such as projects. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},total:{control:`number`,name:`total`,description:`The number of results there are without a filter.`,table:{category:`Settings`,type:{summary:`number`}}},"cf-filter-bar slot ":{name:`default`,description:`The filter controls.`,control:!1,table:{category:`Slots`}},"cf-filter-bar slot search":{name:`search`,description:`The search field.`,control:!1,table:{category:`Slots`}},"cf-filter-bar event cf-filters-change":{name:`cf-filters-change`,description:"When a control changes, or the user removes a tag or chooses Clear all. `detail.filters` lists the active filters as `{ name, label, value, text, search }`.",control:!1,table:{category:`Events`,type:{summary:`{ filters: FilterDetail[]; }`}}}},parameters:{docs:{description:{component:'The row of filter controls above a data list. The controls go in the default slot and the search field in the `search` slot. The bar shows each active filter as a removable tag, a "Clear all" button, and the result count. In a narrow container the filters move into a drawer behind a "Filters" button. The controls are [`cf-select`](?path=/docs/components-inputs-select--docs), [`cf-combobox`](?path=/docs/components-inputs-combobox--docs), [`cf-multiselect`](?path=/docs/components-inputs-multiselect--docs), [`cf-text-input`](?path=/docs/components-inputs-text-input--docs), or a native control. A filter is active when its value is not empty. A [`cf-multiselect`](?path=/docs/components-inputs-multiselect--docs) makes one tag for each chosen value. The bar listens to the `input` and `change` events of the controls. It never decides which records match: the page does, and sets `count` and `total`.\n\n`<cf-filter-bar>`'}},confection:{guidance:`## When to use

- A list or [\`data-table\`](?path=/docs/components-data-display-data-table--docs) holds more than 20 records, such as service projects, budgets, security findings, or approvals.
- Users narrow the list by name and by properties such as an account, an environment, or a status.
- The page shows [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs) when no record matches the search or the filters.

## When not to use

- The list has 20 records or fewer: show all of them and let the user sort.
- The filter is a time period: use [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs).
- The user finds a page or a service anywhere in the site: use [\`global-search\`](?path=/docs/components-navigation-global-search--docs).
- The user chooses an answer in a form: use the form controls.

## Content rules

1. The search label names what is searched: "Search projects".
2. A filter label is a noun: "Account", "Environment", "Status". The option for no filter is "All environments".
3. The count uses digits and the plural noun: "12 of 36 projects". With no filter it reads "36 projects".
4. A tag's accessible name is "Remove filter: Environment: Production".
5. The Filters button reads "Filters", and "Filters (2)" with 2 tags shown, the search counted as one. The drawer's button reads "Show 12 results".
6. The page's no-results message says what to do: "No projects match your search and filters. Clear all to see all 36 projects."

## Accessibility

- 1.3.1 Info and relationships: each control keeps its own label. The applied filters are a list named "Applied filters".
- 1.4.1 Use of color: a tag is text with a close icon. It never relies on color alone.
- 2.1.1 Keyboard: every action works with Tab, Enter, Space, and Escape.
- 2.4.3 Focus order: removing a tag moves focus to the next tag, then to the search field.
- 2.5.8 Target size: each control is 40 px tall, and each tag is 32 px tall.
- 4.1.3 Status messages: the count is announced politely after each change.
- ARIA pattern: none for the bar. The drawer follows the modal dialog pattern. The Filters button has \`aria-haspopup="dialog"\` and \`aria-expanded\`.

## Related items

- [\`filtering-and-search\`](?path=/docs/components-inputs-filtering-and-search--docs): the component that defines the rules this component follows.
- [\`period-picker\`](?path=/docs/components-inputs-period-picker--docs): the time period, which sits beside the bar.
- [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs), [\`combobox\`](?path=/docs/components-inputs-combobox--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the controls that go in the bar.
- [\`drawer\`](?path=/docs/components-overlays-drawer--docs): holds the filters on a narrow container.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs): the list and its empty message.`,components:{"cf-filter-bar":{attributes:{count:`count`,debounce:`debounce`,noun:`noun`,total:`total`},defaults:{debounce:0}}},events:[`cf-filters-change`]}}},G={name:`Search and filters in use`,args:{debounce:0,noun:`projects`,count:12,total:36,innerHTML:`<cf-text-input
  slot="search"
  name="q"
  type="search"
  label="Search projects"
  value="storefront"
></cf-text-input>
<cf-multiselect
  data-inner="team"
  name="team"
  label="Team"
  noun="teams"
  placeholder="All teams"
></cf-multiselect>
<cf-select data-inner="environment" name="environment" label="Environment"></cf-select>`,innerSettings:{team:{options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`},{value:`support`,label:`Support team`}],values:[`records`,`billing`]},environment:{options:[{value:``,label:`All environments`},{value:`Production`,label:`Production`},{value:`Test`,label:`Test`},{value:`Development`,label:`Development`}],value:`Production`}}},parameters:{confection:{tag:`cf-filter-bar`}}},K={name:`Only search, no filter active`,args:{debounce:0,noun:`projects`,count:36,total:36,innerHTML:`<cf-text-input slot="search" name="q" type="search" label="Search projects"></cf-text-input>
<cf-multiselect
  data-inner="team"
  name="team"
  label="Team"
  noun="teams"
  placeholder="All teams"
></cf-multiselect>
<cf-select data-inner="environment" name="environment" label="Environment"></cf-select>`,innerSettings:{team:{options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`},{value:`support`,label:`Support team`}],values:[]},environment:{options:[{value:``,label:`All environments`},{value:`Production`,label:`Production`},{value:`Test`,label:`Test`},{value:`Development`,label:`Development`}],value:``}}},parameters:{confection:{tag:`cf-filter-bar`}}},q={name:`Another noun, few results`,args:{debounce:0,noun:`invoices`,count:3,total:48,innerHTML:`<cf-text-input
  slot="search"
  name="q"
  type="search"
  label="Search invoices"
  value="INV-2026"
></cf-text-input>
<cf-select data-inner="status" name="status" label="Status"></cf-select>`,innerSettings:{status:{options:[{value:``,label:`All statuses`},{value:`paid`,label:`Paid`},{value:`due`,label:`Due`},{value:`late`,label:`Late`}],value:`late`}}},parameters:{confection:{tag:`cf-filter-bar`}}},ea=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Search and filters in use",
  "args": {
    "debounce": 0,
    "noun": "projects",
    "count": 12,
    "total": 36,
    "innerHTML": "<cf-text-input\\n  slot=\\"search\\"\\n  name=\\"q\\"\\n  type=\\"search\\"\\n  label=\\"Search projects\\"\\n  value=\\"storefront\\"\\n></cf-text-input>\\n<cf-multiselect\\n  data-inner=\\"team\\"\\n  name=\\"team\\"\\n  label=\\"Team\\"\\n  noun=\\"teams\\"\\n  placeholder=\\"All teams\\"\\n></cf-multiselect>\\n<cf-select data-inner=\\"environment\\" name=\\"environment\\" label=\\"Environment\\"></cf-select>",
    "innerSettings": {
      "team": {
        "options": [
          {
            "value": "records",
            "label": "Records team"
          },
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "platform",
            "label": "Platform team"
          },
          {
            "value": "support",
            "label": "Support team"
          }
        ],
        "values": [
          "records",
          "billing"
        ]
      },
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "Production",
            "label": "Production"
          },
          {
            "value": "Test",
            "label": "Test"
          },
          {
            "value": "Development",
            "label": "Development"
          }
        ],
        "value": "Production"
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-filter-bar"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Only search, no filter active",
  "args": {
    "debounce": 0,
    "noun": "projects",
    "count": 36,
    "total": 36,
    "innerHTML": "<cf-text-input slot=\\"search\\" name=\\"q\\" type=\\"search\\" label=\\"Search projects\\"></cf-text-input>\\n<cf-multiselect\\n  data-inner=\\"team\\"\\n  name=\\"team\\"\\n  label=\\"Team\\"\\n  noun=\\"teams\\"\\n  placeholder=\\"All teams\\"\\n></cf-multiselect>\\n<cf-select data-inner=\\"environment\\" name=\\"environment\\" label=\\"Environment\\"></cf-select>",
    "innerSettings": {
      "team": {
        "options": [
          {
            "value": "records",
            "label": "Records team"
          },
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "platform",
            "label": "Platform team"
          },
          {
            "value": "support",
            "label": "Support team"
          }
        ],
        "values": []
      },
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "Production",
            "label": "Production"
          },
          {
            "value": "Test",
            "label": "Test"
          },
          {
            "value": "Development",
            "label": "Development"
          }
        ],
        "value": ""
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-filter-bar"
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Another noun, few results",
  "args": {
    "debounce": 0,
    "noun": "invoices",
    "count": 3,
    "total": 48,
    "innerHTML": "<cf-text-input\\n  slot=\\"search\\"\\n  name=\\"q\\"\\n  type=\\"search\\"\\n  label=\\"Search invoices\\"\\n  value=\\"INV-2026\\"\\n></cf-text-input>\\n<cf-select data-inner=\\"status\\" name=\\"status\\" label=\\"Status\\"></cf-select>",
    "innerSettings": {
      "status": {
        "options": [
          {
            "value": "",
            "label": "All statuses"
          },
          {
            "value": "paid",
            "label": "Paid"
          },
          {
            "value": "due",
            "label": "Due"
          },
          {
            "value": "late",
            "label": "Late"
          }
        ],
        "value": "late"
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-filter-bar"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var na=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>ra}),ra,J,Y,X,ia;function aa(){return(aa=e((()=>{n(),ra={render:r,title:`Components/Inputs/Filtering and search`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},applied:{control:`object`,name:`applied`,description:`The filters in use, each with a key and a label.`,table:{category:`Settings`,type:{summary:`AppliedFilter[]`,detail:`export interface AppliedFilter {
  key: string;
  label: string;
}`},defaultValue:{summary:`[]`}}},countText:{control:`text`,name:`countText`,description:`The text that states how many results there are.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},doneLabel:{control:`text`,name:`doneLabel`,description:'The text of the button that closes the filters on a narrow page. Without it, the text `closeFilters` of the language of the page: "Close filters" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the filters panel is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},q:{control:`text`,name:`q`,description:`The search text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},searchLabel:{control:`text`,name:`searchLabel`,description:'The label of the search field. Without it, the text `search` of the language of the page: "Search" in English.',table:{category:`Settings`,type:{summary:`string`}}},searchPlaceholder:{control:`text`,name:`searchPlaceholder`,description:`Text shown in the empty search field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-filtering-and-search slot ":{name:`default`,description:"The results: a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs) or another list.",control:!1,table:{category:`Slots`}},"cf-filtering-and-search slot filters":{name:`filters`,description:"The filter controls, such as [`cf-select`](?path=/docs/components-inputs-select--docs). Not drawn when empty.",control:!1,table:{category:`Slots`}},"cf-filtering-and-search event cf-clear-all":{name:`cf-clear-all`,description:`When the user chooses Clear all.`,control:!1,table:{category:`Events`,type:{summary:`never | string`}}},"cf-filtering-and-search event cf-filter-remove":{name:`cf-filter-remove`,description:"When the user removes an applied tag. `detail.key` is the key of the tag.",control:!1,table:{category:`Events`,type:{summary:`{ key: string; }`}}},"cf-filtering-and-search event cf-search-change":{name:`cf-search-change`,description:"On each change of the search text. `detail.value` is the text.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-filtering-and-search method focusSearch":{name:`focusSearch`,description:`Moves focus to the search field.`,control:!1,table:{category:`Methods`,type:{summary:`focusSearch() => Promise<void>`}}}},parameters:{docs:{description:{component:"Filtering and search narrows a list. It draws the search field, the Filters button and panel, the applied filter tags, Clear all, and the result count. The page keeps the data: it filters the records, sets `applied` and `count-text`, and puts the results (a table or a list) between the tags. The controls of the filters, usually [`cf-select`](?path=/docs/components-inputs-select--docs), go in the `filters` slot. On a narrow container they sit in a panel that the Filters button opens. On a wide container they sit in the bar. A tag with the key `q` stands for the search. The Filters button counts every tag, the search tag too.\n\n`<cf-filtering-and-search>`"}},confection:{guidance:`## When to use

- A list or [\`data-table\`](?path=/docs/components-data-display-data-table--docs) holds more than 20 records, such as service projects, budgets, security findings, or approvals.
- Users look for one record by name, or for every record that shares a property such as an account, an environment, or a status.
- The same list must be shareable: a user sends a colleague the address of a filtered view.

## When not to use

- The list has 20 records or fewer: show all of them and let the user sort. Add search only when users ask for it.
- The user needs to find a page or a service anywhere in the site: use the site search in [\`app-header\`](?path=/docs/components-navigation-app-header--docs).
- The user needs a result for one question, such as a project by its exact id: use a lookup field in a form.
- The filters change the meaning of a chart or a report period: use [\`period-selection\`](?path=/docs/components-inputs-period-selection--docs) for the period and this component for the rest.

## Content rules

1. The search label names what is searched: "Search projects". Its placeholder gives examples: "Project name".
2. A filter label is a noun: "Account", "Environment", "Status". The option for no filter is "All accounts", "All environments".
3. The count uses digits and the plural noun: "12 of 36 projects". With no filter it reads "36 projects". With 1 match it reads "1 of 36 projects".
4. The no-results message says what happened and what to do: "No projects match your search and filters. Clear all to see all 36 projects."
5. An applied tag reads "Filter name: value". Its accessible name is "Remove filter: Environment: Production".
6. The Filters button reads "Filters", and "Filters (2)" with 2 tags shown. The component counts every applied tag, the search tag (the key \`q\`) included.
7. The short texts are attributes: \`search-label\`, \`search-placeholder\`, \`count-text\`, and \`done-label\`. The filters go in the \`filters\` slot and the results in the default slot.

## Accessibility

- 1.3.1 Info and relationships: the search is a \`search\` landmark. The filters are labelled controls. The applied tags are a list.
- 1.4.1 Use of color: an applied tag shows its filter name and value as text, with a close icon.
- 2.1.1 Keyboard: every filter, tag, and button works with the keyboard.
- 2.4.3 Focus order: the order follows the visual order. Removing a tag moves focus to the next tag, or to the search field when no tag is left.
- 2.5.8 Target size (minimum): tags and buttons are at least 24 by 24 px.
- 3.2.2 On input: changing a filter updates the results in place. It does not move focus or navigate.
- 4.1.2 Name, role, value: the Filters button sets \`aria-expanded\` and \`aria-controls\`.
- 4.1.3 Status messages: the count is announced politely after each change.
- The component draws no heading, so it has no \`heading-level\`.
- ARIA pattern: Disclosure for the panel (WAI-ARIA Authoring Practices). Search landmark for the search region.

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): holds the results and its toolbar slot holds the search and filters.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs): the controls.
- [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs): the message when nothing matches.
- [\`period-selection\`](?path=/docs/components-inputs-period-selection--docs): the period filter of reports.`,components:{"cf-filtering-and-search":{attributes:{countText:`count-text`,doneLabel:`done-label`,open:`open`,q:`q`,searchLabel:`search-label`,searchPlaceholder:`search-placeholder`},defaults:{applied:[],countText:``,open:!1,q:``,searchPlaceholder:``}}},events:[`cf-clear-all`,`cf-filter-remove`,`cf-search-change`]}}},J={name:`Search and filters`,args:{applied:[],countText:`4 projects`,open:!1,q:``,searchPlaceholder:`Project name`,searchLabel:`Search projects`,innerHTML:`<cf-select slot="filters" data-inner="team" label="Team"></cf-select>
<cf-select slot="filters" data-inner="environment" label="Environment"></cf-select>
<cf-data-table data-inner="projects" caption="Projects" hide-caption></cf-data-table>`,innerSettings:{team:{options:[{value:``,label:`All teams`},{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`}],value:``},environment:{options:[{value:``,label:`All environments`},{value:`production`,label:`Production`},{value:`test`,label:`Test`},{value:`development`,label:`Development`}],value:``},projects:{columns:[{key:`project`,label:`Project`,sortable:!0},{key:`team`,label:`Team`,sortable:!0},{key:`environment`,label:`Environment`,sortable:!0},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0}],rows:[{id:`r1`,project:`records-storefront-prod`,team:`Records team`,environment:`Production`,cost:`$48,200`},{id:`r2`,project:`records-storefront-test`,team:`Records team`,environment:`Test`,cost:`$6,120`},{id:`r3`,project:`billing-orders-api-prod`,team:`Billing team`,environment:`Production`,cost:`$27,980`},{id:`r4`,project:`platform-log-pipeline-prod`,team:`Platform team`,environment:`Production`,cost:`$14,370`}]}}},parameters:{confection:{tag:`cf-filtering-and-search`}}},Y={name:`With applied filters`,args:{applied:[{key:`team`,label:`Team: Records team`},{key:`environment`,label:`Environment: Production`}],countText:`2 projects`,open:!1,q:`storefront`,searchPlaceholder:``,searchLabel:`Search projects`,innerHTML:`<cf-select slot="filters" data-inner="team" label="Team"></cf-select>
<cf-select slot="filters" data-inner="environment" label="Environment"></cf-select>
<cf-data-table data-inner="projects" caption="Projects" hide-caption></cf-data-table>`,innerSettings:{team:{options:[{value:``,label:`All teams`},{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`}],value:`records`},environment:{options:[{value:``,label:`All environments`},{value:`production`,label:`Production`},{value:`test`,label:`Test`},{value:`development`,label:`Development`}],value:`production`},projects:{columns:[{key:`project`,label:`Project`,sortable:!0},{key:`team`,label:`Team`,sortable:!0},{key:`environment`,label:`Environment`,sortable:!0},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0}],rows:[{id:`r1`,project:`records-storefront-prod`,team:`Records team`,environment:`Production`,cost:`$48,200`}]}}},parameters:{confection:{tag:`cf-filtering-and-search`}}},X={name:`Filter panel open`,args:{applied:[],countText:`4 projects`,open:!0,q:``,searchPlaceholder:``,doneLabel:`Show results`,searchLabel:`Search projects`,innerHTML:`<cf-select slot="filters" data-inner="team" label="Team"></cf-select>
<cf-select slot="filters" data-inner="environment" label="Environment"></cf-select>
<cf-data-table data-inner="projects" caption="Projects" hide-caption></cf-data-table>`,innerSettings:{team:{options:[{value:``,label:`All teams`},{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`}],value:``},environment:{options:[{value:``,label:`All environments`},{value:`production`,label:`Production`},{value:`test`,label:`Test`},{value:`development`,label:`Development`}],value:``},projects:{columns:[{key:`project`,label:`Project`,sortable:!0},{key:`team`,label:`Team`,sortable:!0},{key:`environment`,label:`Environment`,sortable:!0},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0}],rows:[{id:`r1`,project:`records-storefront-prod`,team:`Records team`,environment:`Production`,cost:`$48,200`},{id:`r2`,project:`records-storefront-test`,team:`Records team`,environment:`Test`,cost:`$6,120`},{id:`r3`,project:`billing-orders-api-prod`,team:`Billing team`,environment:`Production`,cost:`$27,980`},{id:`r4`,project:`platform-log-pipeline-prod`,team:`Platform team`,environment:`Production`,cost:`$14,370`}]}}},parameters:{confection:{tag:`cf-filtering-and-search`}}},ia=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Search and filters",
  "args": {
    "applied": [],
    "countText": "4 projects",
    "open": false,
    "q": "",
    "searchPlaceholder": "Project name",
    "searchLabel": "Search projects",
    "innerHTML": "<cf-select slot=\\"filters\\" data-inner=\\"team\\" label=\\"Team\\"></cf-select>\\n<cf-select slot=\\"filters\\" data-inner=\\"environment\\" label=\\"Environment\\"></cf-select>\\n<cf-data-table data-inner=\\"projects\\" caption=\\"Projects\\" hide-caption></cf-data-table>",
    "innerSettings": {
      "team": {
        "options": [
          {
            "value": "",
            "label": "All teams"
          },
          {
            "value": "records",
            "label": "Records team"
          },
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "platform",
            "label": "Platform team"
          }
        ],
        "value": ""
      },
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "production",
            "label": "Production"
          },
          {
            "value": "test",
            "label": "Test"
          },
          {
            "value": "development",
            "label": "Development"
          }
        ],
        "value": ""
      },
      "projects": {
        "columns": [
          {
            "key": "project",
            "label": "Project",
            "sortable": true
          },
          {
            "key": "team",
            "label": "Team",
            "sortable": true
          },
          {
            "key": "environment",
            "label": "Environment",
            "sortable": true
          },
          {
            "key": "cost",
            "label": "Monthly cost",
            "sortable": true,
            "numeric": true
          }
        ],
        "rows": [
          {
            "id": "r1",
            "project": "records-storefront-prod",
            "team": "Records team",
            "environment": "Production",
            "cost": "$48,200"
          },
          {
            "id": "r2",
            "project": "records-storefront-test",
            "team": "Records team",
            "environment": "Test",
            "cost": "$6,120"
          },
          {
            "id": "r3",
            "project": "billing-orders-api-prod",
            "team": "Billing team",
            "environment": "Production",
            "cost": "$27,980"
          },
          {
            "id": "r4",
            "project": "platform-log-pipeline-prod",
            "team": "Platform team",
            "environment": "Production",
            "cost": "$14,370"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-filtering-and-search"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "With applied filters",
  "args": {
    "applied": [
      {
        "key": "team",
        "label": "Team: Records team"
      },
      {
        "key": "environment",
        "label": "Environment: Production"
      }
    ],
    "countText": "2 projects",
    "open": false,
    "q": "storefront",
    "searchPlaceholder": "",
    "searchLabel": "Search projects",
    "innerHTML": "<cf-select slot=\\"filters\\" data-inner=\\"team\\" label=\\"Team\\"></cf-select>\\n<cf-select slot=\\"filters\\" data-inner=\\"environment\\" label=\\"Environment\\"></cf-select>\\n<cf-data-table data-inner=\\"projects\\" caption=\\"Projects\\" hide-caption></cf-data-table>",
    "innerSettings": {
      "team": {
        "options": [
          {
            "value": "",
            "label": "All teams"
          },
          {
            "value": "records",
            "label": "Records team"
          },
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "platform",
            "label": "Platform team"
          }
        ],
        "value": "records"
      },
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "production",
            "label": "Production"
          },
          {
            "value": "test",
            "label": "Test"
          },
          {
            "value": "development",
            "label": "Development"
          }
        ],
        "value": "production"
      },
      "projects": {
        "columns": [
          {
            "key": "project",
            "label": "Project",
            "sortable": true
          },
          {
            "key": "team",
            "label": "Team",
            "sortable": true
          },
          {
            "key": "environment",
            "label": "Environment",
            "sortable": true
          },
          {
            "key": "cost",
            "label": "Monthly cost",
            "sortable": true,
            "numeric": true
          }
        ],
        "rows": [
          {
            "id": "r1",
            "project": "records-storefront-prod",
            "team": "Records team",
            "environment": "Production",
            "cost": "$48,200"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-filtering-and-search"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Filter panel open",
  "args": {
    "applied": [],
    "countText": "4 projects",
    "open": true,
    "q": "",
    "searchPlaceholder": "",
    "doneLabel": "Show results",
    "searchLabel": "Search projects",
    "innerHTML": "<cf-select slot=\\"filters\\" data-inner=\\"team\\" label=\\"Team\\"></cf-select>\\n<cf-select slot=\\"filters\\" data-inner=\\"environment\\" label=\\"Environment\\"></cf-select>\\n<cf-data-table data-inner=\\"projects\\" caption=\\"Projects\\" hide-caption></cf-data-table>",
    "innerSettings": {
      "team": {
        "options": [
          {
            "value": "",
            "label": "All teams"
          },
          {
            "value": "records",
            "label": "Records team"
          },
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "platform",
            "label": "Platform team"
          }
        ],
        "value": ""
      },
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "production",
            "label": "Production"
          },
          {
            "value": "test",
            "label": "Test"
          },
          {
            "value": "development",
            "label": "Development"
          }
        ],
        "value": ""
      },
      "projects": {
        "columns": [
          {
            "key": "project",
            "label": "Project",
            "sortable": true
          },
          {
            "key": "team",
            "label": "Team",
            "sortable": true
          },
          {
            "key": "environment",
            "label": "Environment",
            "sortable": true
          },
          {
            "key": "cost",
            "label": "Monthly cost",
            "sortable": true,
            "numeric": true
          }
        ],
        "rows": [
          {
            "id": "r1",
            "project": "records-storefront-prod",
            "team": "Records team",
            "environment": "Production",
            "cost": "$48,200"
          },
          {
            "id": "r2",
            "project": "records-storefront-test",
            "team": "Records team",
            "environment": "Test",
            "cost": "$6,120"
          },
          {
            "id": "r3",
            "project": "billing-orders-api-prod",
            "team": "Billing team",
            "environment": "Production",
            "cost": "$27,980"
          },
          {
            "id": "r4",
            "project": "platform-log-pipeline-prod",
            "team": "Platform team",
            "environment": "Production",
            "cost": "$14,370"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-filtering-and-search"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>ca,__namedExportsOrder:()=>la,default:()=>sa}),sa,Z,Q,ca,la;function ua(){return(ua=e((()=>{n(),sa={render:r,title:`Components/Inputs/Form field`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},group:{control:`boolean`,name:`group`,description:`Groups several fields under one question, named by the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label, or the question of a group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-form-field slot ":{name:`default`,description:"The control: a native input, select, or textarea. With `group`, the set of controls.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A form field joins a label, a hint, an error message, and one native control into one unit. The control is the content between the tags. A reference by id cannot cross a shadow root, so the field gives the control its accessible name with `aria-label` and its description with `aria-description`, and sets `aria-invalid` for an error. A control that already has its own label or its own value for one of these keeps it. With `group`, the field holds several controls, such as checkboxes, under one question: it becomes a group named by the label.\n\n`<cf-form-field>`"}},confection:{guidance:'## When to use\n\n- Every question in a form. Every input component renders a form field around its control.\n- Build a field around a native control: put the control between the tags.\n- Group a set of checkboxes or radios under one question, with the `group` attribute. The label is then the question.\n\n## When not to use\n\n- The control is a search box in a header: use [`search-input`](?path=/docs/components-inputs-search-input--docs), whose label is hidden.\n- The content is read-only data: use [`key-value-list`](?path=/docs/components-content-key-value-list--docs).\n\n## Content rules\n\n1. The label is a noun phrase or a question in sentence case with no colon: "Project name", "Does the project hold personal data?".\n2. The hint is 1 or 2 short sentences and ends with a period.\n3. Mark optional fields with "(optional)". Do not use an asterisk for required fields.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is programmatically joined to the control. A reference by id cannot cross a shadow root, so the tag sets `aria-label` (the label), `aria-description` (the hint, then the error), and `aria-invalid` (with an error) on the native control. A control that has its own label, or its own value for one of these, keeps it. A click on the label moves focus to the control. With `group`, the field is a group named by the label (`aria-labelledby`) and described by the hint and error (`aria-describedby`).\n- 3.3.2 Labels or instructions: every field has a visible label.\n- 1.4.1 Use of color: the error state adds the message text and an icon to the red bar.\n- ARIA pattern: none for one control. A set of controls uses `role="group"`.\n\n## Related items\n\n- [`text-input`](?path=/docs/components-inputs-text-input--docs), [`textarea`](?path=/docs/components-inputs-textarea--docs), [`select`](?path=/docs/components-inputs-select--docs), [`checkbox`](?path=/docs/components-inputs-checkbox--docs), [`radio-group`](?path=/docs/components-inputs-radio-group--docs), [`switch`](?path=/docs/components-inputs-switch--docs): the controls a form field holds.\n- [`inline-validation-message`](?path=/docs/components-feedback-inline-validation-message--docs): the error part.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): lists every field error at the top of the form.',components:{"cf-form-field":{attributes:{error:`error`,group:`group`,hint:`hint`,label:`label`,optional:`optional`},defaults:{error:``,group:!1,hint:``,label:``,optional:!1}}},events:[]}}},Z={name:`Text field with a hint`,args:{error:``,group:!1,hint:`Use lowercase letters, numbers, and hyphens.`,label:`Project name`,optional:!1,innerHTML:`<input class="cf-text-input" name="project" value="records-storefront-prod">`},parameters:{confection:{tag:`cf-form-field`}}},Q={name:`Optional, with an error`,args:{error:`Enter a cost center such as CC-2026-0412`,group:!1,hint:``,label:`Cost center`,optional:!0,innerHTML:`<input class="cf-text-input" name="cost" value="CC">`},parameters:{confection:{tag:`cf-form-field`}}},ca={name:`Group of checkboxes`,args:{error:``,group:!0,hint:`Choose all that apply.`,label:`Which alerts do you want?`,optional:!1,innerHTML:`<cf-checkbox name="alerts" value="budget" label="Budget alerts" checked></cf-checkbox>
<cf-checkbox name="alerts" value="findings" label="Security findings"></cf-checkbox>
<cf-checkbox name="alerts" value="approvals" label="Pending approvals"></cf-checkbox>`},parameters:{confection:{tag:`cf-form-field`}}},la=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Text field with a hint",
  "args": {
    "error": "",
    "group": false,
    "hint": "Use lowercase letters, numbers, and hyphens.",
    "label": "Project name",
    "optional": false,
    "innerHTML": "<input class=\\"cf-text-input\\" name=\\"project\\" value=\\"records-storefront-prod\\">"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-field"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Optional, with an error",
  "args": {
    "error": "Enter a cost center such as CC-2026-0412",
    "group": false,
    "hint": "",
    "label": "Cost center",
    "optional": true,
    "innerHTML": "<input class=\\"cf-text-input\\" name=\\"cost\\" value=\\"CC\\">"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-field"
    }
  }
}`,...Q.parameters?.docs?.source}}},ca.parameters={...ca.parameters,docs:{...ca.parameters?.docs,source:{originalSource:`{
  "name": "Group of checkboxes",
  "args": {
    "error": "",
    "group": true,
    "hint": "Choose all that apply.",
    "label": "Which alerts do you want?",
    "optional": false,
    "innerHTML": "<cf-checkbox name=\\"alerts\\" value=\\"budget\\" label=\\"Budget alerts\\" checked></cf-checkbox>\\n<cf-checkbox name=\\"alerts\\" value=\\"findings\\" label=\\"Security findings\\"></cf-checkbox>\\n<cf-checkbox name=\\"alerts\\" value=\\"approvals\\" label=\\"Pending approvals\\"></cf-checkbox>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-field"
    }
  }
}`,...ca.parameters?.docs?.source}}}})))()}var da=t({Sample1:()=>to,Sample2:()=>no,Sample3:()=>ro,__namedExportsOrder:()=>io,default:()=>eo}),eo,to,no,ro,io;function ao(){return(ao=e((()=>{n(),eo={render:r,title:`Components/Inputs/Inline edit`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},canEdit:{control:`boolean`,name:`canEdit`,description:`Whether the reader may edit the value. With false, the note shows in place of the edit action.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},editing:{control:`boolean`,name:`editing`,description:`Shows the editor in place of the value.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},fieldLabel:{control:`text`,name:`fieldLabel`,description:`The name of the field, used in the labels of the button and the editor.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},note:{control:`text`,name:`note`,description:`A line that says who can edit, shown when the reader cannot.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},rowName:{control:`text`,name:`rowName`,description:`The name of the row the value belongs to, added to the labels of the button and the editor.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},saving:{control:`boolean`,name:`saving`,description:`Shows that the value is being saved and blocks the editor.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`table-cell`,`key-value-row`,`heading`],name:`variant`,description:`Where the value sits: table-cell, key-value-row, or heading.`,table:{category:`Settings`,type:{summary:`'table-cell' | 'key-value-row' | 'heading'`},defaultValue:{summary:`"table-cell"`}}},"cf-inline-edit slot editor":{name:`editor`,description:"One [`cf-text-input`](?path=/docs/components-inputs-text-input--docs) or [`cf-select`](?path=/docs/components-inputs-select--docs). The element sets its label, error, and read-only state. Its own `value` is the text the editor starts with.",control:!1,table:{category:`Slots`}},"cf-inline-edit event cf-cancel":{name:`cf-cancel`,description:`The user chose Cancel or pressed Escape. The element has closed the editor and restored the text.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-inline-edit event cf-save":{name:`cf-save`,description:"The user chose Save or pressed Enter in the editor. `detail.value` is the text in the editor.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-inline-edit method cancel":{name:`cancel`,description:`Closes the editor and keeps the value as it was.`,control:!1,table:{category:`Methods`,type:{summary:`cancel() => Promise<void>`}}},"cf-inline-edit method open":{name:`open`,description:`Opens the editor, when the reader may edit and it is not open already.`,control:!1,table:{category:`Methods`,type:{summary:`open() => Promise<void>`}}},"cf-inline-edit method save":{name:`save`,description:`Saves what the editor holds.`,control:!1,table:{category:`Methods`,type:{summary:`save() => Promise<void>`}}}},parameters:{docs:{description:{component:"Inline edit shows one value and lets a user change it where it is shown. The value, the field name, and the row name are attributes. The control that changes the value is the content of the `editor` slot. The element opens and closes the editor, saves on Enter, cancels on Escape, and moves focus. The page applies the rule of the field: it listens for `cf-save`, then sets `error`, `saving`, `value`, and `editing`.\n\n`<cf-inline-edit>`"}},confection:{guidance:`## When to use

- Internal tools where staff change many short values in a table, such as the owner group or the monthly budget of each project.
- A [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs) on a detail page where one value changes often, such as the display name of a project.
- Values that can be changed back with one more edit and do not start other work.

## When not to use

- Public services: the user changes values on a form page with [\`check-your-answers\`](?path=/docs/components-page-check-your-answers--docs).
- A value whose change needs approval, starts a process, costs money, or cannot be undone, such as production billing or a firewall rule: open a form or a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- A value with a rule that depends on other fields: open a form so the user sees all fields together.
- A value longer than 1 line, a file, or a choice of more than 7 options: open a form.
- A change to many rows at once: use a bulk action on the [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. The edit action label names the field and the row: "Edit monthly budget for storefront-prod".
2. The saved message states the result: "Monthly budget for storefront-prod changed to $60,000.00."
3. The error message is an [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs) that states what to fix.
4. The permission text states who can change the value: "Only project owners can change the budget." It is the \`note\` attribute.
5. The field name, the row name, the value, and the note are attributes. The control is the content of the \`editor\` slot, because it carries its own type, prefix, and input mode.

## Accessibility

- 1.3.1 Info and relationships: in the heading variant the value is a real heading element. The \`heading-level\` attribute (1 to 6, default 1) gives it the level that fits the page outline.
- 2.1.1 Keyboard: every step works with Enter, Escape, and Tab.
- 2.4.3 Focus order: focus moves into the editor on open and returns to the edit action on save or cancel.
- 4.1.3 Status messages: the saved result and errors are announced.
- 1.3.1 Info and relationships: the editor has a label that names the field and the row.
- 2.5.8 Target size: the edit action is at least 24 by 24 CSS pixels.
- ARIA pattern: None. Do not use the Grid pattern for editable cells unless the table is a full spreadsheet.

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): where a value is shown.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): for a change the user must confirm.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): the saved result.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs), [\`button\`](?path=/docs/components-actions-button--docs): the editors and actions.`,components:{"cf-inline-edit":{attributes:{canEdit:`can-edit`,editing:`editing`,error:`error`,fieldLabel:`field-label`,headingLevel:`heading-level`,note:`note`,rowName:`row-name`,saving:`saving`,value:`value`,variant:`variant`},defaults:{canEdit:!0,editing:!1,error:``,fieldLabel:``,headingLevel:1,note:``,rowName:``,saving:!1,value:``,variant:`table-cell`}}},events:[`cf-cancel`,`cf-save`]}}},to={name:`Table cell value`,args:{canEdit:!0,editing:!1,error:``,fieldLabel:`Monthly budget`,headingLevel:1,note:``,rowName:`storefront-prod`,saving:!1,value:`$60,000.00`,variant:`table-cell`,innerHTML:`<cf-text-input
  slot="editor"
  autocomplete="off"
  spellcheck="false"
  value="60000"
  prefix-text="$"
  inputmode="numeric"
></cf-text-input>`},parameters:{confection:{tag:`cf-inline-edit`}}},no={name:`Open for editing, in a key-value row`,args:{canEdit:!0,editing:!0,error:``,fieldLabel:`Owner group`,headingLevel:1,note:``,rowName:`storefront-prod`,saving:!1,value:`records-owners@example.test`,variant:`key-value-row`,innerHTML:`<cf-text-input
  slot="editor"
  autocomplete="off"
  spellcheck="false"
  value="records-owners@example.test"
  inputmode="email"
></cf-text-input>`},parameters:{confection:{tag:`cf-inline-edit`}}},ro={name:`Heading the user may not edit`,args:{canEdit:!1,editing:!1,error:``,fieldLabel:`Display name`,headingLevel:1,note:`Only project owners can change the display name.`,rowName:`storefront-prod`,saving:!1,value:`Storefront platform`,variant:`heading`,innerHTML:`<cf-text-input
  slot="editor"
  autocomplete="off"
  spellcheck="false"
  value="Storefront platform"
></cf-text-input>`},parameters:{confection:{tag:`cf-inline-edit`}}},io=[`Sample1`,`Sample2`,`Sample3`],to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "Table cell value",
  "args": {
    "canEdit": true,
    "editing": false,
    "error": "",
    "fieldLabel": "Monthly budget",
    "headingLevel": 1,
    "note": "",
    "rowName": "storefront-prod",
    "saving": false,
    "value": "$60,000.00",
    "variant": "table-cell",
    "innerHTML": "<cf-text-input\\n  slot=\\"editor\\"\\n  autocomplete=\\"off\\"\\n  spellcheck=\\"false\\"\\n  value=\\"60000\\"\\n  prefix-text=\\"$\\"\\n  inputmode=\\"numeric\\"\\n></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-edit"
    }
  }
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
  "name": "Open for editing, in a key-value row",
  "args": {
    "canEdit": true,
    "editing": true,
    "error": "",
    "fieldLabel": "Owner group",
    "headingLevel": 1,
    "note": "",
    "rowName": "storefront-prod",
    "saving": false,
    "value": "records-owners@example.test",
    "variant": "key-value-row",
    "innerHTML": "<cf-text-input\\n  slot=\\"editor\\"\\n  autocomplete=\\"off\\"\\n  spellcheck=\\"false\\"\\n  value=\\"records-owners@example.test\\"\\n  inputmode=\\"email\\"\\n></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-edit"
    }
  }
}`,...no.parameters?.docs?.source}}},ro.parameters={...ro.parameters,docs:{...ro.parameters?.docs,source:{originalSource:`{
  "name": "Heading the user may not edit",
  "args": {
    "canEdit": false,
    "editing": false,
    "error": "",
    "fieldLabel": "Display name",
    "headingLevel": 1,
    "note": "Only project owners can change the display name.",
    "rowName": "storefront-prod",
    "saving": false,
    "value": "Storefront platform",
    "variant": "heading",
    "innerHTML": "<cf-text-input\\n  slot=\\"editor\\"\\n  autocomplete=\\"off\\"\\n  spellcheck=\\"false\\"\\n  value=\\"Storefront platform\\"\\n></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-edit"
    }
  }
}`,...ro.parameters?.docs?.source}}}})))()}var oo=t({Sample1:()=>co,Sample2:()=>lo,Sample3:()=>uo,__namedExportsOrder:()=>es,default:()=>so}),so,co,lo,uo,es;function ts(){return(ts=e((()=>{n(),so={render:r,title:`Components/Inputs/Multiselect`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`250`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:!1,name:`filter`,description:`A function that gets the typed text and returns the choices, in place of matching in the list.`,table:{category:`Settings`,type:{summary:`ComboFilter | null`,detail:`(query: string) => ComboResults | Promise<ComboResults>`}}},filterErrorText:{control:`text`,name:`filterErrorText`,description:'The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English.',table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loadingText:{control:`text`,name:`loadingText`,description:'The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English.',table:{category:`Settings`,type:{summary:`string`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English.',table:{category:`Settings`,type:{summary:`string`}}},noun:{control:`text`,name:`noun`,description:`A word for the chosen options, such as "files". The visible count then reads "3 files selected".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nounOne:{control:`text`,name:`nounOne`,description:`The word for one chosen option, such as "file". One chosen option then reads "1 file selected". Without it, one chosen option reads "1 selected".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`ComboEntry[]`,detail:`export type ComboEntry = ComboOption | ComboGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:`The name of the value column in the table of the data.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},values:{control:`object`,name:`values`,description:`The values of the chosen options.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-multiselect event cf-filter-error":{name:`cf-filter-error`,description:"When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.",control:!1,table:{category:`Events`,type:{summary:`{ text: string; error: Error; }`}}}},parameters:{docs:{description:{component:"A combobox that chooses several options. The chosen options show as removable tags inside the field. The list stays open while the user chooses, and each option shows a check box. The control submits one entry for each chosen value under its `name`. `values` is the list of chosen values. `options` and `filter` work as they do in [`cf-combobox`](?path=/docs/components-inputs-combobox--docs). The `value` attribute takes the same values as a comma separated list, for use without JavaScript.\n\n`<cf-multiselect>`"}},confection:{guidance:`## When to use

- The answer is any number of options from a list of 7 or more: accounts, projects, roles, environments.
- Users need to see everything they chose at once, and remove one option without opening the list.
- The list is long, or lives on a server and loads as the user types.

## When not to use

- The answer is any number of options from fewer than 7: use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs) options in a group.
- The answer is one option: use [\`combobox\`](?path=/docs/components-inputs-combobox--docs), [\`select\`](?path=/docs/components-inputs-select--docs), or [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The control filters a list of records on a page: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs), which holds controls such as this one.
- The user chooses rows in a table: use [\`selectable-table\`](?path=/docs/components-data-display-selectable-table--docs).

## Content rules

1. The label names the answer in plural, in sentence case with no colon: "Accounts with access".
2. The hint says what to choose: "Choose every account that needs to see this project."
3. A tag shows the full name of the option.
4. The remove button's name is "Remove" and the tag's name: "Remove Harbor Supply Company".
5. The count uses digits and the plural noun: "3 accounts selected".
6. The error states the fix: "Choose at least 1 account".

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The chosen options are a list named "Selected:" and the label. The hint and error are joined by \`aria-describedby\`.
- 1.4.1 Use of color: a chosen option has a filled check box with a check, and a tag.
- 2.1.1 Keyboard: typing narrows the list. Arrow Down and Arrow Up open the list and move through the options. Enter adds the active option, or removes it when it is chosen. Escape closes the list. In an empty input, Backspace removes the last tag, and Arrow Left moves to the remove buttons of the tags.
- 2.5.8 Target size: the field is 40 px tall. The remove button is 24 px wide and as tall as its tag.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 4.1.2 Name, role, value: the list has \`aria-multiselectable="true"\`, and each option has \`aria-selected\`.
- 4.1.3 Status messages: the status region announces each added or removed option and the count.
- ARIA pattern: Editable Combobox With List Autocomplete of the WAI-ARIA Authoring Practices, with a multiselectable listbox.

## Related items

- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): the single choice, and the list this control uses.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the choice of several from a short list.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): holds multiselect controls above a list of records.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.`,components:{"cf-multiselect":{attributes:{debounce:`debounce`,disabled:`disabled`,error:`error`,filterErrorText:`filter-error-text`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,loadingText:`loading-text`,name:`name`,noResultsText:`no-results-text`,noun:`noun`,nounOne:`noun-one`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,value:`value`,valueLabel:`value-label`},defaults:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,noun:``,nounOne:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,value:``,valueLabel:``,values:[]}}},events:[`cf-filter-error`]}}},co={name:`Two teams chosen`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Choose every team that needs to see this project.`,label:`Teams with access`,name:``,noun:`teams`,nounOne:`team`,open:!1,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`platform`,label:`Platform team`},{value:`security`,label:`Security team`},{value:`analytics`,label:`Analytics team`}],placeholder:``,required:!0,value:``,valueLabel:``,values:[`records`,`platform`],innerHTML:``},parameters:{confection:{tag:`cf-multiselect`}}},lo={name:`Open with groups`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Teams`,name:``,noun:`teams`,nounOne:`team`,open:!0,optional:!1,options:[{group:`Operations`,options:[{value:`platform`,label:`Platform team`},{value:`support`,label:`Support team`}]},{group:`Finance`,options:[{value:`billing`,label:`Billing team`},{value:`analytics`,label:`Analytics team`}]},{group:`Risk`,options:[{value:`security`,label:`Security team`},{value:`records`,label:`Records team`}]}],placeholder:``,required:!1,value:``,valueLabel:``,values:[`billing`],innerHTML:``},parameters:{confection:{tag:`cf-multiselect`}}},uo={name:`Empty with an error`,args:{debounce:250,disabled:!1,error:`Choose at least 1 team`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Teams with access`,name:``,noun:`teams`,nounOne:`team`,open:!0,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`platform`,label:`Platform team`},{value:`security`,label:`Security team`},{value:`analytics`,label:`Analytics team`}],placeholder:`Search teams`,required:!0,value:``,valueLabel:``,values:[],innerHTML:``},parameters:{confection:{tag:`cf-multiselect`}}},es=[`Sample1`,`Sample2`,`Sample3`],co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "Two teams chosen",
  "args": {
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Choose every team that needs to see this project.",
    "label": "Teams with access",
    "name": "",
    "noun": "teams",
    "nounOne": "team",
    "open": false,
    "optional": false,
    "options": [
      {
        "value": "records",
        "label": "Records team"
      },
      {
        "value": "billing",
        "label": "Billing team"
      },
      {
        "value": "support",
        "label": "Support team"
      },
      {
        "value": "platform",
        "label": "Platform team"
      },
      {
        "value": "security",
        "label": "Security team"
      },
      {
        "value": "analytics",
        "label": "Analytics team"
      }
    ],
    "placeholder": "",
    "required": true,
    "value": "",
    "valueLabel": "",
    "values": [
      "records",
      "platform"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-multiselect"
    }
  }
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "Open with groups",
  "args": {
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Teams",
    "name": "",
    "noun": "teams",
    "nounOne": "team",
    "open": true,
    "optional": false,
    "options": [
      {
        "group": "Operations",
        "options": [
          {
            "value": "platform",
            "label": "Platform team"
          },
          {
            "value": "support",
            "label": "Support team"
          }
        ]
      },
      {
        "group": "Finance",
        "options": [
          {
            "value": "billing",
            "label": "Billing team"
          },
          {
            "value": "analytics",
            "label": "Analytics team"
          }
        ]
      },
      {
        "group": "Risk",
        "options": [
          {
            "value": "security",
            "label": "Security team"
          },
          {
            "value": "records",
            "label": "Records team"
          }
        ]
      }
    ],
    "placeholder": "",
    "required": false,
    "value": "",
    "valueLabel": "",
    "values": [
      "billing"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-multiselect"
    }
  }
}`,...lo.parameters?.docs?.source}}},uo.parameters={...uo.parameters,docs:{...uo.parameters?.docs,source:{originalSource:`{
  "name": "Empty with an error",
  "args": {
    "debounce": 250,
    "disabled": false,
    "error": "Choose at least 1 team",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Teams with access",
    "name": "",
    "noun": "teams",
    "nounOne": "team",
    "open": true,
    "optional": false,
    "options": [
      {
        "value": "records",
        "label": "Records team"
      },
      {
        "value": "billing",
        "label": "Billing team"
      },
      {
        "value": "support",
        "label": "Support team"
      },
      {
        "value": "platform",
        "label": "Platform team"
      },
      {
        "value": "security",
        "label": "Security team"
      },
      {
        "value": "analytics",
        "label": "Analytics team"
      }
    ],
    "placeholder": "Search teams",
    "required": true,
    "value": "",
    "valueLabel": "",
    "values": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-multiselect"
    }
  }
}`,...uo.parameters?.docs?.source}}}})))()}var ns=t({Sample1:()=>is,Sample2:()=>as,Sample3:()=>os,__namedExportsOrder:()=>ss,default:()=>rs}),rs,is,as,os,ss;function cs(){return(cs=e((()=>{n(),rs={render:r,title:`Components/Inputs/Number input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},integer:{control:`boolean`,name:`integer`,description:`Accepts whole numbers only.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The largest number accepted.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The smallest number accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`}}},prefixText:{control:`text`,name:`prefixText`,description:`Short text shown before the value, such as a currency sign.`,table:{category:`Settings`,type:{summary:`string`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the value and blocks changes to it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the input: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},suffixText:{control:`text`,name:`suffixText`,description:`Short text shown after the value, such as a unit.`,table:{category:`Settings`,type:{summary:`string`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},width:{control:`text`,name:`width`,description:`The width of the input, as a number of characters the design system supports.`,table:{category:`Settings`,type:{summary:`string`}}}},parameters:{docs:{description:{component:`A single-line field for a number, with an optional prefix and suffix. It is a text field with a numeric keyboard and checks the number when the user leaves the field.

\`<cf-number-input>\``}},confection:{guidance:`## When to use

- Ask for an amount or a quantity: a budget in dollars, a retention period in days, a percentage, a count.
- Ask for a number with a unit or a currency sign, using a prefix or suffix.
- Ask for a number with a lowest or highest value that the user needs to hear about in plain words.

## When not to use

- The number is an identifier, such as a ZIP code, a phone number, or a cost center code. Use [\`text-input\`](?path=/docs/components-inputs-text-input--docs) with \`inputmode="numeric"\`, because identifiers keep leading zeros and are not quantities.
- The user picks an approximate value on a range: use [\`slider\`](?path=/docs/components-inputs-slider--docs), with this item beside it for an exact value.
- The number is a date or a time: use [\`date-input\`](?path=/docs/components-inputs-date-input--docs) or [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs).
- The user steps through a small count with plus and minus buttons. This system does not provide step buttons. Use this item and let the user type.

## Content rules

1. The label names the answer with its unit: "Monthly budget, in dollars".
2. The hint gives an example in the exact format: "For example, 12,500."
3. The error states the problem and the fix. The field reads a number with the group and decimal marks of the language of the page, so "1.250,5" in Spanish is 1250.5, and its examples are written in those marks. The built-in messages are "Enter a number using digits, such as 1,250 or 12.5", "Enter a whole number with no decimal part", "Enter a number that is 100 or more", and "Enter a number that is 500,000 or less".
4. Say the limits in plain words in the hint when they are not obvious: "Between 30 and 3,650 days."
5. Mark optional fields with "(optional)". Do not mark required fields with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 1.3.5 Identify input purpose: the field sets \`autocomplete="off"\` unless the consumer names a purpose.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 3.3.2 Labels or instructions: every input has a visible label and states its unit.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- ARIA pattern: native \`input\`. No ARIA role is added. The prefix and suffix are hidden from screen readers, so the unit is in the label.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field that this item is based on, and the item for number-like identifiers.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`slider\`](?path=/docs/components-inputs-slider--docs): picks an approximate number on a track.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the error message.`,components:{"cf-number-input":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,integer:`integer`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,placeholder:`placeholder`,prefixText:`prefix-text`,readonly:`readonly`,required:`required`,size:`size`,suffixText:`suffix-text`,value:`value`,width:`width`},defaults:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,integer:!1,label:``,name:``,optional:!1,readonly:!1,required:!1,size:`md`,value:``}}},events:[]}}},is={name:`Money amount with prefix`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Enter the amount for one month. For example, 12,500.`,integer:!1,label:`Monthly budget, in dollars`,name:``,optional:!1,readonly:!1,required:!0,size:`md`,value:`12,500`,prefixText:`$`,width:`10`,min:0,max:1e6,innerHTML:``},parameters:{confection:{tag:`cf-number-input`}}},as={name:`Whole number with suffix, small`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Logs are deleted after this many days.`,integer:!0,label:`Retention period, in days`,name:``,optional:!1,readonly:!1,required:!1,size:`sm`,value:`90`,suffixText:`days`,min:1,max:3650,width:`10`,innerHTML:``},parameters:{confection:{tag:`cf-number-input`}}},os={name:`With an error`,args:{disabled:!1,error:`Enter a number using digits, such as 99.9`,floatingLabel:!1,hideLabel:!1,hint:``,integer:!1,label:`Expected uptime, in percent`,name:``,optional:!1,readonly:!1,required:!0,size:`md`,value:`12k`,suffixText:`%`,width:`5`,min:0,max:100,innerHTML:``},parameters:{confection:{tag:`cf-number-input`}}},ss=[`Sample1`,`Sample2`,`Sample3`],is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
  "name": "Money amount with prefix",
  "args": {
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Enter the amount for one month. For example, 12,500.",
    "integer": false,
    "label": "Monthly budget, in dollars",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": true,
    "size": "md",
    "value": "12,500",
    "prefixText": "$",
    "width": "10",
    "min": 0,
    "max": 1000000,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-number-input"
    }
  }
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
  "name": "Whole number with suffix, small",
  "args": {
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Logs are deleted after this many days.",
    "integer": true,
    "label": "Retention period, in days",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": false,
    "size": "sm",
    "value": "90",
    "suffixText": "days",
    "min": 1,
    "max": 3650,
    "width": "10",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-number-input"
    }
  }
}`,...as.parameters?.docs?.source}}},os.parameters={...os.parameters,docs:{...os.parameters?.docs,source:{originalSource:`{
  "name": "With an error",
  "args": {
    "disabled": false,
    "error": "Enter a number using digits, such as 99.9",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "integer": false,
    "label": "Expected uptime, in percent",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": true,
    "size": "md",
    "value": "12k",
    "suffixText": "%",
    "width": "5",
    "min": 0,
    "max": 100,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-number-input"
    }
  }
}`,...os.parameters?.docs?.source}}}})))()}var ls=t({Sample1:()=>ds,Sample2:()=>ec,Sample3:()=>$,__namedExportsOrder:()=>tc,default:()=>us}),us,ds,ec,$,tc;function nc(){return(nc=e((()=>{n(),us={render:r,title:`Components/Inputs/One time code input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},characters:{control:`select`,options:[`digits`,`letters-and-digits`],name:`characters`,description:`Which characters the code can have.`,table:{category:`Settings`,type:{summary:`CodeCharacters`,detail:`export type CodeCharacters = 'digits' | 'letters-and-digits';`},defaultValue:{summary:`"digits"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},length:{control:`number`,name:`length`,description:`How many characters the code has.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`6`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A field for a security code that is sent to a person, with one box for each character. It is one native input, so a phone can fill it from a message, a whole code can be pasted, and a screen reader reads one field. Spaces, hyphens, and characters the code cannot have are taken out.

\`<cf-one-time-code-input>\``}},confection:{guidance:`## When to use

- Ask for a security code that was sent by text message, email, or phone call, or that an authenticator app shows.
- Ask for one of the backup codes a person saved, with \`characters="letters-and-digits"\`.

## When not to use

- The secret is one the person chose and uses again: use [\`password-input\`](?path=/docs/components-inputs-password-input--docs).
- The answer is an identifier with a known length, such as a ZIP code or an account number: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs) with a width.
- The length of the code can vary: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).

## Content rules

1. The label names the code in sentence case with no colon: "Security code".
2. The hint says where the code is and how long it is: "Enter the 6 digits we sent to the phone number ending in 42."
3. The error says what is wrong and what to do: "This code has expired. Ask for a new code."
4. Put a way to get a new code beside the field: "Send a new code".
5. When the page continues by itself after the last character, say so in the hint.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 1.3.5 Identify input purpose: the input has \`autocomplete="one-time-code"\`, so a phone offers the code from the message.
- 3.3.8 Accessible authentication: the code can be pasted whole, with or without spaces and hyphens.
- 4.1.2 Name, role, value: it is one native text input. The boxes are drawing only and are hidden from screen readers.
- 2.1.1 Keyboard: the arrow keys, Backspace, and selection work as in every text field.
- 3.2.2 On input: the element moves the focus nowhere. A page that continues on \`cf-complete\` states that in the hint.
- 2.5.8 Target size: the field is 48 px tall.

## Related items

- [\`password-input\`](?path=/docs/components-inputs-password-input--docs): a secret the person uses again.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): an identifier or a code whose length varies.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.`,components:{"cf-one-time-code-input":{attributes:{characters:`characters`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,length:`length`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{characters:`digits`,disabled:!1,error:``,hideLabel:!1,hint:``,label:``,length:6,name:``,optional:!1,required:!1,value:``}}},events:[]}}},ds={name:`Sign in code`,args:{characters:`digits`,disabled:!1,error:``,hideLabel:!1,hint:`Enter the 6 digits we sent to the phone number ending in 42.`,label:`Security code`,length:6,name:``,optional:!1,required:!0,value:`304`,innerHTML:``},parameters:{confection:{tag:`cf-one-time-code-input`}}},ec={name:`Code that has expired`,args:{characters:`digits`,disabled:!1,error:`This code has expired. Ask for a new code.`,hideLabel:!1,hint:``,label:`Security code`,length:6,name:``,optional:!1,required:!1,value:`304118`,innerHTML:``},parameters:{confection:{tag:`cf-one-time-code-input`}}},$={name:`Backup code of letters and digits`,args:{characters:`letters-and-digits`,disabled:!1,error:``,hideLabel:!1,hint:`Enter one of the 8 character codes you saved.`,label:`Backup code`,length:8,name:``,optional:!1,required:!1,value:`K7QP`,innerHTML:``},parameters:{confection:{tag:`cf-one-time-code-input`}}},tc=[`Sample1`,`Sample2`,`Sample3`],ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
  "name": "Sign in code",
  "args": {
    "characters": "digits",
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Enter the 6 digits we sent to the phone number ending in 42.",
    "label": "Security code",
    "length": 6,
    "name": "",
    "optional": false,
    "required": true,
    "value": "304",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-one-time-code-input"
    }
  }
}`,...ds.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
  "name": "Code that has expired",
  "args": {
    "characters": "digits",
    "disabled": false,
    "error": "This code has expired. Ask for a new code.",
    "hideLabel": false,
    "hint": "",
    "label": "Security code",
    "length": 6,
    "name": "",
    "optional": false,
    "required": false,
    "value": "304118",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-one-time-code-input"
    }
  }
}`,...ec.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Backup code of letters and digits",
  "args": {
    "characters": "letters-and-digits",
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Enter one of the 8 character codes you saved.",
    "label": "Backup code",
    "length": 8,
    "name": "",
    "optional": false,
    "required": false,
    "value": "K7QP",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-one-time-code-input"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var rc=t({Sample1:()=>ac,Sample2:()=>oc,Sample3:()=>sc,__namedExportsOrder:()=>cc,default:()=>ic}),ic,ac,oc,sc,cc;function lc(){return(lc=e((()=>{n(),ic={render:r,title:`Components/Inputs/Password input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"current-password"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxlength:{control:`number`,name:`maxlength`,description:`The most characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},minlength:{control:`number`,name:`minlength`,description:`The fewest characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},shown:{control:`boolean`,name:`shown`,description:`Shows the typed characters as text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A single-line field for a password. It hides the typed characters, and a Show button reveals them.

\`<cf-password-input>\``}},confection:{guidance:`## When to use

- Sign in to an application that keeps its own accounts.
- Create or change a password.
- Ask for a secret that the user types and that must not stay on screen, such as a one-time passcode.

## When not to use

- The answer is not secret: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).
- The application signs in through company single sign-on. Send the user to the identity provider and do not ask for a password in the application.
- The password has several rules, and the user must see which ones are met: put this item inside [\`password-strength\`](?path=/docs/components-inputs-password-strength--docs).

## Content rules

1. The label is "Password", "Current password", or "New password".
2. The hint states every rule before the user types: "Use at least 12 characters. A phrase of 4 or more words works well."
3. The error states the problem and the fix: "Enter a password that is at least 12 characters".
4. Do not say which of the user name or the password was wrong on a sign-in. Say "The user name or password is not correct".
5. The toggle text is "Show" and "Hide". Do not use an icon alone.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 1.3.5 Identify input purpose: \`autocomplete\` is \`current-password\` or \`new-password\`, so password managers recognize the field.
- 3.3.8 Accessible authentication (minimum): the field accepts paste and autofill, and does not require the user to remember or transcribe a value beyond the password.
- 4.1.2 Name, role, value: the toggle has the name "Show password" or "Hide password". Its visible text "Show" or "Hide" is part of that name.
- 4.1.3 Status messages: the polite status message announces the new state.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error starts with "Error:" for screen readers and sets \`aria-invalid="true"\`.
- 2.4.7 Focus visible: the focus ring meets 3:1 on the input and the toggle.
- ARIA pattern: native \`input\` and \`button\`. The toggle sets \`aria-controls\` to the input. It does not use \`aria-pressed\`, because its text changes.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field that this item is based on.
- [\`password-strength\`](?path=/docs/components-inputs-password-strength--docs): the rules of a new password, each marked when it is met.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`button\`](?path=/docs/components-actions-button--docs): the toggle.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.`,components:{"cf-password-input":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,maxlength:`maxlength`,minlength:`minlength`,name:`name`,optional:`optional`,required:`required`,shown:`shown`,value:`value`},defaults:{autocomplete:`current-password`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,optional:!1,required:!1,shown:!1,value:``}}},events:[]}}},ac={name:`Sign in`,args:{autocomplete:`current-password`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Password`,name:``,optional:!1,required:!0,shown:!1,value:``,innerHTML:``},parameters:{confection:{tag:`cf-password-input`}}},oc={name:`New password with rules`,args:{autocomplete:`new-password`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Use at least 12 characters. A phrase of 4 or more words works well.`,label:`New password`,name:``,optional:!1,required:!0,shown:!1,value:``,minlength:12,innerHTML:``},parameters:{confection:{tag:`cf-password-input`}}},sc={name:`Shown, with an error`,args:{autocomplete:`current-password`,disabled:!1,error:`Enter a password that is at least 12 characters`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Password`,name:``,optional:!1,required:!0,shown:!0,value:`summer2026`,innerHTML:``},parameters:{confection:{tag:`cf-password-input`}}},cc=[`Sample1`,`Sample2`,`Sample3`],ac.parameters={...ac.parameters,docs:{...ac.parameters?.docs,source:{originalSource:`{
  "name": "Sign in",
  "args": {
    "autocomplete": "current-password",
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Password",
    "name": "",
    "optional": false,
    "required": true,
    "shown": false,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-password-input"
    }
  }
}`,...ac.parameters?.docs?.source}}},oc.parameters={...oc.parameters,docs:{...oc.parameters?.docs,source:{originalSource:`{
  "name": "New password with rules",
  "args": {
    "autocomplete": "new-password",
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Use at least 12 characters. A phrase of 4 or more words works well.",
    "label": "New password",
    "name": "",
    "optional": false,
    "required": true,
    "shown": false,
    "value": "",
    "minlength": 12,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-password-input"
    }
  }
}`,...oc.parameters?.docs?.source}}},sc.parameters={...sc.parameters,docs:{...sc.parameters?.docs,source:{originalSource:`{
  "name": "Shown, with an error",
  "args": {
    "autocomplete": "current-password",
    "disabled": false,
    "error": "Enter a password that is at least 12 characters",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Password",
    "name": "",
    "optional": false,
    "required": true,
    "shown": true,
    "value": "summer2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-password-input"
    }
  }
}`,...sc.parameters?.docs?.source}}}})))()}var uc=t({Sample1:()=>el,Sample2:()=>tl,Sample3:()=>nl,__namedExportsOrder:()=>rl,default:()=>dc}),dc,el,tl,nl,rl;function il(){return(il=e((()=>{n(),dc={render:r,title:`Components/Inputs/Password strength`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},for:{control:`text`,name:`for`,description:`The id of the password field.`,table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:'The line above the rules. Without it, the text `passwordRules` of the language of the page: "Your password must have:" in English.',table:{category:`Settings`,type:{summary:`string`}}},rules:{control:`object`,name:`rules`,description:`The rules, in the order they are shown.`,table:{category:`Settings`,type:{summary:`PasswordRule[]`,detail:`export interface PasswordRule {
  /** The rule as the user reads it, for example "At least 12 characters". */
  text: string;
  /** A regular expression that is found in a password that meets the rule, for example \`.{12,}\` or \`[0-9]\`. */
  pattern: string;
}`},defaultValue:{summary:`[]`}}},"cf-password-strength slot ":{name:`default`,description:"The password field, when this element wraps the field instead of naming it with `for`.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"The rules of a password field, each marked as the password meets it. It reads the field it names with `for`, or the field it wraps. It does not keep the password, and it does not guess how hard the password is to crack.\n\n`<cf-password-strength>`"}},confection:{guidance:`## When to use

- The user creates or changes a password, and the application refuses a password that does not meet its rules.
- The rules can be checked in the browser: a length, or a kind of character that must be there.

## When not to use

- The user signs in with a password that already exists. Use [\`password-input\`](?path=/docs/components-inputs-password-input--docs) alone.
- There is one rule and it is short. State it in the hint of the [\`password-input\`](?path=/docs/components-inputs-password-input--docs).
- The page wants to say how strong a password is. This item says which rules are met. It does not estimate how long a password takes to crack.
- The rule needs a server, such as "not in a list of stolen passwords". Show the result as the error of the field.

## Content rules

1. Show every rule that the application enforces and no others. A password that meets every rule shown must be accepted.
2. Write each rule so that it completes the heading: "Your password must have:" and then "At least 12 characters", "A number".
3. Prefer one rule about length to several rules about kinds of characters. A long phrase is easier to remember and harder to guess.
4. Do not repeat the rules in the hint of the field.
5. When the user submits a password that does not meet the rules, the error of the field says what to fix: "Enter a password that is at least 12 characters".
6. Check the rules again on the server. This item shows them and does not stop the form.

## Accessibility

- 1.3.1 Info and relationships: the rules are a list that is named by its heading.
- 1.4.1 Use of color: a met rule has a check mark and an unmet rule has an empty ring. A screen reader hears "met" or "not met yet" after each rule.
- 3.3.2 Labels or instructions: the rules are on the page before the user types.
- 4.1.3 Status messages: a polite message says how many rules are met after a pause in typing, not on each key press. It never says the password.
- ARIA pattern: a live region (\`aria-live="polite"\`) in a hidden paragraph.

## Related items

- [\`password-input\`](?path=/docs/components-inputs-password-input--docs): the field that this item reads.
- [\`character-count\`](?path=/docs/components-inputs-character-count--docs): the characters left in a field with a limit.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the error of one field.`,components:{"cf-password-strength":{attributes:{for:`for`,heading:`heading`},defaults:{rules:[]}}},events:[]}}},el={name:`Wrapping a field, 2 of 3 rules met`,args:{rules:[{text:`At least 12 characters`,pattern:`.{12,}`},{text:`A number`,pattern:`[0-9]`},{text:`A letter`,pattern:`\\p{L}`}],innerHTML:`<cf-password-input
  label="New password"
  autocomplete="new-password"
  value="maple7"
></cf-password-input>`},parameters:{confection:{tag:`cf-password-strength`}}},tl={name:`Every rule met`,args:{rules:[{text:`At least 12 characters`,pattern:`.{12,}`},{text:`A number`,pattern:`[0-9]`},{text:`A letter`,pattern:`\\p{L}`}],innerHTML:`<cf-password-input
  label="New password"
  autocomplete="new-password"
  value="maple river 7 lantern"
></cf-password-input>`},parameters:{confection:{tag:`cf-password-strength`}}},nl={name:`For a field by id, with its own heading`,args:{rules:[{text:`Exactly 6 digits, and no other characters`,pattern:`^[0-9]{6}$`}],for:`sample-passcode`,heading:`Choose a passcode with:`,innerHTML:``},parameters:{confection:{tag:`cf-password-strength`}}},rl=[`Sample1`,`Sample2`,`Sample3`],el.parameters={...el.parameters,docs:{...el.parameters?.docs,source:{originalSource:`{
  "name": "Wrapping a field, 2 of 3 rules met",
  "args": {
    "rules": [
      {
        "text": "At least 12 characters",
        "pattern": ".{12,}"
      },
      {
        "text": "A number",
        "pattern": "[0-9]"
      },
      {
        "text": "A letter",
        "pattern": "\\\\p{L}"
      }
    ],
    "innerHTML": "<cf-password-input\\n  label=\\"New password\\"\\n  autocomplete=\\"new-password\\"\\n  value=\\"maple7\\"\\n></cf-password-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-password-strength"
    }
  }
}`,...el.parameters?.docs?.source}}},tl.parameters={...tl.parameters,docs:{...tl.parameters?.docs,source:{originalSource:`{
  "name": "Every rule met",
  "args": {
    "rules": [
      {
        "text": "At least 12 characters",
        "pattern": ".{12,}"
      },
      {
        "text": "A number",
        "pattern": "[0-9]"
      },
      {
        "text": "A letter",
        "pattern": "\\\\p{L}"
      }
    ],
    "innerHTML": "<cf-password-input\\n  label=\\"New password\\"\\n  autocomplete=\\"new-password\\"\\n  value=\\"maple river 7 lantern\\"\\n></cf-password-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-password-strength"
    }
  }
}`,...tl.parameters?.docs?.source}}},nl.parameters={...nl.parameters,docs:{...nl.parameters?.docs,source:{originalSource:`{
  "name": "For a field by id, with its own heading",
  "args": {
    "rules": [
      {
        "text": "Exactly 6 digits, and no other characters",
        "pattern": "^[0-9]{6}$"
      }
    ],
    "for": "sample-passcode",
    "heading": "Choose a passcode with:",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-password-strength"
    }
  }
}`,...nl.parameters?.docs?.source}}}})))()}var al=t({Sample1:()=>sl,Sample2:()=>cl,Sample3:()=>ll,__namedExportsOrder:()=>ul,default:()=>ol}),ol,sl,cl,ll,ul;function dl(){return(dl=e((()=>{n(),ol={render:r,title:`Components/Inputs/Period picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},end:{control:`text`,name:`end`,description:`The end date of the period, as year-month-day.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideStatement:{control:`boolean`,name:`hideStatement`,description:`Leaves out the period in words under the controls.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label. Empty means the day the fiscal year starts, in the language of the page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label. Empty means "Period" in the language of the page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},preset:{control:`select`,options:[`last-7-days`,`last-30-days`,`this-month`,`last-month`,`this-fiscal-year`,`last-fiscal-year`,`custom`],name:`preset`,description:`The chosen preset: last-7-days, last-30-days, this-month, last-month, this-fiscal-year, last-fiscal-year, or custom.`,table:{category:`Settings`,type:{summary:`PeriodPickerPreset`,detail:`export type PeriodPickerPreset = 'last-7-days' | 'last-30-days' | 'this-month' | 'last-month' | 'this-fiscal-year' | 'last-fiscal-year' | 'custom';`},defaultValue:{summary:`"last-30-days"`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The start date of the period, as year-month-day.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-period-picker event cf-period-change":{name:`cf-period-change`,description:'When a new period applies. `detail` is `{ start, end, label, preset }`, where `start` and `end` are ISO dates and `label` is the period in words, such as "October 1, 2026 to October 30, 2026 (this month)".',control:!1,table:{category:`Events`,type:{summary:`{ start: string; end: string; label: string; preset: PeriodPickerPreset; }`}}},"cf-period-picker event cf-period-invalid":{name:`cf-period-invalid`,description:'When the user chooses "Apply period" and the custom range has a problem. `detail.errors` lists `{ field, message }`.',control:!1,table:{category:`Events`,type:{summary:`{ errors: { field: string; message: string; }[]; }`}}}},parameters:{docs:{description:{component:'The reporting period control of the period selection pattern. The user picks a preset (Last 7 days, Last 30 days, This month, Last month, This fiscal year, Last fiscal year) or a custom range with the date range picker. A preset applies at once. A custom range applies when the user chooses "Apply period". The control states the period in words under the controls. Today is the current date in the time zone of `time-zone` (an IANA name such as "Europe/Paris"), or in the reader\'s time zone when `time-zone` is not set. The control submits 2 ISO dates under the names `<name>-start` and `<name>-end`.\n\n`<cf-period-picker>`'}},confection:{guidance:'## When to use\n\n- Reports and dashboards of spend, usage, findings, or request volume over a time period.\n- Any page where the same numbers change when the period changes.\n\n## When not to use\n\n- The user enters 1 date in a form: use [`date-picker`](?path=/docs/components-inputs-date-picker--docs) or [`date-input`](?path=/docs/components-inputs-date-input--docs).\n- The user enters a start and an end date in a form with no presets: use [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs).\n- The page reports one fixed period: print the period as a statement and show no control.\n- The list is filtered by something other than time: use [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs).\n\n## Content rules\n\n1. The label is "Period". The preset names are "Last 7 days", "Last 30 days", "This month", "Last month", "This fiscal year", "Last fiscal year", and "Custom range".\n2. The statement uses full month names and 4-digit years: "October 1, 2026 to October 30, 2026". A whole calendar month reads "September 2026".\n3. A preset adds its name in parentheses: "January 1, 2026 to October 30, 2026 (this fiscal year, fiscal year 2026)".\n4. A fiscal year is written "fiscal year 2026". The hint says "The company fiscal year starts January 1."\n5. The messages are the messages of [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs), with the end limit "The end date cannot be after today, October 30, 2026" and the length limit "The range cannot be longer than 366 days. Choose a shorter range."\n6. The page repeats the statement as the caption or heading of its data, so screen reader and printed output match.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the select has a visible `label`. The custom range is a `fieldset` with 2 labelled fields. The hint is joined to the select by `aria-describedby`.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the field, the problem, and the format.\n- 3.3.2 Labels or instructions: the date format is in the hint at all times.\n- 4.1.3 Status messages: a status region announces the new period after the data changes, and not on first load.\n- 2.1.1 Keyboard: every control works with the keyboard alone.\n- 2.5.8 Target size: every control is at least 32 px, and the select and fields are 40 px.\n- ARIA pattern: native `select`, `fieldset`, `input`, and `button`, with the Date Picker Dialog pattern inside [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs).\n\n## Related items\n\n- [`period-selection`](?path=/docs/components-inputs-period-selection--docs): the component that defines the presets and the page around the control.\n- [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs): the custom range.\n- [`select`](?path=/docs/components-inputs-select--docs), [`button`](?path=/docs/components-actions-button--docs), [`error-summary`](?path=/docs/components-inputs-error-summary--docs): the parts around it.\n- [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs): filters that apply together with the period.',components:{"cf-period-picker":{attributes:{disabled:`disabled`,end:`end`,error:`error`,hideLabel:`hide-label`,hideStatement:`hide-statement`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,preset:`preset`,required:`required`,start:`start`,timeZone:`time-zone`,today:`today`,value:`value`},defaults:{disabled:!1,end:``,error:``,hideLabel:!1,hideStatement:!1,hint:``,label:``,name:``,optional:!1,preset:`last-30-days`,required:!1,start:``,timeZone:``,today:``,value:``}}},events:[`cf-period-change`,`cf-period-invalid`]}}},sl={name:`This fiscal year`,args:{disabled:!1,end:``,error:``,hideLabel:!1,hideStatement:!1,hint:``,label:``,name:``,optional:!1,preset:`this-fiscal-year`,required:!1,start:``,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-period-picker`}}},cl={name:`Custom range`,args:{disabled:!1,end:`2026-10-15`,error:``,hideLabel:!1,hideStatement:!1,hint:``,label:`Reporting period`,name:``,optional:!1,preset:`custom`,required:!1,start:`2026-08-01`,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-period-picker`}}},ll={name:`Last month, statement hidden`,args:{disabled:!1,end:``,error:``,hideLabel:!1,hideStatement:!0,hint:`Choose the period the table shows.`,label:`Spend period`,name:``,optional:!1,preset:`last-month`,required:!1,start:``,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-period-picker`}}},ul=[`Sample1`,`Sample2`,`Sample3`],sl.parameters={...sl.parameters,docs:{...sl.parameters?.docs,source:{originalSource:`{
  "name": "This fiscal year",
  "args": {
    "disabled": false,
    "end": "",
    "error": "",
    "hideLabel": false,
    "hideStatement": false,
    "hint": "",
    "label": "",
    "name": "",
    "optional": false,
    "preset": "this-fiscal-year",
    "required": false,
    "start": "",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-period-picker"
    }
  }
}`,...sl.parameters?.docs?.source}}},cl.parameters={...cl.parameters,docs:{...cl.parameters?.docs,source:{originalSource:`{
  "name": "Custom range",
  "args": {
    "disabled": false,
    "end": "2026-10-15",
    "error": "",
    "hideLabel": false,
    "hideStatement": false,
    "hint": "",
    "label": "Reporting period",
    "name": "",
    "optional": false,
    "preset": "custom",
    "required": false,
    "start": "2026-08-01",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-period-picker"
    }
  }
}`,...cl.parameters?.docs?.source}}},ll.parameters={...ll.parameters,docs:{...ll.parameters?.docs,source:{originalSource:`{
  "name": "Last month, statement hidden",
  "args": {
    "disabled": false,
    "end": "",
    "error": "",
    "hideLabel": false,
    "hideStatement": true,
    "hint": "Choose the period the table shows.",
    "label": "Spend period",
    "name": "",
    "optional": false,
    "preset": "last-month",
    "required": false,
    "start": "",
    "timeZone": "",
    "today": "2026-10-30",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-period-picker"
    }
  }
}`,...ll.parameters?.docs?.source}}}})))()}var eu=t({Sample1:()=>nu,Sample2:()=>ru,Sample3:()=>iu,__namedExportsOrder:()=>au,default:()=>tu}),tu,nu,ru,iu,au;function ou(){return(ou=e((()=>{n(),tu={render:r,title:`Components/Inputs/Period selection`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},from:{control:`text`,name:`from`,description:`The start of a custom range, as typed text such as 07/01/2026.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},label:{control:`text`,name:`label`,description:'The accessible name of the period controls. Without it, the text `reportingPeriod` of the language of the page: "Reporting period" in English.',table:{category:`Settings`,type:{summary:`string`}}},period:{control:`text`,name:`period`,description:`The chosen period: a preset value or custom.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"last30"`}}},presets:{control:`object`,name:`presets`,description:`The choices of the period field, each with a value and a label.`,table:{category:`Settings`,type:{summary:`PeriodPreset[]`,detail:`export interface PeriodPreset {
  value: string;
  label: string;
}`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},to:{control:`text`,name:`to`,description:`The end of a custom range, as typed text such as 10/30/2026.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-period-selection slot ":{name:`default`,description:`The data under the controls: the numbers, chart, or table that the period controls.`,control:!1,table:{category:`Slots`}},"cf-period-selection event cf-period-change":{name:`cf-period-change`,description:"When the shown period changes, and once when the element first shows a period. Detail: `{ start, end, label, period }`. `start` and `end` are ISO dates, `label` is the period in words, and `period` is the preset or `custom`.",control:!1,table:{category:`Events`,type:{summary:`{ start: string; end: string; label: string; period: string; }`}}}},parameters:{docs:{description:{component:'Period selection lets a user choose the time period a page reports on, and states that period in words above the data. The user picks a preset, or "Custom range" and types two dates. The data is the content between the tags. The element does not know the data: it fires `cf-period-change` with the new range, and the page puts the matching numbers between the tags. Today is the current date in the time zone of `time-zone` (an IANA name such as "Europe/Paris"), or in the reader\'s time zone when `time-zone` is not set, unless `today` is set.\n\n`<cf-period-selection>`'}},confection:{guidance:`## When to use

- Reports and dashboards: spend, usage, findings, or request volume over a time period.
- Exports that cover a time period, which use the period that is on screen.
- Any page where the same numbers change when the period changes.

## When not to use

- Entering a single date in a form, such as a project start date: use a date text input with the [\`form-field\`](?path=/docs/components-inputs-form-field--docs) rules.
- Filtering a list by something other than time: use [\`filtering-and-search\`](?path=/docs/components-inputs-filtering-and-search--docs).
- Showing a fixed period that the user cannot change, such as a monthly invoice: print the period as a statement and show no controls.

## Content rules

1. The statement uses full month names and 4-digit years: "October 1, 2026 to October 30, 2026". When the period is a whole calendar month, the statement writes "September 2026".
2. A preset adds its name in parentheses: "January 1, 2026 to October 30, 2026 (this fiscal year, fiscal year 2026)".
3. A fiscal year is written "fiscal year 2026" and the page says once that it starts January 1. The select hint says "The company fiscal year starts January 1."
4. The select label is "Period". The preset names are "Last 7 days", "Last 30 days", "This month", "Last month", "This fiscal year", and "Custom range".
5. The statement is also the caption or heading of the data, so a screen reader user and a printed page get the same words.
6. When the source data is not complete through the end date, the statement adds one sentence: "Billing data is complete through October 28, 2026."
7. Error messages state the fix and the format. They do not blame the user.
8. The statement is drawn by the element from the period, so it is never an attribute. The data is the content between the tags, and the labels of the controls are fixed.

## Accessibility

- 1.3.1 Info and relationships: the controls are in a \`form\` labelled "Reporting period". Each field has a visible label above it and a hint tied to it with \`aria-describedby\`. The statement is a real heading element. The \`heading-level\` setting (1 to 6, default 2) gives it the level that fits the page outline.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the field, the problem, and the format.
- 3.3.2 Labels or instructions: the date format is in the hint, not only in a placeholder.
- 4.1.3 Status messages: the live region (\`role="status"\`) announces "Showing October 1 to October 30, 2026" after the data changes. It is not announced on first load.
- 2.1.1 Keyboard: every control works with the keyboard alone, and no control uses a gesture.
- 2.5.8 Target size: every control is at least 24 by 24 CSS pixels.
- ARIA pattern: None. The controls are native.

## Related items

- [\`filtering-and-search\`](?path=/docs/components-inputs-filtering-and-search--docs): filters that apply together with the period.
- [\`drill-down\`](?path=/docs/components-data-display-drill-down--docs): carries the period to the next level.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`button\`](?path=/docs/components-actions-button--docs), [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): the parts.
- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): shows the period above its stat blocks.`,components:{"cf-period-selection":{attributes:{from:`from`,headingLevel:`heading-level`,label:`label`,period:`period`,timeZone:`time-zone`,to:`to`,today:`today`},defaults:{from:``,headingLevel:2,period:`last30`,timeZone:``,to:``,today:``}}},events:[`cf-period-change`]}}},nu={name:`Last 30 days with data`,args:{from:``,headingLevel:2,period:`last30`,timeZone:``,to:``,today:`2026-10-30`,innerHTML:`<table>
  <thead>
    <tr>
      <th scope="col">Month</th>
      <th scope="col">Spend</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>August</td>
      <td>$43,880</td>
    </tr>
    <tr>
      <td>September</td>
      <td>$44,530</td>
    </tr>
    <tr>
      <td>October</td>
      <td>$47,120</td>
    </tr>
  </tbody>
</table>`},parameters:{confection:{tag:`cf-period-selection`}}},ru={name:`This fiscal year`,args:{from:``,headingLevel:3,period:`fiscal`,timeZone:``,to:``,today:`2026-10-30`,label:`Cloud spend period`,innerHTML:`<p>Spend is shown for the fiscal year to date.</p>`},parameters:{confection:{tag:`cf-period-selection`}}},iu={name:`Custom range`,args:{from:`08/15/2026`,headingLevel:2,period:`custom`,timeZone:``,to:`10/15/2026`,today:`2026-10-30`,innerHTML:`<table>
  <thead>
    <tr>
      <th scope="col">Month</th>
      <th scope="col">Spend</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>August</td>
      <td>$43,880</td>
    </tr>
    <tr>
      <td>September</td>
      <td>$44,530</td>
    </tr>
    <tr>
      <td>October</td>
      <td>$47,120</td>
    </tr>
  </tbody>
</table>`},parameters:{confection:{tag:`cf-period-selection`}}},au=[`Sample1`,`Sample2`,`Sample3`],nu.parameters={...nu.parameters,docs:{...nu.parameters?.docs,source:{originalSource:`{
  "name": "Last 30 days with data",
  "args": {
    "from": "",
    "headingLevel": 2,
    "period": "last30",
    "timeZone": "",
    "to": "",
    "today": "2026-10-30",
    "innerHTML": "<table>\\n  <thead>\\n    <tr>\\n      <th scope=\\"col\\">Month</th>\\n      <th scope=\\"col\\">Spend</th>\\n    </tr>\\n  </thead>\\n  <tbody>\\n    <tr>\\n      <td>August</td>\\n      <td>$43,880</td>\\n    </tr>\\n    <tr>\\n      <td>September</td>\\n      <td>$44,530</td>\\n    </tr>\\n    <tr>\\n      <td>October</td>\\n      <td>$47,120</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-period-selection"
    }
  }
}`,...nu.parameters?.docs?.source}}},ru.parameters={...ru.parameters,docs:{...ru.parameters?.docs,source:{originalSource:`{
  "name": "This fiscal year",
  "args": {
    "from": "",
    "headingLevel": 3,
    "period": "fiscal",
    "timeZone": "",
    "to": "",
    "today": "2026-10-30",
    "label": "Cloud spend period",
    "innerHTML": "<p>Spend is shown for the fiscal year to date.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-period-selection"
    }
  }
}`,...ru.parameters?.docs?.source}}},iu.parameters={...iu.parameters,docs:{...iu.parameters?.docs,source:{originalSource:`{
  "name": "Custom range",
  "args": {
    "from": "08/15/2026",
    "headingLevel": 2,
    "period": "custom",
    "timeZone": "",
    "to": "10/15/2026",
    "today": "2026-10-30",
    "innerHTML": "<table>\\n  <thead>\\n    <tr>\\n      <th scope=\\"col\\">Month</th>\\n      <th scope=\\"col\\">Spend</th>\\n    </tr>\\n  </thead>\\n  <tbody>\\n    <tr>\\n      <td>August</td>\\n      <td>$43,880</td>\\n    </tr>\\n    <tr>\\n      <td>September</td>\\n      <td>$44,530</td>\\n    </tr>\\n    <tr>\\n      <td>October</td>\\n      <td>$47,120</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-period-selection"
    }
  }
}`,...iu.parameters?.docs?.source}}}})))()}var su=t({Sample1:()=>lu,Sample2:()=>uu,Sample3:()=>du,__namedExportsOrder:()=>ed,default:()=>cu}),cu,lu,uu,du,ed;function td(){return(td=e((()=>{n(),cu={render:r,title:`Components/Inputs/Radio group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},inline:{control:`boolean`,name:`inline`,description:`Lays the options out in one row. It applies to short lists only.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, each with a value, a label, and optionally a hint and a disabled flag.`,table:{category:`Settings`,type:{summary:`RadioOption[]`,detail:`export interface RadioOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A group of options of which exactly one is chosen. The group is a fieldset with a legend, and each option is a native radio button, so the arrow keys move and select as they do in any browser.

\`<cf-radio-group>\``}},confection:{guidance:`## When to use

- The user must choose one option from 2 to 6 options, and seeing all of them helps the choice.
- An option needs a short explanation under its label.

## When not to use

- 7 or more options: use [\`select\`](?path=/docs/components-inputs-select--docs) or [\`combobox\`](?path=/docs/components-inputs-combobox--docs).
- The user may choose more than one: use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs) in a group.
- The answer is yes or no for a single setting: use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs) or [\`switch\`](?path=/docs/components-inputs-switch--docs).
- The choice switches a view and does not set a value: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs), or [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`.

## Content rules

1. The legend asks the question in sentence case: "Which environment is this for?".
2. Option labels are short, sentence case, and different from each other in their first words.
3. List the options in an order the user expects: the most common first, or a natural order such as dev, test, prod.
4. Use an option hint for an explanation of one or two sentences. Do not use it for instructions that every user needs.
5. The error states the problem and the fix: "Select the environment this project is for".
6. Mark the group as optional with "(optional)" in the legend. Do not mark required groups with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the options sit in a \`fieldset\` named by a \`legend\`. The group hint and error are joined to the fieldset by \`aria-describedby\`. An option hint is joined to its radio.
- 1.4.1 Use of color: the dot shows the selected option in addition to color.
- 1.4.11 Non-text contrast: the circle border meets 3:1 against the surface in both modes.
- 2.1.1 Keyboard: the arrow keys move and select, with one tab stop for the group.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): each row is the target, at least 24 by 24 px.
- 3.3.1 Error identification: the error states the problem, starts with "Error:" for screen readers.
- ARIA pattern: native \`input type="radio"\` in a \`fieldset\`. No ARIA role is added. This is the radio group pattern of WAI-ARIA Authoring Practices, which native radios already provide.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the legend, hint, and error structure.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the error message.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): any number of choices. [\`select\`](?path=/docs/components-inputs-select--docs): 7 or more options.`,components:{"cf-radio-group":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,inline:`inline`,label:`label`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!1,label:``,name:``,optional:!1,options:[],required:!1,value:``}}},events:[]}}},lu={name:`Environment choice`,args:{disabled:!1,error:``,hideLabel:!1,hint:`You can add the others later.`,inline:!1,label:`Which environment is this for?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-radio-group`}}},uu={name:`Inline with a chosen value`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!0,label:`Which environment is this for?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!1,value:`test`,innerHTML:``},parameters:{confection:{tag:`cf-radio-group`}}},du={name:`Hints, a disabled option, and an error`,args:{disabled:!1,error:`Select how to be notified`,hideLabel:!1,hint:``,inline:!1,label:`How should we notify you about findings?`,name:``,optional:!1,options:[{value:`immediate`,label:`Right away`,hint:`One email for each high or critical finding.`},{value:`daily`,label:`Daily summary`,hint:`One email at 7 AM UTC.`},{value:`weekly`,label:`Weekly summary`,hint:`Not available until the agreement is renewed in 2027.`,disabled:!0}],required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-radio-group`}}},ed=[`Sample1`,`Sample2`,`Sample3`],lu.parameters={...lu.parameters,docs:{...lu.parameters?.docs,source:{originalSource:`{
  "name": "Environment choice",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "You can add the others later.",
    "inline": false,
    "label": "Which environment is this for?",
    "name": "",
    "optional": false,
    "options": [
      {
        "value": "dev",
        "label": "Development"
      },
      {
        "value": "test",
        "label": "Test"
      },
      {
        "value": "prod",
        "label": "Production"
      }
    ],
    "required": true,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radio-group"
    }
  }
}`,...lu.parameters?.docs?.source}}},uu.parameters={...uu.parameters,docs:{...uu.parameters?.docs,source:{originalSource:`{
  "name": "Inline with a chosen value",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "inline": true,
    "label": "Which environment is this for?",
    "name": "",
    "optional": false,
    "options": [
      {
        "value": "dev",
        "label": "Development"
      },
      {
        "value": "test",
        "label": "Test"
      },
      {
        "value": "prod",
        "label": "Production"
      }
    ],
    "required": false,
    "value": "test",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radio-group"
    }
  }
}`,...uu.parameters?.docs?.source}}},du.parameters={...du.parameters,docs:{...du.parameters?.docs,source:{originalSource:`{
  "name": "Hints, a disabled option, and an error",
  "args": {
    "disabled": false,
    "error": "Select how to be notified",
    "hideLabel": false,
    "hint": "",
    "inline": false,
    "label": "How should we notify you about findings?",
    "name": "",
    "optional": false,
    "options": [
      {
        "value": "immediate",
        "label": "Right away",
        "hint": "One email for each high or critical finding."
      },
      {
        "value": "daily",
        "label": "Daily summary",
        "hint": "One email at 7 AM UTC."
      },
      {
        "value": "weekly",
        "label": "Weekly summary",
        "hint": "Not available until the agreement is renewed in 2027.",
        "disabled": true
      }
    ],
    "required": true,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radio-group"
    }
  }
}`,...du.parameters?.docs?.source}}}})))()}var nd=t({Sample1:()=>id,Sample2:()=>ad,Sample3:()=>od,__namedExportsOrder:()=>sd,default:()=>rd}),rd,id,ad,od,sd;function cd(){return(cd=e((()=>{n(),rd={render:r,title:`Components/Inputs/Range slider`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},end:{control:`text`,name:`end`,description:`The highest value that is chosen. With no value it is the end of the track.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},endLabel:{control:`text`,name:`endLabel`,description:'What a screen reader says for the second thumb, after the label. Without it, the text `highest` of the language of the page: "highest" in English.',table:{category:`Settings`,type:{summary:`string`}}},endName:{control:`text`,name:`endName`,description:`The name the highest value is sent under with a form. The default is the name followed by "-end".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideScale:{control:`boolean`,name:`hideScale`,description:`Hides the lowest and highest values under the track.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value on the track.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},min:{control:`number`,name:`min`,description:`The lowest value on the track.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The lowest value that is chosen. With no value it is the start of the track.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},startLabel:{control:`text`,name:`startLabel`,description:'What a screen reader says for the first thumb, after the label. Without it, the text `lowest` of the language of the page: "lowest" in English.',table:{category:`Settings`,type:{summary:`string`}}},startName:{control:`text`,name:`startName`,description:`The name the lowest value is sent under with a form. The default is the name followed by "-start".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},step:{control:`number`,name:`step`,description:`The distance between two values a thumb can rest on.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},unit:{control:`text`,name:`unit`,description:`Text shown after the values, such as a unit.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A control that picks a lowest and a highest number on one track, such as a price range. A thumb never passes the other one. A press on the track moves the thumb that is closer. The control submits two values.

\`<cf-range-slider>\``}},confection:{guidance:`## When to use

- Filter a list by a lowest and a highest number: a price, an age, a length of stay.
- The person compares ranges by moving the two ends and watching the list change.
- The range is bounded and has at most a few hundred steps.

## When not to use

- The answer is one number: use [\`slider\`](?path=/docs/components-inputs-slider--docs) or [\`number-input\`](?path=/docs/components-inputs-number-input--docs).
- Both numbers must be exact: use two [\`number-input\`](?path=/docs/components-inputs-number-input--docs) fields.
- The range is two dates or two times: use [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs) or [\`time-range-picker\`](?path=/docs/components-inputs-time-range-picker--docs).

## Content rules

1. The label names what the range limits, with no colon: "Length of stay".
2. Put the unit in the \`unit\` attribute and not in the label.
3. The hint says which limits matter: "Most rooms have a shortest stay of 2 days."
4. Use steps that match how people think: 5 for percentages, 1 for days, 10 for prices.
5. \`start-label\` and \`end-label\` are words that only a screen reader says, after the label: "Length of stay, lowest". Change them when other words fit better, such as "earliest" and "latest".

## Accessibility

- 1.3.1 Info and relationships: the two thumbs are in a group that has the label as its name, and the hint and the error as its description.
- 1.4.11 Non-text contrast: the thumbs and the rail edge meet 3:1 against the surface in both modes.
- 2.1.1 Keyboard: each thumb is a stop of the Tab key. The arrow keys, Page Up, Page Down, Home, and End move it, up to the other thumb.
- 2.4.7 Focus visible: the focus ring on the thumb meets 3:1. The thumb with the focus lies on top.
- 2.5.7 Dragging movements: a press on the track moves the closer thumb with no drag.
- 2.5.8 Target size: each thumb is 24 px and the track is 44 px tall.
- 4.1.2 Name, role, value: each native range input exposes its role, its name, and its value with the unit in \`aria-valuetext\`.
- ARIA pattern: slider with two thumbs, with native \`input type="range"\`.

## Related items

- [\`slider\`](?path=/docs/components-inputs-slider--docs): one number on a track.
- [\`number-input\`](?path=/docs/components-inputs-number-input--docs): an exact number.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs), [\`time-range-picker\`](?path=/docs/components-inputs-time-range-picker--docs): a range of dates or times.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the filters of a list.`,components:{"cf-range-slider":{attributes:{disabled:`disabled`,end:`end`,endLabel:`end-label`,endName:`end-name`,error:`error`,hideLabel:`hide-label`,hideScale:`hide-scale`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,required:`required`,start:`start`,startLabel:`start-label`,startName:`start-name`,step:`step`,unit:`unit`},defaults:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hideScale:!1,hint:``,label:``,max:100,min:0,name:``,optional:!1,required:!1,start:``,startName:``,step:1,unit:``}}},events:[]}}},id={name:`Days with a hint`,args:{disabled:!1,end:`14`,endName:``,error:``,hideLabel:!1,hideScale:!1,hint:`Most rooms have a shortest stay of 2 days.`,label:`Length of stay`,max:30,min:2,name:``,optional:!1,required:!1,start:`3`,startName:``,step:1,unit:`days`,innerHTML:``},parameters:{confection:{tag:`cf-range-slider`}}},ad={name:`Percent, with the whole track chosen`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hideScale:!1,hint:``,label:`Battery charge`,max:100,min:0,name:``,optional:!1,required:!1,start:``,startName:``,step:5,unit:`%`,innerHTML:``},parameters:{confection:{tag:`cf-range-slider`}}},od={name:`Scale hidden, with an error`,args:{disabled:!1,end:`160`,endName:``,error:`Choose a range that includes 80, the number of guests you entered`,hideLabel:!1,hideScale:!0,hint:``,label:`Guests`,max:200,min:0,name:``,optional:!1,required:!1,start:`120`,startName:``,step:10,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-range-slider`}}},sd=[`Sample1`,`Sample2`,`Sample3`],id.parameters={...id.parameters,docs:{...id.parameters?.docs,source:{originalSource:`{
  "name": "Days with a hint",
  "args": {
    "disabled": false,
    "end": "14",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hideScale": false,
    "hint": "Most rooms have a shortest stay of 2 days.",
    "label": "Length of stay",
    "max": 30,
    "min": 2,
    "name": "",
    "optional": false,
    "required": false,
    "start": "3",
    "startName": "",
    "step": 1,
    "unit": "days",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-range-slider"
    }
  }
}`,...id.parameters?.docs?.source}}},ad.parameters={...ad.parameters,docs:{...ad.parameters?.docs,source:{originalSource:`{
  "name": "Percent, with the whole track chosen",
  "args": {
    "disabled": false,
    "end": "",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hideScale": false,
    "hint": "",
    "label": "Battery charge",
    "max": 100,
    "min": 0,
    "name": "",
    "optional": false,
    "required": false,
    "start": "",
    "startName": "",
    "step": 5,
    "unit": "%",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-range-slider"
    }
  }
}`,...ad.parameters?.docs?.source}}},od.parameters={...od.parameters,docs:{...od.parameters?.docs,source:{originalSource:`{
  "name": "Scale hidden, with an error",
  "args": {
    "disabled": false,
    "end": "160",
    "endName": "",
    "error": "Choose a range that includes 80, the number of guests you entered",
    "hideLabel": false,
    "hideScale": true,
    "hint": "",
    "label": "Guests",
    "max": 200,
    "min": 0,
    "name": "",
    "optional": false,
    "required": false,
    "start": "120",
    "startName": "",
    "step": 10,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-range-slider"
    }
  }
}`,...od.parameters?.docs?.source}}}})))()}var ld=t({Sample1:()=>dd,Sample2:()=>ef,Sample3:()=>tf,__namedExportsOrder:()=>nf,default:()=>ud}),ud,dd,ef,tf,nf;function rf(){return(rf=e((()=>{n(),ud={render:r,title:`Components/Inputs/Rating input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The number of stars, from 2 to 10.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the rating and takes no answer. The value can then have a decimal, such as 4.3.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},words:{control:`object`,name:`words`,description:`What each rating means, from one star up, for example "Very poor" to "Very good".`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}}},parameters:{docs:{description:{component:"A rating in stars. Each star is a native radio button, so the arrow keys move and select as they do in any browser. With `readonly` it shows a rating, such as the average of many, and takes no answer.\n\n`<cf-rating-input>`"}},confection:{guidance:`## When to use

- The user gives one thing a rating on a short scale, such as a visit, a product, or an article.
- A page shows a rating, such as the average of many. Set \`readonly\`.

## When not to use

- The answer is yes or no. Use [\`feedback-widget\`](?path=/docs/components-feedback-feedback-widget--docs).
- The choices are not steps of one scale. Use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The scale has more than 10 steps, or the exact number matters. Use [\`number-input\`](?path=/docs/components-inputs-number-input--docs) or [\`slider\`](?path=/docs/components-inputs-slider--docs).
- The survey needs a scale with a middle that means "neither". Use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs) with the words written out.

## Content rules

1. Ask a question in the label: "How was your visit?"
2. Keep 5 stars unless the rating is compared with ratings from another scale.
3. Give each step a word when people could read the scale in different ways. Give one word for every star, from the lowest up.
4. Do not choose a rating for the user in advance.
5. Make the rating optional unless the task cannot go on without it. The user can then take the rating away again.
6. Beside an average, say how many ratings it comes from, such as "128 reviews". Put that text on the page after this item.

## Accessibility

- 1.3.1 Info and relationships: the stars are native radio buttons in a fieldset that the label names. Each one is named "4 out of 5, Good".
- 1.4.1 Use of color: a filled star and an empty star have different shapes of fill, and the rating is in words beside the stars.
- 2.1.1 Keyboard: Tab moves to the stars, and the arrow keys choose a rating.
- 2.5.8 Target size: each star is 44 px square. Ten stars on a narrow screen are narrower, and no star is under 24 px.
- A rating that is only shown is read as text: "4.3 out of 5". Its stars are hidden from screen readers.
- ARIA pattern: radio group.

## Related items

- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs): one choice from options that are not steps of a scale.
- [\`feedback-widget\`](?path=/docs/components-feedback-feedback-widget--docs): a yes or no answer about a page, with a comment.
- [\`slider\`](?path=/docs/components-inputs-slider--docs): a number on a longer scale.`,components:{"cf-rating-input":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,name:`name`,optional:`optional`,readonly:`readonly`,required:`required`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,label:``,max:5,name:``,optional:!1,readonly:!1,required:!1,value:``,words:[]}}},events:[]}}},dd={name:`A rating the user gives`,args:{disabled:!1,error:``,hideLabel:!1,hint:`One star is the lowest rating.`,label:`How was your visit?`,max:5,name:``,optional:!0,readonly:!1,required:!1,value:`4`,words:[`Very poor`,`Poor`,`Fair`,`Good`,`Very good`],innerHTML:``},parameters:{confection:{tag:`cf-rating-input`}}},ef={name:`An average, shown only`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,label:`Average rating`,max:5,name:``,optional:!1,readonly:!0,required:!1,value:`4.3`,words:[],innerHTML:``},parameters:{confection:{tag:`cf-rating-input`}}},tf={name:`Ten stars with an error`,args:{disabled:!1,error:`Choose a rating from 1 to 10`,hideLabel:!1,hint:``,label:`How likely are you to come back?`,max:10,name:``,optional:!1,readonly:!1,required:!0,value:``,words:[],innerHTML:``},parameters:{confection:{tag:`cf-rating-input`}}},nf=[`Sample1`,`Sample2`,`Sample3`],dd.parameters={...dd.parameters,docs:{...dd.parameters?.docs,source:{originalSource:`{
  "name": "A rating the user gives",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "One star is the lowest rating.",
    "label": "How was your visit?",
    "max": 5,
    "name": "",
    "optional": true,
    "readonly": false,
    "required": false,
    "value": "4",
    "words": [
      "Very poor",
      "Poor",
      "Fair",
      "Good",
      "Very good"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-rating-input"
    }
  }
}`,...dd.parameters?.docs?.source}}},ef.parameters={...ef.parameters,docs:{...ef.parameters?.docs,source:{originalSource:`{
  "name": "An average, shown only",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Average rating",
    "max": 5,
    "name": "",
    "optional": false,
    "readonly": true,
    "required": false,
    "value": "4.3",
    "words": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-rating-input"
    }
  }
}`,...ef.parameters?.docs?.source}}},tf.parameters={...tf.parameters,docs:{...tf.parameters?.docs,source:{originalSource:`{
  "name": "Ten stars with an error",
  "args": {
    "disabled": false,
    "error": "Choose a rating from 1 to 10",
    "hideLabel": false,
    "hint": "",
    "label": "How likely are you to come back?",
    "max": 10,
    "name": "",
    "optional": false,
    "readonly": false,
    "required": true,
    "value": "",
    "words": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-rating-input"
    }
  }
}`,...tf.parameters?.docs?.source}}}})))()}var af=t({Sample1:()=>sf,Sample2:()=>cf,Sample3:()=>lf,__namedExportsOrder:()=>uf,default:()=>of}),of,sf,cf,lf,uf;function df(){return(df=e((()=>{n(),of={render:r,title:`Components/Inputs/Review decision`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},decisionHeading:{control:`text`,name:`decisionHeading`,description:'The heading above the decision. Without it, the text `decision` of the language of the page: "Decision" in English.',table:{category:`Settings`,type:{summary:`string`}}},evidence:{control:`object`,name:`evidence`,description:`The checks and documents the reviewer needs, each with a name, a detail, and a result (Passed, Needs attention, Failed, Attached, or Missing). Set as a property, not an attribute.`,table:{category:`Settings`,type:{summary:`ReviewCheck[]`,detail:`export interface ReviewCheck {
  name: string;
  detail?: string;
  /** The result as a word. Passed, Attached, Needs attention, Failed, and Missing have a color; any other word is neutral. */
  result: string;
  link?: string;
  href?: string;
}`},defaultValue:{summary:`[]`}}},evidenceHeading:{control:`text`,name:`evidenceHeading`,description:'The heading above the evidence. Without it, the text `evidence` of the language of the page: "Evidence" in English.',table:{category:`Settings`,type:{summary:`string`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},result:{control:`select`,options:[``,`approved`,`returned`,`rejected`],name:`result`,description:`The decision that was recorded: approved, returned, or rejected. When set, it replaces the decision panel.`,table:{category:`Settings`,type:{summary:`'' | 'approved' | 'returned' | 'rejected'`},defaultValue:{summary:`""`}}},resultHeading:{control:`text`,name:`resultHeading`,description:`The heading of the recorded decision.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},resultText:{control:`text`,name:`resultText`,description:`The paragraph under the heading of the recorded decision.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},summaryHeading:{control:`text`,name:`summaryHeading`,description:'The heading above the summary of the request. Without it, the text `summary` of the language of the page: "Summary" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-review-decision slot decision":{name:`decision`,description:"The decision form: the choice, the reason, and the submit button. Drawn under the `decision-heading`. Hidden when `result` is set.",control:!1,table:{category:`Slots`}},"cf-review-decision slot result-actions":{name:`result-actions`,description:`The link or button after the result text, such as "Back to approvals".`,control:!1,table:{category:`Slots`}},"cf-review-decision slot summary":{name:`summary`,description:"The request as a key-value list. Drawn under the `summary-heading`.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A review decision is the screen where a reviewer reads a request and its evidence, records one decision with a reason, and submits it. The element lays the three parts out and draws the evidence list and the recorded result. The summary and the decision panel are content between the tags, and the page owns the flow: the choice, the reason, the checks, and the confirmation.

\`<cf-review-decision>\``}},confection:{guidance:`## When to use

- A reviewer decides on a request that a requester submitted, such as a service project request, an exception to a policy, or a budget increase.
- A person overrides an automated result and must record why, such as accepting a finding as a risk until a stated date.
- The decision must be recorded with the reviewer's name, the choice, and the reason.

## When not to use

- The user confirms an action they started themselves: use [\`destructive-confirmation\`](?path=/docs/components-overlays-destructive-confirmation--docs).
- The page shows the status of a request to the requester: use [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs).
- The choice has no consequence for anyone else, such as a preference: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs) in a normal form.

## Content rules

1. The option labels are exactly "Approve", "Return for changes", and "Reject". Each has a hint that says what happens next: "The project is created within 2 business days.", "The requester edits the request and submits it again.", "The request is closed."
2. The reason label names its audience: "Reason for the requester". The hint for a required reason says what to write: "Say what must change."
3. The error for a missing reason names the decision: "Enter a reason for returning the request" and "Enter a reason for rejecting the request".
4. The submit label names the decision: "Approve request", "Return to requester", "Reject request". It is never "Submit" or "Save" once a decision is chosen.
5. An evidence result is a word with a pill: Passed, Needs attention, Failed, Attached, Missing. Color is never the only signal.
6. The result message states the decision, the request number, and what happens next: "Request REQ-2026-0412 is approved. Dana Ortiz receives an email."
7. The expiry date is typed as year-month-day in the format "2026-12-31", and the hint says so.
8. A date in a sentence is the month name, the day, and the year: "October 29, 2026".
9. The three headings, the result heading, and the result sentence are attributes. The summary, the decision form, and the result actions are content between the tags, because they are other components.

## Accessibility

- 1.3.1 Info and relationships: the options are a \`fieldset\` with a \`legend\` ("Decision"). The evidence is a list or a table with headers. The summary, evidence, decision, and result headings are real headings. The \`heading-level\` attribute (1 to 6, default 2) gives them the level that fits the page outline.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error names the field and says what to enter.
- 3.3.4 Error prevention (legal, financial, data): Reject asks for confirmation, and the reviewer sees the reason before it is final.
- 4.1.3 Status messages: the error summary takes focus. The result heading takes focus after a recorded decision, and a toast repeats it.
- 2.5.8 Target size: each option row is at least 44 by 44 CSS pixels at \`narrow\`.
- 1.4.1 Use of color: the Reject button has a text label, and evidence results have words.
- ARIA pattern: radio group (APG).

## Related items

- [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs): shows the requester the result of this decision.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`textarea\`](?path=/docs/components-inputs-textarea--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs), [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the controls.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs), [\`toast\`](?path=/docs/components-feedback-toast--docs): the Reject confirmation and the confirmation message.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs), [\`status-pill\`](?path=/docs/components-status-status-pill--docs): the summary and the evidence results.`,components:{"cf-review-decision":{attributes:{decisionHeading:`decision-heading`,evidenceHeading:`evidence-heading`,headingLevel:`heading-level`,result:`result`,resultHeading:`result-heading`,resultText:`result-text`,summaryHeading:`summary-heading`},defaults:{evidence:[],headingLevel:2,result:``,resultHeading:``,resultText:``}}},events:[]}}},sf={name:`Summary, evidence, and decision`,args:{evidence:[{name:`Budget code`,result:`Passed`,detail:`Code 2410-REC-8812 is active for fiscal year 2027.`},{name:`Project name`,result:`Passed`,detail:`storefront-test follows the naming standard.`},{name:`Finance approval`,result:`Attached`,detail:`Signed by Priya Nair, October 29, 2026.`,link:`finance-approval-2026-0412.pdf`,href:`#document`},{name:`Network exposure`,result:`Needs attention`,detail:`1 service requests a public address. The policy allows this only with an exception.`}],headingLevel:2,result:``,resultHeading:``,resultText:``,summaryHeading:`Request summary`,decisionHeading:`Your decision`,innerHTML:`<cf-key-value-list slot="summary" data-inner="summary" variant="bordered"></cf-key-value-list>
<form slot="decision" class="cf-stack">
  <cf-radio-group
    data-inner="decision-none"
    name="decision"
    label="Decision"
    required
  ></cf-radio-group>
  <cf-textarea
    name="reason"
    label="Reason for the requester"
    hint="Say what must change."
    rows="4"
  ></cf-textarea>
  <cf-button type="submit" variant="primary">Submit decision</cf-button>
</form>`,innerSettings:{summary:{rows:[{label:`Request`,value:`REQ-2026-0412`},{label:`Asks for`,value:`A new Test project, storefront-test`},{label:`Requested by`,value:`Dana Ortiz`},{label:`Monthly budget`,value:`$12,000`},{label:`Submitted`,value:`October 30, 2026`}]},"decision-none":{options:[{value:`approve`,label:`Approve`,hint:`The platform team creates the project within 2 business days.`},{value:`return`,label:`Return for changes`,hint:`The requester edits the request and submits it again.`},{value:`reject`,label:`Reject`,hint:`The request is closed.`}],value:``}}},parameters:{confection:{tag:`cf-review-decision`}}},cf={name:`Summary and decision only`,args:{evidence:[],headingLevel:3,result:``,resultHeading:``,resultText:``,summaryHeading:`Request summary`,decisionHeading:`Your decision`,innerHTML:`<cf-key-value-list slot="summary" data-inner="summary" variant="bordered"></cf-key-value-list>
<form slot="decision" class="cf-stack">
  <cf-radio-group
    data-inner="decision-return"
    name="decision"
    label="Decision"
    required
  ></cf-radio-group>
  <cf-textarea
    name="reason"
    label="Reason for the requester"
    hint="Say what must change."
    rows="4"
  ></cf-textarea>
  <cf-button type="submit" variant="primary">Submit decision</cf-button>
</form>`,innerSettings:{summary:{rows:[{label:`Request`,value:`REQ-2026-0412`},{label:`Asks for`,value:`A new Test project, storefront-test`},{label:`Requested by`,value:`Dana Ortiz`},{label:`Monthly budget`,value:`$12,000`},{label:`Submitted`,value:`October 30, 2026`}]},"decision-return":{options:[{value:`approve`,label:`Approve`,hint:`The platform team creates the project within 2 business days.`},{value:`return`,label:`Return for changes`,hint:`The requester edits the request and submits it again.`},{value:`reject`,label:`Reject`,hint:`The request is closed.`}],value:`return`}}},parameters:{confection:{tag:`cf-review-decision`}}},lf={name:`Decision recorded`,args:{evidence:[],headingLevel:2,result:`returned`,resultHeading:`Request REQ-2026-0412 is returned`,resultText:`Dana Ortiz receives an email with your reason and can submit the request again by Monday, November 16, 2026.`,summaryHeading:`Request summary`,innerHTML:`<cf-key-value-list slot="summary" data-inner="summary" variant="bordered"></cf-key-value-list>
<cf-button slot="result-actions" variant="secondary" href="#approvals">Back to approvals</cf-button>`,innerSettings:{summary:{rows:[{label:`Request`,value:`REQ-2026-0412`},{label:`Asks for`,value:`A new Test project, storefront-test`},{label:`Requested by`,value:`Dana Ortiz`},{label:`Monthly budget`,value:`$12,000`},{label:`Submitted`,value:`October 30, 2026`}]}}},parameters:{confection:{tag:`cf-review-decision`}}},uf=[`Sample1`,`Sample2`,`Sample3`],sf.parameters={...sf.parameters,docs:{...sf.parameters?.docs,source:{originalSource:`{
  "name": "Summary, evidence, and decision",
  "args": {
    "evidence": [
      {
        "name": "Budget code",
        "result": "Passed",
        "detail": "Code 2410-REC-8812 is active for fiscal year 2027."
      },
      {
        "name": "Project name",
        "result": "Passed",
        "detail": "storefront-test follows the naming standard."
      },
      {
        "name": "Finance approval",
        "result": "Attached",
        "detail": "Signed by Priya Nair, October 29, 2026.",
        "link": "finance-approval-2026-0412.pdf",
        "href": "#document"
      },
      {
        "name": "Network exposure",
        "result": "Needs attention",
        "detail": "1 service requests a public address. The policy allows this only with an exception."
      }
    ],
    "headingLevel": 2,
    "result": "",
    "resultHeading": "",
    "resultText": "",
    "summaryHeading": "Request summary",
    "decisionHeading": "Your decision",
    "innerHTML": "<cf-key-value-list slot=\\"summary\\" data-inner=\\"summary\\" variant=\\"bordered\\"></cf-key-value-list>\\n<form slot=\\"decision\\" class=\\"cf-stack\\">\\n  <cf-radio-group\\n    data-inner=\\"decision-none\\"\\n    name=\\"decision\\"\\n    label=\\"Decision\\"\\n    required\\n  ></cf-radio-group>\\n  <cf-textarea\\n    name=\\"reason\\"\\n    label=\\"Reason for the requester\\"\\n    hint=\\"Say what must change.\\"\\n    rows=\\"4\\"\\n  ></cf-textarea>\\n  <cf-button type=\\"submit\\" variant=\\"primary\\">Submit decision</cf-button>\\n</form>",
    "innerSettings": {
      "summary": {
        "rows": [
          {
            "label": "Request",
            "value": "REQ-2026-0412"
          },
          {
            "label": "Asks for",
            "value": "A new Test project, storefront-test"
          },
          {
            "label": "Requested by",
            "value": "Dana Ortiz"
          },
          {
            "label": "Monthly budget",
            "value": "$12,000"
          },
          {
            "label": "Submitted",
            "value": "October 30, 2026"
          }
        ]
      },
      "decision-none": {
        "options": [
          {
            "value": "approve",
            "label": "Approve",
            "hint": "The platform team creates the project within 2 business days."
          },
          {
            "value": "return",
            "label": "Return for changes",
            "hint": "The requester edits the request and submits it again."
          },
          {
            "value": "reject",
            "label": "Reject",
            "hint": "The request is closed."
          }
        ],
        "value": ""
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-review-decision"
    }
  }
}`,...sf.parameters?.docs?.source}}},cf.parameters={...cf.parameters,docs:{...cf.parameters?.docs,source:{originalSource:`{
  "name": "Summary and decision only",
  "args": {
    "evidence": [],
    "headingLevel": 3,
    "result": "",
    "resultHeading": "",
    "resultText": "",
    "summaryHeading": "Request summary",
    "decisionHeading": "Your decision",
    "innerHTML": "<cf-key-value-list slot=\\"summary\\" data-inner=\\"summary\\" variant=\\"bordered\\"></cf-key-value-list>\\n<form slot=\\"decision\\" class=\\"cf-stack\\">\\n  <cf-radio-group\\n    data-inner=\\"decision-return\\"\\n    name=\\"decision\\"\\n    label=\\"Decision\\"\\n    required\\n  ></cf-radio-group>\\n  <cf-textarea\\n    name=\\"reason\\"\\n    label=\\"Reason for the requester\\"\\n    hint=\\"Say what must change.\\"\\n    rows=\\"4\\"\\n  ></cf-textarea>\\n  <cf-button type=\\"submit\\" variant=\\"primary\\">Submit decision</cf-button>\\n</form>",
    "innerSettings": {
      "summary": {
        "rows": [
          {
            "label": "Request",
            "value": "REQ-2026-0412"
          },
          {
            "label": "Asks for",
            "value": "A new Test project, storefront-test"
          },
          {
            "label": "Requested by",
            "value": "Dana Ortiz"
          },
          {
            "label": "Monthly budget",
            "value": "$12,000"
          },
          {
            "label": "Submitted",
            "value": "October 30, 2026"
          }
        ]
      },
      "decision-return": {
        "options": [
          {
            "value": "approve",
            "label": "Approve",
            "hint": "The platform team creates the project within 2 business days."
          },
          {
            "value": "return",
            "label": "Return for changes",
            "hint": "The requester edits the request and submits it again."
          },
          {
            "value": "reject",
            "label": "Reject",
            "hint": "The request is closed."
          }
        ],
        "value": "return"
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-review-decision"
    }
  }
}`,...cf.parameters?.docs?.source}}},lf.parameters={...lf.parameters,docs:{...lf.parameters?.docs,source:{originalSource:`{
  "name": "Decision recorded",
  "args": {
    "evidence": [],
    "headingLevel": 2,
    "result": "returned",
    "resultHeading": "Request REQ-2026-0412 is returned",
    "resultText": "Dana Ortiz receives an email with your reason and can submit the request again by Monday, November 16, 2026.",
    "summaryHeading": "Request summary",
    "innerHTML": "<cf-key-value-list slot=\\"summary\\" data-inner=\\"summary\\" variant=\\"bordered\\"></cf-key-value-list>\\n<cf-button slot=\\"result-actions\\" variant=\\"secondary\\" href=\\"#approvals\\">Back to approvals</cf-button>",
    "innerSettings": {
      "summary": {
        "rows": [
          {
            "label": "Request",
            "value": "REQ-2026-0412"
          },
          {
            "label": "Asks for",
            "value": "A new Test project, storefront-test"
          },
          {
            "label": "Requested by",
            "value": "Dana Ortiz"
          },
          {
            "label": "Monthly budget",
            "value": "$12,000"
          },
          {
            "label": "Submitted",
            "value": "October 30, 2026"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-review-decision"
    }
  }
}`,...lf.parameters?.docs?.source}}}})))()}var ep=t({Sample1:()=>np,Sample2:()=>rp,Sample3:()=>ip,__namedExportsOrder:()=>ap,default:()=>tp}),tp,np,rp,ip,ap;function op(){return(op=e((()=>{n(),tp={render:r,title:`Components/Inputs/Search input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},clearLabel:{control:`text`,name:`clearLabel`,description:'The accessible name of the button that clears the text. Without it, the text `clearSearch` of the language of the page: "Clear search" in English.',table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:`Example text shown while the field is empty.`,table:{category:`Settings`,type:{summary:`string`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the input: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-search-input event cf-clear":{name:`cf-clear`,description:`When the user clears the field with the clear button or Escape.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-search-input event cf-search":{name:`cf-search`,description:"When the user presses Enter. The detail is `{ value }`. Cancel it to stop the form submitting.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}}},parameters:{docs:{description:{component:`A single-line field for a search query, with a search icon and a button that clears the text. Enter runs the search.

\`<cf-search-input>\``}},confection:{guidance:`## When to use

- Filter a list, table, or set of cards by typing.
- Search a body of content when the context already shows that the field searches.
- Put a search field in a page header or a filter bar, where a visible label is redundant.

## When not to use

- The answer is a value, not a query: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).
- The site search needs suggestions and results in a panel: use [\`global-search\`](?path=/docs/components-navigation-global-search--docs).
- The user chooses from a known list by typing: use [\`combobox\`](?path=/docs/components-inputs-combobox--docs).

## Content rules

1. The label names what is searched: "Search projects". Do not use "Search" alone when the page has other searches.
2. A hidden label still has the full text: "Search the project list".
3. Do not use placeholder text for instructions. If the user needs a format, put it in the hint.
4. The clear button name is "Clear search".
5. Keep the field's meaning plain: it takes words. Do not require search syntax.

## Accessibility

- 1.3.1 Info and relationships: the input is a \`label\` target and has the native search role. The hint and error are joined by \`aria-describedby\`.
- 2.5.3 Label in name and 4.1.2 Name, role, value: the clear button has a name, "Clear search".
- 3.3.2 Labels or instructions: every search has a label, visible or hidden.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1 on the input and on the clear button.
- 2.5.8 Target size: the clear button is 32 px square.
- ARIA pattern: native \`input type="search"\`. The page wraps the search in a \`search\` landmark or \`role="search"\` when it is the main search of the page.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field that this item is based on.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`global-search\`](?path=/docs/components-navigation-global-search--docs): site-wide search with results.
- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): typing to choose from a list.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): places a search input with other filters.`,components:{"cf-search-input":{attributes:{autocomplete:`autocomplete`,clearLabel:`clear-label`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,placeholder:`placeholder`,required:`required`,size:`size`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,label:``,name:``,optional:!1,required:!1,size:`md`,value:``}}},events:[`cf-clear`,`cf-search`]}}},np={name:`Search projects`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,label:`Search projects`,name:``,optional:!1,required:!1,size:`md`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-search-input`}}},rp={name:`With text and clear button`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Search by project name, project id, or owner email address.`,label:`Search projects`,name:``,optional:!1,required:!1,size:`md`,value:`storefront-prod`,innerHTML:``},parameters:{confection:{tag:`cf-search-input`}}},ip={name:`Small with hidden label`,args:{disabled:!1,error:``,hideLabel:!0,hint:``,label:`Filter the table`,name:``,optional:!1,required:!1,size:`sm`,value:``,placeholder:`Search by name or id`,innerHTML:``},parameters:{confection:{tag:`cf-search-input`}}},ap=[`Sample1`,`Sample2`,`Sample3`],np.parameters={...np.parameters,docs:{...np.parameters?.docs,source:{originalSource:`{
  "name": "Search projects",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Search projects",
    "name": "",
    "optional": false,
    "required": false,
    "size": "md",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-search-input"
    }
  }
}`,...np.parameters?.docs?.source}}},rp.parameters={...rp.parameters,docs:{...rp.parameters?.docs,source:{originalSource:`{
  "name": "With text and clear button",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Search by project name, project id, or owner email address.",
    "label": "Search projects",
    "name": "",
    "optional": false,
    "required": false,
    "size": "md",
    "value": "storefront-prod",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-search-input"
    }
  }
}`,...rp.parameters?.docs?.source}}},ip.parameters={...ip.parameters,docs:{...ip.parameters?.docs,source:{originalSource:`{
  "name": "Small with hidden label",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": true,
    "hint": "",
    "label": "Filter the table",
    "name": "",
    "optional": false,
    "required": false,
    "size": "sm",
    "value": "",
    "placeholder": "Search by name or id",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-search-input"
    }
  }
}`,...ip.parameters?.docs?.source}}}})))()}var sp=t({Sample1:()=>lp,Sample2:()=>up,Sample3:()=>dp,__namedExportsOrder:()=>em,default:()=>cp}),cp,lp,up,dp,em;function tm(){return(tm=e((()=>{n(),cp={render:r,title:`Components/Inputs/Select`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:"The choices, each as `{ value, label, disabled }`, or as `{ group, options }` for a group.",table:{category:`Settings`,type:{summary:`SelectItem[]`,detail:`export type SelectItem = SelectOption | SelectGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown while no option is chosen. The list then starts with this entry.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the control: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A control that picks one value from a list of options, with its label, hint, and error message. It shows the chosen option and a chevron, and a press anywhere on it opens the list. The list opens under the control, as wide as the control, in the top layer of the page, so no parent clips it. Follows the Select-Only Combobox pattern of the WAI-ARIA Authoring Practices. `options` is a list of `{ value, label, disabled }` or `{ group, options }`. The element gives its value to the form it stands in, as the native control does.\n\n`<cf-select>`"}},confection:{guidance:'## When to use\n\n- Ask the user to pick one option from a known list of 7 or more: an account, a region, a country.\n- Use it when the list is short enough to scroll through and the options are plain text.\n\n## When not to use\n\n- Fewer than 7 options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs), so every option is visible.\n- The user must type to find an option in a long list, or may choose several: use [`combobox`](?path=/docs/components-inputs-combobox--docs) or [`multiselect`](?path=/docs/components-inputs-multiselect--docs).\n- The options need icons, descriptions, or other rich content: use [`combobox`](?path=/docs/components-inputs-combobox--docs) or a [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n- The choice runs an action instead of setting a value: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n\n## Content rules\n\n1. The label names the answer in sentence case with no colon: "Account".\n2. The placeholder starts with "Select" and names the answer: "Select an account". It is not a replacement for the label.\n3. Option labels are sentence case, short, and different from each other in their first words, because users scan by first word.\n4. Sort options in an order the user expects: alphabetical, or by size or time when that is how people think of them.\n5. The error states the problem and the fix: "Select the account that owns the workload".\n6. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label names the control through `aria-labelledby`. The hint and error are joined by `aria-describedby`. Groups are `role="group"` parts named by their heading.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.\n- 3.3.2 Labels or instructions: every select has a visible label, except where the context names it.\n- 1.4.11 Non-text contrast: the border and the chevron meet 3:1 against the surface in both modes.\n- 2.4.7 Focus visible: the focus ring meets 3:1.\n- 2.5.8 Target size: the whole control is the target, at least 40 px tall.\n- 4.1.2 Name, role, value: the control has the role `combobox` with `aria-expanded`, `aria-controls` (the list), and `aria-activedescendant` (the active option) while the list is open. The list has the role `listbox`, and each option the role `option` with `aria-selected` (true for the chosen option) and `aria-disabled` when it cannot be chosen.\n- ARIA pattern: Select-Only Combobox of the WAI-ARIA Authoring Practices.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.\n- [`inline-validation-message`](?path=/docs/components-feedback-inline-validation-message--docs): the error message.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs): fewer than 7 options.\n- [`combobox`](?path=/docs/components-inputs-combobox--docs), [`multiselect`](?path=/docs/components-inputs-multiselect--docs), [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): other ways to choose.',components:{"cf-select":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,size:`size`,value:`value`},defaults:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,size:`md`,value:``}}},events:[]}}},lp={name:`With a placeholder and hint`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`The team that owns the workload.`,label:`Team`,name:``,open:!1,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`}],placeholder:`Select a team`,required:!0,size:`md`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-select`}}},up={name:`Open with groups`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Region`,name:``,open:!0,optional:!1,options:[{group:`Central`,options:[{value:`central-1`,label:`Central 1`}]},{group:`East`,options:[{value:`east-1`,label:`East 1`},{value:`east-2`,label:`East 2`}]},{group:`West`,options:[{value:`west-1`,label:`West 1`},{value:`west-2`,label:`West 2`,disabled:!0}]}],placeholder:`Select a region`,required:!1,size:`md`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-select`}}},dp={name:`Small with a chosen value and an error`,args:{disabled:!1,error:`Select the team that owns the workload`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Team`,name:``,open:!0,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`}],placeholder:``,required:!1,size:`sm`,value:`billing`,innerHTML:``},parameters:{confection:{tag:`cf-select`}}},em=[`Sample1`,`Sample2`,`Sample3`],lp.parameters={...lp.parameters,docs:{...lp.parameters?.docs,source:{originalSource:`{
  "name": "With a placeholder and hint",
  "args": {
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "The team that owns the workload.",
    "label": "Team",
    "name": "",
    "open": false,
    "optional": false,
    "options": [
      {
        "value": "records",
        "label": "Records team"
      },
      {
        "value": "billing",
        "label": "Billing team"
      },
      {
        "value": "support",
        "label": "Support team"
      }
    ],
    "placeholder": "Select a team",
    "required": true,
    "size": "md",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-select"
    }
  }
}`,...lp.parameters?.docs?.source}}},up.parameters={...up.parameters,docs:{...up.parameters?.docs,source:{originalSource:`{
  "name": "Open with groups",
  "args": {
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Region",
    "name": "",
    "open": true,
    "optional": false,
    "options": [
      {
        "group": "Central",
        "options": [
          {
            "value": "central-1",
            "label": "Central 1"
          }
        ]
      },
      {
        "group": "East",
        "options": [
          {
            "value": "east-1",
            "label": "East 1"
          },
          {
            "value": "east-2",
            "label": "East 2"
          }
        ]
      },
      {
        "group": "West",
        "options": [
          {
            "value": "west-1",
            "label": "West 1"
          },
          {
            "value": "west-2",
            "label": "West 2",
            "disabled": true
          }
        ]
      }
    ],
    "placeholder": "Select a region",
    "required": false,
    "size": "md",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-select"
    }
  }
}`,...up.parameters?.docs?.source}}},dp.parameters={...dp.parameters,docs:{...dp.parameters?.docs,source:{originalSource:`{
  "name": "Small with a chosen value and an error",
  "args": {
    "disabled": false,
    "error": "Select the team that owns the workload",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Team",
    "name": "",
    "open": true,
    "optional": false,
    "options": [
      {
        "value": "records",
        "label": "Records team"
      },
      {
        "value": "billing",
        "label": "Billing team"
      },
      {
        "value": "support",
        "label": "Support team"
      }
    ],
    "placeholder": "",
    "required": false,
    "size": "sm",
    "value": "billing",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-select"
    }
  }
}`,...dp.parameters?.docs?.source}}}})))()}var nm=t({Sample1:()=>im,Sample2:()=>am,Sample3:()=>om,__namedExportsOrder:()=>sm,default:()=>rm}),rm,im,am,om,sm;function cm(){return(cm=e((()=>{n(),rm={render:r,title:`Components/Inputs/Slider`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideScale:{control:`boolean`,name:`hideScale`,description:`Hides the lowest and highest values under the track.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value on the track.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},min:{control:`number`,name:`min`,description:`The lowest value on the track.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},showInput:{control:`boolean`,name:`showInput`,description:`Shows a number field beside the track for an exact entry.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},step:{control:`number`,name:`step`,description:`The distance between two values the thumb can rest on.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},unit:{control:`text`,name:`unit`,description:`Text shown after the value, such as a unit.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A control that picks a number on a track between a lowest and a highest value. It shows the chosen value and can show a number field beside the track for an exact entry.

\`<cf-slider>\``}},confection:{guidance:`## When to use

- The exact value matters less than where it falls in a range: an alert threshold, a retention period, a volume.
- The user compares settings by moving them and watching the effect.
- The range is bounded and has at most a few hundred steps.

## When not to use

- The answer is a lowest and a highest number, such as a price range: use [\`range-slider\`](?path=/docs/components-inputs-range-slider--docs).
- The user must enter an exact value, such as a dollar amount or a count. Prefer [\`number-input\`](?path=/docs/components-inputs-number-input--docs). Typing an exact number is faster, easier to do with a keyboard or a screen reader, and easier to do with a tremor than placing a thumb on a track.
- The range is unbounded or has very many steps.
- The choice is between a few named options: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), or [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`.
- A single yes or no: use [\`switch\`](?path=/docs/components-inputs-switch--docs).

## Content rules

1. The label names what the slider sets, with no colon: "Alert when spending reaches".
2. The value shows the unit: "80%" and "90 days". Put the unit in the \`unit\` attribute and not in the label.
3. The hint says what the value does and the limits that matter: "Security logs need at least 30 days."
4. Use steps that match how people think: 5 for percentages, 1 for days.
5. Do not use a slider for a value the user must get exactly right. Add the number field or use [\`number-input\`](?path=/docs/components-inputs-number-input--docs).

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the range input. The hint and error are joined by \`aria-describedby\`.
- 1.4.11 Non-text contrast: the thumb and the rail edge meet 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring on the thumb meets 3:1.
- 2.5.1 Pointer gestures: dragging is never required. The arrow keys, Home, End, and the number field give the same result.
- 2.5.7 Dragging movements: the number field gives a way to set the value with no drag. Clicking the track also sets the value.
- 2.5.8 Target size: the thumb is 24 px and the track is 44 px tall.
- 4.1.2 Name, role, value: the native range input exposes its role, its value, and the text of the value with its unit in \`aria-valuetext\`.
- ARIA pattern: native \`input type="range"\`, which is the WAI-ARIA slider pattern. No ARIA role is added.

## Related items

- [\`range-slider\`](?path=/docs/components-inputs-range-slider--docs): two thumbs on one track, for a lowest and a highest number.
- [\`number-input\`](?path=/docs/components-inputs-number-input--docs): the item to prefer for an exact value, and the field beside the track.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`button-group\`](?path=/docs/components-actions-button-group--docs): choices between a few named options.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): shows a value that the user does not set.`,components:{"cf-slider":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hideScale:`hide-scale`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,required:`required`,showInput:`show-input`,step:`step`,unit:`unit`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hideScale:!1,hint:``,label:``,max:100,min:0,name:``,optional:!1,required:!1,showInput:!1,step:1,unit:``,value:``}}},events:[]}}},im={name:`Percent with a hint`,args:{disabled:!1,error:``,hideLabel:!1,hideScale:!1,hint:`We email the project owner when spending reaches this share of the monthly budget.`,label:`Alert when spending reaches`,max:100,min:0,name:``,optional:!1,required:!1,showInput:!1,step:5,unit:`%`,value:`80`,innerHTML:``},parameters:{confection:{tag:`cf-slider`}}},am={name:`With a number field`,args:{disabled:!1,error:``,hideLabel:!1,hideScale:!1,hint:`Security logs need at least 30 days.`,label:`Keep logs for`,max:365,min:30,name:``,optional:!1,required:!1,showInput:!0,step:1,unit:`days`,value:`90`,innerHTML:``},parameters:{confection:{tag:`cf-slider`}}},om={name:`Scale hidden, with an error`,args:{disabled:!1,error:`Set the alert to at least 50 percent so the owner has time to act`,hideLabel:!1,hideScale:!0,hint:``,label:`Alert when spending reaches`,max:100,min:0,name:``,optional:!1,required:!1,showInput:!1,step:5,unit:`%`,value:`10`,innerHTML:``},parameters:{confection:{tag:`cf-slider`}}},sm=[`Sample1`,`Sample2`,`Sample3`],im.parameters={...im.parameters,docs:{...im.parameters?.docs,source:{originalSource:`{
  "name": "Percent with a hint",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hideScale": false,
    "hint": "We email the project owner when spending reaches this share of the monthly budget.",
    "label": "Alert when spending reaches",
    "max": 100,
    "min": 0,
    "name": "",
    "optional": false,
    "required": false,
    "showInput": false,
    "step": 5,
    "unit": "%",
    "value": "80",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-slider"
    }
  }
}`,...im.parameters?.docs?.source}}},am.parameters={...am.parameters,docs:{...am.parameters?.docs,source:{originalSource:`{
  "name": "With a number field",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hideScale": false,
    "hint": "Security logs need at least 30 days.",
    "label": "Keep logs for",
    "max": 365,
    "min": 30,
    "name": "",
    "optional": false,
    "required": false,
    "showInput": true,
    "step": 1,
    "unit": "days",
    "value": "90",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-slider"
    }
  }
}`,...am.parameters?.docs?.source}}},om.parameters={...om.parameters,docs:{...om.parameters?.docs,source:{originalSource:`{
  "name": "Scale hidden, with an error",
  "args": {
    "disabled": false,
    "error": "Set the alert to at least 50 percent so the owner has time to act",
    "hideLabel": false,
    "hideScale": true,
    "hint": "",
    "label": "Alert when spending reaches",
    "max": 100,
    "min": 0,
    "name": "",
    "optional": false,
    "required": false,
    "showInput": false,
    "step": 5,
    "unit": "%",
    "value": "10",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-slider"
    }
  }
}`,...om.parameters?.docs?.source}}}})))()}var lm=t({Sample1:()=>dm,Sample2:()=>eh,Sample3:()=>th,__namedExportsOrder:()=>nh,default:()=>um}),um,dm,eh,th,nh;function rh(){return(rh=e((()=>{n(),um={render:r,title:`Components/Inputs/Switch`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},checked:{control:`boolean`,name:`checked`,description:`Whether the switch is on.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},showState:{control:`boolean`,name:`showState`,description:`Shows the word "On" or "Off" next to the track.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The value sent with the form while the switch is on.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"on"`}}}},parameters:{docs:{description:{component:`A setting that is on or off and takes effect at once. The label sits to the left of the track, with an optional "On" or "Off" word. It submits its value while it is on.

\`<cf-switch>\``}},confection:{guidance:`## When to use

- A setting has two states and changes the moment the user flips it, with no Save button: alerts on or off, a feature on or off.
- The page saves each change and says so.

## When not to use

- The choice is saved only when the user submits a form: use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs).
- The user agrees to a statement: use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs).
- The user picks one of more than two options: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The choice runs an action, such as Delete: use [\`button\`](?path=/docs/components-actions-button--docs).

## Content rules

1. The label names the setting in sentence case, with no verb at the front: "Email budget alerts", not "Turn on alerts".
2. The label reads the same whether the switch is on or off. Do not change it when the state changes.
3. The hint says what happens when the setting is on.
4. Use "On" and "Off" for the state text. Do not use "Enabled", "Yes", or "Active".
5. Confirm the change in words near the switch: "Saved."

## Accessibility

- 4.1.2 Name, role, value: the native checkbox has \`role="switch"\`. Its checked state is exposed as the switch state. \`aria-checked\` is not added, because a native checkbox already carries it, and a second value could disagree.
- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 1.4.1 Use of color: the thumb position and the check inside it show the state in addition to color.
- 1.4.11 Non-text contrast: the track border meets 3:1 against the surface in both modes. In the on state the track meets 3:1 against the surface.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the whole row is the target, at least 24 by 24 px.
- 4.1.3 Status messages: the page confirms the change in a polite live region.
- ARIA pattern: Switch of WAI-ARIA Authoring Practices, on a native checkbox.

## Related items

- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): a choice saved on submit.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs): one of several options.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the hint and error structure.`,components:{"cf-switch":{attributes:{checked:`checked`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,required:`required`,showState:`show-state`,value:`value`},defaults:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:``,label:``,name:``,optional:!1,required:!1,showState:!1,value:`on`}}},events:[]}}},dm={name:`Off`,args:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:``,label:`Email me budget alerts`,name:``,optional:!1,required:!1,showState:!1,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-switch`}}},eh={name:`On with state text`,args:{checked:!0,disabled:!1,error:``,hideLabel:!1,hint:``,label:`Email me budget alerts`,name:``,optional:!1,required:!1,showState:!0,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-switch`}}},th={name:`On with a hint`,args:{checked:!0,disabled:!1,error:``,hideLabel:!1,hint:`Changes to production projects wait for an approver before they apply.`,label:`Require approval for production changes`,name:``,optional:!1,required:!1,showState:!1,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-switch`}}},nh=[`Sample1`,`Sample2`,`Sample3`],dm.parameters={...dm.parameters,docs:{...dm.parameters?.docs,source:{originalSource:`{
  "name": "Off",
  "args": {
    "checked": false,
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Email me budget alerts",
    "name": "",
    "optional": false,
    "required": false,
    "showState": false,
    "value": "on",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-switch"
    }
  }
}`,...dm.parameters?.docs?.source}}},eh.parameters={...eh.parameters,docs:{...eh.parameters?.docs,source:{originalSource:`{
  "name": "On with state text",
  "args": {
    "checked": true,
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Email me budget alerts",
    "name": "",
    "optional": false,
    "required": false,
    "showState": true,
    "value": "on",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-switch"
    }
  }
}`,...eh.parameters?.docs?.source}}},th.parameters={...th.parameters,docs:{...th.parameters?.docs,source:{originalSource:`{
  "name": "On with a hint",
  "args": {
    "checked": true,
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Changes to production projects wait for an approver before they apply.",
    "label": "Require approval for production changes",
    "name": "",
    "optional": false,
    "required": false,
    "showState": false,
    "value": "on",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-switch"
    }
  }
}`,...th.parameters?.docs?.source}}}})))()}var ih=t({Sample1:()=>oh,Sample2:()=>sh,Sample3:()=>ch,__namedExportsOrder:()=>lh,default:()=>ah}),ah,oh,sh,ch,lh;function uh(){return(uh=e((()=>{n(),ah={render:r,title:`Components/Inputs/Text input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},clearable:{control:`boolean`,name:`clearable`,description:`Shows a button that clears the field while it holds text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`The name of the icon at the start of the box.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},inputmode:{control:`text`,name:`inputmode`,description:`Which on-screen keyboard the field asks for, as an inputmode value.`,table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxlength:{control:`number`,name:`maxlength`,description:`The most characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},minlength:{control:`number`,name:`minlength`,description:`The fewest characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},pattern:{control:`text`,name:`pattern`,description:`A regular expression the value must match.`,table:{category:`Settings`,type:{summary:`string`}}},placeholder:{control:`text`,name:`placeholder`,description:`Example text shown while the field is empty.`,table:{category:`Settings`,type:{summary:`string`}}},prefixText:{control:`text`,name:`prefixText`,description:`Short text shown before the value, such as a currency sign.`,table:{category:`Settings`,type:{summary:`string`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the value and blocks changes to it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the input: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},spellcheck:{control:`text`,name:`spellcheck`,description:`Whether the browser checks spelling in the field.`,table:{category:`Settings`,type:{summary:`string`}}},suffixText:{control:`text`,name:`suffixText`,description:`Short text shown after the value, such as a unit.`,table:{category:`Settings`,type:{summary:`string`}}},type:{control:`text`,name:`type`,description:`The type of the native input, such as text, email, or tel.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"text"`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},width:{control:`text`,name:`width`,description:`The width of the input, as a number of characters the design system supports.`,table:{category:`Settings`,type:{summary:`string`}}}},parameters:{docs:{description:{component:`A single-line field for typed text, with its label, hint, and error message.

\`<cf-text-input>\``}},confection:{guidance:'## When to use\n\n- Ask for an answer of one line: a name, an email address, a phone number, a project id, an amount.\n- Ask for a number that is an identifier, such as a ZIP code or a cost center. Use `type="text"` with `inputmode="numeric"`, because `type="number"` changes the value on scroll and drops leading zeros.\n\n## When not to use\n\n- The answer can be more than one line: use [`textarea`](?path=/docs/components-inputs-textarea--docs).\n- The answer is one of a known set of fewer than 7 options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs). 7 or more: use [`select`](?path=/docs/components-inputs-select--docs) or [`combobox`](?path=/docs/components-inputs-combobox--docs).\n- The answer is a date: use [`date-input`](?path=/docs/components-inputs-date-input--docs).\n- The field searches content: use [`search-input`](?path=/docs/components-inputs-search-input--docs).\n- The field is a password: use [`password-input`](?path=/docs/components-inputs-password-input--docs).\n\n## Content rules\n\n1. The label names the answer in sentence case with no colon: "Owner email address".\n2. A unit goes in the label as well as in the prefix or suffix: "Monthly budget, in dollars".\n3. The hint gives an example in the exact format: "For example, storefront-prod."\n4. The error states the problem and the fix: "Enter an email address in the format name@example.com".\n5. Do not use placeholder text for instructions or examples. It disappears when the user types and its contrast is lower than the label\'s.\n6. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.\n7. Keep the label above the box unless space is short. `floatingLabel` puts the label inside the box, where it has one line: use it only with labels of about 25 characters or fewer, because a longer label is cut off.\n8. Use `floatingLabel` on every field of a form that can take it, or on none. A field with a fixed `width` keeps its label above the box.\n9. An icon at the start of the box repeats what the label says and never replaces it: an envelope in "Email address". Give an icon to every field of a form or to none.\n10. Use `clearable` for an answer that people often replace as a whole, such as a project id. Do not use it on every field of a long form: each button is one more stop for the keyboard.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.\n- 1.3.5 Identify input purpose: set `autocomplete` for personal data, such as `email`, `tel`, and `postal-code`.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.\n- 3.3.2 Labels or instructions: every input has a visible label, except where the context names it.\n- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.\n- A floating label stays visible: it moves to the top of the box when the field has the focus or an answer, and it is the same `label` in both places.\n- 2.4.7 Focus visible: the focus ring meets 3:1.\n- 2.5.8 Target size: the clear button is 32 px square. It is named after the field, "Clear Project id", and puts the focus back in the input.\n- ARIA pattern: native `input`. No ARIA role is added.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.\n- [`inline-validation-message`](?path=/docs/components-feedback-inline-validation-message--docs): the error message.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.\n- [`textarea`](?path=/docs/components-inputs-textarea--docs), [`select`](?path=/docs/components-inputs-select--docs), [`search-input`](?path=/docs/components-inputs-search-input--docs), [`password-input`](?path=/docs/components-inputs-password-input--docs), [`date-input`](?path=/docs/components-inputs-date-input--docs): other kinds of answer.',components:{"cf-text-input":{attributes:{autocomplete:`autocomplete`,clearable:`clearable`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,iconStart:`icon-start`,inputmode:`inputmode`,label:`label`,maxlength:`maxlength`,minlength:`minlength`,name:`name`,optional:`optional`,pattern:`pattern`,placeholder:`placeholder`,prefixText:`prefix-text`,readonly:`readonly`,required:`required`,size:`size`,spellcheck:`spellcheck`,suffixText:`suffix-text`,type:`type`,value:`value`,width:`width`},defaults:{clearable:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,optional:!1,readonly:!1,required:!1,size:`md`,type:`text`,value:``}}},events:[]}}},oh={name:`Project name with a hint`,args:{clearable:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Use lowercase letters, numbers, and hyphens. For example, storefront-prod.`,label:`Project name`,name:``,optional:!1,readonly:!1,required:!0,size:`md`,type:`text`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-text-input`}}},sh={name:`Prefix, fixed width, small, with a button that clears it`,args:{clearable:!0,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Monthly budget, in dollars`,name:``,optional:!1,readonly:!1,required:!1,size:`sm`,type:`text`,value:`12,500`,prefixText:`$`,width:`10`,inputmode:`numeric`,innerHTML:``},parameters:{confection:{tag:`cf-text-input`}}},ch={name:`Floating label with an icon and an error`,args:{clearable:!1,disabled:!1,error:`Enter an email address in the format name@example.test`,floatingLabel:!0,hideLabel:!1,hint:``,label:`Email address`,name:``,optional:!1,readonly:!1,required:!0,size:`md`,type:`email`,value:`dana.ortiz`,iconStart:`mail`,autocomplete:`email`,innerHTML:``},parameters:{confection:{tag:`cf-text-input`}}},lh=[`Sample1`,`Sample2`,`Sample3`],oh.parameters={...oh.parameters,docs:{...oh.parameters?.docs,source:{originalSource:`{
  "name": "Project name with a hint",
  "args": {
    "clearable": false,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Use lowercase letters, numbers, and hyphens. For example, storefront-prod.",
    "label": "Project name",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": true,
    "size": "md",
    "type": "text",
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-text-input"
    }
  }
}`,...oh.parameters?.docs?.source}}},sh.parameters={...sh.parameters,docs:{...sh.parameters?.docs,source:{originalSource:`{
  "name": "Prefix, fixed width, small, with a button that clears it",
  "args": {
    "clearable": true,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Monthly budget, in dollars",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": false,
    "size": "sm",
    "type": "text",
    "value": "12,500",
    "prefixText": "$",
    "width": "10",
    "inputmode": "numeric",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-text-input"
    }
  }
}`,...sh.parameters?.docs?.source}}},ch.parameters={...ch.parameters,docs:{...ch.parameters?.docs,source:{originalSource:`{
  "name": "Floating label with an icon and an error",
  "args": {
    "clearable": false,
    "disabled": false,
    "error": "Enter an email address in the format name@example.test",
    "floatingLabel": true,
    "hideLabel": false,
    "hint": "",
    "label": "Email address",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": true,
    "size": "md",
    "type": "email",
    "value": "dana.ortiz",
    "iconStart": "mail",
    "autocomplete": "email",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-text-input"
    }
  }
}`,...ch.parameters?.docs?.source}}}})))()}var dh=t({Sample1:()=>tg,Sample2:()=>ng,Sample3:()=>rg,__namedExportsOrder:()=>ig,default:()=>eg}),eg,tg,ng,rg,ig;function ag(){return(ag=e((()=>{n(),eg={render:r,title:`Components/Inputs/Textarea`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},characterCount:{control:`boolean`,name:`characterCount`,description:`Shows how many characters remain. It needs a maximum length.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxlength:{control:`number`,name:`maxlength`,description:`The most characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:`Example text shown while the field is empty.`,table:{category:`Settings`,type:{summary:`string`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the value and blocks changes to it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},rows:{control:`number`,name:`rows`,description:`The number of visible text lines.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},spellcheck:{control:`text`,name:`spellcheck`,description:`Whether the browser checks spelling in the field.`,table:{category:`Settings`,type:{summary:`string`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A multi-line field for longer text, with its label, hint, error message, and an optional character count.

\`<cf-textarea>\``}},confection:{guidance:`## When to use

- Ask for an answer that is a sentence or longer: a business justification, a description of a problem, a comment.
- Set a limit with \`maxlength\` and turn on the character count when a system downstream accepts only so many characters, such as a ticket field or a form field in a records system.

## When not to use

- The answer fits on one line: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).
- The answer is one of a known set of options: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs) or [\`select\`](?path=/docs/components-inputs-select--docs).
- The text needs bold, links, or lists: use a rich text editor. This system does not provide one.

## Content rules

1. The label names the answer in sentence case with no colon: "Business justification".
2. The hint says what a good answer contains: "Say what the access is for and who approved it."
3. Tell users not to enter personal data when the answer is stored where many people can read it.
4. The error states the problem and the fix: "Enter at least 20 characters so the approver can decide".
5. Set \`maxlength\` only for a real limit. Do not set it to discourage long answers.
6. Do not use placeholder text for instructions or examples. It disappears when the user types.
7. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the textarea. The hint and error are joined by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 3.3.2 Labels or instructions: every textarea has a visible label, except where the context names it.
- 4.1.3 Status messages: the remaining count is announced through a polite live region at 20 characters or fewer.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 1.4.4 Resize text: the box keeps its lines when text is enlarged to 200 percent.
- ARIA pattern: native \`textarea\`. No ARIA role is added.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): the error message.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): lists every error at the top of the form.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): a one-line answer.`,components:{"cf-textarea":{attributes:{autocomplete:`autocomplete`,characterCount:`character-count`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,maxlength:`maxlength`,name:`name`,optional:`optional`,placeholder:`placeholder`,readonly:`readonly`,required:`required`,rows:`rows`,spellcheck:`spellcheck`,value:`value`},defaults:{characterCount:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,optional:!1,readonly:!1,required:!1,rows:5,value:``}}},events:[]}}},tg={name:`Business justification`,args:{characterCount:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Say what the access is for and who approved it.`,label:`Business justification`,name:``,optional:!1,readonly:!1,required:!0,rows:5,value:``,innerHTML:``},parameters:{confection:{tag:`cf-textarea`}}},ng={name:`With character count`,args:{characterCount:!0,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Business justification`,name:``,optional:!1,readonly:!1,required:!1,rows:4,value:`The Records team needs read access to the billing export for the October 2026 reconciliation.`,maxlength:500,innerHTML:``},parameters:{confection:{tag:`cf-textarea`}}},rg={name:`Read-only`,args:{characterCount:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Added by the approver. You cannot change it.`,label:`Approver comment`,name:``,optional:!1,readonly:!0,required:!1,rows:3,value:`Approved for 90 days. Renew in January 2027.`,innerHTML:``},parameters:{confection:{tag:`cf-textarea`}}},ig=[`Sample1`,`Sample2`,`Sample3`],tg.parameters={...tg.parameters,docs:{...tg.parameters?.docs,source:{originalSource:`{
  "name": "Business justification",
  "args": {
    "characterCount": false,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Say what the access is for and who approved it.",
    "label": "Business justification",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": true,
    "rows": 5,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-textarea"
    }
  }
}`,...tg.parameters?.docs?.source}}},ng.parameters={...ng.parameters,docs:{...ng.parameters?.docs,source:{originalSource:`{
  "name": "With character count",
  "args": {
    "characterCount": true,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Business justification",
    "name": "",
    "optional": false,
    "readonly": false,
    "required": false,
    "rows": 4,
    "value": "The Records team needs read access to the billing export for the October 2026 reconciliation.",
    "maxlength": 500,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-textarea"
    }
  }
}`,...ng.parameters?.docs?.source}}},rg.parameters={...rg.parameters,docs:{...rg.parameters?.docs,source:{originalSource:`{
  "name": "Read-only",
  "args": {
    "characterCount": false,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Added by the approver. You cannot change it.",
    "label": "Approver comment",
    "name": "",
    "optional": false,
    "readonly": true,
    "required": false,
    "rows": 3,
    "value": "Approved for 90 days. Renew in January 2027.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-textarea"
    }
  }
}`,...rg.parameters?.docs?.source}}}})))()}var og=t({Sample1:()=>cg,Sample2:()=>lg,Sample3:()=>ug,__namedExportsOrder:()=>dg,default:()=>sg}),sg,cg,lg,ug,dg;function e_(){return(e_=e((()=>{n(),sg={render:r,title:`Components/Inputs/Time picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`250`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:!1,name:`filter`,description:`A function that gets the typed text and returns the choices, in place of matching in the list.`,table:{category:`Settings`,type:{summary:`ComboFilter | null`,detail:`(query: string) => ComboResults | Promise<ComboResults>`}}},filterErrorText:{control:`text`,name:`filterErrorText`,description:'The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English.',table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loadingText:{control:`text`,name:`loadingText`,description:'The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English.',table:{category:`Settings`,type:{summary:`string`}}},max:{control:`text`,name:`max`,description:`The latest time in the list, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"23:59"`}}},min:{control:`text`,name:`min`,description:`The earliest time in the list, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"00:00"`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`ComboEntry[]`,detail:`export type ComboEntry = ComboOption | ComboGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},step:{control:`number`,name:`step`,description:`The minutes between the times in the list: 15, 30, or 60.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`30`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:`The name of the value column in the table of the data.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zone:{control:`text`,name:`zone`,description:`The short label of the time zone, shown in the field, such as "UTC".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zoneName:{control:`text`,name:`zoneName`,description:`The long name of the time zone, such as "Central European Time".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-time-picker event cf-filter-error":{name:`cf-filter-error`,description:"When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.",control:!1,table:{category:`Events`,type:{summary:`{ text: string; error: Error; }`}}},"cf-time-picker method getProblem":{name:`getProblem`,description:`What is wrong with the typed time, in words that state the fix. It is empty when nothing is wrong. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:'A text field for a time of day, with a list of times every 15, 30, or 60 minutes. The user types a time such as "9:30 a.m." or picks one from the list. The element has no time zone unless it is given one: `zone` is the short label shown in the field, such as "UTC", and `zone-name` is the long name, such as "Central European Time". The hint says that all times are in the zone it is given. The control submits a 24-hour time, such as `09:30`. Follows the Editable Combobox pattern of the WAI-ARIA Authoring Practices, with a list that does not narrow.\n\n`<cf-time-picker>`'}},confection:{guidance:`## When to use

- Ask for a start time or an end time: a maintenance window, an appointment, a meeting.
- Ask for a time that is usually on the hour or the half hour, where choosing from a list is faster than typing.
- Ask for a time in a known range, such as the hours an office is open.

## When not to use

- The answer is a date: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs) or [\`date-input\`](?path=/docs/components-inputs-date-input--docs).
- The answer is a length of time, such as 2 hours: use [\`select\`](?path=/docs/components-inputs-select--docs) or [\`text-input\`](?path=/docs/components-inputs-text-input--docs) with a unit.
- The user needs a time to the minute, such as 9:17 a.m.: this control accepts typed times, so keep it and state the format in the hint.
- The page shows a time and asks for nothing: write the time as text.

## Content rules

1. The label names the time in sentence case with no colon: "Maintenance window start time".
2. Times use digits, a colon, and "a.m." or "p.m." in lowercase: "9:30 a.m.", "12:00 p.m.". Use "noon" and "midnight" in running text. The list shows 12:00 p.m. and 12:00 a.m.
3. When the control has a time zone, the hint states it. The control adds the sentence "All times are UTC." for \`zone="UTC"\`.
4. Errors state the problem and the fix: "Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.", "Add a.m. or p.m. to the time, for example 9:30 a.m."
5. Mark the times that are optional with "(optional)".

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 3.3.2 Labels or instructions: the format, and the time zone when there is one, are visible in the hint at all times.
- 2.1.1 Keyboard: typing alone completes the task. The list is an additional way to choose.
- 1.4.1 Use of color: the chosen time has a check. The active time has the focus ring.
- 2.5.8 Target size: the field and each time in the list are 40 px tall.
- 4.1.2 Name, role, value: the input has \`role="combobox"\`, \`aria-expanded\`, \`aria-controls\`, and \`aria-activedescendant\`. The list has \`role="listbox"\`.
- ARIA pattern: Editable Combobox of the WAI-ARIA Authoring Practices, with a list that does not narrow.

## Related items

- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): the list and the field this control is built on.
- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs): the date that goes with a time.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.`,components:{"cf-time-picker":{attributes:{debounce:`debounce`,disabled:`disabled`,error:`error`,filterErrorText:`filter-error-text`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,loadingText:`loading-text`,max:`max`,min:`min`,name:`name`,noResultsText:`no-results-text`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,step:`step`,value:`value`,valueLabel:`value-label`,zone:`zone`,zoneName:`zone-name`},defaults:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,max:`23:59`,min:`00:00`,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,step:30,value:``,valueLabel:``,zone:``,zoneName:``}}},events:[`cf-filter-error`]}}},cg={name:`Maintenance window start`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Choose a time when few people use the system.`,label:`Maintenance window start time`,max:`23:59`,min:`00:00`,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!0,step:30,value:`22:00`,valueLabel:``,zone:``,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-time-picker`}}},lg={name:`Business hours, open`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Offices are open 8 a.m. to 5 p.m.`,label:`Appointment time`,max:`17:00`,min:`08:00`,name:``,open:!0,optional:!1,options:[],placeholder:``,required:!1,step:15,value:`09:15`,valueLabel:``,zone:``,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-time-picker`}}},ug={name:`With a time zone`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Backup time`,max:`23:59`,min:`00:00`,name:``,open:!0,optional:!1,options:[],placeholder:``,required:!1,step:30,value:`02:30`,valueLabel:``,zone:`CET`,zoneName:`Central European Time`,innerHTML:``},parameters:{confection:{tag:`cf-time-picker`}}},dg=[`Sample1`,`Sample2`,`Sample3`],cg.parameters={...cg.parameters,docs:{...cg.parameters?.docs,source:{originalSource:`{
  "name": "Maintenance window start",
  "args": {
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Choose a time when few people use the system.",
    "label": "Maintenance window start time",
    "max": "23:59",
    "min": "00:00",
    "name": "",
    "open": false,
    "optional": false,
    "options": [],
    "placeholder": "",
    "required": true,
    "step": 30,
    "value": "22:00",
    "valueLabel": "",
    "zone": "",
    "zoneName": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-time-picker"
    }
  }
}`,...cg.parameters?.docs?.source}}},lg.parameters={...lg.parameters,docs:{...lg.parameters?.docs,source:{originalSource:`{
  "name": "Business hours, open",
  "args": {
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Offices are open 8 a.m. to 5 p.m.",
    "label": "Appointment time",
    "max": "17:00",
    "min": "08:00",
    "name": "",
    "open": true,
    "optional": false,
    "options": [],
    "placeholder": "",
    "required": false,
    "step": 15,
    "value": "09:15",
    "valueLabel": "",
    "zone": "",
    "zoneName": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-time-picker"
    }
  }
}`,...lg.parameters?.docs?.source}}},ug.parameters={...ug.parameters,docs:{...ug.parameters?.docs,source:{originalSource:`{
  "name": "With a time zone",
  "args": {
    "debounce": 250,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Backup time",
    "max": "23:59",
    "min": "00:00",
    "name": "",
    "open": true,
    "optional": false,
    "options": [],
    "placeholder": "",
    "required": false,
    "step": 30,
    "value": "02:30",
    "valueLabel": "",
    "zone": "CET",
    "zoneName": "Central European Time",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-time-picker"
    }
  }
}`,...ug.parameters?.docs?.source}}}})))()}var t_=t({Sample1:()=>r_,Sample2:()=>i_,Sample3:()=>a_,__namedExportsOrder:()=>o_,default:()=>n_}),n_,r_,i_,a_,o_;function s_(){return(s_=e((()=>{n(),n_={render:r,title:`Components/Inputs/Time range picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},end:{control:`text`,name:`end`,description:`The end time, as hh:mm in 24 hours, such as 17:00.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},endLabel:{control:`text`,name:`endLabel`,description:'The label of the end field. Without it, the text `end` of the language of the page: "End" in English.',table:{category:`Settings`,type:{summary:`string`}}},endName:{control:`text`,name:`endName`,description:`The name the end time is sent under with a form. The default is the name followed by "-end".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest time that can be chosen, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"23:59"`}}},min:{control:`text`,name:`min`,description:`The earliest time that can be chosen, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"00:00"`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The start time, as hh:mm in 24 hours, such as 09:30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},startLabel:{control:`text`,name:`startLabel`,description:'The label of the start field. Without it, the text `start` of the language of the page: "Start" in English.',table:{category:`Settings`,type:{summary:`string`}}},startName:{control:`text`,name:`startName`,description:`The name the start time is sent under with a form. The default is the name followed by "-start".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},step:{control:`number`,name:`step`,description:`The minutes between the times in the lists: 15, 30, or 60.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`30`}}},zone:{control:`text`,name:`zone`,description:`The short label of the time zone, shown in both fields, such as "UTC".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zoneName:{control:`text`,name:`zoneName`,description:`The long name of the time zone, such as "Central European Time".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A start and an end time on one day, in one group, such as opening hours or a room booking. Both fields accept typing, and each has a list to choose from. The list of end times begins at the start time. The control submits two values, such as `09:30` and `17:00`.\n\n`<cf-time-range-picker>`"}},confection:{guidance:`## When to use

- Ask for a start and an end time on one day: opening hours, a room booking, a delivery window.

## When not to use

- Only one time matters: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs).
- The range can run past midnight or over several days: use two [\`date-time-picker\`](?path=/docs/components-inputs-date-time-picker--docs) controls.
- The user chooses a first and a last date: use [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs).
- There are only a few fixed windows, such as morning and afternoon: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).

## Content rules

1. The legend names the range in sentence case with no colon: "Support hours".
2. The labels are "Start" and "End". Use other words only where they read better with the legend: "From" and "Until".
3. State the time zone with \`zone\` and \`zoneName\` whenever the people who answer can be in more than one zone. The submitted times have no time zone in them.
4. Errors state the fix: "Enter an end time", "Enter an end time of 9:30 a.m. or later".
5. Say why a limit exists in the hint: "The building is open from 8 a.m. to 6 p.m."

## Accessibility

- 1.3.1 Info and relationships: the two fields are in a \`fieldset\` with a \`legend\`. Each field has its own \`label\`, hint, and error. The hint and the error of the pair are joined to the group by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: a field says what is wrong with its own text. The group says what is wrong with the two together, after the user leaves the group. Each message starts with "Error:" for screen readers.
- 2.1.1 Keyboard: typing alone completes the task. The lists of times are an additional way to choose.
- 2.4.3 Focus order: the start comes before the end.
- 3.2.2 On input: choosing a start does not move focus to the end, and does not change an end that is already there.

## Related items

- [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs): the field this control is made of.
- [\`date-time-picker\`](?path=/docs/components-inputs-date-time-picker--docs): one moment with a date and a time.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): a first and a last date.`,components:{"cf-time-range-picker":{attributes:{disabled:`disabled`,end:`end`,endLabel:`end-label`,endName:`end-name`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,required:`required`,start:`start`,startLabel:`start-label`,startName:`start-name`,step:`step`,zone:`zone`,zoneName:`zone-name`},defaults:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:``,label:``,max:`23:59`,min:`00:00`,name:``,optional:!1,required:!1,start:``,startName:``,step:30,zone:``,zoneName:``}}},events:[]}}},r_={name:`Empty, required`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:`The hours when someone answers the phone.`,label:`Support hours`,max:`23:59`,min:`00:00`,name:``,optional:!1,required:!0,start:``,startName:``,step:30,zone:`UTC`,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-time-range-picker`}}},i_={name:`With a start and an end`,args:{disabled:!1,end:`11:00`,endName:``,error:``,hideLabel:!1,hint:``,label:`Room booking`,max:`18:00`,min:`08:00`,name:``,optional:!1,required:!1,start:`09:30`,startName:``,step:15,zone:``,zoneName:``,startLabel:`From`,endLabel:`Until`,innerHTML:``},parameters:{confection:{tag:`cf-time-range-picker`}}},a_={name:`With an error`,args:{disabled:!1,end:`13:30`,endName:``,error:`Choose a window of at least 2 hours`,hideLabel:!1,hint:``,label:`Delivery window`,max:`23:59`,min:`00:00`,name:``,optional:!1,required:!1,start:`13:00`,startName:``,step:30,zone:``,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-time-range-picker`}}},o_=[`Sample1`,`Sample2`,`Sample3`],r_.parameters={...r_.parameters,docs:{...r_.parameters?.docs,source:{originalSource:`{
  "name": "Empty, required",
  "args": {
    "disabled": false,
    "end": "",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hint": "The hours when someone answers the phone.",
    "label": "Support hours",
    "max": "23:59",
    "min": "00:00",
    "name": "",
    "optional": false,
    "required": true,
    "start": "",
    "startName": "",
    "step": 30,
    "zone": "UTC",
    "zoneName": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-time-range-picker"
    }
  }
}`,...r_.parameters?.docs?.source}}},i_.parameters={...i_.parameters,docs:{...i_.parameters?.docs,source:{originalSource:`{
  "name": "With a start and an end",
  "args": {
    "disabled": false,
    "end": "11:00",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hint": "",
    "label": "Room booking",
    "max": "18:00",
    "min": "08:00",
    "name": "",
    "optional": false,
    "required": false,
    "start": "09:30",
    "startName": "",
    "step": 15,
    "zone": "",
    "zoneName": "",
    "startLabel": "From",
    "endLabel": "Until",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-time-range-picker"
    }
  }
}`,...i_.parameters?.docs?.source}}},a_.parameters={...a_.parameters,docs:{...a_.parameters?.docs,source:{originalSource:`{
  "name": "With an error",
  "args": {
    "disabled": false,
    "end": "13:30",
    "endName": "",
    "error": "Choose a window of at least 2 hours",
    "hideLabel": false,
    "hint": "",
    "label": "Delivery window",
    "max": "23:59",
    "min": "00:00",
    "name": "",
    "optional": false,
    "required": false,
    "start": "13:00",
    "startName": "",
    "step": 30,
    "zone": "",
    "zoneName": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-time-range-picker"
    }
  }
}`,...a_.parameters?.docs?.source}}}})))()}var c_=t({Sample1:()=>u_,Sample2:()=>d_,Sample3:()=>e1,__namedExportsOrder:()=>t1,default:()=>l_}),l_,u_,d_,e1,t1;function n1(){return(n1=e((()=>{n(),l_={render:r,title:`Components/Inputs/Transfer list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},availableLabel:{control:`text`,name:`availableLabel`,description:'The heading of the list to choose from. Without it, the text `available` of the language of the page: "Available" in English.',table:{category:`Settings`,type:{summary:`string`}}},chosenLabel:{control:`text`,name:`chosenLabel`,description:'The heading of the list of chosen items. Without it, the text `chosen` of the language of the page: "Chosen" in English.',table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},items:{control:`object`,name:`items`,description:`Every item, each with a value, a label, and optionally a disabled flag that keeps it in its list.`,table:{category:`Settings`,type:{summary:`TransferItem[]`,detail:`export interface TransferItem {
  value: string;
  label: string;
  /** Keeps the item in the list it is in. */
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`object`,name:`value`,description:`The chosen values. The attribute is a comma-separated list.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}}},parameters:{docs:{description:{component:"Two lists: what the user can choose from, and what is chosen. The user checks items in one list and moves them to the other with a button. Nothing has to be dragged. The control submits every chosen value under its one `name`.\n\n`<cf-transfer-list>`"}},confection:{guidance:`## When to use

- The user chooses many items from a list and must see what is chosen and what is left at the same time, such as the columns of a table or the members of a group.
- The chosen items have an order, which is the order in which the user adds them.

## When not to use

- There are 10 options or fewer. Use [\`checkbox-group\`](?path=/docs/components-inputs-checkbox-group--docs): it shows every option once and needs one action for each.
- There are more than about 50 items, or the user knows the name of what they want. Use [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs), which finds an item as the user types.
- The user chooses one item. Use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs) or [\`select\`](?path=/docs/components-inputs-select--docs).
- The items only need a new order. This item does not reorder a list.

## Content rules

1. Say in the label what the user builds: "Columns to show", "People in the group".
2. Keep "Available" and "Chosen" as headings, or use words that name the result, such as "Shown".
3. Put the items to choose from in an order the user can scan: by the alphabet, unless another order is known to the user.
4. Keep each item to one short line. Two items never have the same text.
5. Say in the hint when the order of the chosen items matters.
6. Say near the list why an item cannot be moved.

## Accessibility

- 1.3.1 Info and relationships: the fieldset is named by the label, and each list is a group that is named by its heading.
- 2.1.1 Keyboard and 2.5.7 Dragging movements: every move is a checkbox and a button. Nothing is dragged.
- 2.4.3 Focus order: focus stays on the button after a move. A button with nothing to move keeps its place and is announced as unavailable.
- 4.1.3 Status messages: a polite message says how many items moved, where to, and how many are there now.
- ARIA pattern: groups of native checkboxes, and two buttons.

## Related items

- [\`checkbox-group\`](?path=/docs/components-inputs-checkbox-group--docs): a short list where any number can be chosen.
- [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs): many options, found as the user types.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): rows that the user selects and acts on.`,components:{"cf-transfer-list":{attributes:{availableLabel:`available-label`,chosenLabel:`chosen-label`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,items:[],label:``,name:``,optional:!1,required:!1,value:[]}}},events:[]}}},u_={name:`Columns of a table, with one that stays`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Columns show in the order you add them.`,items:[{value:`name`,label:`Name`,disabled:!0},{value:`email`,label:`Email address`,disabled:!1},{value:`phone`,label:`Phone number`,disabled:!1},{value:`city`,label:`City`,disabled:!1},{value:`joined`,label:`Date joined`,disabled:!1},{value:`visit`,label:`Last visit`,disabled:!1},{value:`plan`,label:`Plan`,disabled:!1},{value:`notes`,label:`Notes from the last conversation with the customer`,disabled:!1}],label:`Columns to show`,name:``,optional:!1,required:!1,value:[`name`,`email`],chosenLabel:`Shown`,innerHTML:``},parameters:{confection:{tag:`cf-transfer-list`}}},d_={name:`Nothing chosen, with an error`,args:{disabled:!1,error:`Add at least one person`,hideLabel:!1,hint:``,items:[{value:`a`,label:`Ana Silva`},{value:`b`,label:`Ben Okoro`},{value:`c`,label:`Chen Wei`}],label:`People in the group`,name:``,optional:!1,required:!0,value:[],innerHTML:``},parameters:{confection:{tag:`cf-transfer-list`}}},e1={name:`Disabled`,args:{disabled:!0,error:``,hideLabel:!1,hint:``,items:[{value:`n`,label:`North`},{value:`s`,label:`South`}],label:`Regions`,name:``,optional:!1,required:!1,value:[`n`],innerHTML:``},parameters:{confection:{tag:`cf-transfer-list`}}},t1=[`Sample1`,`Sample2`,`Sample3`],u_.parameters={...u_.parameters,docs:{...u_.parameters?.docs,source:{originalSource:`{
  "name": "Columns of a table, with one that stays",
  "args": {
    "disabled": false,
    "error": "",
    "hideLabel": false,
    "hint": "Columns show in the order you add them.",
    "items": [
      {
        "value": "name",
        "label": "Name",
        "disabled": true
      },
      {
        "value": "email",
        "label": "Email address",
        "disabled": false
      },
      {
        "value": "phone",
        "label": "Phone number",
        "disabled": false
      },
      {
        "value": "city",
        "label": "City",
        "disabled": false
      },
      {
        "value": "joined",
        "label": "Date joined",
        "disabled": false
      },
      {
        "value": "visit",
        "label": "Last visit",
        "disabled": false
      },
      {
        "value": "plan",
        "label": "Plan",
        "disabled": false
      },
      {
        "value": "notes",
        "label": "Notes from the last conversation with the customer",
        "disabled": false
      }
    ],
    "label": "Columns to show",
    "name": "",
    "optional": false,
    "required": false,
    "value": [
      "name",
      "email"
    ],
    "chosenLabel": "Shown",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-transfer-list"
    }
  }
}`,...u_.parameters?.docs?.source}}},d_.parameters={...d_.parameters,docs:{...d_.parameters?.docs,source:{originalSource:`{
  "name": "Nothing chosen, with an error",
  "args": {
    "disabled": false,
    "error": "Add at least one person",
    "hideLabel": false,
    "hint": "",
    "items": [
      {
        "value": "a",
        "label": "Ana Silva"
      },
      {
        "value": "b",
        "label": "Ben Okoro"
      },
      {
        "value": "c",
        "label": "Chen Wei"
      }
    ],
    "label": "People in the group",
    "name": "",
    "optional": false,
    "required": true,
    "value": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-transfer-list"
    }
  }
}`,...d_.parameters?.docs?.source}}},e1.parameters={...e1.parameters,docs:{...e1.parameters?.docs,source:{originalSource:`{
  "name": "Disabled",
  "args": {
    "disabled": true,
    "error": "",
    "hideLabel": false,
    "hint": "",
    "items": [
      {
        "value": "n",
        "label": "North"
      },
      {
        "value": "s",
        "label": "South"
      }
    ],
    "label": "Regions",
    "name": "",
    "optional": false,
    "required": false,
    "value": [
      "n"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-transfer-list"
    }
  }
}`,...e1.parameters?.docs?.source}}}})))()}export{ee as address_entry_stories_exports,ae as calendar_stories_exports,le as character_count_stories_exports,tt as checkbox_group_stories_exports,at as checkbox_stories_exports,lt as clock_face_stories_exports,tn as combobox_stories_exports,on as date_input_stories_exports,un as date_picker_stories_exports,nr as date_range_picker_stories_exports,or as date_time_picker_stories_exports,ur as error_summary_stories_exports,ni as fieldset_stories_exports,oi as file_upload_stories_exports,ui as filter_bar_stories_exports,na as filtering_and_search_stories_exports,oa as form_field_stories_exports,ie as init_address_entry_stories,ce as init_calendar_stories,et as init_character_count_stories,it as init_checkbox_group_stories,ct as init_checkbox_stories,en as init_clock_face_stories,an as init_combobox_stories,ln as init_date_input_stories,tr as init_date_picker_stories,ar as init_date_range_picker_stories,lr as init_date_time_picker_stories,ti as init_error_summary_stories,ai as init_fieldset_stories,li as init_file_upload_stories,ta as init_filter_bar_stories,aa as init_filtering_and_search_stories,ua as init_form_field_stories,ao as init_inline_edit_stories,ts as init_multiselect_stories,cs as init_number_input_stories,nc as init_one_time_code_input_stories,lc as init_password_input_stories,il as init_password_strength_stories,dl as init_period_picker_stories,ou as init_period_selection_stories,td as init_radio_group_stories,cd as init_range_slider_stories,rf as init_rating_input_stories,df as init_review_decision_stories,op as init_search_input_stories,tm as init_select_stories,cm as init_slider_stories,rh as init_switch_stories,uh as init_text_input_stories,ag as init_textarea_stories,e_ as init_time_picker_stories,s_ as init_time_range_picker_stories,n1 as init_transfer_list_stories,da as inline_edit_stories_exports,oo as multiselect_stories_exports,ns as number_input_stories_exports,ls as one_time_code_input_stories_exports,rc as password_input_stories_exports,uc as password_strength_stories_exports,al as period_picker_stories_exports,eu as period_selection_stories_exports,su as radio_group_stories_exports,nd as range_slider_stories_exports,ld as rating_input_stories_exports,af as review_decision_stories_exports,ep as search_input_stories_exports,sp as select_stories_exports,nm as slider_stories_exports,lm as switch_stories_exports,ih as text_input_stories_exports,dh as textarea_stories_exports,og as time_picker_stories_exports,t_ as time_range_picker_stories_exports,c_ as transfer_list_stories_exports};