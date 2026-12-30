import{__esmMin as t,__exportAll as e}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as a,showSample as l}from"./library.js";var ee=e({Sample1:()=>n,Sample2:()=>r,Sample3:()=>i,__namedExportsOrder:()=>ie,default:()=>re}),re,n,r,i,ie;function ae(){return(ae=t((()=>{a(),re={render:l,id:`components-inputs-calendar`,title:`Components/Inputs/Calendar: cf-calendar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},end:{control:`text`,name:`end`,description:`The last date of the range in range mode, as an ISO date. It is empty after the first click of a range.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},max:{control:`text`,name:`max`,description:`The latest date that can be chosen, as an ISO date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date that can be chosen, as an ISO date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},months:{control:`number`,name:`months`,description:`How many months show side by side, from 1 to 3.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},plain:{control:`boolean`,name:`plain`,description:`Draws the calendar without its own border and padding, for use inside a popup.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},range:{control:`boolean`,name:`range`,description:`Chooses a range of dates in place of one date.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The first date of the range in range mode, as an ISO date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The chosen date in single mode, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},view:{control:`text`,name:`view`,description:`The first month shown, as year-month. The default is the month of the chosen date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-calendar event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-calendar event cf-change":{name:`cf-change`,description:"When the user chooses a date. `detail.value` in single mode. `detail.start` and `detail.end` in range mode, where `end` is empty after the first click of a range.",control:!1,table:{category:`Events`,type:{summary:`CalendarSelectDetail`}}},"cf-calendar event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-calendar event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-calendar event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-calendar event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-calendar method focusDate":{name:`focusDate`,description:`Moves keyboard focus into the grid, onto the date in the Tab order.`,control:!1,table:{category:`Methods`,type:{summary:`focusDate() => Promise<void>`}}},"cf-calendar method reveal":{name:`reveal`,description:`Shows the month of a date and makes it the date in the Tab order, without moving focus.`,control:!1,table:{category:`Methods`,type:{summary:`reveal(date?: string) => Promise<void>`}}}},parameters:{docs:{description:{component:'A month grid for choosing one date or a range of dates. Follows the Date Picker Dialog pattern of the WAI-ARIA Authoring Practices: the grid is a `role="grid"` with one tab stop, and the arrow keys move by day. `value` holds the chosen date in single mode. `start` and `end` hold the range when `range` is set. Dates are ISO strings such as `2026-10-30`. The title of a month opens a choice of months and years, so a date many years away is a few clicks. `isDateDisabled` is a function that takes an ISO date and returns true when the date cannot be chosen.\n\n`<cf-calendar>`'}},confection:{title:`Calendar`,guidance:`## When to use

- Choose a date near today, or a date where the day of the week matters: a maintenance window, a review date, a reporting period.
- Choose a range of dates, such as a reporting period, with the range highlighted.
- Show the available and unavailable dates of a booking or scheduling task.
- Sit inside [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs) and [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs), which add a text field around it.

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

## Events

Listen on the \`<cf-calendar>\` itself:

\`\`\`js
document.querySelector('cf-calendar').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs): a text field with a calendar button.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): 2 date fields and a 2-month calendar.`,components:{"cf-calendar":{attributes:{end:`end`,max:`max`,min:`min`,months:`months`,plain:`plain`,range:`range`,start:`start`,timeZone:`time-zone`,today:`today`,value:`value`,view:`view`},defaults:{end:``,max:``,min:``,months:1,plain:!1,range:!1,start:``,timeZone:``,today:``,value:``,view:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},n={name:`Single date`,args:{end:``,max:``,min:``,months:1,plain:!1,range:!1,start:``,timeZone:``,today:`2026-10-30`,value:`2026-11-12`,view:`2026-11-12`,innerHTML:``},parameters:{confection:{tag:`cf-calendar`}}},r={name:`Date range over two months`,args:{end:`2026-11-06`,max:``,min:``,months:2,plain:!1,range:!0,start:`2026-10-24`,timeZone:``,today:`2026-10-30`,value:``,view:`2026-10-24`,innerHTML:``},parameters:{confection:{tag:`cf-calendar`}}},i={name:`Earliest and latest date, no border`,args:{end:``,max:`2026-10-30`,min:`2026-07-01`,months:1,plain:!0,range:!1,start:``,timeZone:``,today:`2026-10-15`,value:`2026-10-20`,view:`2026-10-20`,innerHTML:``},parameters:{confection:{tag:`cf-calendar`}}},ie=[`Sample1`,`Sample2`,`Sample3`],n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}}})))()}var te=e({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>se,default:()=>oe}),oe,o,s,c,se;function ce(){return(ce=t((()=>{a(),oe={render:l,id:`components-inputs-checkbox-group`,title:`Components/Inputs/Checkbox group: cf-checkbox-group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},inline:{control:`boolean`,name:`inline`,description:`Lays the options out in one row. It applies to short lists without select all.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The checkboxes, each with a value, a label, and optionally a hint and a disabled flag.`,table:{category:`Settings`,type:{summary:`CheckboxGroupOption[]`,detail:`export interface CheckboxGroupOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},selectAll:{control:`boolean`,name:`selectAll`,description:`Adds a checkbox that checks every enabled option, and unchecks them all when they are all checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},selectAllLabel:{control:`text`,name:`selectAllLabel`,description:'The label of the checkbox that selects all. Without it, the text `selectAll` of the language of the page: "Select all" in English.',table:{category:`Settings`,type:{summary:`string`}}},value:{control:`object`,name:`value`,description:`The chosen values. The attribute is a comma-separated list.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-checkbox-group event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-checkbox-group event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-checkbox-group event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-checkbox-group event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-checkbox-group event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-checkbox-group event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-checkbox-group event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-checkbox-group event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-checkbox-group method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:"A group of options of which any number are chosen. The group is a fieldset with a legend, each option is a native checkbox, and the group submits every chosen value under its one `name`.\n\n`<cf-checkbox-group>`"}},confection:{title:`Checkbox group`,guidance:`## When to use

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

## Events

Listen on the \`<cf-checkbox-group>\` itself:

\`\`\`js
document.querySelector('cf-checkbox-group').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the single option that the group repeats.
- [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs): the grouping element under the group.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the hint and error structure.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`switch\`](?path=/docs/components-inputs-switch--docs), [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs): other ways to choose.`,components:{"cf-checkbox-group":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,inline:`inline`,label:`label`,name:`name`,optional:`optional`,required:`required`,selectAll:`select-all`,selectAllLabel:`select-all-label`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!1,label:``,name:``,optional:!1,options:[],required:!1,selectAll:!1,value:[]}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},o={name:`Options with one chosen`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Select all that apply.`,inline:!1,label:`Which environments do you need?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!0,selectAll:!1,value:[`dev`],innerHTML:``},parameters:{confection:{tag:`cf-checkbox-group`}}},s={name:`Inline, with an error`,args:{disabled:!1,error:`Select at least one environment`,hideLabel:!1,hint:``,inline:!0,label:`Which environments do you need?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!0,selectAll:!1,value:[],innerHTML:``},parameters:{confection:{tag:`cf-checkbox-group`}}},c={name:`With select all and hints`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!1,label:`Which alerts should we send you?`,name:``,optional:!1,options:[{value:`budget`,label:`Budget alerts`,hint:`An email at 50, 90, and 100 percent of the monthly budget.`},{value:`findings`,label:`Security findings`,hint:`An email for each high or critical finding.`},{value:`changes`,label:`Access changes`,hint:`An email when someone is added to or removed from the project.`},{value:`invoices`,label:`Invoices`,disabled:!0}],required:!1,selectAll:!0,value:[`budget`],innerHTML:``},parameters:{confection:{tag:`cf-checkbox-group`}}},se=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}}})))()}var ne=e({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=t((()=>{a(),le={render:l,id:`components-inputs-checkbox`,title:`Components/Inputs/Checkbox: cf-checkbox`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},checked:{control:`boolean`,name:`checked`,description:`Whether the box is checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},indeterminate:{control:`boolean`,name:`indeterminate`,description:`Shows the mixed state, for a box that stands for a group that is partly checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The value sent with the form while the box is checked.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"on"`}}},"cf-checkbox event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-checkbox event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-checkbox event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-checkbox event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-checkbox event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-checkbox event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-checkbox event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-checkbox event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-checkbox method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`One option that is turned on or off, with its label to the right and an optional hint under the label. It submits its value when it is checked.

\`<cf-checkbox>\``}},confection:{title:`Checkbox`,guidance:`## When to use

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

## Events

Listen on the \`<cf-checkbox>\` itself:

\`\`\`js
document.querySelector('cf-checkbox').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the structure of a label, hint, and error. A checkbox draws its own label to the right.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the error message.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs): exactly one choice. [\`switch\`](?path=/docs/components-inputs-switch--docs): a setting that applies at once.`,components:{"cf-checkbox":{attributes:{checked:`checked`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,indeterminate:`indeterminate`,label:`label`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:``,indeterminate:!1,label:``,name:``,optional:!1,required:!1,value:`on`}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},u={name:`Unchecked, with a hint`,args:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:`An email at 50, 90, and 100 percent of the monthly budget.`,indeterminate:!1,label:`Send me budget alerts`,name:``,optional:!1,required:!1,value:`budget-alerts`,innerHTML:``},parameters:{confection:{tag:`cf-checkbox`}}},d={name:`Checked and mixed`,args:{checked:!0,disabled:!1,error:``,hideLabel:!1,hint:``,indeterminate:!0,label:`All alerts`,name:``,optional:!0,required:!1,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-checkbox`}}},f={name:`Required, with an error`,args:{checked:!1,disabled:!1,error:`Confirm the data classification to continue`,hideLabel:!1,hint:``,indeterminate:!1,label:`I confirm the data classification is correct`,name:``,optional:!1,required:!0,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-checkbox`}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}})))()}var et=e({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=t((()=>{a(),tt={render:l,id:`components-inputs-clock-face`,title:`Components/Inputs/Clock face: cf-clock-face`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the clock. Without it, the text `time` of the language of the page: "Time" in English.',table:{category:`Settings`,type:{summary:`string`}}},max:{control:`text`,name:`max`,description:`The latest time that can be chosen, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"23:59"`}}},min:{control:`text`,name:`min`,description:`The earliest time that can be chosen, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"00:00"`}}},plain:{control:`boolean`,name:`plain`,description:`Draws the clock without its own border and padding, for use inside a popup.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},step:{control:`select`,options:[`10`,`15`,`30`,`5`],name:`step`,description:`The minutes between two numbers of the minute dial: 5, 10, 15, or 30.`,table:{category:`Settings`,type:{summary:`MinuteStep`,detail:`export type MinuteStep = 5 | 10 | 15 | 30;`},defaultValue:{summary:`5`}}},value:{control:`text`,name:`value`,description:`The chosen time, as hh:mm in 24 hours. Empty when no time is chosen.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-clock-face event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-clock-face event cf-change":{name:`cf-change`,description:"When the user chooses a time. `detail.value` is the time as hh:mm in 24 hours.",control:!1,table:{category:`Events`,type:{summary:`ClockFaceSelectDetail`}}},"cf-clock-face event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-clock-face event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-clock-face event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-clock-face event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:'A clock for choosing a time of day. The person chooses the hour on the dial, then the minute. The numbers are a `role="listbox"` with one tab stop, and the arrow keys move around the dial. `value` holds the time as hh:mm in 24 hours, such as `14:30`. It stays empty until both the hour and the minute are chosen.\n\n`<cf-clock-face>`'}},confection:{title:`Clock face`,guidance:`## When to use

- Choose a time by touch, where large numbers are easier than typing: a kiosk, a tablet, a phone.
- Choose a time that is a round number of minutes, such as the start of an appointment or a reminder.
- Show which hours can be chosen, with the others crossed out.

## When not to use

- The page needs a field that submits a time: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs). The clock alone submits nothing.
- The user types the time, or needs an exact minute such as 9:37: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs). The dial shows every fifth minute.
- The user needs a start and an end time: use two [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs) elements in a [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs), as the example "Start and end time" shows.
- The user chooses a few open times of one day: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), with one choice for each time.

## Content rules

1. Name the clock for the time it sets: "Start time", "Reminder".
2. Times read the way the language of the page writes them: "2:30 p.m." in American English, "14:30" in Spanish. A language that counts 24 hours has no a.m. or p.m. choice; its dial shows 0 to 11 on the outer ring and 12 to 23 on the inner ring. In code times are always hh:mm in 24 hours: "14:30".
3. A page that limits the times says why in text near the clock: "Visits are from 8:30 a.m. to 5:00 p.m."
4. Show the time zone in text near the clock when people in other time zones use the page.

## Accessibility

- 1.3.1 Info and relationships: the clock is a group named by its label and the chosen time. Each dial is a list named "Hours" or "Minutes".
- 1.4.1 Use of color: the chosen number is filled and the hand points at it. The hour or the minute whose dial shows has a line under it. A number that cannot be chosen has a line through it.
- 1.4.11 Non-text contrast: the fill, the hand, and the focus ring meet 3:1 in both modes.
- 2.1.1 Keyboard: the dial has one Tab stop. The arrow keys move around the dial, Home and End go to the first and last number, and Enter and Space choose. After an hour is chosen, focus moves to the minutes.
- 2.5.7 Dragging movements: nothing needs a drag. Every number is a click or a tap.
- 2.5.8 Target size: each number is 40 by 40 px.
- 4.1.2 Name, role, value: each number is named with its whole time, such as "2:30 p.m."
- ARIA pattern: Listbox, of the WAI-ARIA Authoring Practices.

## Events

Listen on the \`<cf-clock-face>\` itself:

\`\`\`js
document.querySelector('cf-clock-face').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs): a text field with a list of times.
- [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs): groups two pickers that are one answer, as the examples "Start and end time" and "Date and time" show.
- [\`calendar\`](?path=/docs/components-inputs-calendar--docs): the same kind of surface for dates.`,components:{"cf-clock-face":{attributes:{label:`label`,max:`max`,min:`min`,plain:`plain`,step:`step`,value:`value`},defaults:{max:`23:59`,min:`00:00`,plain:!1,step:5,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},p={name:`With a time`,args:{max:`23:59`,min:`00:00`,plain:!1,step:5,value:`14:30`,label:`Start time`,innerHTML:``},parameters:{confection:{tag:`cf-clock-face`}}},m={name:`Empty, with an earliest and a latest time`,args:{max:`17:00`,min:`08:30`,plain:!1,step:15,value:``,label:`Visit time`,innerHTML:``},parameters:{confection:{tag:`cf-clock-face`}}},h={name:`No border`,args:{max:`23:59`,min:`00:00`,plain:!0,step:5,value:`07:00`,label:`Reminder`,innerHTML:``},parameters:{confection:{tag:`cf-clock-face`}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}var it=e({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=t((()=>{a(),at={render:l,id:`components-inputs-color-picker`,title:`Components/Inputs/Color picker: cf-color-picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},colors:{control:`object`,name:`colors`,description:"The colors to choose from, as a list of `{ value, label }`: a color code, and its name in words.",table:{category:`Settings`,type:{summary:`readonly ColorChoice[]`,detail:`export interface ColorChoice {
  readonly value: string;
  readonly label: string;
}`},defaultValue:{summary:`[]`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Makes the field fill the width of its container.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},inline:{control:`boolean`,name:`inline`,description:`Shows the area, the sliders and the colors in the page under the field, with no button and no popup. For a page that changes while the color moves.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},opacity:{control:`boolean`,name:`opacity`,description:`Adds a slider for how opaque the color is. Without it a code of a transparent color is refused.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},open:{control:`boolean`,name:`open`,description:`Whether the popup is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-color-picker event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-color-picker event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-color-picker event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-color-picker event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-color-picker event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-color-picker event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-color-picker event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-color-picker event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-color-picker method close":{name:`close`,description:"Closes the popup. With `restoreFocus`, focus returns to the button that opened it.",control:!1,table:{category:`Methods`,type:{summary:`close(options?: { restoreFocus?: boolean; }) => Promise<void>`}}},"cf-color-picker method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}},"cf-color-picker method show":{name:`show`,description:`Opens the popup and moves focus into it, unless the field is disabled or the popup is open.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{docs:{description:{component:"A field for a color. The user types or pastes a code, such as `#3366cc` or `rgb(51 102 204)`, or opens a popup with an area for how strong and how bright the color is, a slider for its hue, and colors to choose from. With `opacity` a second slider sets how opaque the color is. The control submits a hex code of 6 digits, or of 8 digits when the color is not fully opaque.\n\n`<cf-color-picker>`"}},confection:{title:`Color picker`,guidance:`## When to use

- Ask for a color that can be any color: the color of a label, a team, a calendar, or a brand.
- Offer a set of colors, and let the user set another one.

## When not to use

- The user picks one of a few named options, and the color only illustrates them: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs) or [\`select\`](?path=/docs/components-inputs-select--docs).
- The page shows a color and asks for nothing: show it beside its code as text.

## Content rules

1. The label names what gets the color, in sentence case with no colon: "Label color".
2. The control adds an example of a code after the hint, so the hint does not repeat it.
3. Give every color to choose from a name in plain words: "Forest green", not its code. A screen reader says the name.
4. Order the colors to choose from by hue, and offer 24 or fewer.
5. Turn on \`opacity\` only where a transparent color can be used. The hint then says what is seen through it.
6. Turn on \`inline\` where the page changes while the color moves, such as a preview beside the field. A popup would cover what the user watches.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 1.4.1 Use of color: the code is always written in the field, and each color to choose from has a name. The chosen one has a ring and \`aria-pressed\`.
- 2.1.1 Keyboard: typing a code alone completes the task. In the area the arrow keys move the color by 1 percent, and by 10 percent with Shift. Alt and Arrow Down opens the popup, and Escape closes it. With \`inline\` there is no popup: the area and the sliders follow the field in the Tab order.
- 2.5.7 Dragging movements: a press in the area or on a slider sets the color without a drag.
- 2.5.8 Target size: the field is 40 px tall, and each color to choose from is at least 32 px.
- 3.3.1 Error identification and 3.3.3 Error suggestion: a text that is no color stays in the field, and the error gives an example of a code.
- 4.1.2 Name, role, value: the area is two sliders, one for the strength and one for the brightness, and each says its percentage. The hue says its degrees.

## Events

Listen on the \`<cf-color-picker>\` itself:

\`\`\`js
document.querySelector('cf-color-picker').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`slider\`](?path=/docs/components-inputs-slider--docs): the hue and the opacity are sliders.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`select\`](?path=/docs/components-inputs-select--docs): one of a few named options.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.`,components:{"cf-color-picker":{attributes:{disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,fullWidth:`full-width`,hideLabel:`hide-label`,hint:`hint`,inline:`inline`,label:`label`,name:`name`,opacity:`opacity`,open:`open`,optional:`optional`,required:`required`,value:`value`},defaults:{colors:[],disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:``,inline:!1,label:``,name:``,opacity:!1,open:!1,optional:!1,required:!1,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},g={name:`Colors to choose from, open`,args:{colors:[{value:`#c62828`,label:`Brick red`},{value:`#ef6c00`,label:`Orange`},{value:`#f9a825`,label:`Amber`},{value:`#2e7d32`,label:`Forest green`},{value:`#00838f`,label:`Teal`},{value:`#1565c0`,label:`Blue`},{value:`#6a1b9a`,label:`Purple`},{value:`#546e7a`,label:`Slate`}],disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:`The color marks the label in every list.`,inline:!1,label:`Label color`,name:``,opacity:!1,open:!0,optional:!1,required:!1,value:`#1565c0`,innerHTML:``},parameters:{confection:{tag:`cf-color-picker`}}},_={name:`With opacity, in the page`,args:{colors:[],disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:`The text under the highlight stays visible.`,inline:!0,label:`Highlight color`,name:``,opacity:!0,open:!1,optional:!1,required:!1,value:`#f9a82580`,innerHTML:``},parameters:{confection:{tag:`cf-color-picker`}}},v={name:`With an error`,args:{colors:[{value:`#c62828`,label:`Brick red`},{value:`#ef6c00`,label:`Orange`},{value:`#f9a825`,label:`Amber`},{value:`#2e7d32`,label:`Forest green`},{value:`#00838f`,label:`Teal`},{value:`#1565c0`,label:`Blue`},{value:`#6a1b9a`,label:`Purple`},{value:`#546e7a`,label:`Slate`}],disabled:!1,error:`Choose a color for the team.`,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:``,inline:!1,label:`Team color`,name:``,opacity:!1,open:!1,optional:!1,required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-color-picker`}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Colors to choose from, open",
  "args": {
    "colors": [
      {
        "value": "#c62828",
        "label": "Brick red"
      },
      {
        "value": "#ef6c00",
        "label": "Orange"
      },
      {
        "value": "#f9a825",
        "label": "Amber"
      },
      {
        "value": "#2e7d32",
        "label": "Forest green"
      },
      {
        "value": "#00838f",
        "label": "Teal"
      },
      {
        "value": "#1565c0",
        "label": "Blue"
      },
      {
        "value": "#6a1b9a",
        "label": "Purple"
      },
      {
        "value": "#546e7a",
        "label": "Slate"
      }
    ],
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "fullWidth": false,
    "hideLabel": false,
    "hint": "The color marks the label in every list.",
    "inline": false,
    "label": "Label color",
    "name": "",
    "opacity": false,
    "open": true,
    "optional": false,
    "required": false,
    "value": "#1565c0",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-color-picker"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "With opacity, in the page",
  "args": {
    "colors": [],
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "fullWidth": false,
    "hideLabel": false,
    "hint": "The text under the highlight stays visible.",
    "inline": true,
    "label": "Highlight color",
    "name": "",
    "opacity": true,
    "open": false,
    "optional": false,
    "required": false,
    "value": "#f9a82580",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-color-picker"
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "With an error",
  "args": {
    "colors": [
      {
        "value": "#c62828",
        "label": "Brick red"
      },
      {
        "value": "#ef6c00",
        "label": "Orange"
      },
      {
        "value": "#f9a825",
        "label": "Amber"
      },
      {
        "value": "#2e7d32",
        "label": "Forest green"
      },
      {
        "value": "#00838f",
        "label": "Teal"
      },
      {
        "value": "#1565c0",
        "label": "Blue"
      },
      {
        "value": "#6a1b9a",
        "label": "Purple"
      },
      {
        "value": "#546e7a",
        "label": "Slate"
      }
    ],
    "disabled": false,
    "error": "Choose a color for the team.",
    "floatingLabel": false,
    "fullWidth": false,
    "hideLabel": false,
    "hint": "",
    "inline": false,
    "label": "Team color",
    "name": "",
    "opacity": false,
    "open": false,
    "optional": false,
    "required": true,
    "value": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-color-picker"
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ct=e({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=t((()=>{a(),lt={render:l,id:`components-inputs-combobox`,title:`Components/Inputs/Combobox: cf-combobox`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},allowCustom:{control:`boolean`,name:`allowCustom`,description:`Whether the typed text may be the value when it names no option.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},autoHighlight:{control:`boolean`,name:`autoHighlight`,description:`Whether the first match is active while a person types, so that Enter chooses it. Off, no option is active until an arrow key, and Enter keeps the typed text: for a search field with suggestions.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},clearable:{control:`boolean`,name:`clearable`,description:`Shows a button that clears the field while it holds a value or text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},customText:{control:`text`,name:`customText`,description:'With `allow-custom`, the choice that takes the typed text. `{text}` stands for the text. Without it, the text `useText` of the language of the page: "Use "{text}"" in English.',table:{category:`Settings`,type:{summary:`string`}}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`250`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:!1,name:`filter`,description:`A function that gets the typed text and returns the choices, in place of matching in the list.`,table:{category:`Settings`,type:{summary:`ComboFilter | null`,detail:`(query: string) => ComboResults | Promise<ComboResults>`}}},filterErrorText:{control:`text`,name:`filterErrorText`,description:'The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English.',table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loadingText:{control:`text`,name:`loadingText`,description:'The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English.',table:{category:`Settings`,type:{summary:`string`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`ComboEntry[]`,detail:`export type ComboEntry = ComboOption | ComboGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:`The name of the value column in the table of the data.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-combobox event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-combobox event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-combobox event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-combobox event cf-filter-error":{name:`cf-filter-error`,description:"When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.",control:!1,table:{category:`Events`,type:{summary:`{ text: string; error: Error; }`}}},"cf-combobox event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-combobox event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-combobox event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-combobox event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-combobox event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-combobox method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:'An editable combobox with a list of suggestions. The user types, the list narrows to the matching options, and the user chooses one. The control submits the value of the chosen option. Follows the Editable Combobox With List Autocomplete pattern of the WAI-ARIA Authoring Practices. `options` is a list of `{ value, label, hint, group, disabled, icon, keywords }`: `icon` stands before the label, and `keywords` are words that find the option and are not shown. `filter` is an optional function that takes the typed text and returns the options, or a Promise of them, for a list that lives on a server. While the Promise is pending the list shows a loading message. When the function throws or the Promise rejects, the popup shows `filter-error-text` and no list, the status region announces it, the element fires `cf-filter-error`, and the error is written to the console. The next key tries again. A value that is not in `options` shows `value-label` until the user chooses another. With `allow-custom` the user may also keep the typed text as the value. The list then ends with a choice that takes the text as it stands, and leaving the field takes it too. Text that names an option always chooses that option. With `auto-highlight="false"` no option is active while a person types. Together with `allow-custom` this makes a search field with suggestions: Enter sends the typed text, and an arrow key goes into the suggestions.\n\n`<cf-combobox>`'}},confection:{title:`Combobox`,guidance:'## When to use\n\n- The answer is one of 7 or more options, and users know part of the name: an account, a project, a region.\n- The list is long, or lives on a server and loads as the user types.\n- Options have a name that users recognize better by typing than by scrolling.\n- Most answers are on a known list and a new one is also fine, such as a job title or a city: set `allow-custom`.\n- The search of a whole site suggests pages while a person types: set `allow-custom` and `auto-highlight="false"` in a search form, so Enter sends the typed text. The example "Site search" shows it.\n- A person finds a command by a few letters: put the combobox in a [`modal-dialog`](?path=/docs/components-overlays-modal-dialog--docs). The example "Command palette" shows it.\n\n## When not to use\n\n- The answer is one of fewer than 7 options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs). Up to about 15 options with no search: use [`select`](?path=/docs/components-inputs-select--docs).\n- The answer can be several options: use [`multiselect`](?path=/docs/components-inputs-multiselect--docs).\n- The answer is free text with no list to suggest from: use [`text-input`](?path=/docs/components-inputs-text-input--docs).\n- The answer is a time of day: use [`time-picker`](?path=/docs/components-inputs-time-picker--docs).\n- The field only narrows a list or a table on the page, with no suggestions: use [`search-input`](?path=/docs/components-inputs-search-input--docs).\n\n## Content rules\n\n1. The label names the answer in sentence case with no colon: "Account", "Service project".\n2. The hint says what to type: "Start typing the name of the account."\n3. Option names are the full names, with the short name or owner in the hint line.\n4. The no-results message says what happened and what to do: "No projects match. Check the spelling or search by account."\n5. The loading message is "Loading results".\n6. The failure message says what happened and what to do: "Results could not be loaded. Try again."\n7. The error states the fix: "Choose an account from the list".\n8. With `allow-custom`, the hint says that a new answer is fine: "Choose a team or type a new one."\n9. Do not use placeholder text for instructions. It disappears when the user types.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`. Groups are `role="group"`.\n- 1.4.1 Use of color: the chosen option has a check. The active option has the focus ring.\n- 2.1.1 Keyboard: typing narrows the list. Arrow Down and Arrow Up open the list and move through the options. Enter chooses the active option. Escape closes the open list, and clears the field when the list is closed. The clear button does the same for a pointer or touch, and is named after the field: "Clear Team".\n- 2.4.7 Focus visible: the input keeps focus, and the active option shows the focus ring.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.\n- 4.1.2 Name, role, value: the input has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, and `aria-activedescendant`. The list has `role="listbox"` and each option `role="option"` with `aria-selected`.\n- 4.1.3 Status messages: the result count and the no-results message are announced politely.\n- ARIA pattern: Editable Combobox With List Autocomplete of the WAI-ARIA Authoring Practices.\n\n## Events\n\nListen on the `<cf-combobox>` itself:\n\n```js\ndocument.querySelector(\'cf-combobox\').addEventListener(\'cf-change\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`multiselect`](?path=/docs/components-inputs-multiselect--docs): a combobox that chooses several options.\n- [`select`](?path=/docs/components-inputs-select--docs): the native list for a short set.\n- [`time-picker`](?path=/docs/components-inputs-time-picker--docs): a combobox for times of day.\n- [`form-field`](?path=/docs/components-inputs-form-field--docs), [`text-input`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): with `kind="no-results"`, the larger message for an empty list of records.',components:{"cf-combobox":{attributes:{allowCustom:`allow-custom`,autoHighlight:`auto-highlight`,clearable:`clearable`,customText:`custom-text`,debounce:`debounce`,disabled:`disabled`,error:`error`,filterErrorText:`filter-error-text`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,loadingText:`loading-text`,name:`name`,noResultsText:`no-results-text`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,value:`value`,valueLabel:`value-label`},defaults:{allowCustom:!1,autoHighlight:!0,clearable:!1,debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,value:``,valueLabel:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-filter-error`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},y={name:`With a value and a button that clears it`,args:{allowCustom:!1,autoHighlight:!0,clearable:!0,debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Start typing the name of the team.`,label:`Team`,name:``,open:!1,optional:!1,options:[{value:`records`,label:`Records team`},{value:`storefront`,label:`Storefront team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`research`,label:`Research team`}],placeholder:``,required:!0,value:`records`,valueLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-combobox`}}},b={name:`Open list, with a name that the user typed`,args:{allowCustom:!0,autoHighlight:!0,clearable:!0,debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Team`,name:``,open:!0,optional:!1,options:[{value:`records`,label:`Records team`},{value:`storefront`,label:`Storefront team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`research`,label:`Research team`}],placeholder:`Find or add a team`,required:!1,value:`Design team`,valueLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-combobox`}}},x={name:`Open, grouped, with an error`,args:{allowCustom:!1,autoHighlight:!0,clearable:!1,debounce:250,disabled:!1,error:`Choose a team from the list`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Team`,name:``,open:!0,optional:!1,options:[{group:`Customer facing`,options:[{value:`storefront`,label:`Storefront team`,icon:`cart`},{value:`support`,label:`Support team`,icon:`help`}]},{group:`Internal`,options:[{value:`records`,label:`Records team`,icon:`folder`},{value:`billing`,label:`Billing team`,icon:`receipt`},{value:`research`,label:`Research team`,icon:`search`}]}],placeholder:``,required:!1,value:``,valueLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-combobox`}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "With a value and a button that clears it",
  "args": {
    "allowCustom": false,
    "autoHighlight": true,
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Open list, with a name that the user typed",
  "args": {
    "allowCustom": true,
    "autoHighlight": true,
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Open, grouped, with an error",
  "args": {
    "allowCustom": false,
    "autoHighlight": true,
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
            "label": "Storefront team",
            "icon": "cart"
          },
          {
            "value": "support",
            "label": "Support team",
            "icon": "help"
          }
        ]
      },
      {
        "group": "Internal",
        "options": [
          {
            "value": "records",
            "label": "Records team",
            "icon": "folder"
          },
          {
            "value": "billing",
            "label": "Billing team",
            "icon": "receipt"
          },
          {
            "value": "research",
            "label": "Research team",
            "icon": "search"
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
}`,...x.parameters?.docs?.source}}}})))()}var en=e({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=t((()=>{a(),tn={render:l,id:`components-inputs-date-picker`,title:`Components/Inputs/Date picker: cf-date-picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:"What the browser may fill in, as an autocomplete token. `bday` is for a date of birth: the browser fills it, and a phone shows the keys for figures.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},example:{control:`text`,name:`example`,description:`An example of a valid date, shown as a hint. The default is July 1, 2026 in the format of the page's language: 07/01/2026 in English.`,table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Makes the field fill the width of its container.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-date-picker event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-date-picker event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-date-picker event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-date-picker event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-date-picker event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-date-picker event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-date-picker event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-date-picker event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-date-picker method close":{name:`close`,description:"Closes the calendar. With `restoreFocus`, focus returns to the button that opened it.",control:!1,table:{category:`Methods`,type:{summary:`close(options?: { restoreFocus?: boolean; }) => Promise<void>`}}},"cf-date-picker method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}},"cf-date-picker method show":{name:`show`,description:`Opens the calendar and moves focus into it, unless the field is disabled or the calendar is open.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{docs:{description:{component:"A text field for a date, with a button that opens a calendar. It reads a date in any common form: `10/30/2026`, `30 October 2026`, `Oct 30 2026`, `2026-10-30`, `103026`, `today`. When the user leaves the field, it writes the date in the format of the page and shows it in words. The control submits an ISO date, such as `2026-10-30`. Follows the Date Picker Dialog pattern of the WAI-ARIA Authoring Practices. `isDateDisabled` is a function that takes an ISO date and returns true when the date cannot be chosen.\n\n`<cf-date-picker>`"}},confection:{title:`Date picker`,guidance:`## When to use

- Ask for a date near today, where the weekday or the position in the month helps: a maintenance window, a review date, a due date.
- Ask for a date the user knows, such as a date of birth. The user types it in any common form and needs no calendar.
- Ask for a date that some days cannot be chosen, such as weekends and company holidays.
- Ask for a date inside a range, such as a billing period that ends on a known date.

## When not to use

- The user picks a start and an end date: use [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs).
- The page only shows a month and no field submits it: use [\`calendar\`](?path=/docs/components-inputs-calendar--docs).
- The user enters a time of day: use [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs).

## Content rules

1. The label names the date in sentence case with no colon: "Maintenance window start date".
2. The control adds the format after the hint, so the hint does not repeat it. Once the field holds a date, the date in words takes the place of the format: "Friday, October 30, 2026".
3. The button reads "Choose date", and "Change date, October 30, 2026" when a date is set.
4. Errors state the problem and the fix: "Enter a real date in the format MM/DD/YYYY, for example 07/01/2026", "Enter a date on or after 10/30/2026", "November 26, 2026 is not available. Enter a different date."
5. Say why a date is not available in the hint: "Weekends and company holidays are not available."
6. Mark the dates that are optional with "(optional)".
7. Set \`autocomplete="bday"\` for a date of birth, so the browser fills it in and a phone shows the keys for figures.

## Accessibility

- 1.3.5 Identify input purpose: \`autocomplete=\\"bday\\"\` names a date of birth.
- 1.3.1 Info and relationships: the label is a \`label\` for the input. The hint and error are joined by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 3.3.2 Labels or instructions: the format is visible in the hint until the field holds a date, and the date in words after that.
- 2.1.1 Keyboard: typing alone completes the task. The calendar is an additional way to choose.
- 2.4.3 Focus order: the popup opens inside the control's order. Closing returns focus to the button.
- 2.5.8 Target size: the button and each day are at least 32 px, and the input is 40 px tall.
- 4.1.2 Name, role, value: the button names its action and states \`aria-expanded\`. The popup is a \`dialog\` named "Choose date".
- ARIA pattern: Date Picker Dialog of the WAI-ARIA Authoring Practices. The popup does not trap focus. Tab leaves the control and closes the popup.

## Events

Listen on the \`<cf-date-picker>\` itself:

\`\`\`js
document.querySelector('cf-date-picker').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`calendar\`](?path=/docs/components-inputs-calendar--docs): the month grid in the popup.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): a start and an end date.
- [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs): a time of day.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.
- The example "Date and time": a date picker and a time picker that are one answer, in a [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs).`,components:{"cf-date-picker":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,example:`example`,floatingLabel:`floating-label`,fullWidth:`full-width`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,open:`open`,optional:`optional`,required:`required`,timeZone:`time-zone`,today:`today`,value:`value`},defaults:{autocomplete:``,disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:``,label:``,max:``,min:``,name:``,open:!1,optional:!1,required:!1,timeZone:``,today:``,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},S={name:`Closed, with a value`,args:{autocomplete:``,disabled:!1,error:``,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:`Choose a business day.`,label:`Review date`,max:``,min:``,name:``,open:!1,optional:!1,required:!1,timeZone:``,today:`2026-10-30`,value:`2026-11-16`,innerHTML:``},parameters:{confection:{tag:`cf-date-picker`}}},C={name:`Open, full width`,args:{autocomplete:``,disabled:!1,error:``,floatingLabel:!1,fullWidth:!0,hideLabel:!1,hint:``,label:`Due date`,max:`2027-01-29`,min:`2026-10-30`,name:``,open:!0,optional:!1,required:!1,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-picker`}}},w={name:`Open, with an error`,args:{autocomplete:``,disabled:!1,error:`Choose a date on or after October 30, 2026`,floatingLabel:!1,fullWidth:!1,hideLabel:!1,hint:``,label:`Start date`,max:``,min:`2026-10-30`,name:``,open:!0,optional:!1,required:!0,timeZone:``,today:`2026-10-30`,value:`2026-09-01`,innerHTML:``},parameters:{confection:{tag:`cf-date-picker`}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Closed, with a value",
  "args": {
    "autocomplete": "",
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Open, full width",
  "args": {
    "autocomplete": "",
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Open, with an error",
  "args": {
    "autocomplete": "",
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
}`,...w.parameters?.docs?.source}}}})))()}var an=e({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=t((()=>{a(),on={render:l,id:`components-inputs-date-range-picker`,title:`Components/Inputs/Date range picker: cf-date-range-picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},end:{control:`text`,name:`end`,description:`The last date of the range, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},endLabel:{control:`text`,name:`endLabel`,description:'The label of the end date field. Without it, the text `endDate` of the language of the page: "End date" in English.',table:{category:`Settings`,type:{summary:`string`}}},endName:{control:`text`,name:`endName`,description:`The name the end date is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},example:{control:`text`,name:`example`,description:`An example of a valid date, shown as a hint. The default is July 1, 2026 in the format of the page's language: 07/01/2026 in English.`,table:{category:`Settings`,type:{summary:`string`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},isDateDisabled:{control:!1,name:`isDateDisabled`,description:`A function that says whether a date cannot be chosen.`,table:{category:`Settings`,type:{summary:`DateDisabled | null`,detail:`(iso: string) => boolean`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`text`,name:`max`,description:`The latest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxDays:{control:`number`,name:`maxDays`,description:`The most days the range may span, both ends counted. 0 means no limit.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},maxMessage:{control:`text`,name:`maxMessage`,description:`The error shown when a typed date is after the latest date allowed.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},min:{control:`text`,name:`min`,description:`The earliest date that can be chosen, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},preset:{control:`text`,name:`preset`,description:`The ready range that sets the dates. The picker sets it when the user chooses one, and clears it when the user chooses other dates.`,table:{category:`Settings`,type:{summary:`DateRangePreset | ''`,detail:`export type DateRangePreset = 'last-7-days' | 'last-30-days' | 'this-month' | 'last-month' | 'this-fiscal-year' | 'last-fiscal-year';`},defaultValue:{summary:`""`}}},presets:{control:`text`,name:`presets`,description:"The ready ranges to offer, by name with spaces between them, in the order to show them: `last-7-days`, `last-30-days`, `this-month`, `last-month`, `this-fiscal-year`, `last-fiscal-year`. The month the fiscal year starts in is the format `fiscalYearStart`.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:`The first date of the range, as an ISO date such as 2026-10-30.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},startLabel:{control:`text`,name:`startLabel`,description:'The label of the start date field. Without it, the text `startDate` of the language of the page: "Start date" in English.',table:{category:`Settings`,type:{summary:`string`}}},startName:{control:`text`,name:`startName`,description:`The name the start date is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},timeZone:{control:`text`,name:`timeZone`,description:`The time zone that decides which day is today, as an IANA name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date treated as today, as year-month-day. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:"Not used by the range picker, which keeps its dates in `start` and `end`.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-date-range-picker event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-date-range-picker event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-date-range-picker event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-date-range-picker event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-date-range-picker event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-date-range-picker event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-date-range-picker event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-date-range-picker event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-date-range-picker method close":{name:`close`,description:"Closes the calendar. With `restoreFocus`, focus returns to the button that opened it.",control:!1,table:{category:`Methods`,type:{summary:`close(options?: { restoreFocus?: boolean; }) => Promise<void>`}}},"cf-date-range-picker method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}},"cf-date-range-picker method getProblems":{name:`getProblems`,description:`The problem of the start field and of the end field as text, each empty when the field has none. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblems() => Promise<{ start: string; end: string; }>`}}},"cf-date-range-picker method show":{name:`show`,description:`Opens the calendar from the Start or the End field and moves focus into it.`,control:!1,table:{category:`Methods`,type:{summary:`show(which?: RangeEnd) => Promise<void>`}}},"cf-date-range-picker method showProblems":{name:`showProblems`,description:"Shows what is wrong with the two dates, and gives it as texts. It moves no focus. A `form` asks this before it is sent.",control:!1,table:{category:`Methods`,type:{summary:`showProblems() => Promise<string[]>`}}},"cf-date-range-picker method validate":{name:`validate`,description:`Shows the problems now, and moves focus to the first field with one. Returns true when the range is acceptable.`,control:!1,table:{category:`Methods`,type:{summary:`validate(options?: { focus?: boolean; }) => Promise<boolean>`}}}},parameters:{docs:{description:{component:"Two date fields, Start and End, and one calendar that shows 2 months and highlights the range. Typing is always allowed and checked. The control submits 2 ISO dates under the names `<name>-start` and `<name>-end`, or under `start-name` and `end-name` when those are set. The end is never before the start. With `presets`, the popup also offers ready ranges, such as the last 30 days or the last fiscal year, and works out their dates.\n\n`<cf-date-range-picker>`"}},confection:{title:`Date range picker`,guidance:`## When to use

- Ask for a period that the user chooses freely: a billing period for an export, a date range for findings.
- Ask for a period where seeing the days between the dates helps, such as a leave or a project phase.
- Choose the period of a report or a dashboard. Set \`presets\` to offer ready ranges such as "Last 30 days" and "Last fiscal year", and \`preset\` to start with one of them.

## When not to use

- The page reports one fixed period: print the period as text and show no control.
- The user needs 1 date: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs).
- The period is always a whole month or the Example Company fiscal year: use a [\`select\`](?path=/docs/components-inputs-select--docs).
- The page only shows days and no field submits them: use [\`calendar\`](?path=/docs/components-inputs-calendar--docs).

## Content rules

1. The legend names the range in sentence case with no colon: "Billing period".
2. The labels are "Start date" and "End date".
3. The control adds the format after the hint: "Use the format MM/DD/YYYY, for example 07/01/2026."
4. Errors state the problem and the fix: "Enter a start date in the format MM/DD/YYYY, for example 07/01/2026", "The end date must be on or after the start date", "The range cannot be longer than 90 days. Choose a shorter range."
5. Once both fields hold a date, the range in words takes the place of the format, with the name of its ready range: "January 1, 2026 to October 30, 2026 (this fiscal year, fiscal year 2026)". Use the same words above the data of a report.
6. Offer only ready ranges that fit the limits. One that does not fit is shown as not available.
7. Say why a limit exists in the hint: "Billing data is complete through October 28, 2026."

## Accessibility

- 1.3.1 Info and relationships: the 2 fields are in a \`fieldset\` with a \`legend\`. Each field has a \`label\`. The hint is joined to both fields and the group by \`aria-describedby\`, and each message to its field.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\` on its field.
- 1.4.1 Use of color: the start and end are filled, the days between are a band, and the end being picked is an outline.
- 2.1.1 Keyboard: typing alone completes the task. The calendar is an additional way to choose.
- 4.1.2 Name, role, value: the ready ranges are buttons in a named group, and \`aria-pressed\` marks the chosen one. The focus starts on it when the popup opens.
- 2.4.3 Focus order: closing the popup returns focus to the button that opened it.
- 2.5.8 Target size: each day and button is at least 32 px.
- 4.1.3 Status messages: the status line in the popup is a polite live region.
- ARIA pattern: Date Picker Dialog of the WAI-ARIA Authoring Practices, with a range. The popup does not trap focus. Tab leaves the control and closes the popup.

## Events

Listen on the \`<cf-date-range-picker>\` itself:

\`\`\`js
document.querySelector('cf-date-range-picker').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`calendar\`](?path=/docs/components-inputs-calendar--docs): the month grid in the popup.
- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs): 1 date with a calendar.`,components:{"cf-date-range-picker":{attributes:{disabled:`disabled`,end:`end`,endLabel:`end-label`,endName:`end-name`,error:`error`,example:`example`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,maxDays:`max-days`,maxMessage:`max-message`,min:`min`,name:`name`,open:`open`,optional:`optional`,preset:`preset`,presets:`presets`,required:`required`,start:`start`,startLabel:`start-label`,startName:`start-name`,timeZone:`time-zone`,today:`today`,value:`value`},defaults:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:``,label:``,max:``,maxDays:0,maxMessage:``,min:``,name:``,open:!1,optional:!1,preset:``,presets:``,required:!1,start:``,startName:``,timeZone:``,today:``,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},T={name:`Open, with ready ranges`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:``,label:`Reporting period`,max:``,maxDays:0,maxMessage:``,min:``,name:``,open:!0,optional:!1,preset:`this-month`,presets:`last-7-days last-30-days this-month last-month this-fiscal-year last-fiscal-year`,required:!1,start:``,startName:``,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-range-picker`}}},E={name:`Open, empty`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hint:`Up to 14 days.`,label:`Booking dates`,max:``,maxDays:14,maxMessage:`Choose a range of 14 days or fewer`,min:`2026-10-30`,name:``,open:!0,optional:!1,preset:``,presets:``,required:!1,start:``,startName:``,timeZone:``,today:`2026-10-30`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-date-range-picker`}}},D={name:`Custom labels, closed`,args:{disabled:!1,end:`2026-11-20`,endName:`closes`,error:``,hideLabel:!1,hint:``,label:`Access window`,max:``,maxDays:0,maxMessage:``,min:``,name:``,open:!1,optional:!1,preset:``,presets:``,required:!1,start:`2026-11-02`,startName:`opens`,timeZone:``,today:`2026-10-30`,value:``,startLabel:`Opens`,endLabel:`Closes`,innerHTML:``},parameters:{confection:{tag:`cf-date-range-picker`}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Open, with ready ranges",
  "args": {
    "disabled": false,
    "end": "",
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
    "open": true,
    "optional": false,
    "preset": "this-month",
    "presets": "last-7-days last-30-days this-month last-month this-fiscal-year last-fiscal-year",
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
    "preset": "",
    "presets": "",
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Custom labels, closed",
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
    "open": false,
    "optional": false,
    "preset": "",
    "presets": "",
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
}`,...D.parameters?.docs?.source}}}})))()}var ln=e({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=t((()=>{a(),un={render:l,id:`components-inputs-fieldset`,title:`Components/Inputs/Fieldset: cf-fieldset`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the item off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},hint:{control:`text`,name:`hint`,description:`The help the user needs before answering.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},legend:{control:`text`,name:`legend`,description:`The question or the name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`normal`,`page-heading`],name:`size`,description:`The look of the legend: normal, or page-heading to draw it as the heading of the page.`,table:{category:`Settings`,type:{summary:`'normal' | 'page-heading'`},defaultValue:{summary:`"normal"`}}},"cf-fieldset slot ":{name:`default`,description:`The fields.`,control:!1,table:{category:`Slots`}},"cf-fieldset slot row":{name:`row`,description:`Fields that are one answer, such as a start time and an end time. They sit in a row from the default range.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A fieldset groups the fields that answer one question or belong together under one legend. The legend, hint, and error are attributes. The fields are the content between the tags. A native `fieldset` in a shadow root does not group the controls that a page puts between the tags, so this element is a group named by the legend, and the hint and error describe it. The group names every field inside it for assistive technology. With `disabled`, every control between the tags is disabled, as a native fieldset does.\n\n`<cf-fieldset>`"}},confection:{title:`Fieldset`,guidance:'## When to use\n\n- Several fields answer one question: the parts of an address, a start and end time, a name in parts.\n- A set of related checkboxes or radio buttons needs a shared question. [`radio-group`](?path=/docs/components-inputs-radio-group--docs) and [`checkbox-group`](?path=/docs/components-inputs-checkbox-group--docs) already render a fieldset, so use this item for the groups they do not cover.\n- The question is also the page heading. A single-question page puts the heading in the legend.\n\n## When not to use\n\n- Fields are related only by topic. Use a heading, such as [`section-heading`](?path=/docs/components-text-styles-section-heading--docs), and separate fields.\n- A group of radio buttons or checkboxes. Use [`radio-group`](?path=/docs/components-inputs-radio-group--docs) or [`checkbox-group`](?path=/docs/components-inputs-checkbox-group--docs).\n- A group that the user collapses or expands. Use [`details`](?path=/docs/components-data-display-details--docs) or [`accordion`](?path=/docs/components-data-display-accordion--docs).\n- A group of unrelated buttons. Use [`button-group`](?path=/docs/components-actions-button-group--docs).\n\n## Content rules\n\n1. The legend is a question or a plain name in sentence case with no colon: "Mailing address".\n2. Use the page heading legend only when the group is the only content of the page. Use one per page.\n3. Do not repeat the legend in the label of the first field. A label such as "Street address" is enough.\n4. A hint says how to answer the whole group: "Use the address where you receive mail."\n5. A fieldset needs 2 or more fields. A legend over one field is a label.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the legend names the group in the accessibility tree, and the hint and error describe it.\n- 3.3.2 Labels or instructions: every group has a visible legend.\n- 2.4.6 Headings and labels: a page heading legend holds a heading element, so the page has a heading that is also the group name. The `heading-level` attribute (1 to 6, default 1) sets its level.\n- 3.3.1 Error identification: the group error starts with "Error:" for screen readers and shows an icon and a bar.\n- ARIA pattern: group. The tag draws a `div` with `role="group"`, named by the legend with `aria-labelledby` and described by the hint and error with `aria-describedby`. A native `fieldset` in a shadow root does not group the controls that a page puts between the tags. When a page writes the fields itself, a native `fieldset` and `legend` is the right markup.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure of one field. A form field can itself be a fieldset.\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs), [`checkbox-group`](?path=/docs/components-inputs-checkbox-group--docs): groups of choices that render a fieldset.\n- [`form`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.\n- The examples "Date and time" and "Start and end time": two pickers in the `row` slot, with one error for both.',components:{"cf-fieldset":{attributes:{disabled:`disabled`,error:`error`,headingLevel:`heading-level`,hint:`hint`,legend:`legend`,size:`size`},defaults:{disabled:!1,error:``,headingLevel:1,hint:``,legend:``,size:`normal`}}},events:[]}}},O={name:`With a hint`,args:{disabled:!1,error:``,headingLevel:1,hint:`The name on the account.`,legend:`Contact name`,size:`normal`,innerHTML:`<cf-form-field label="First name">
  <input class="cf-text-input" name="first" value="Dana">
</cf-form-field>
<cf-form-field label="Last name">
  <input class="cf-text-input" name="last" value="Reyes">
</cf-form-field>`},parameters:{confection:{tag:`cf-fieldset`}}},k={name:`Page heading legend with an error`,args:{disabled:!1,error:`Enter a first and a last name`,headingLevel:1,hint:``,legend:`Contact name`,size:`page-heading`,innerHTML:`<cf-form-field label="First name">
  <input class="cf-text-input" name="first" value="Dana">
</cf-form-field>
<cf-form-field label="Last name">
  <input class="cf-text-input" name="last" value="Reyes">
</cf-form-field>`},parameters:{confection:{tag:`cf-fieldset`}}},A={name:`Disabled, with a row`,args:{disabled:!0,error:``,headingLevel:1,hint:``,legend:`Maintenance window`,size:`normal`,innerHTML:`<cf-form-field slot="row" label="Starts">
  <input class="cf-text-input" value="02:00">
</cf-form-field>
<cf-form-field slot="row" label="Ends">
  <input class="cf-text-input" value="04:00">
</cf-form-field>`},parameters:{confection:{tag:`cf-fieldset`}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}}})))()}var tr=e({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>rr,default:()=>nr}),nr,j,M,N,rr;function ir(){return(ir=t((()=>{a(),nr={render:l,id:`components-inputs-file-upload`,title:`Components/Inputs/File upload: cf-file-upload`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},accept:{control:`text`,name:`accept`,description:`The accepted file types, as a comma-separated list of extensions such as .pdf and types such as image/png.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},files:{control:`object`,name:`files`,description:`The files with no error, in the order they were added. The control sets it; read it, do not set it.`,table:{category:`Settings`,type:{summary:`File[]`},defaultValue:{summary:`[]`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxSize:{control:`number`,name:`maxSize`,description:`The size limit of one file, in megabytes. 0 means no limit.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},multiple:{control:`boolean`,name:`multiple`,description:`Lets the user choose more than one file.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-file-upload event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-file-upload event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-file-upload event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-file-upload event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-file-upload event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-file-upload event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-file-upload event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-file-upload event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-file-upload method addFiles":{name:`addFiles`,description:`Adds files, as if the user had chosen or dropped them. A single-file control keeps the newest file.`,control:!1,table:{category:`Methods`,type:{summary:`addFiles(incoming: File[]) => Promise<void>`}}},"cf-file-upload method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A control that attaches one or more files. A drop zone holds the native file button. Each chosen file is listed with its size, a Remove button, and an error when its type or size is not accepted. Only files with no error submit.

\`<cf-file-upload>\``}},confection:{title:`File upload`,guidance:`## When to use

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

## Events

Listen on the \`<cf-file-upload>\` itself:

\`\`\`js
document.querySelector('cf-file-upload').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`button\`](?path=/docs/components-actions-button--docs): the Remove button and the model for the file button.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the error messages.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): shows an upload in progress, in a screen that sends files before the form submits.`,components:{"cf-file-upload":{attributes:{accept:`accept`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,maxSize:`max-size`,multiple:`multiple`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{accept:``,disabled:!1,error:``,files:[],hideLabel:!1,hint:``,label:``,maxSize:0,multiple:!1,name:``,optional:!1,required:!1,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},j={name:`Single file`,args:{accept:`.pdf`,disabled:!1,error:``,files:[],hideLabel:!1,hint:`One PDF, up to 5 MB.`,label:`Upload your report`,maxSize:5,multiple:!1,name:``,optional:!1,required:!1,value:``,innerHTML:``},parameters:{confection:{tag:`cf-file-upload`}}},M={name:`Several images, required`,args:{accept:`.png,.jpg`,disabled:!1,error:``,files:[],hideLabel:!1,hint:`PNG or JPG, up to 2 MB each.`,label:`Attach photos`,maxSize:2,multiple:!0,name:``,optional:!1,required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-file-upload`}}},N={name:`With an error`,args:{accept:``,disabled:!1,error:`Select a file to upload`,files:[],hideLabel:!1,hint:``,label:`Upload your report`,maxSize:0,multiple:!1,name:``,optional:!1,required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-file-upload`}}},rr=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}var ar=e({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>sr,default:()=>or}),or,P,F,I,sr;function cr(){return(cr=t((()=>{a(),or={render:l,id:`components-inputs-filter-bar`,title:`Components/Inputs/Filter bar: cf-filter-bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`number`,name:`count`,description:`The number of results the page shows now.`,table:{category:`Settings`,type:{summary:`number`}}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},noun:{control:`text`,name:`noun`,description:'What the results are, in the plural, such as projects. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},table:{control:`text`,name:`table`,description:"The table that the bar filters, as a CSS selector such as `#projects`. The bar then counts the results too.",table:{category:`Settings`,type:{summary:`string`}}},total:{control:`number`,name:`total`,description:`The number of results there are without a filter.`,table:{category:`Settings`,type:{summary:`number`}}},"cf-filter-bar slot ":{name:`default`,description:`The filter controls.`,control:!1,table:{category:`Slots`}},"cf-filter-bar slot search":{name:`search`,description:`The search field.`,control:!1,table:{category:`Slots`}},"cf-filter-bar event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-filter-bar event cf-change":{name:`cf-change`,description:"When a control changes, or the user removes a tag or chooses Clear all. `detail.filters` lists the active filters as `{ name, label, value, text, search }`.",control:!1,table:{category:`Events`,type:{summary:`{ filters: FilterDetail[]; }`}}},"cf-filter-bar event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-filter-bar event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-filter-bar event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-filter-bar event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:'A filter bar lets a person narrow down a long list. You put a search field and other fields in it, and the bar does the rest: it shows what is filtered now as tags that can be removed, with a "Clear all" button and the number of results, and it moves the fields into a drawer when there is little room. With `table`, the bar also filters a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs) by itself and counts its rows: the `name` of each field is the key of a column, and the search looks in all columns. Without `table`, the page decides which records match: it listens to `cf-change` and sets `count` and `total`. The controls are [`cf-select`](?path=/docs/components-inputs-select--docs), [`cf-combobox`](?path=/docs/components-inputs-combobox--docs), [`cf-multiselect`](?path=/docs/components-inputs-multiselect--docs), [`cf-text-input`](?path=/docs/components-inputs-text-input--docs), or a native control. A filter is active when its value is not empty. A [`cf-multiselect`](?path=/docs/components-inputs-multiselect--docs) makes one tag for each chosen value. The bar listens to the `input` and `change` events of the controls.\n\n`<cf-filter-bar>`'}},confection:{title:`Filter bar`,guidance:`## When to use

- A list or [\`data-table\`](?path=/docs/components-data-display-data-table--docs) holds more than 20 records, such as service projects, budgets, security findings, or approvals.
- Users share a filtered view: the page writes the filters of \`cf-change\` into its address.
- Users narrow the list by name and by properties such as an account, an environment, or a status.
- The page shows [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs) with \`kind="no-results"\` when no record matches the search or the filters.

### What you put in, and what the bar adds

You put in the fields:

- The search field, in the slot \`search\`.
- A field for each property, such as a [\`select\`](?path=/docs/components-inputs-select--docs) or a [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs). Its \`name\` is the key of the column.

The bar adds the rest:

- A tag for each filter in use. Its button takes the filter away.
- The "Clear all" button and the number of results, such as "12 of 36 projects".
- With little room, a "Filters" button that opens the fields in a drawer.
- One event, \`cf-change\`, for every change of any field.

### Connect it to a table

Give the bar the \`id\` of the table. It is the same for every build target, and needs no script:

\`\`\`html
<cf-filter-bar noun="projects" table="#projects">
  <cf-text-input slot="search" name="q" type="search" label="Search projects"></cf-text-input>
  <cf-select name="environment" label="Environment"></cf-select>
</cf-filter-bar>
<cf-data-table id="projects"></cf-data-table>
\`\`\`

### Connect it to a server

When a server holds the records, leave \`table\` out, and load the results when the filters change. In plain JavaScript:

\`\`\`js
bar.addEventListener('cf-change', async ({ detail }) => {
  const query = new URLSearchParams(detail.filters.map(({ name, value }) => [name, value]));
  const found = await (await fetch(\`/projects?\${query}\`)).json();
  table.rows = found.rows;
  bar.count = found.rows.length;
  bar.total = found.total;
});
\`\`\`

In the other frameworks only the way to listen differs:

- React: \`<CfFilterBar onCfChange={load}>\`
- Vue: \`<CfFilterBar @cf-change="load">\`
- Angular: \`<cf-filter-bar (cf-change)="load($event)">\`

## When not to use

- The list has 20 records or fewer: show all of them and let the user sort.
- The filter is a time period: use [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs) with \`presets\`.
- The user finds a page or a service anywhere in the site: use a [\`combobox\`](?path=/docs/components-inputs-combobox--docs) in a search form, as the example "Site search" shows.
- The user chooses an answer in a form: use the form controls.

## Content rules

1. The search label names what is searched: "Search projects".
2. A filter label is a noun: "Account", "Environment", "Status". The option for no filter is "All environments".
3. The count uses digits and the plural noun: "12 of 36 projects". With no filter it reads "36 projects".
4. A tag's accessible name is "Remove filter: Environment: Production".
5. The Filters button reads "Filters", and "Filters (2)" with 2 tags shown, the search counted as one. The drawer's button reads "Show 12 results".
6. The page's no-results message says what to do: "No projects match your search and filters. Clear all to see all 36 projects."

## Accessibility

- 1.3.1 Info and relationships: the search and the filters are a \`search\` landmark. Each control keeps its own label. The applied filters are a list named "Applied filters".
- 1.4.1 Use of color: a tag is text with a close icon. It never relies on color alone.
- 2.1.1 Keyboard: every action works with Tab, Enter, Space, and Escape.
- 2.4.3 Focus order: removing a tag moves focus to the next tag, then to the search field.
- 2.5.8 Target size: each control is 40 px tall, and each tag is 32 px tall.
- 4.1.3 Status messages: the count is announced politely after each change.
- ARIA pattern: none for the bar. The drawer follows the modal dialog pattern. The Filters button has \`aria-haspopup="dialog"\` and \`aria-expanded\`.

## Events

Listen on the \`<cf-filter-bar>\` itself:

\`\`\`js
document.querySelector('cf-filter-bar').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): the time period, which sits beside the bar.
- [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs), [\`combobox\`](?path=/docs/components-inputs-combobox--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the controls that go in the bar.
- [\`drawer\`](?path=/docs/components-overlays-drawer--docs): holds the filters on a narrow container.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs): the list and its empty message.`,components:{"cf-filter-bar":{attributes:{count:`count`,debounce:`debounce`,noun:`noun`,table:`table`,total:`total`},defaults:{debounce:0}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},P={name:`A bar that filters the table under it`,args:{innerHTML:`<div class="cf-stack">
  <cf-filter-bar noun="projects" table="#filter-bar-projects">
    <cf-text-input
      slot="search"
      name="q"
      type="search"
      label="Search projects"
      value="storefront"
    ></cf-text-input>
    <cf-select data-inner="team" name="team" label="Team"></cf-select>
    <cf-select data-inner="environment" name="environment" label="Environment"></cf-select>
  </cf-filter-bar>
  <cf-data-table
    id="filter-bar-projects"
    data-inner="projects"
    caption="Projects"
    hide-caption
  ></cf-data-table>
</div>`,innerSettings:{team:{options:[{value:``,label:`All teams`},{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`},{value:`support`,label:`Support team`}],value:`records`},environment:{options:[{value:``,label:`All environments`},{value:`Production`,label:`Production`},{value:`Test`,label:`Test`},{value:`Development`,label:`Development`}],value:``},projects:{columns:[{key:`project`,label:`Project`,sortable:!0},{key:`team`,label:`Team`,sortable:!0},{key:`environment`,label:`Environment`,sortable:!0},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0}],rows:[{id:1,project:`storefront-prod`,team:`Records team`,environment:`Production`,cost:`$48,200`},{id:2,project:`storefront-test`,team:`Records team`,environment:`Test`,cost:`$6,120`},{id:3,project:`orders-api-prod`,team:`Billing team`,environment:`Production`,cost:`$27,980`},{id:4,project:`orders-api-test`,team:`Billing team`,environment:`Test`,cost:`$3,450`},{id:5,project:`log-pipeline-prod`,team:`Platform team`,environment:`Production`,cost:`$14,370`},{id:6,project:`help-center-dev`,team:`Support team`,environment:`Development`,cost:`$1,080`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`The bar alone, with a search and three filters in use`,args:{debounce:0,noun:`projects`,count:12,total:36,innerHTML:`<cf-text-input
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
<cf-select data-inner="environment" name="environment" label="Environment"></cf-select>`,innerSettings:{team:{options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`platform`,label:`Platform team`},{value:`support`,label:`Support team`}],values:[`records`,`billing`]},environment:{options:[{value:``,label:`All environments`},{value:`Production`,label:`Production`},{value:`Test`,label:`Test`},{value:`Development`,label:`Development`}],value:`Production`}}},parameters:{confection:{tag:`cf-filter-bar`}}},I={name:`The bar alone, with the numbers that the page counted`,args:{debounce:0,noun:`invoices`,count:3,total:48,innerHTML:`<cf-text-input
  slot="search"
  name="q"
  type="search"
  label="Search invoices"
  value="INV-2026"
></cf-text-input>
<cf-select data-inner="status" name="status" label="Status"></cf-select>`,innerSettings:{status:{options:[{value:``,label:`All statuses`},{value:`paid`,label:`Paid`},{value:`due`,label:`Due`},{value:`late`,label:`Late`}],value:`late`}}},parameters:{confection:{tag:`cf-filter-bar`}}},sr=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "A bar that filters the table under it",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-filter-bar noun=\\"projects\\" table=\\"#filter-bar-projects\\">\\n    <cf-text-input\\n      slot=\\"search\\"\\n      name=\\"q\\"\\n      type=\\"search\\"\\n      label=\\"Search projects\\"\\n      value=\\"storefront\\"\\n    ></cf-text-input>\\n    <cf-select data-inner=\\"team\\" name=\\"team\\" label=\\"Team\\"></cf-select>\\n    <cf-select data-inner=\\"environment\\" name=\\"environment\\" label=\\"Environment\\"></cf-select>\\n  </cf-filter-bar>\\n  <cf-data-table\\n    id=\\"filter-bar-projects\\"\\n    data-inner=\\"projects\\"\\n    caption=\\"Projects\\"\\n    hide-caption\\n  ></cf-data-table>\\n</div>",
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
          },
          {
            "value": "support",
            "label": "Support team"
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
            "id": 1,
            "project": "storefront-prod",
            "team": "Records team",
            "environment": "Production",
            "cost": "$48,200"
          },
          {
            "id": 2,
            "project": "storefront-test",
            "team": "Records team",
            "environment": "Test",
            "cost": "$6,120"
          },
          {
            "id": 3,
            "project": "orders-api-prod",
            "team": "Billing team",
            "environment": "Production",
            "cost": "$27,980"
          },
          {
            "id": 4,
            "project": "orders-api-test",
            "team": "Billing team",
            "environment": "Test",
            "cost": "$3,450"
          },
          {
            "id": 5,
            "project": "log-pipeline-prod",
            "team": "Platform team",
            "environment": "Production",
            "cost": "$14,370"
          },
          {
            "id": 6,
            "project": "help-center-dev",
            "team": "Support team",
            "environment": "Development",
            "cost": "$1,080"
          }
        ]
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "The bar alone, with a search and three filters in use",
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "The bar alone, with the numbers that the page counted",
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
}`,...I.parameters?.docs?.source}}}})))()}var lr=e({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>dr,default:()=>ur}),ur,L,R,z,dr;function ei(){return(ei=t((()=>{a(),ur={render:l,id:`components-inputs-form-field`,title:`Components/Inputs/Form field: cf-form-field`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},group:{control:`boolean`,name:`group`,description:`Groups several fields under one question, named by the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label, or the question of a group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-form-field slot ":{name:`default`,description:"The control: a native input, select, or textarea. With `group`, the set of controls.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A form field joins a label, a hint, an error message, and one native control into one unit. The control is the content between the tags. A reference by id cannot cross a shadow root, so the field gives the control its accessible name with `aria-label` and its description with `aria-description`, and sets `aria-invalid` for an error. A control that already has its own label or its own value for one of these keeps it. With `group`, the field holds several controls, such as checkboxes, under one question: it becomes a group named by the label.\n\n`<cf-form-field>`"}},confection:{title:`Form field`,guidance:'## When to use\n\n- Every question in a form. Every input component renders a form field around its control.\n- Build a field around a native control: put the control between the tags.\n- Group a set of checkboxes or radios under one question, with the `group` attribute. The label is then the question.\n\n## When not to use\n\n- The control is a search box in a header: use [`search-input`](?path=/docs/components-inputs-search-input--docs), whose label is hidden.\n- The content is read-only data: use [`key-value-list`](?path=/docs/components-content-key-value-list--docs).\n\n## Content rules\n\n1. The label is a noun phrase or a question in sentence case with no colon: "Project name", "Does the project hold personal data?".\n2. The hint is 1 or 2 short sentences and ends with a period.\n3. Mark optional fields with "(optional)". Do not use an asterisk for required fields.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is programmatically joined to the control. A reference by id cannot cross a shadow root, so the tag sets `aria-label` (the label), `aria-description` (the hint, then the error), and `aria-invalid` (with an error) on the native control. A control that has its own label, or its own value for one of these, keeps it. A click on the label moves focus to the control. With `group`, the field is a group named by the label (`aria-labelledby`) and described by the hint and error (`aria-describedby`).\n- 3.3.2 Labels or instructions: every field has a visible label.\n- 1.4.1 Use of color: the error state adds the message text and an icon to the red bar.\n- ARIA pattern: none for one control. A set of controls uses `role="group"`.\n\n## Related items\n\n- [`text-input`](?path=/docs/components-inputs-text-input--docs), [`textarea`](?path=/docs/components-inputs-textarea--docs), [`select`](?path=/docs/components-inputs-select--docs), [`checkbox`](?path=/docs/components-inputs-checkbox--docs), [`radio-group`](?path=/docs/components-inputs-radio-group--docs), [`switch`](?path=/docs/components-inputs-switch--docs): the controls a form field holds.\n- [`inline-message`](?path=/docs/components-feedback-inline-message--docs): the error part.\n- [`form`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.',components:{"cf-form-field":{attributes:{error:`error`,group:`group`,hint:`hint`,label:`label`,optional:`optional`},defaults:{error:``,group:!1,hint:``,label:``,optional:!1}}},events:[]}}},L={name:`Text field with a hint`,args:{error:``,group:!1,hint:`Use lowercase letters, numbers, and hyphens.`,label:`Project name`,optional:!1,innerHTML:`<input class="cf-text-input" name="project" value="records-storefront-prod">`},parameters:{confection:{tag:`cf-form-field`}}},R={name:`Optional, with an error`,args:{error:`Enter a cost center such as CC-2026-0412`,group:!1,hint:``,label:`Cost center`,optional:!0,innerHTML:`<input class="cf-text-input" name="cost" value="CC">`},parameters:{confection:{tag:`cf-form-field`}}},z={name:`Group of checkboxes`,args:{error:``,group:!0,hint:`Choose all that apply.`,label:`Which alerts do you want?`,optional:!1,innerHTML:`<cf-checkbox name="alerts" value="budget" label="Budget alerts" checked></cf-checkbox>
<cf-checkbox name="alerts" value="findings" label="Security findings"></cf-checkbox>
<cf-checkbox name="alerts" value="approvals" label="Pending approvals"></cf-checkbox>`},parameters:{confection:{tag:`cf-form-field`}}},dr=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}}})))()}var ti=e({Sample1:()=>B,Sample2:()=>V,Sample3:()=>H,__namedExportsOrder:()=>ri,default:()=>ni}),ni,B,V,H,ri;function ii(){return(ii=t((()=>{a(),ni={render:l,id:`components-inputs-form`,title:`Components/Inputs/Form: cf-form`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},errors:{control:`object`,name:`errors`,description:`Problems that the page found, such as those of its server, as messages by field name. A message goes away when the person changes the answer.`,table:{category:`Settings`,type:{summary:`Readonly<Record<string, string>>`},defaultValue:{summary:`{}`}}},rules:{control:`text`,name:`rules`,description:`The rules by field name, as an object or as its JSON text.`,table:{category:`Settings`,type:{summary:`FormRules | string`,detail:`export type FormRules = Readonly<Record<string, FieldRules>>;`},defaultValue:{summary:`""`}}},summaryHeading:{control:`text`,name:`summaryHeading`,description:'The heading of the list of problems. Without it, the text `problem` of the language of the page: "There is a problem" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-form slot ":{name:`default`,description:"The `form` with its fields, or the fields alone inside a `form` of the page, and the button that sends the form. A button with `formnovalidate` sends it without a check.",control:!1,table:{category:`Slots`}},"cf-form event cf-invalid":{name:`cf-invalid`,description:"When the form was sent and has problems. Detail: `{ errors }`, the messages by field name.",control:!1,table:{category:`Events`,type:{summary:`{ errors: Readonly<Record<string, string>>; }`}}},"cf-form event cf-submit":{name:`cf-submit`,description:"When the form is sent and every answer is fine. `detail.answers` holds the answers by name. `preventDefault()` keeps the browser from sending them, for a page that sends them itself.",control:!1,table:{category:`Events`,type:{summary:`{ answers: Readonly<Record<string, Answer>>; }`}}},"cf-form method getAnswers":{name:`getAnswers`,description:`The answers that the form would send now, by name. A name that is sent more than once has a list.`,control:!1,table:{category:`Methods`,type:{summary:`getAnswers() => Promise<Answers>`}}},"cf-form method validate":{name:`validate`,description:`Checks every field, shows the problems, and moves the focus to them. Resolves to true when every answer is fine.`,control:!1,table:{category:`Methods`,type:{summary:`validate() => Promise<boolean>`}}}},parameters:{docs:{description:{component:'A form that checks its answers, shows or hides fields by what was entered, and says what to fix. Put it around a `form` or inside one, around the fields. It works with the fields of this library and with native ones, by their `name`. The page gets the `submit` event of its form only when every answer is fine. `rules` holds the rules by field name. `required`, `minLength`, `maxLength`, `min`, `max`, `after`, `before`, `format`, `pattern` and `same` check an answer, `check` is a function of the page that may ask a server, and `message` takes the place of a standard message. `show`, `required` and `disabled` take a condition on other answers, such as `{ "contact": "phone" }`. An element with `data-field="name"` is a group that `show` and `disabled` work for. A field is checked when the person leaves it after a change, and on every key while it shows an error. Sending the form checks all of them, lists the problems at the top, and moves the focus there. A field that is hidden or blocked is not checked and not sent. Events from inside the form end at it. What is around the form hears only what the form itself says.\n\n`<cf-form>`'}},confection:{title:`Form`,guidance:`## When to use

- A form has answers that must be there, or that must have a certain form, such as an email address or a date after another date.
- Some questions only make sense after a certain answer, such as a phone number for people who want a call.
- An answer has to be checked by a server before the form is sent, such as a user name.

## When not to use

- A search box or the filters of a list: they have nothing to fix. Use [\`search-input\`](?path=/docs/components-inputs-search-input--docs) or [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- The page is one long flow with a review at the end: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs). In a step, put this element around a \`form\` with the fields of the step.
- Fields stand beside each other: put a [\`form-layout\`](?path=/docs/components-layout-primitives-form-layout--docs) between the tags of this element.

## Content rules

1. A message says how to fix the answer: "Email address: enter an email address, such as name@example.com". The standard messages do. Write \`message\` for a \`pattern\`, because only you know what it stands for.
2. A \`check\` gives one sentence that says what to do: "This name is taken. Choose another one."
3. Mark the few questions that may stay empty with \`optional\` on the field. Do not mark the others.
4. Give each field a label. The messages and the list of problems use it.
5. Show a question right after the answer that brings it up, never above it.
6. Name the button for what it does: "Create the account", not "Submit".

## Accessibility

- 3.3.1 Error identification: every problem is named in text at its field and in the list at the top, where it links to the field.
- 3.3.3 Error suggestion: each message states the fix.
- 2.4.3 Focus order: after a failed submit the focus goes to the list, then Tab goes through its links and on to the fields.
- 4.1.3 Status messages: the list has \`role="alert"\`. While a server is asked, a status line says "Checking your answers".
- 3.2.2 On input: an answer can show or hide the fields after it. The focus never moves.
- 1.3.1 Info and relationships: a native field with a problem gets \`aria-invalid\`, and \`aria-describedby\` with the message.
- ARIA pattern: Alert of the WAI-ARIA Authoring Practices, with the focus moved to the box.

## Events

Listen on the \`<cf-form>\` itself:

\`\`\`js
document.querySelector('cf-form').addEventListener('cf-invalid', (event) => console.log(event.detail));
\`\`\`

The events of the components inside it end at it. A listener on an element around it does not hear them.

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`form-layout\`](?path=/docs/components-layout-primitives-form-layout--docs): fields in columns.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): a form in steps. Its Continue button checks the form of the step.
- [\`form-layout\`](?path=/docs/components-layout-primitives-form-layout--docs): fields side by side.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): a label, a hint and a message for a native field.`,components:{"cf-form":{attributes:{rules:`rules`,summaryHeading:`summary-heading`},defaults:{errors:{},rules:``}}},events:[`cf-invalid`,`cf-submit`]}}},B={name:`A field that depends on an answer`,args:{errors:{},rules:{name:{required:!0},email:{show:{contact:`email`},required:!0,format:`email`},phone:{show:{contact:`phone`},required:!0,minLength:7}},innerHTML:`<form>
  <cf-text-input name="name" label="Your name"></cf-text-input>
  <cf-radio-group
    name="contact"
    label="How should we reach you?"
    value="email"
    data-inner="contact"
  ></cf-radio-group>
  <cf-text-input name="email" label="Email address"></cf-text-input>
  <cf-text-input name="phone" label="Phone number"></cf-text-input>
  <div>
    <cf-button type="submit">Send the request</cf-button>
  </div>
</form>`,innerSettings:{contact:{options:[{value:`email`,label:`By email`},{value:`phone`,label:`By phone`}]}}},parameters:{confection:{tag:`cf-form`}}},V={name:`Two dates and a group of fields`,args:{errors:{end:`Last day: the room is taken from November 4, 2026. Choose an earlier day.`},rules:{start:{required:!0},end:{required:!0,after:{field:`start`}},invoice:{show:{business:!0}},company:{required:!0}},innerHTML:`<form>
  <cf-form-layout>
    <cf-date-picker
      name="start"
      label="First day"
      value="2026-11-02"
      today="2026-10-30"
    ></cf-date-picker>
    <cf-date-picker
      name="end"
      label="Last day"
      value="2026-11-06"
      today="2026-10-30"
    ></cf-date-picker>
  </cf-form-layout>
  <cf-checkbox name="business" label="This is a business trip" checked></cf-checkbox>
  <div data-field="invoice">
    <cf-text-input name="company" label="Company on the invoice"></cf-text-input>
  </div>
  <div>
    <cf-button type="submit">Book the room</cf-button>
  </div>
</form>`},parameters:{confection:{tag:`cf-form`}}},H={name:`Native fields, with problems that the server found`,args:{errors:{user:`User name: this name is taken. Choose another one.`},rules:{user:{required:!0,minLength:3},seats:{required:!0,min:1,max:50}},summaryHeading:`Your account was not created`,innerHTML:`<form>
  <cf-form-field label="User name">
    <input class="cf-text-input" name="user" value="sam" />
  </cf-form-field>
  <cf-form-field label="Seats">
    <input class="cf-text-input" name="seats" value="5" inputmode="numeric" />
  </cf-form-field>
  <div>
    <cf-button type="submit">Create the account</cf-button>
  </div>
</form>`},parameters:{confection:{tag:`cf-form`}}},ri=[`Sample1`,`Sample2`,`Sample3`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "A field that depends on an answer",
  "args": {
    "errors": {},
    "rules": {
      "name": {
        "required": true
      },
      "email": {
        "show": {
          "contact": "email"
        },
        "required": true,
        "format": "email"
      },
      "phone": {
        "show": {
          "contact": "phone"
        },
        "required": true,
        "minLength": 7
      }
    },
    "innerHTML": "<form>\\n  <cf-text-input name=\\"name\\" label=\\"Your name\\"></cf-text-input>\\n  <cf-radio-group\\n    name=\\"contact\\"\\n    label=\\"How should we reach you?\\"\\n    value=\\"email\\"\\n    data-inner=\\"contact\\"\\n  ></cf-radio-group>\\n  <cf-text-input name=\\"email\\" label=\\"Email address\\"></cf-text-input>\\n  <cf-text-input name=\\"phone\\" label=\\"Phone number\\"></cf-text-input>\\n  <div>\\n    <cf-button type=\\"submit\\">Send the request</cf-button>\\n  </div>\\n</form>",
    "innerSettings": {
      "contact": {
        "options": [
          {
            "value": "email",
            "label": "By email"
          },
          {
            "value": "phone",
            "label": "By phone"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-form"
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Two dates and a group of fields",
  "args": {
    "errors": {
      "end": "Last day: the room is taken from November 4, 2026. Choose an earlier day."
    },
    "rules": {
      "start": {
        "required": true
      },
      "end": {
        "required": true,
        "after": {
          "field": "start"
        }
      },
      "invoice": {
        "show": {
          "business": true
        }
      },
      "company": {
        "required": true
      }
    },
    "innerHTML": "<form>\\n  <cf-form-layout>\\n    <cf-date-picker\\n      name=\\"start\\"\\n      label=\\"First day\\"\\n      value=\\"2026-11-02\\"\\n      today=\\"2026-10-30\\"\\n    ></cf-date-picker>\\n    <cf-date-picker\\n      name=\\"end\\"\\n      label=\\"Last day\\"\\n      value=\\"2026-11-06\\"\\n      today=\\"2026-10-30\\"\\n    ></cf-date-picker>\\n  </cf-form-layout>\\n  <cf-checkbox name=\\"business\\" label=\\"This is a business trip\\" checked></cf-checkbox>\\n  <div data-field=\\"invoice\\">\\n    <cf-text-input name=\\"company\\" label=\\"Company on the invoice\\"></cf-text-input>\\n  </div>\\n  <div>\\n    <cf-button type=\\"submit\\">Book the room</cf-button>\\n  </div>\\n</form>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Native fields, with problems that the server found",
  "args": {
    "errors": {
      "user": "User name: this name is taken. Choose another one."
    },
    "rules": {
      "user": {
        "required": true,
        "minLength": 3
      },
      "seats": {
        "required": true,
        "min": 1,
        "max": 50
      }
    },
    "summaryHeading": "Your account was not created",
    "innerHTML": "<form>\\n  <cf-form-field label=\\"User name\\">\\n    <input class=\\"cf-text-input\\" name=\\"user\\" value=\\"sam\\" />\\n  </cf-form-field>\\n  <cf-form-field label=\\"Seats\\">\\n    <input class=\\"cf-text-input\\" name=\\"seats\\" value=\\"5\\" inputmode=\\"numeric\\" />\\n  </cf-form-field>\\n  <div>\\n    <cf-button type=\\"submit\\">Create the account</cf-button>\\n  </div>\\n</form>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form"
    }
  }
}`,...H.parameters?.docs?.source}}}})))()}var ai=e({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>si,default:()=>oi}),oi,U,W,G,si;function ci(){return(ci=t((()=>{a(),oi={render:l,id:`components-inputs-inline-edit`,title:`Components/Inputs/Inline edit: cf-inline-edit`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},canEdit:{control:`boolean`,name:`canEdit`,description:`Whether the reader may edit the value. With false, the note shows in place of the edit action.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},editing:{control:`boolean`,name:`editing`,description:`Shows the editor in place of the value.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},fieldLabel:{control:`text`,name:`fieldLabel`,description:`The name of the field, used in the labels of the button and the editor.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},note:{control:`text`,name:`note`,description:`A line that says who can edit, shown when the reader cannot.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},rowName:{control:`text`,name:`rowName`,description:`The name of the row the value belongs to, added to the labels of the button and the editor.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},saving:{control:`boolean`,name:`saving`,description:`Shows that the value is being saved and blocks the editor.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`table-cell`,`key-value-row`,`heading`],name:`variant`,description:`Where the value sits: table-cell, key-value-row, or heading.`,table:{category:`Settings`,type:{summary:`'table-cell' | 'key-value-row' | 'heading'`},defaultValue:{summary:`"table-cell"`}}},"cf-inline-edit slot editor":{name:`editor`,description:"One [`cf-text-input`](?path=/docs/components-inputs-text-input--docs) or [`cf-select`](?path=/docs/components-inputs-select--docs). The element sets its label, error, and read-only state. Its own `value` is the text the editor starts with.",control:!1,table:{category:`Slots`}},"cf-inline-edit event cf-cancel":{name:`cf-cancel`,description:`The user chose Cancel or pressed Escape. The element has closed the editor and restored the text.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-inline-edit event cf-save":{name:`cf-save`,description:"The user chose Save or pressed Enter in the editor. `detail.value` is the text in the editor.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-inline-edit method cancel":{name:`cancel`,description:`Closes the editor and keeps the value as it was.`,control:!1,table:{category:`Methods`,type:{summary:`cancel() => Promise<void>`}}},"cf-inline-edit method open":{name:`open`,description:`Opens the editor, when the reader may edit and it is not open already.`,control:!1,table:{category:`Methods`,type:{summary:`open() => Promise<void>`}}},"cf-inline-edit method save":{name:`save`,description:`Saves what the editor holds.`,control:!1,table:{category:`Methods`,type:{summary:`save() => Promise<void>`}}}},parameters:{docs:{description:{component:"Inline edit shows one value and lets a user change it where it is shown. The value, the field name, and the row name are attributes. The control that changes the value is the content of the `editor` slot. The element opens and closes the editor, saves on Enter, cancels on Escape, and moves focus. The page applies the rule of the field: it listens for `cf-save`, then sets `error`, `saving`, `value`, and `editing`.\n\n`<cf-inline-edit>`"}},confection:{title:`Inline edit`,guidance:`## When to use

- Internal tools where staff change many short values in a table, such as the owner group or the monthly budget of each project.
- A [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs) on a detail page where one value changes often, such as the display name of a project.
- Values that can be changed back with one more edit and do not start other work.

## When not to use

- Public services: the user changes values on a form page, from a page that lists every answer with a link to change it.
- A value whose change needs approval, starts a process, costs money, or cannot be undone, such as production billing or a firewall rule: open a form or a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- A value with a rule that depends on other fields: open a form so the user sees all fields together.
- A value longer than 1 line, a file, or a choice of more than 7 options: open a form.
- A change to many rows at once: use a bulk action on the [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. The edit action label names the field and the row: "Edit monthly budget for storefront-prod".
2. The saved message states the result: "Monthly budget for storefront-prod changed to $60,000.00."
3. The error message is an [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs) that states what to fix.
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

## Events

Listen on the \`<cf-inline-edit>\` itself:

\`\`\`js
document.querySelector('cf-inline-edit').addEventListener('cf-cancel', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): where a value is shown.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): for a change the user must confirm.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): the saved result.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs), [\`button\`](?path=/docs/components-actions-button--docs): the editors and actions.`,components:{"cf-inline-edit":{attributes:{canEdit:`can-edit`,editing:`editing`,error:`error`,fieldLabel:`field-label`,headingLevel:`heading-level`,note:`note`,rowName:`row-name`,saving:`saving`,value:`value`,variant:`variant`},defaults:{canEdit:!0,editing:!1,error:``,fieldLabel:``,headingLevel:1,note:``,rowName:``,saving:!1,value:``,variant:`table-cell`}}},events:[`cf-cancel`,`cf-save`]}}},U={name:`Table cell value`,args:{canEdit:!0,editing:!1,error:``,fieldLabel:`Monthly budget`,headingLevel:1,note:``,rowName:`storefront-prod`,saving:!1,value:`$60,000.00`,variant:`table-cell`,innerHTML:`<cf-text-input
  slot="editor"
  autocomplete="off"
  spellcheck="false"
  value="60000"
  prefix-text="$"
  inputmode="numeric"
></cf-text-input>`},parameters:{confection:{tag:`cf-inline-edit`}}},W={name:`Open for editing, in a key-value row`,args:{canEdit:!0,editing:!0,error:``,fieldLabel:`Owner group`,headingLevel:1,note:``,rowName:`storefront-prod`,saving:!1,value:`records-owners@example.test`,variant:`key-value-row`,innerHTML:`<cf-text-input
  slot="editor"
  autocomplete="off"
  spellcheck="false"
  value="records-owners@example.test"
  inputmode="email"
></cf-text-input>`},parameters:{confection:{tag:`cf-inline-edit`}}},G={name:`Heading the user may not edit`,args:{canEdit:!1,editing:!1,error:``,fieldLabel:`Display name`,headingLevel:1,note:`Only project owners can change the display name.`,rowName:`storefront-prod`,saving:!1,value:`Storefront platform`,variant:`heading`,innerHTML:`<cf-text-input
  slot="editor"
  autocomplete="off"
  spellcheck="false"
  value="Storefront platform"
></cf-text-input>`},parameters:{confection:{tag:`cf-inline-edit`}}},si=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}}})))()}var li=e({Sample1:()=>K,Sample2:()=>q,Sample3:()=>J,__namedExportsOrder:()=>di,default:()=>ui}),ui,K,q,J,di;function ea(){return(ea=t((()=>{a(),ui={render:l,id:`components-inputs-multiselect`,title:`Components/Inputs/Multiselect: cf-multiselect`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`250`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:!1,name:`filter`,description:`A function that gets the typed text and returns the choices, in place of matching in the list.`,table:{category:`Settings`,type:{summary:`ComboFilter | null`,detail:`(query: string) => ComboResults | Promise<ComboResults>`}}},filterErrorText:{control:`text`,name:`filterErrorText`,description:'The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English.',table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loadingText:{control:`text`,name:`loadingText`,description:'The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English.',table:{category:`Settings`,type:{summary:`string`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English.',table:{category:`Settings`,type:{summary:`string`}}},noun:{control:`text`,name:`noun`,description:`A word for the chosen options, such as "files". The visible count then reads "3 files selected".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nounOne:{control:`text`,name:`nounOne`,description:`The word for one chosen option, such as "file". One chosen option then reads "1 file selected". Without it, one chosen option reads "1 selected".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`ComboEntry[]`,detail:`export type ComboEntry = ComboOption | ComboGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:`The name of the value column in the table of the data.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},values:{control:`object`,name:`values`,description:`The values of the chosen options.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-multiselect event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-multiselect event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-multiselect event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-multiselect event cf-filter-error":{name:`cf-filter-error`,description:"When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.",control:!1,table:{category:`Events`,type:{summary:`{ text: string; error: Error; }`}}},"cf-multiselect event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-multiselect event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-multiselect event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-multiselect event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-multiselect event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-multiselect method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:"A combobox that chooses several options. The chosen options show as removable tags inside the field. The list stays open while the user chooses, and each option shows a check box. The control submits one entry for each chosen value under its `name`. `values` is the list of chosen values. `options` and `filter` work as they do in [`cf-combobox`](?path=/docs/components-inputs-combobox--docs). The `value` attribute takes the same values as a comma separated list, for use without JavaScript.\n\n`<cf-multiselect>`"}},confection:{title:`Multiselect`,guidance:`## When to use

- The answer is any number of options from a list of 7 or more: accounts, projects, roles, environments.
- Users need to see everything they chose at once, and remove one option without opening the list.
- The list is long, or lives on a server and loads as the user types.

## When not to use

- The answer is any number of options from fewer than 7: use [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs) options in a group.
- The answer is one option: use [\`combobox\`](?path=/docs/components-inputs-combobox--docs), [\`select\`](?path=/docs/components-inputs-select--docs), or [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The control filters a list of records on a page: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs), which holds controls such as this one.
- The user chooses rows in a table: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs) with \`selectable\`.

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

## Events

Listen on the \`<cf-multiselect>\` itself:

\`\`\`js
document.querySelector('cf-multiselect').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): the single choice, and the list this control uses.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the choice of several from a short list.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): holds multiselect controls above a list of records.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.`,components:{"cf-multiselect":{attributes:{debounce:`debounce`,disabled:`disabled`,error:`error`,filterErrorText:`filter-error-text`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,loadingText:`loading-text`,name:`name`,noResultsText:`no-results-text`,noun:`noun`,nounOne:`noun-one`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,value:`value`,valueLabel:`value-label`},defaults:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,noun:``,nounOne:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,value:``,valueLabel:``,values:[]}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-filter-error`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},K={name:`Two teams chosen`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Choose every team that needs to see this project.`,label:`Teams with access`,name:``,noun:`teams`,nounOne:`team`,open:!1,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`platform`,label:`Platform team`},{value:`security`,label:`Security team`},{value:`analytics`,label:`Analytics team`}],placeholder:``,required:!0,value:``,valueLabel:``,values:[`records`,`platform`],innerHTML:``},parameters:{confection:{tag:`cf-multiselect`}}},q={name:`Open with groups`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Teams`,name:``,noun:`teams`,nounOne:`team`,open:!0,optional:!1,options:[{group:`Operations`,options:[{value:`platform`,label:`Platform team`},{value:`support`,label:`Support team`}]},{group:`Finance`,options:[{value:`billing`,label:`Billing team`},{value:`analytics`,label:`Analytics team`}]},{group:`Risk`,options:[{value:`security`,label:`Security team`},{value:`records`,label:`Records team`}]}],placeholder:``,required:!1,value:``,valueLabel:``,values:[`billing`],innerHTML:``},parameters:{confection:{tag:`cf-multiselect`}}},J={name:`Empty with an error`,args:{debounce:250,disabled:!1,error:`Choose at least 1 team`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Teams with access`,name:``,noun:`teams`,nounOne:`team`,open:!0,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`},{value:`platform`,label:`Platform team`},{value:`security`,label:`Security team`},{value:`analytics`,label:`Analytics team`}],placeholder:`Search teams`,required:!0,value:``,valueLabel:``,values:[],innerHTML:``},parameters:{confection:{tag:`cf-multiselect`}}},di=[`Sample1`,`Sample2`,`Sample3`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}}})))()}var ta=e({Sample1:()=>ra,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>na}),na,ra,Y,X,ia;function aa(){return(aa=t((()=>{a(),na={render:l,id:`components-inputs-number-input`,title:`Components/Inputs/Number input: cf-number-input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},integer:{control:`boolean`,name:`integer`,description:`Accepts whole numbers only.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The largest number accepted.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The smallest number accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`}}},prefixText:{control:`text`,name:`prefixText`,description:`Short text shown before the value, such as a currency sign.`,table:{category:`Settings`,type:{summary:`string`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the value and blocks changes to it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the input: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},suffixText:{control:`text`,name:`suffixText`,description:`Short text shown after the value, such as a unit.`,table:{category:`Settings`,type:{summary:`string`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},width:{control:`text`,name:`width`,description:`The width of the input, as a number of characters the design system supports.`,table:{category:`Settings`,type:{summary:`string`}}},"cf-number-input event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-number-input event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-number-input event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-number-input event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-number-input event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-number-input event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-number-input event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-number-input event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-number-input method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A single-line field for a number, with an optional prefix and suffix. It is a text field with a numeric keyboard and checks the number when the user leaves the field.

\`<cf-number-input>\``}},confection:{title:`Number input`,guidance:`## When to use

- Ask for an amount or a quantity: a budget in dollars, a retention period in days, a percentage, a count.
- Ask for a number with a unit or a currency sign, using a prefix or suffix.
- Ask for a number with a lowest or highest value that the user needs to hear about in plain words.

## When not to use

- The number is an identifier, such as a ZIP code, a phone number, or a cost center code. Use [\`text-input\`](?path=/docs/components-inputs-text-input--docs) with \`inputmode="numeric"\`, because identifiers keep leading zeros and are not quantities.
- The user picks an approximate value on a range: use [\`slider\`](?path=/docs/components-inputs-slider--docs), with this item beside it for an exact value.
- The number is a date or a time: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs) or [\`time-picker\`](?path=/docs/components-inputs-time-picker--docs).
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

## Events

Listen on the \`<cf-number-input>\` itself:

\`\`\`js
document.querySelector('cf-number-input').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field that this item is based on, and the item for number-like identifiers.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`slider\`](?path=/docs/components-inputs-slider--docs): picks an approximate number on a track.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the error message.`,components:{"cf-number-input":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,integer:`integer`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,placeholder:`placeholder`,prefixText:`prefix-text`,readonly:`readonly`,required:`required`,size:`size`,suffixText:`suffix-text`,value:`value`,width:`width`},defaults:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,integer:!1,label:``,name:``,optional:!1,readonly:!1,required:!1,size:`md`,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},ra={name:`Money amount with prefix`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Enter the amount for one month. For example, 12,500.`,integer:!1,label:`Monthly budget, in dollars`,name:``,optional:!1,readonly:!1,required:!0,size:`md`,value:`12,500`,prefixText:`$`,width:`10`,min:0,max:1e6,innerHTML:``},parameters:{confection:{tag:`cf-number-input`}}},Y={name:`Whole number with suffix, small`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Logs are deleted after this many days.`,integer:!0,label:`Retention period, in days`,name:``,optional:!1,readonly:!1,required:!1,size:`sm`,value:`90`,suffixText:`days`,min:1,max:3650,width:`10`,innerHTML:``},parameters:{confection:{tag:`cf-number-input`}}},X={name:`With an error`,args:{disabled:!1,error:`Enter a number using digits, such as 99.9`,floatingLabel:!1,hideLabel:!1,hint:``,integer:!1,label:`Expected uptime, in percent`,name:``,optional:!1,readonly:!1,required:!0,size:`md`,value:`12k`,suffixText:`%`,width:`5`,min:0,max:100,innerHTML:``},parameters:{confection:{tag:`cf-number-input`}}},ia=[`Sample1`,`Sample2`,`Sample3`],ra.parameters={...ra.parameters,docs:{...ra.parameters?.docs,source:{originalSource:`{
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
}`,...ra.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}}})))()}var oa=e({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=t((()=>{a(),sa={render:l,id:`components-inputs-one-time-code-input`,title:`Components/Inputs/One time code input: cf-one-time-code-input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},characters:{control:`select`,options:[`digits`,`letters-and-digits`],name:`characters`,description:`Which characters the code can have.`,table:{category:`Settings`,type:{summary:`CodeCharacters`,detail:`export type CodeCharacters = 'digits' | 'letters-and-digits';`},defaultValue:{summary:`"digits"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},length:{control:`number`,name:`length`,description:`How many characters the code has.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`6`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-one-time-code-input event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-one-time-code-input event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-one-time-code-input event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-one-time-code-input event cf-complete":{name:`cf-complete`,description:"When the last character of the code is filled in. `detail.value` is the code.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-one-time-code-input event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-one-time-code-input event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-one-time-code-input event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-one-time-code-input event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-one-time-code-input event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-one-time-code-input method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A field for a security code that is sent to a person, with one box for each character. It is one native input, so a phone can fill it from a message, a whole code can be pasted, and a screen reader reads one field. Spaces, hyphens, and characters the code cannot have are taken out.

\`<cf-one-time-code-input>\``}},confection:{title:`One time code input`,guidance:`## When to use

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

## Events

Listen on the \`<cf-one-time-code-input>\` itself:

\`\`\`js
document.querySelector('cf-one-time-code-input').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`password-input\`](?path=/docs/components-inputs-password-input--docs): a secret the person uses again.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): an identifier or a code whose length varies.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.`,components:{"cf-one-time-code-input":{attributes:{characters:`characters`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,length:`length`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{characters:`digits`,disabled:!1,error:``,hideLabel:!1,hint:``,label:``,length:6,name:``,optional:!1,required:!1,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-complete`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},Z={name:`Sign in code`,args:{characters:`digits`,disabled:!1,error:``,hideLabel:!1,hint:`Enter the 6 digits we sent to the phone number ending in 42.`,label:`Security code`,length:6,name:``,optional:!1,required:!0,value:`304`,innerHTML:``},parameters:{confection:{tag:`cf-one-time-code-input`}}},Q={name:`Code that has expired`,args:{characters:`digits`,disabled:!1,error:`This code has expired. Ask for a new code.`,hideLabel:!1,hint:``,label:`Security code`,length:6,name:``,optional:!1,required:!1,value:`304118`,innerHTML:``},parameters:{confection:{tag:`cf-one-time-code-input`}}},$={name:`Backup code of letters and digits`,args:{characters:`letters-and-digits`,disabled:!1,error:``,hideLabel:!1,hint:`Enter one of the 8 character codes you saved.`,label:`Backup code`,length:8,name:``,optional:!1,required:!1,value:`K7QP`,innerHTML:``},parameters:{confection:{tag:`cf-one-time-code-input`}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}var ua=e({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=t((()=>{a(),da={render:l,id:`components-inputs-password-input`,title:`Components/Inputs/Password input: cf-password-input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"current-password"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxlength:{control:`number`,name:`maxlength`,description:`The most characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},minlength:{control:`number`,name:`minlength`,description:`The fewest characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},shown:{control:`boolean`,name:`shown`,description:`Shows the typed characters as text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-password-input event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-password-input event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-password-input event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-password-input event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-password-input event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-password-input event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-password-input event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-password-input event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-password-input method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A single-line field for a password. It hides the typed characters, and a Show button reveals them.

\`<cf-password-input>\``}},confection:{title:`Password input`,guidance:`## When to use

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

## Events

Listen on the \`<cf-password-input>\` itself:

\`\`\`js
document.querySelector('cf-password-input').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field that this item is based on.
- [\`password-strength\`](?path=/docs/components-inputs-password-strength--docs): the rules of a new password, each marked when it is met.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`button\`](?path=/docs/components-actions-button--docs): the toggle.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.`,components:{"cf-password-input":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,maxlength:`maxlength`,minlength:`minlength`,name:`name`,optional:`optional`,required:`required`,shown:`shown`,value:`value`},defaults:{autocomplete:`current-password`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,optional:!1,required:!1,shown:!1,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},eo={name:`Sign in`,args:{autocomplete:`current-password`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Password`,name:``,optional:!1,required:!0,shown:!1,value:``,innerHTML:``},parameters:{confection:{tag:`cf-password-input`}}},to={name:`New password with rules`,args:{autocomplete:`new-password`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Use at least 12 characters. A phrase of 4 or more words works well.`,label:`New password`,name:``,optional:!1,required:!0,shown:!1,value:``,minlength:12,innerHTML:``},parameters:{confection:{tag:`cf-password-input`}}},no={name:`Shown, with an error`,args:{autocomplete:`current-password`,disabled:!1,error:`Enter a password that is at least 12 characters`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Password`,name:``,optional:!1,required:!0,shown:!0,value:`summer2026`,innerHTML:``},parameters:{confection:{tag:`cf-password-input`}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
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
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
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
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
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
}`,...no.parameters?.docs?.source}}}})))()}var ao=e({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=t((()=>{a(),oo={render:l,id:`components-inputs-password-strength`,title:`Components/Inputs/Password strength: cf-password-strength`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},for:{control:`text`,name:`for`,description:`The id of the password field.`,table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:'The line above the rules. Without it, the text `passwordRules` of the language of the page: "Your password must have:" in English.',table:{category:`Settings`,type:{summary:`string`}}},rules:{control:`object`,name:`rules`,description:`The rules, in the order they are shown.`,table:{category:`Settings`,type:{summary:`PasswordRule[]`,detail:`export interface PasswordRule {
  /** The rule as the user reads it, for example "At least 12 characters". */
  text: string;
  /** A regular expression that is found in a password that meets the rule, for example \`.{12,}\` or \`[0-9]\`. */
  pattern: string;
}`},defaultValue:{summary:`[]`}}},"cf-password-strength slot ":{name:`default`,description:"The password field, when this element wraps the field instead of naming it with `for`.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"The rules of a password field, each marked as the password meets it. It reads the field it names with `for`, or the field it wraps. It does not keep the password, and it does not guess how hard the password is to crack.\n\n`<cf-password-strength>`"}},confection:{title:`Password strength`,guidance:`## When to use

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
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the error of one field.`,components:{"cf-password-strength":{attributes:{for:`for`,heading:`heading`},defaults:{rules:[]}}},events:[]}}},so={name:`Wrapping a field, 2 of 3 rules met`,args:{rules:[{text:`At least 12 characters`,pattern:`.{12,}`},{text:`A number`,pattern:`[0-9]`},{text:`A letter`,pattern:`\\p{L}`}],innerHTML:`<cf-password-input
  label="New password"
  autocomplete="new-password"
  value="maple7"
></cf-password-input>`},parameters:{confection:{tag:`cf-password-strength`}}},co={name:`Every rule met`,args:{rules:[{text:`At least 12 characters`,pattern:`.{12,}`},{text:`A number`,pattern:`[0-9]`},{text:`A letter`,pattern:`\\p{L}`}],innerHTML:`<cf-password-input
  label="New password"
  autocomplete="new-password"
  value="maple river 7 lantern"
></cf-password-input>`},parameters:{confection:{tag:`cf-password-strength`}}},lo={name:`For a field by id, with its own heading`,args:{rules:[{text:`Exactly 6 digits, and no other characters`,pattern:`^[0-9]{6}$`}],for:`sample-passcode`,heading:`Choose a passcode with:`,innerHTML:``},parameters:{confection:{tag:`cf-password-strength`}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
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
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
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
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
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
}`,...lo.parameters?.docs?.source}}}})))()}var ts=e({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=t((()=>{a(),ns={render:l,id:`components-inputs-radio-group`,title:`Components/Inputs/Radio group: cf-radio-group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},inline:{control:`boolean`,name:`inline`,description:`Lays the options out in one row. It applies to short lists only.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, each with a value, a label, and optionally a hint and a disabled flag.`,table:{category:`Settings`,type:{summary:`RadioOption[]`,detail:`export interface RadioOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-radio-group event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-radio-group event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-radio-group event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-radio-group event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-radio-group event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-radio-group event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-radio-group event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-radio-group event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-radio-group method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A group of options of which exactly one is chosen. The group is a fieldset with a legend, and each option is a native radio button, so the arrow keys move and select as they do in any browser.

\`<cf-radio-group>\``}},confection:{title:`Radio group`,guidance:`## When to use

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

## Events

Listen on the \`<cf-radio-group>\` itself:

\`\`\`js
document.querySelector('cf-radio-group').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the legend, hint, and error structure.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the error message.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): any number of choices. [\`select\`](?path=/docs/components-inputs-select--docs): 7 or more options.`,components:{"cf-radio-group":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,inline:`inline`,label:`label`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!1,label:``,name:``,optional:!1,options:[],required:!1,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},rs={name:`Environment choice`,args:{disabled:!1,error:``,hideLabel:!1,hint:`You can add the others later.`,inline:!1,label:`Which environment is this for?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-radio-group`}}},is={name:`Inline with a chosen value`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,inline:!0,label:`Which environment is this for?`,name:``,optional:!1,options:[{value:`dev`,label:`Development`},{value:`test`,label:`Test`},{value:`prod`,label:`Production`}],required:!1,value:`test`,innerHTML:``},parameters:{confection:{tag:`cf-radio-group`}}},as={name:`Hints, a disabled option, and an error`,args:{disabled:!1,error:`Select how to be notified`,hideLabel:!1,hint:``,inline:!1,label:`How should we notify you about findings?`,name:``,optional:!1,options:[{value:`immediate`,label:`Right away`,hint:`One email for each high or critical finding.`},{value:`daily`,label:`Daily summary`,hint:`One email at 7 AM UTC.`},{value:`weekly`,label:`Weekly summary`,hint:`Not available until the agreement is renewed in 2027.`,disabled:!0}],required:!0,value:``,innerHTML:``},parameters:{confection:{tag:`cf-radio-group`}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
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
}`,...rs.parameters?.docs?.source}}},is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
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
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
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
}`,...as.parameters?.docs?.source}}}})))()}var cs=e({Sample1:()=>us,Sample2:()=>ds,Sample3:()=>ec,__namedExportsOrder:()=>tc,default:()=>ls}),ls,us,ds,ec,tc;function nc(){return(nc=t((()=>{a(),ls={render:l,id:`components-inputs-rating-input`,title:`Components/Inputs/Rating input: cf-rating-input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The number of stars, from 2 to 10.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the rating and takes no answer. The value can then have a decimal, such as 4.3.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},words:{control:`object`,name:`words`,description:`What each rating means, from one star up, for example "Very poor" to "Very good".`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-rating-input event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-rating-input event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-rating-input event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-rating-input event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-rating-input event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-rating-input event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-rating-input event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-rating-input event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-rating-input method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:"A rating in stars. Each star is a native radio button, so the arrow keys move and select as they do in any browser. With `readonly` it shows a rating, such as the average of many, and takes no answer.\n\n`<cf-rating-input>`"}},confection:{title:`Rating input`,guidance:`## When to use

- The user gives one thing a rating on a short scale, such as a visit, a product, or an article.
- A page shows a rating, such as the average of many. Set \`readonly\`.

## When not to use

- The answer is yes or no. Use a [\`button-group\`](?path=/docs/components-actions-button-group--docs) that keeps one choice.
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

## Events

Listen on the \`<cf-rating-input>\` itself:

\`\`\`js
document.querySelector('cf-rating-input').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs): one choice from options that are not steps of a scale.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs): a yes or no answer about a page.
- [\`slider\`](?path=/docs/components-inputs-slider--docs): a number on a longer scale.`,components:{"cf-rating-input":{attributes:{disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,max:`max`,name:`name`,optional:`optional`,readonly:`readonly`,required:`required`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,label:``,max:5,name:``,optional:!1,readonly:!1,required:!1,value:``,words:[]}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},us={name:`A rating the user gives`,args:{disabled:!1,error:``,hideLabel:!1,hint:`One star is the lowest rating.`,label:`How was your visit?`,max:5,name:``,optional:!0,readonly:!1,required:!1,value:`4`,words:[`Very poor`,`Poor`,`Fair`,`Good`,`Very good`],innerHTML:``},parameters:{confection:{tag:`cf-rating-input`}}},ds={name:`An average, shown only`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,label:`Average rating`,max:5,name:``,optional:!1,readonly:!0,required:!1,value:`4.3`,words:[],innerHTML:``},parameters:{confection:{tag:`cf-rating-input`}}},ec={name:`Ten stars with an error`,args:{disabled:!1,error:`Choose a rating from 1 to 10`,hideLabel:!1,hint:``,label:`How likely are you to come back?`,max:10,name:``,optional:!1,readonly:!1,required:!0,value:``,words:[],innerHTML:``},parameters:{confection:{tag:`cf-rating-input`}}},tc=[`Sample1`,`Sample2`,`Sample3`],us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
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
}`,...us.parameters?.docs?.source}}},ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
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
}`,...ds.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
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
}`,...ec.parameters?.docs?.source}}}})))()}var rc=e({Sample1:()=>ac,Sample2:()=>oc,Sample3:()=>sc,__namedExportsOrder:()=>cc,default:()=>ic}),ic,ac,oc,sc,cc;function lc(){return(lc=t((()=>{a(),ic={render:l,id:`components-inputs-search-input`,title:`Components/Inputs/Search input: cf-search-input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},clearLabel:{control:`text`,name:`clearLabel`,description:'The accessible name of the button that clears the text. Without it, the text `clearSearch` of the language of the page: "Clear search" in English.',table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:`Example text shown while the field is empty.`,table:{category:`Settings`,type:{summary:`string`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the input: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-search-input event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-search-input event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-search-input event cf-clear":{name:`cf-clear`,description:`When the user clears the field with the clear button or Escape.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-search-input event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-search-input event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-search-input event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-search-input event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-search-input event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-search-input event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-search-input event cf-search":{name:`cf-search`,description:"When the user presses Enter. The detail is `{ value }`. Cancel it to stop the form submitting.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-search-input method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A single-line field for a search query, with a search icon and a button that clears the text. Enter runs the search.

\`<cf-search-input>\``}},confection:{title:`Search input`,guidance:`## When to use

- Filter a list, table, or set of cards by typing.
- Search a body of content when the context already shows that the field searches.
- Put a search field in a page header or a filter bar, where a visible label is redundant.

## When not to use

- The answer is a value, not a query: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).
- The site search needs suggestions while a person types: use [\`combobox\`](?path=/docs/components-inputs-combobox--docs) with \`allow-custom\` and \`auto-highlight="false"\`, as the example "Site search" shows.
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

## Events

Listen on the \`<cf-search-input>\` itself:

\`\`\`js
document.querySelector('cf-search-input').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field that this item is based on.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): a field with suggestions, also for a site-wide search.
- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): typing to choose from a list.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): places a search input with other filters.`,components:{"cf-search-input":{attributes:{autocomplete:`autocomplete`,clearLabel:`clear-label`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,placeholder:`placeholder`,required:`required`,size:`size`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,label:``,name:``,optional:!1,required:!1,size:`md`,value:``}}},events:[`cf-blur`,`cf-change`,`cf-clear`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`,`cf-search`]}}},ac={name:`Search projects`,args:{disabled:!1,error:``,hideLabel:!1,hint:``,label:`Search projects`,name:``,optional:!1,required:!1,size:`md`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-search-input`}}},oc={name:`With text and clear button`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Search by project name, project id, or owner email address.`,label:`Search projects`,name:``,optional:!1,required:!1,size:`md`,value:`storefront-prod`,innerHTML:``},parameters:{confection:{tag:`cf-search-input`}}},sc={name:`Small with hidden label`,args:{disabled:!1,error:``,hideLabel:!0,hint:``,label:`Filter the table`,name:``,optional:!1,required:!1,size:`sm`,value:``,placeholder:`Search by name or id`,innerHTML:``},parameters:{confection:{tag:`cf-search-input`}}},cc=[`Sample1`,`Sample2`,`Sample3`],ac.parameters={...ac.parameters,docs:{...ac.parameters?.docs,source:{originalSource:`{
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
}`,...ac.parameters?.docs?.source}}},oc.parameters={...oc.parameters,docs:{...oc.parameters?.docs,source:{originalSource:`{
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
}`,...oc.parameters?.docs?.source}}},sc.parameters={...sc.parameters,docs:{...sc.parameters?.docs,source:{originalSource:`{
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
}`,...sc.parameters?.docs?.source}}}})))()}var uc=e({Sample1:()=>el,Sample2:()=>tl,Sample3:()=>nl,__namedExportsOrder:()=>rl,default:()=>dc}),dc,el,tl,nl,rl;function il(){return(il=t((()=>{a(),dc={render:l,id:`components-inputs-select`,title:`Components/Inputs/Select: cf-select`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:"The choices, each as `{ value, label, disabled, font }`, or as `{ group, options }` for a group.",table:{category:`Settings`,type:{summary:`SelectItem[]`,detail:`export type SelectItem = SelectOption | SelectGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown while no option is chosen. The list then starts with this entry.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the control: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-select event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-select event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-select event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-select event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-select event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-select event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-select event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-select event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-select method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:"A control that picks one value from a list of options, with its label, hint, and error message. It shows the chosen option and a chevron, and a press anywhere on it opens the list. The list opens under the control, as wide as the control, in the top layer of the page, so no parent clips it. Follows the Select-Only Combobox pattern of the WAI-ARIA Authoring Practices. `options` is a list of `{ value, label, disabled, font }` or `{ group, options }`. `font` draws a label in a font of its own, for a list of fonts. The element gives its value to the form it stands in, as the native control does.\n\n`<cf-select>`"}},confection:{title:`Select`,guidance:'## When to use\n\n- Ask the user to pick one option from a known list of 7 or more: an account, a region, a country.\n- Use it when the list is short enough to scroll through and the options are plain text.\n\n## When not to use\n\n- Fewer than 7 options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs), so every option is visible.\n- The user must type to find an option in a long list, or may choose several: use [`combobox`](?path=/docs/components-inputs-combobox--docs) or [`multiselect`](?path=/docs/components-inputs-multiselect--docs).\n- The options need icons, descriptions, or other rich content: use [`combobox`](?path=/docs/components-inputs-combobox--docs) or a [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n- The choice runs an action instead of setting a value: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n\n## Content rules\n\n1. The label names the answer in sentence case with no colon: "Account".\n2. The placeholder starts with "Select" and names the answer: "Select an account". It is not a replacement for the label.\n3. Option labels are sentence case, short, and different from each other in their first words, because users scan by first word.\n4. Sort options in an order the user expects: alphabetical, or by size or time when that is how people think of them.\n5. The error states the problem and the fix: "Select the account that owns the workload".\n6. In a list of fonts, give each option its `font`, so its name shows what the font looks like. Everywhere else the options keep the font of the page.\n7. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label names the control through `aria-labelledby`. The hint and error are joined by `aria-describedby`. Groups are `role="group"` parts named by their heading.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.\n- 3.3.2 Labels or instructions: every select has a visible label, except where the context names it.\n- 1.4.11 Non-text contrast: the border and the chevron meet 3:1 against the surface in both modes.\n- 2.4.7 Focus visible: the focus ring meets 3:1.\n- 2.5.8 Target size: the whole control is the target, at least 40 px tall.\n- 4.1.2 Name, role, value: the control has the role `combobox` with `aria-expanded`, `aria-controls` (the list), and `aria-activedescendant` (the active option) while the list is open. The list has the role `listbox`, and each option the role `option` with `aria-selected` (true for the chosen option) and `aria-disabled` when it cannot be chosen.\n- ARIA pattern: Select-Only Combobox of the WAI-ARIA Authoring Practices.\n\n## Events\n\nListen on the `<cf-select>` itself:\n\n```js\ndocument.querySelector(\'cf-select\').addEventListener(\'cf-change\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.\n- [`inline-message`](?path=/docs/components-feedback-inline-message--docs): the error message.\n- [`form`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs): fewer than 7 options.\n- [`combobox`](?path=/docs/components-inputs-combobox--docs), [`multiselect`](?path=/docs/components-inputs-multiselect--docs), [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): other ways to choose.',components:{"cf-select":{attributes:{autocomplete:`autocomplete`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,size:`size`,value:`value`},defaults:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,size:`md`,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},el={name:`With a placeholder and hint`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`The team that owns the workload.`,label:`Team`,name:``,open:!1,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`}],placeholder:`Select a team`,required:!0,size:`md`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-select`}}},tl={name:`Open with groups`,args:{disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Region`,name:``,open:!0,optional:!1,options:[{group:`Central`,options:[{value:`central-1`,label:`Central 1`}]},{group:`East`,options:[{value:`east-1`,label:`East 1`},{value:`east-2`,label:`East 2`}]},{group:`West`,options:[{value:`west-1`,label:`West 1`},{value:`west-2`,label:`West 2`,disabled:!0}]}],placeholder:`Select a region`,required:!1,size:`md`,value:``,innerHTML:``},parameters:{confection:{tag:`cf-select`}}},nl={name:`Small with a chosen value and an error`,args:{disabled:!1,error:`Select the team that owns the workload`,floatingLabel:!1,hideLabel:!1,hint:``,label:`Team`,name:``,open:!0,optional:!1,options:[{value:`records`,label:`Records team`},{value:`billing`,label:`Billing team`},{value:`support`,label:`Support team`}],placeholder:``,required:!1,size:`sm`,value:`billing`,innerHTML:``},parameters:{confection:{tag:`cf-select`}}},rl=[`Sample1`,`Sample2`,`Sample3`],el.parameters={...el.parameters,docs:{...el.parameters?.docs,source:{originalSource:`{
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
}`,...el.parameters?.docs?.source}}},tl.parameters={...tl.parameters,docs:{...tl.parameters?.docs,source:{originalSource:`{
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
}`,...tl.parameters?.docs?.source}}},nl.parameters={...nl.parameters,docs:{...nl.parameters?.docs,source:{originalSource:`{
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
}`,...nl.parameters?.docs?.source}}}})))()}var al=e({Sample1:()=>sl,Sample2:()=>cl,Sample3:()=>ll,__namedExportsOrder:()=>ul,default:()=>ol}),ol,sl,cl,ll,ul;function dl(){return(dl=t((()=>{a(),ol={render:l,id:`components-inputs-slider`,title:`Components/Inputs/Slider: cf-slider`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},end:{control:`text`,name:`end`,description:"The highest number that is chosen, with `range`. With no value it is the end of the track.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},endLabel:{control:`text`,name:`endLabel`,description:'What a screen reader says for the second handle, after the label. Without it, the text `highest` of the language of the page: "highest" in English.',table:{category:`Settings`,type:{summary:`string`}}},endName:{control:`text`,name:`endName`,description:`The name the highest number is sent under with a form. The default is the name followed by "-end".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideScale:{control:`boolean`,name:`hideScale`,description:`Hides the lowest and highest values under the track.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value on the track.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},min:{control:`number`,name:`min`,description:`The lowest value on the track.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},range:{control:`boolean`,name:`range`,description:"Gives the track two handles, for a lowest and a highest number. They are in `start` and `end`, and `value` is not used.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},showInput:{control:`boolean`,name:`showInput`,description:`Shows a number field beside the track for an exact entry. It works with one handle.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`text`,name:`start`,description:"The lowest number that is chosen, with `range`. With no value it is the start of the track.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},startLabel:{control:`text`,name:`startLabel`,description:'What a screen reader says for the first handle, after the label. Without it, the text `lowest` of the language of the page: "lowest" in English.',table:{category:`Settings`,type:{summary:`string`}}},startName:{control:`text`,name:`startName`,description:`The name the lowest number is sent under with a form. The default is the name followed by "-start".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},step:{control:`number`,name:`step`,description:`The distance between two values the thumb can rest on.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},unit:{control:`text`,name:`unit`,description:`Text shown after the value, such as a unit.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-slider event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-slider event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-slider event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-slider event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-slider event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-slider event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-slider event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-slider event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-slider method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:"A control that picks a number on a track between a lowest and a highest value. It shows the chosen value and can show a number field beside the track for an exact entry. With `range` it has two handles, for a lowest and a highest number, such as a price range. A handle never passes the other one. A press on the track moves the handle that is closer. It then submits two values.\n\n`<cf-slider>`"}},confection:{title:`Slider`,guidance:'## When to use\n\n- The exact value matters less than where it falls in a range: an alert threshold, a retention period, a volume.\n- The user compares settings by moving them and watching the effect.\n- With `range`: the answer is a lowest and a highest number, such as a price, an age or a length of stay, and the person watches a list change with it.\n- The range is bounded and has at most a few hundred steps.\n\n## When not to use\n\n- The answer is a range of dates or times: use [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs), or two [`time-picker`](?path=/docs/components-inputs-time-picker--docs) elements as the example "Start and end time" shows.\n- The user must enter an exact value, such as a dollar amount or a count. Prefer [`number-input`](?path=/docs/components-inputs-number-input--docs). Typing an exact number is faster, easier to do with a keyboard or a screen reader, and easier to do with a tremor than placing a handle on a track. For an exact range, use two number inputs.\n- The range is unbounded or has very many steps.\n- The choice is between a few named options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs), or [`button-group`](?path=/docs/components-actions-button-group--docs) with `selection`.\n- A single yes or no: use [`switch`](?path=/docs/components-inputs-switch--docs).\n\n## Content rules\n\n1. The label names what the slider sets, with no colon: "Alert when spending reaches".\n2. The value shows the unit: "80%" and "90 days". Put the unit in the `unit` attribute and not in the label.\n3. The hint says what the value does and the limits that matter: "Security logs need at least 30 days."\n4. Use steps that match how people think: 5 for percentages, 1 for days.\n5. Do not use a slider for a value the user must get exactly right. Add the number field or use [`number-input`](?path=/docs/components-inputs-number-input--docs).\n6. With `range`, `start-label` and `end-label` are words that only a screen reader says, after the label: "Length of stay, lowest". Change them when other words fit better, such as "shortest" and "longest".\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is a `label` for the range input. The hint and error are joined by `aria-describedby`.\n- 1.3.1 with `range`: the two handles are in a group that has the label as its name, and the hint and the error as its description.\n- 1.4.11 Non-text contrast: the handle and the rail edge meet 3:1 against the surface in both modes.\n- 2.1.1 Keyboard: with `range`, each handle is a stop of the Tab key. The arrow keys, Page Up, Page Down, Home, and End move it, up to the other handle.\n- 2.4.7 Focus visible: the focus ring on the handle meets 3:1. With `range`, the handle with the focus lies on top.\n- 2.5.1 Pointer gestures: dragging is never required. The arrow keys, Home, End, and the number field give the same result.\n- 2.5.7 Dragging movements: the number field gives a way to set the value with no drag. A press on the track also sets the value. With `range` it moves the closer handle.\n- 2.5.8 Target size: the handle is 24 px and the track is 44 px tall.\n- 4.1.2 Name, role, value: the native range input exposes its role, its value, and the text of the value with its unit in `aria-valuetext`.\n- ARIA pattern: native `input type="range"`, which is the WAI-ARIA slider pattern. No ARIA role is added.\n\n## Events\n\nListen on the `<cf-slider>` itself:\n\n```js\ndocument.querySelector(\'cf-slider\').addEventListener(\'cf-change\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`number-input`](?path=/docs/components-inputs-number-input--docs): the item to prefer for an exact value, and the field beside the track.\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.\n- [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs): a range of dates.\n- [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs): the filters of a list.\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs), [`button-group`](?path=/docs/components-actions-button-group--docs): choices between a few named options.\n- [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs): shows a value that the user does not set.',components:{"cf-slider":{attributes:{disabled:`disabled`,end:`end`,endLabel:`end-label`,endName:`end-name`,error:`error`,hideLabel:`hide-label`,hideScale:`hide-scale`,hint:`hint`,label:`label`,max:`max`,min:`min`,name:`name`,optional:`optional`,range:`range`,required:`required`,showInput:`show-input`,start:`start`,startLabel:`start-label`,startName:`start-name`,step:`step`,unit:`unit`,value:`value`},defaults:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hideScale:!1,hint:``,label:``,max:100,min:0,name:``,optional:!1,range:!1,required:!1,showInput:!1,start:``,startName:``,step:1,unit:``,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},sl={name:`Percent with a hint`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hideScale:!1,hint:`We email the project owner when spending reaches this share of the monthly budget.`,label:`Alert when spending reaches`,max:100,min:0,name:``,optional:!1,range:!1,required:!1,showInput:!1,start:``,startName:``,step:5,unit:`%`,value:`80`,innerHTML:``},parameters:{confection:{tag:`cf-slider`}}},cl={name:`With a number field`,args:{disabled:!1,end:``,endName:``,error:``,hideLabel:!1,hideScale:!0,hint:`Security logs need at least 30 days.`,label:`Keep logs for`,max:365,min:30,name:``,optional:!1,range:!1,required:!1,showInput:!0,start:``,startName:``,step:1,unit:`days`,value:`90`,innerHTML:``},parameters:{confection:{tag:`cf-slider`}}},ll={name:`Two handles, with an error`,args:{disabled:!1,end:`21`,endName:``,error:`Choose a range that includes 7 days, the stay you entered`,hideLabel:!1,hideScale:!1,hint:`Most rooms have a shortest stay of 2 days.`,label:`Length of stay`,max:30,min:2,name:``,optional:!1,range:!0,required:!1,showInput:!1,start:`9`,startName:``,step:1,unit:`days`,value:``,startLabel:`shortest`,endLabel:`longest`,innerHTML:``},parameters:{confection:{tag:`cf-slider`}}},ul=[`Sample1`,`Sample2`,`Sample3`],sl.parameters={...sl.parameters,docs:{...sl.parameters?.docs,source:{originalSource:`{
  "name": "Percent with a hint",
  "args": {
    "disabled": false,
    "end": "",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hideScale": false,
    "hint": "We email the project owner when spending reaches this share of the monthly budget.",
    "label": "Alert when spending reaches",
    "max": 100,
    "min": 0,
    "name": "",
    "optional": false,
    "range": false,
    "required": false,
    "showInput": false,
    "start": "",
    "startName": "",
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
}`,...sl.parameters?.docs?.source}}},cl.parameters={...cl.parameters,docs:{...cl.parameters?.docs,source:{originalSource:`{
  "name": "With a number field",
  "args": {
    "disabled": false,
    "end": "",
    "endName": "",
    "error": "",
    "hideLabel": false,
    "hideScale": true,
    "hint": "Security logs need at least 30 days.",
    "label": "Keep logs for",
    "max": 365,
    "min": 30,
    "name": "",
    "optional": false,
    "range": false,
    "required": false,
    "showInput": true,
    "start": "",
    "startName": "",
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
}`,...cl.parameters?.docs?.source}}},ll.parameters={...ll.parameters,docs:{...ll.parameters?.docs,source:{originalSource:`{
  "name": "Two handles, with an error",
  "args": {
    "disabled": false,
    "end": "21",
    "endName": "",
    "error": "Choose a range that includes 7 days, the stay you entered",
    "hideLabel": false,
    "hideScale": false,
    "hint": "Most rooms have a shortest stay of 2 days.",
    "label": "Length of stay",
    "max": 30,
    "min": 2,
    "name": "",
    "optional": false,
    "range": true,
    "required": false,
    "showInput": false,
    "start": "9",
    "startName": "",
    "step": 1,
    "unit": "days",
    "value": "",
    "startLabel": "shortest",
    "endLabel": "longest",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-slider"
    }
  }
}`,...ll.parameters?.docs?.source}}}})))()}var eu=e({Sample1:()=>nu,Sample2:()=>ru,Sample3:()=>iu,__namedExportsOrder:()=>au,default:()=>tu}),tu,nu,ru,iu,au;function ou(){return(ou=t((()=>{a(),tu={render:l,id:`components-inputs-switch`,title:`Components/Inputs/Switch: cf-switch`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},checked:{control:`boolean`,name:`checked`,description:`Whether the switch is on.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},showState:{control:`boolean`,name:`showState`,description:`Shows the word "On" or "Off" next to the track.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`text`,name:`value`,description:`The value sent with the form while the switch is on.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"on"`}}},"cf-switch event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-switch event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-switch event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-switch event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-switch event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-switch event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-switch event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-switch event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-switch method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A setting that is on or off and takes effect at once. The label sits to the left of the track, with an optional "On" or "Off" word. It submits its value while it is on.

\`<cf-switch>\``}},confection:{title:`Switch`,guidance:`## When to use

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

## Events

Listen on the \`<cf-switch>\` itself:

\`\`\`js
document.querySelector('cf-switch').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): a choice saved on submit.
- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs): one of several options.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the hint and error structure.`,components:{"cf-switch":{attributes:{checked:`checked`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,required:`required`,showState:`show-state`,value:`value`},defaults:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:``,label:``,name:``,optional:!1,required:!1,showState:!1,value:`on`}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},nu={name:`Off`,args:{checked:!1,disabled:!1,error:``,hideLabel:!1,hint:``,label:`Email me budget alerts`,name:``,optional:!1,required:!1,showState:!1,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-switch`}}},ru={name:`On with state text`,args:{checked:!0,disabled:!1,error:``,hideLabel:!1,hint:``,label:`Email me budget alerts`,name:``,optional:!1,required:!1,showState:!0,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-switch`}}},iu={name:`On with a hint`,args:{checked:!0,disabled:!1,error:``,hideLabel:!1,hint:`Changes to production projects wait for an approver before they apply.`,label:`Require approval for production changes`,name:``,optional:!1,required:!1,showState:!1,value:`on`,innerHTML:``},parameters:{confection:{tag:`cf-switch`}}},au=[`Sample1`,`Sample2`,`Sample3`],nu.parameters={...nu.parameters,docs:{...nu.parameters?.docs,source:{originalSource:`{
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
}`,...nu.parameters?.docs?.source}}},ru.parameters={...ru.parameters,docs:{...ru.parameters?.docs,source:{originalSource:`{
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
}`,...ru.parameters?.docs?.source}}},iu.parameters={...iu.parameters,docs:{...iu.parameters?.docs,source:{originalSource:`{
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
}`,...iu.parameters?.docs?.source}}}})))()}var su=e({Sample1:()=>lu,Sample2:()=>uu,Sample3:()=>du,__namedExportsOrder:()=>ed,default:()=>cu}),cu,lu,uu,du,ed;function td(){return(td=t((()=>{a(),cu={render:l,id:`components-inputs-text-input`,title:`Components/Inputs/Text input: cf-text-input`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},characterCount:{control:`select`,options:[`off`,`always`,`over`],name:`characterCount`,description:"Shows how many characters are left under the box: off, always, or over, which shows it only while the text is too long. It needs `maxlength`.",table:{category:`Settings`,type:{summary:`'off' | 'always' | 'over'`},defaultValue:{summary:`"off"`}}},clearable:{control:`boolean`,name:`clearable`,description:`Shows a button that clears the field while it holds text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`The name of the icon at the start of the box.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},inputmode:{control:`text`,name:`inputmode`,description:`Which on-screen keyboard the field asks for, as an inputmode value.`,table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxlength:{control:`number`,name:`maxlength`,description:"The most characters accepted. `over-limit` says what happens to more.",table:{category:`Settings`,type:{summary:`number`}}},minlength:{control:`number`,name:`minlength`,description:`The fewest characters accepted.`,table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},overLimit:{control:`select`,options:[`warn`,`stop`],name:`overLimit`,description:"What happens to text over `maxlength`: warn keeps it and shows an error, stop cuts it off and says how much was cut.",table:{category:`Settings`,type:{summary:`'warn' | 'stop'`},defaultValue:{summary:`"warn"`}}},pattern:{control:`text`,name:`pattern`,description:`A regular expression the value must match.`,table:{category:`Settings`,type:{summary:`string`}}},placeholder:{control:`text`,name:`placeholder`,description:`Example text shown while the field is empty.`,table:{category:`Settings`,type:{summary:`string`}}},prefixText:{control:`text`,name:`prefixText`,description:`Short text shown before the value, such as a currency sign.`,table:{category:`Settings`,type:{summary:`string`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the value and blocks changes to it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the input: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},spellcheck:{control:`text`,name:`spellcheck`,description:`Whether the browser checks spelling in the field.`,table:{category:`Settings`,type:{summary:`string`}}},suffixText:{control:`text`,name:`suffixText`,description:`Short text shown after the value, such as a unit.`,table:{category:`Settings`,type:{summary:`string`}}},type:{control:`text`,name:`type`,description:`The type of the native input, such as text, email, or tel.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"text"`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},width:{control:`text`,name:`width`,description:`The width of the input, as a number of characters the design system supports.`,table:{category:`Settings`,type:{summary:`string`}}},"cf-text-input event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-text-input event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-text-input event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-text-input event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-text-input event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-text-input event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-text-input event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-text-input event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-text-input method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A single-line field for typed text, with its label, hint, and error message.

\`<cf-text-input>\``}},confection:{title:`Text input`,guidance:'## When to use\n\n- Ask for an answer of one line: a name, an email address, a phone number, a project id, an amount.\n- Ask for a number that is an identifier, such as a ZIP code or a cost center. Use `type="text"` with `inputmode="numeric"`, because `type="number"` changes the value on scroll and drops leading zeros.\n\n## When not to use\n\n- The answer can be more than one line: use [`textarea`](?path=/docs/components-inputs-textarea--docs).\n- The answer is one of a known set of fewer than 7 options: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs). 7 or more: use [`select`](?path=/docs/components-inputs-select--docs) or [`combobox`](?path=/docs/components-inputs-combobox--docs).\n- The answer is a date: use [`date-picker`](?path=/docs/components-inputs-date-picker--docs).\n- The field searches content: use [`search-input`](?path=/docs/components-inputs-search-input--docs).\n- The field is a password: use [`password-input`](?path=/docs/components-inputs-password-input--docs).\n\n## Content rules\n\n1. The label names the answer in sentence case with no colon: "Owner email address".\n2. A unit goes in the label as well as in the prefix or suffix: "Monthly budget, in dollars".\n3. The hint gives an example in the exact format: "For example, storefront-prod."\n4. The error states the problem and the fix: "Enter an email address in the format name@example.com".\n5. Do not use placeholder text for instructions or examples. It disappears when the user types and its contrast is lower than the label\'s.\n6. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.\n7. Keep the label above the box unless space is short. `floatingLabel` puts the label inside the box, where it has one line: use it only with labels of about 25 characters or fewer, because a longer label is cut off.\n8. Use `floatingLabel` on every field of a form that can take it, or on none. A field with a fixed `width` keeps its label above the box.\n9. An icon at the start of the box repeats what the label says and never replaces it: an envelope in "Email address". Give an icon to every field of a form or to none.\n10. Use `clearable` for an answer that people often replace as a whole, such as a project id. Do not use it on every field of a long form: each button is one more stop for the keyboard.\n\n11. For an answer with a real limit set `maxlength`. `character-count` shows how much is left: `always`, or `over` for only when the text is too long. The usual `over-limit="warn"` keeps a long text and shows an error; `stop` cuts it off and says how many characters are gone.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.\n- 1.3.5 Identify input purpose: set `autocomplete` for personal data, such as `email`, `tel`, and `postal-code`.\n- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.\n- 3.3.2 Labels or instructions: every input has a visible label, except where the context names it.\n- 4.1.3 Status messages: near the limit the remaining count is announced after a pause in typing. What was cut off is announced at once.\n- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.\n- A floating label stays visible: it moves to the top of the box when the field has the focus or an answer, and it is the same `label` in both places.\n- 2.4.7 Focus visible: the focus ring meets 3:1.\n- 2.5.8 Target size: the clear button is 32 px square. It is named after the field, "Clear Project id", and puts the focus back in the input.\n- ARIA pattern: native `input`. No ARIA role is added.\n\n## Events\n\nListen on the `<cf-text-input>` itself:\n\n```js\ndocument.querySelector(\'cf-text-input\').addEventListener(\'cf-change\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.\n- [`inline-message`](?path=/docs/components-feedback-inline-message--docs): the error message.\n- [`form`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.\n- [`textarea`](?path=/docs/components-inputs-textarea--docs), [`select`](?path=/docs/components-inputs-select--docs), [`search-input`](?path=/docs/components-inputs-search-input--docs), [`password-input`](?path=/docs/components-inputs-password-input--docs), [`date-picker`](?path=/docs/components-inputs-date-picker--docs): other kinds of answer.',components:{"cf-text-input":{attributes:{autocomplete:`autocomplete`,characterCount:`character-count`,clearable:`clearable`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,iconStart:`icon-start`,inputmode:`inputmode`,label:`label`,maxlength:`maxlength`,minlength:`minlength`,name:`name`,optional:`optional`,overLimit:`over-limit`,pattern:`pattern`,placeholder:`placeholder`,prefixText:`prefix-text`,readonly:`readonly`,required:`required`,size:`size`,spellcheck:`spellcheck`,suffixText:`suffix-text`,type:`type`,value:`value`,width:`width`},defaults:{characterCount:`off`,clearable:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!1,size:`md`,type:`text`,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},lu={name:`Project name with a hint, and a count that shows when it is too long`,args:{characterCount:`over`,clearable:!1,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Use lowercase letters, numbers, and hyphens. For example, storefront-prod.`,label:`Project name`,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!0,size:`md`,type:`text`,value:`storefront-production-europe`,maxlength:24,innerHTML:``},parameters:{confection:{tag:`cf-text-input`}}},uu={name:`Prefix, fixed width, small, with a button that clears it`,args:{characterCount:`off`,clearable:!0,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Monthly budget, in dollars`,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!1,size:`sm`,type:`text`,value:`12,500`,prefixText:`$`,width:`10`,inputmode:`numeric`,innerHTML:``},parameters:{confection:{tag:`cf-text-input`}}},du={name:`Floating label with an icon and an error`,args:{characterCount:`off`,clearable:!1,disabled:!1,error:`Enter an email address in the format name@example.test`,floatingLabel:!0,hideLabel:!1,hint:``,label:`Email address`,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!0,size:`md`,type:`email`,value:`dana.ortiz`,iconStart:`mail`,autocomplete:`email`,innerHTML:``},parameters:{confection:{tag:`cf-text-input`}}},ed=[`Sample1`,`Sample2`,`Sample3`],lu.parameters={...lu.parameters,docs:{...lu.parameters?.docs,source:{originalSource:`{
  "name": "Project name with a hint, and a count that shows when it is too long",
  "args": {
    "characterCount": "over",
    "clearable": false,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Use lowercase letters, numbers, and hyphens. For example, storefront-prod.",
    "label": "Project name",
    "name": "",
    "optional": false,
    "overLimit": "warn",
    "readonly": false,
    "required": true,
    "size": "md",
    "type": "text",
    "value": "storefront-production-europe",
    "maxlength": 24,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-text-input"
    }
  }
}`,...lu.parameters?.docs?.source}}},uu.parameters={...uu.parameters,docs:{...uu.parameters?.docs,source:{originalSource:`{
  "name": "Prefix, fixed width, small, with a button that clears it",
  "args": {
    "characterCount": "off",
    "clearable": true,
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Monthly budget, in dollars",
    "name": "",
    "optional": false,
    "overLimit": "warn",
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
}`,...uu.parameters?.docs?.source}}},du.parameters={...du.parameters,docs:{...du.parameters?.docs,source:{originalSource:`{
  "name": "Floating label with an icon and an error",
  "args": {
    "characterCount": "off",
    "clearable": false,
    "disabled": false,
    "error": "Enter an email address in the format name@example.test",
    "floatingLabel": true,
    "hideLabel": false,
    "hint": "",
    "label": "Email address",
    "name": "",
    "optional": false,
    "overLimit": "warn",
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
}`,...du.parameters?.docs?.source}}}})))()}var nd=e({Sample1:()=>id,Sample2:()=>ad,Sample3:()=>od,__namedExportsOrder:()=>sd,default:()=>rd}),rd,id,ad,od,sd;function cd(){return(cd=t((()=>{a(),rd={render:l,id:`components-inputs-textarea`,title:`Components/Inputs/Textarea: cf-textarea`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},autocomplete:{control:`text`,name:`autocomplete`,description:`What the browser may fill in, as an autocomplete token.`,table:{category:`Settings`,type:{summary:`string`}}},characterCount:{control:`select`,options:[`off`,`always`,`over`],name:`characterCount`,description:"Shows how many characters are left under the box: off, always, or over, which shows it only while the text is too long. It needs `maxlength`.",table:{category:`Settings`,type:{summary:`'off' | 'always' | 'over'`},defaultValue:{summary:`"off"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxlength:{control:`number`,name:`maxlength`,description:"The most characters accepted. `over-limit` says what happens to more.",table:{category:`Settings`,type:{summary:`number`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},overLimit:{control:`select`,options:[`warn`,`stop`],name:`overLimit`,description:"What happens to text over `maxlength`: warn keeps it and shows an error, stop cuts it off and says how much was cut.",table:{category:`Settings`,type:{summary:`'warn' | 'stop'`},defaultValue:{summary:`"warn"`}}},placeholder:{control:`text`,name:`placeholder`,description:`Example text shown while the field is empty.`,table:{category:`Settings`,type:{summary:`string`}}},readonly:{control:`boolean`,name:`readonly`,description:`Shows the value and blocks changes to it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},rows:{control:`number`,name:`rows`,description:`The number of visible text lines.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},spellcheck:{control:`text`,name:`spellcheck`,description:`Whether the browser checks spelling in the field.`,table:{category:`Settings`,type:{summary:`string`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-textarea event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-textarea event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-textarea event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-textarea event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-textarea event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-textarea event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-textarea event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-textarea event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-textarea method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:`A multi-line field for longer text, with its label, hint, error message, and an optional character count.

\`<cf-textarea>\``}},confection:{title:`Textarea`,guidance:`## When to use

- Ask for an answer that is a sentence or longer: a business justification, a description of a problem, a comment.
- Set a limit with \`maxlength\` and show the count with \`character-count="always"\` when a system downstream accepts only so many characters, such as a ticket field or a form field in a records system.

## When not to use

- The answer fits on one line: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).
- The answer is one of a known set of options: use [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs) or [\`select\`](?path=/docs/components-inputs-select--docs).
- The text needs bold, links, or lists: use a rich text editor. This system does not provide one.

## Content rules

1. The label names the answer in sentence case with no colon: "Business justification".
2. The hint says what a good answer contains: "Say what the access is for and who approved it."
3. Tell users not to enter personal data when the answer is stored where many people can read it.
4. The error states the problem and the fix: "Enter at least 20 characters so the approver can decide".
5. Set \`maxlength\` only for a real limit. Do not set it to discourage long answers. The usual \`over-limit="warn"\` lets people paste a long text and shorten it. Use \`over-limit="stop"\` only for a text that nobody shortens by hand: it cuts off the end, and the field says how many characters are gone.
6. Do not use placeholder text for instructions or examples. It disappears when the user types.
7. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a \`label\` for the textarea. The hint and error are joined by \`aria-describedby\`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets \`aria-invalid="true"\`.
- 3.3.2 Labels or instructions: every textarea has a visible label, except where the context names it.
- 4.1.3 Status messages: the remaining count is announced through a polite live region at 20 characters or fewer, after a pause in typing. What was cut off is announced at once.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 1.4.4 Resize text: the box keeps its lines when text is enlarged to 200 percent.
- ARIA pattern: native \`textarea\`. No ARIA role is added.

## Events

Listen on the \`<cf-textarea>\` itself:

\`\`\`js
document.querySelector('cf-textarea').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the label, hint, and error structure.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): the error message.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers and lists every problem at the top.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): a one-line answer.`,components:{"cf-textarea":{attributes:{autocomplete:`autocomplete`,characterCount:`character-count`,disabled:`disabled`,error:`error`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,maxlength:`maxlength`,name:`name`,optional:`optional`,overLimit:`over-limit`,placeholder:`placeholder`,readonly:`readonly`,required:`required`,rows:`rows`,spellcheck:`spellcheck`,value:`value`},defaults:{characterCount:`off`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!1,rows:5,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},id={name:`Business justification`,args:{characterCount:`off`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Say what the access is for and who approved it.`,label:`Business justification`,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!0,rows:5,value:``,innerHTML:``},parameters:{confection:{tag:`cf-textarea`}}},ad={name:`With character count`,args:{characterCount:`always`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Business justification`,name:``,optional:!1,overLimit:`warn`,readonly:!1,required:!1,rows:4,value:`The Records team needs read access to the billing export for the October 2026 reconciliation.`,maxlength:500,innerHTML:``},parameters:{confection:{tag:`cf-textarea`}}},od={name:`Read-only`,args:{characterCount:`off`,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Added by the approver. You cannot change it.`,label:`Approver comment`,name:``,optional:!1,overLimit:`warn`,readonly:!0,required:!1,rows:3,value:`Approved for 90 days. Renew in January 2027.`,innerHTML:``},parameters:{confection:{tag:`cf-textarea`}}},sd=[`Sample1`,`Sample2`,`Sample3`],id.parameters={...id.parameters,docs:{...id.parameters?.docs,source:{originalSource:`{
  "name": "Business justification",
  "args": {
    "characterCount": "off",
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Say what the access is for and who approved it.",
    "label": "Business justification",
    "name": "",
    "optional": false,
    "overLimit": "warn",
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
}`,...id.parameters?.docs?.source}}},ad.parameters={...ad.parameters,docs:{...ad.parameters?.docs,source:{originalSource:`{
  "name": "With character count",
  "args": {
    "characterCount": "always",
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "",
    "label": "Business justification",
    "name": "",
    "optional": false,
    "overLimit": "warn",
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
}`,...ad.parameters?.docs?.source}}},od.parameters={...od.parameters,docs:{...od.parameters?.docs,source:{originalSource:`{
  "name": "Read-only",
  "args": {
    "characterCount": "off",
    "disabled": false,
    "error": "",
    "floatingLabel": false,
    "hideLabel": false,
    "hint": "Added by the approver. You cannot change it.",
    "label": "Approver comment",
    "name": "",
    "optional": false,
    "overLimit": "warn",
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
}`,...od.parameters?.docs?.source}}}})))()}var ld=e({Sample1:()=>dd,Sample2:()=>ef,Sample3:()=>tf,__namedExportsOrder:()=>nf,default:()=>ud}),ud,dd,ef,tf,nf;function rf(){return(rf=t((()=>{a(),ud={render:l,id:`components-inputs-time-picker`,title:`Components/Inputs/Time picker: cf-time-picker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},debounce:{control:`number`,name:`debounce`,description:`How long to wait after typing before searching, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`250`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:!1,name:`filter`,description:`A function that gets the typed text and returns the choices, in place of matching in the list.`,table:{category:`Settings`,type:{summary:`ComboFilter | null`,detail:`(query: string) => ComboResults | Promise<ComboResults>`}}},filterErrorText:{control:`text`,name:`filterErrorText`,description:'The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English.',table:{category:`Settings`,type:{summary:`string`}}},floatingLabel:{control:`boolean`,name:`floatingLabel`,description:`Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loadingText:{control:`text`,name:`loadingText`,description:'The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English.',table:{category:`Settings`,type:{summary:`string`}}},max:{control:`text`,name:`max`,description:`The latest time in the list, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"23:59"`}}},min:{control:`text`,name:`min`,description:`The earliest time in the list, as hh:mm in 24 hours.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"00:00"`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the item is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`ComboEntry[]`,detail:`export type ComboEntry = ComboOption | ComboGroup;`},defaultValue:{summary:`[]`}}},placeholder:{control:`text`,name:`placeholder`,description:`Text shown in the empty field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},step:{control:`number`,name:`step`,description:`The minutes between the times in the list: 15, 30, or 60.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`30`}}},value:{control:`text`,name:`value`,description:`The current value, sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:`The name of the value column in the table of the data.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zone:{control:`text`,name:`zone`,description:`The short label of the time zone, shown in the field, such as "UTC".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},zoneName:{control:`text`,name:`zoneName`,description:`The long name of the time zone, such as "Central European Time".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-time-picker event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-time-picker event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-time-picker event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-time-picker event cf-filter-error":{name:`cf-filter-error`,description:"When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.",control:!1,table:{category:`Events`,type:{summary:`{ text: string; error: Error; }`}}},"cf-time-picker event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-time-picker event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-time-picker event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-time-picker event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-time-picker event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-time-picker method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:'A text field for a time of day, with a list of times every 15, 30, or 60 minutes. The user types a time such as "9:30 a.m." or picks one from the list. The element has no time zone unless it is given one: `zone` is the short label shown in the field, such as "UTC", and `zone-name` is the long name, such as "Central European Time". The hint says that all times are in the zone it is given. The control submits a 24-hour time, such as `09:30`. Follows the Editable Combobox pattern of the WAI-ARIA Authoring Practices, with a list that does not narrow.\n\n`<cf-time-picker>`'}},confection:{title:`Time picker`,guidance:`## When to use

- Ask for a start time or an end time: a maintenance window, an appointment, a meeting.
- Ask for a time that is usually on the hour or the half hour, where choosing from a list is faster than typing.
- Ask for a time in a known range, such as the hours an office is open.

## When not to use

- The answer is a date: use [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs).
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

## Events

Listen on the \`<cf-time-picker>\` itself:

\`\`\`js
document.querySelector('cf-time-picker').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`combobox\`](?path=/docs/components-inputs-combobox--docs): the list and the field this control is built on.
- [\`date-picker\`](?path=/docs/components-inputs-date-picker--docs): the date that goes with a time.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the label, hint, error, and field.
- The examples "Start and end time" and "Date and time": two pickers that are one answer, in a [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs).`,components:{"cf-time-picker":{attributes:{debounce:`debounce`,disabled:`disabled`,error:`error`,filterErrorText:`filter-error-text`,floatingLabel:`floating-label`,hideLabel:`hide-label`,hint:`hint`,label:`label`,loadingText:`loading-text`,max:`max`,min:`min`,name:`name`,noResultsText:`no-results-text`,open:`open`,optional:`optional`,placeholder:`placeholder`,required:`required`,step:`step`,value:`value`,valueLabel:`value-label`,zone:`zone`,zoneName:`zone-name`},defaults:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:``,max:`23:59`,min:`00:00`,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!1,step:30,value:``,valueLabel:``,zone:``,zoneName:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-filter-error`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},dd={name:`Maintenance window start`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Choose a time when few people use the system.`,label:`Maintenance window start time`,max:`23:59`,min:`00:00`,name:``,open:!1,optional:!1,options:[],placeholder:``,required:!0,step:30,value:`22:00`,valueLabel:``,zone:``,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-time-picker`}}},ef={name:`Business hours, open`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:`Offices are open 8 a.m. to 5 p.m.`,label:`Appointment time`,max:`17:00`,min:`08:00`,name:``,open:!0,optional:!1,options:[],placeholder:``,required:!1,step:15,value:`09:15`,valueLabel:``,zone:``,zoneName:``,innerHTML:``},parameters:{confection:{tag:`cf-time-picker`}}},tf={name:`With a time zone`,args:{debounce:250,disabled:!1,error:``,floatingLabel:!1,hideLabel:!1,hint:``,label:`Backup time`,max:`23:59`,min:`00:00`,name:``,open:!0,optional:!1,options:[],placeholder:``,required:!1,step:30,value:`02:30`,valueLabel:``,zone:`CET`,zoneName:`Central European Time`,innerHTML:``},parameters:{confection:{tag:`cf-time-picker`}}},nf=[`Sample1`,`Sample2`,`Sample3`],dd.parameters={...dd.parameters,docs:{...dd.parameters?.docs,source:{originalSource:`{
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
}`,...dd.parameters?.docs?.source}}},ef.parameters={...ef.parameters,docs:{...ef.parameters?.docs,source:{originalSource:`{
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
}`,...ef.parameters?.docs?.source}}},tf.parameters={...tf.parameters,docs:{...tf.parameters?.docs,source:{originalSource:`{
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
}`,...tf.parameters?.docs?.source}}}})))()}var af=e({Sample1:()=>sf,Sample2:()=>cf,Sample3:()=>lf,__namedExportsOrder:()=>uf,default:()=>of}),of,sf,cf,lf,uf;function df(){return(df=t((()=>{a(),of={render:l,id:`components-inputs-transfer-list`,title:`Components/Inputs/Transfer list: cf-transfer-list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},availableLabel:{control:`text`,name:`availableLabel`,description:'The heading of the list to choose from. Without it, the text `available` of the language of the page: "Available" in English.',table:{category:`Settings`,type:{summary:`string`}}},chosenLabel:{control:`text`,name:`chosenLabel`,description:'The heading of the list of chosen items. Without it, the text `chosen` of the language of the page: "Chosen" in English.',table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},error:{control:`text`,name:`error`,description:`States the problem and the fix. Makes the field invalid.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideLabel:{control:`boolean`,name:`hideLabel`,description:`Hides the label visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hint:{control:`text`,name:`hint`,description:`Help text under the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},items:{control:`object`,name:`items`,description:`Every item, each with a value, a label, and optionally a disabled flag that keeps it in its list.`,table:{category:`Settings`,type:{summary:`TransferItem[]`,detail:`export interface TransferItem {
  value: string;
  label: string;
  /** Keeps the item in the list it is in. */
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The text of the label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},optional:{control:`boolean`,name:`optional`,description:`Adds "(optional)" to the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{control:`boolean`,name:`required`,description:`Marks the field as one that must be answered.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},value:{control:`object`,name:`value`,description:`The chosen values. The attribute is a comma-separated list.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-transfer-list event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-transfer-list event cf-change":{name:`cf-change`,description:"When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-transfer-list event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-transfer-list event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-transfer-list event cf-input":{name:`cf-input`,description:"At every step of a change, such as each letter. `detail.value` is the answer so far.",control:!1,table:{category:`Events`,type:{summary:`FieldAnswer`}}},"cf-transfer-list event cf-invalid":{name:`cf-invalid`,description:"When a check finds the answer wrong or missing. `detail.message` says what is wrong.",control:!1,table:{category:`Events`,type:{summary:`FieldProblem`}}},"cf-transfer-list event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-transfer-list event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-transfer-list method getProblem":{name:`getProblem`,description:`What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus.`,control:!1,table:{category:`Methods`,type:{summary:`getProblem() => Promise<string>`}}}},parameters:{docs:{description:{component:"Two lists: what the user can choose from, and what is chosen. The user checks items in one list and moves them to the other with a button. Nothing has to be dragged. The control submits every chosen value under its one `name`.\n\n`<cf-transfer-list>`"}},confection:{title:`Transfer list`,guidance:`## When to use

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

## Events

Listen on the \`<cf-transfer-list>\` itself:

\`\`\`js
document.querySelector('cf-transfer-list').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`checkbox-group\`](?path=/docs/components-inputs-checkbox-group--docs): a short list where any number can be chosen.
- [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs): many options, found as the user types.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): rows that the user selects and acts on.`,components:{"cf-transfer-list":{attributes:{availableLabel:`available-label`,chosenLabel:`chosen-label`,disabled:`disabled`,error:`error`,hideLabel:`hide-label`,hint:`hint`,label:`label`,name:`name`,optional:`optional`,required:`required`,value:`value`},defaults:{disabled:!1,error:``,hideLabel:!1,hint:``,items:[],label:``,name:``,optional:!1,required:!1,value:[]}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-input`,`cf-invalid`,`cf-key-down`,`cf-key-up`]}}},sf={name:`Columns of a table, with one that stays`,args:{disabled:!1,error:``,hideLabel:!1,hint:`Columns show in the order you add them.`,items:[{value:`name`,label:`Name`,disabled:!0},{value:`email`,label:`Email address`,disabled:!1},{value:`phone`,label:`Phone number`,disabled:!1},{value:`city`,label:`City`,disabled:!1},{value:`joined`,label:`Date joined`,disabled:!1},{value:`visit`,label:`Last visit`,disabled:!1},{value:`plan`,label:`Plan`,disabled:!1},{value:`notes`,label:`Notes from the last conversation with the customer`,disabled:!1}],label:`Columns to show`,name:``,optional:!1,required:!1,value:[`name`,`email`],chosenLabel:`Shown`,innerHTML:``},parameters:{confection:{tag:`cf-transfer-list`}}},cf={name:`Nothing chosen, with an error`,args:{disabled:!1,error:`Add at least one person`,hideLabel:!1,hint:``,items:[{value:`a`,label:`Ana Silva`},{value:`b`,label:`Ben Okoro`},{value:`c`,label:`Chen Wei`}],label:`People in the group`,name:``,optional:!1,required:!0,value:[],innerHTML:``},parameters:{confection:{tag:`cf-transfer-list`}}},lf={name:`Disabled`,args:{disabled:!0,error:``,hideLabel:!1,hint:``,items:[{value:`n`,label:`North`},{value:`s`,label:`South`}],label:`Regions`,name:``,optional:!1,required:!1,value:[`n`],innerHTML:``},parameters:{confection:{tag:`cf-transfer-list`}}},uf=[`Sample1`,`Sample2`,`Sample3`],sf.parameters={...sf.parameters,docs:{...sf.parameters?.docs,source:{originalSource:`{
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
}`,...sf.parameters?.docs?.source}}},cf.parameters={...cf.parameters,docs:{...cf.parameters?.docs,source:{originalSource:`{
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
}`,...cf.parameters?.docs?.source}}},lf.parameters={...lf.parameters,docs:{...lf.parameters?.docs,source:{originalSource:`{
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
}`,...lf.parameters?.docs?.source}}}})))()}export{ee as calendar_stories_exports,te as checkbox_group_stories_exports,ne as checkbox_stories_exports,et as clock_face_stories_exports,it as color_picker_stories_exports,ct as combobox_stories_exports,en as date_picker_stories_exports,an as date_range_picker_stories_exports,ln as fieldset_stories_exports,tr as file_upload_stories_exports,ar as filter_bar_stories_exports,lr as form_field_stories_exports,ti as form_stories_exports,ae as init_calendar_stories,ce as init_checkbox_group_stories,de as init_checkbox_stories,rt as init_clock_face_stories,st as init_color_picker_stories,dt as init_combobox_stories,rn as init_date_picker_stories,cn as init_date_range_picker_stories,er as init_fieldset_stories,ir as init_file_upload_stories,cr as init_filter_bar_stories,ei as init_form_field_stories,ii as init_form_stories,ci as init_inline_edit_stories,ea as init_multiselect_stories,aa as init_number_input_stories,la as init_one_time_code_input_stories,io as init_password_input_stories,es as init_password_strength_stories,ss as init_radio_group_stories,nc as init_rating_input_stories,lc as init_search_input_stories,il as init_select_stories,dl as init_slider_stories,ou as init_switch_stories,td as init_text_input_stories,cd as init_textarea_stories,rf as init_time_picker_stories,df as init_transfer_list_stories,ai as inline_edit_stories_exports,li as multiselect_stories_exports,ta as number_input_stories_exports,oa as one_time_code_input_stories_exports,ua as password_input_stories_exports,ao as password_strength_stories_exports,ts as radio_group_stories_exports,cs as rating_input_stories_exports,rc as search_input_stories_exports,uc as select_stories_exports,al as slider_stories_exports,eu as switch_stories_exports,su as text_input_stories_exports,nd as textarea_stories_exports,ld as time_picker_stories_exports,af as transfer_list_stories_exports};