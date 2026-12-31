import{__esmMin as t,__exportAll as e}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as a,showSample as l}from"./library.js";var ee=e({Sample1:()=>n,Sample2:()=>r,Sample3:()=>i,__namedExportsOrder:()=>ie,default:()=>re}),re,n,r,i,ie;function ae(){return(ae=t((()=>{a(),re={render:l,id:`components-data-display-accordion`,title:`Components/Data display/Accordion: cf-accordion cf-accordion-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},headingLevel:{control:`number`,name:`headingLevel`,description:`The heading level of the items, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},showAll:{control:`boolean`,name:`showAll`,description:`Shows a button that opens or closes every item.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},single:{control:`boolean`,name:`single`,description:`Keeps one item open at a time.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-accordion slot ":{name:`default`,description:"The `cf-accordion-item` children.",control:!1,table:{category:`Slots`}},"cf-accordion event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-accordion event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-accordion event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-accordion event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-accordion event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-accordion-item heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-accordion-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-accordion-item open":{control:!1,name:`open`,description:`Whether the item is open.`,table:{category:`Settings of cf-accordion-item`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-accordion-item slot ":{name:`default`,description:`The section content.`,control:!1,table:{category:`Slots of cf-accordion-item`}},"cf-accordion-item event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`void`}}},"cf-accordion-item event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`HeldKeys`}}},"cf-accordion-item event cf-close":{name:`cf-close`,description:`When the section closes.`,control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`void`}}},"cf-accordion-item event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`void`}}},"cf-accordion-item event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`KeyDetail`}}},"cf-accordion-item event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`KeyDetail`}}},"cf-accordion-item event cf-open":{name:`cf-open`,description:`When the section opens.`,control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`void`}}},"cf-accordion-item method setOpen":{name:`setOpen`,description:"Opens or closes the section. Pass `emit` to send `cf-open` or `cf-close`.",control:!1,table:{category:`Methods of cf-accordion-item`,type:{summary:`setOpen(open: boolean, emit?: boolean) => Promise<void>`}}}},parameters:{docs:{description:{component:"An accordion is a stack of `cf-accordion-item` sections that each open to show content.\n\n`<cf-accordion>` `<cf-accordion-item>`"}},confection:{title:`Accordion`,guidance:`## When to use

- Answer frequently asked questions where most readers need only one or two answers.
- Group long reference content, such as the parts of a policy, so readers scroll less.
- Hold secondary content that supports a task but is not needed to finish it.

## When not to use

- Every reader needs the content: show it on the page.
- A single section hides one extra detail: use [\`details\`](?path=/docs/components-data-display-details--docs).
- The content is a set of steps: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs) or an [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs).
- The sections are peers that people switch between: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- A form step hides required fields: show the fields. Hidden required fields cause errors that people cannot see.

## Content rules

1. The title names the section or asks the reader's question: "How long does a request take?". Use sentence case.
2. Keep titles to one line where possible, and do not number them.
3. Start each answer with the answer. Do not repeat the question.
4. Keep a section to a few short paragraphs, a list, or a table. Link to a page for more.
5. Do not put the only copy of required information in an accordion.

## Accessibility

- 1.3.1 Info and relationships: each trigger sits in a heading, so the sections appear in the heading outline.
- 2.1.1 Keyboard: Enter and Space open and close every section.
- 2.4.6 Headings and labels: the title describes the content of the section.
- 2.4.7 Focus visible: the ring meets 3:1 in both modes and sits inside the trigger.
- 2.5.8 Target size (minimum): the trigger is 48 px tall and as wide as the list.
- 1.4.1 Use of color: the open state shows a turned chevron and \`aria-expanded\`, not color.
- 4.1.2 Name, role, value: \`aria-expanded\` on the trigger gives the state. The \`region\` is named by its trigger.
- ARIA pattern: Accordion (WAI-ARIA Authoring Practices). Up, Down, Home, and End keys between triggers are optional in that pattern and are not included.

## Events

Listen on the \`<cf-accordion>\` itself:

\`\`\`js
document.querySelector('cf-accordion').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

Listen on the \`<cf-accordion-item>\` itself:

\`\`\`js
document.querySelector('cf-accordion-item').addEventListener('cf-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`details\`](?path=/docs/components-data-display-details--docs): one section that opens.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): peer sections that replace each other.
- [\`heading\`](?path=/docs/components-content-heading--docs): the level of the headings above and inside the accordion.
- [\`paragraph\`](?path=/docs/components-content-paragraph--docs), [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs), [\`table\`](?path=/docs/components-data-display-table--docs): content inside a section.`,components:{"cf-accordion":{attributes:{headingLevel:`heading-level`,showAll:`show-all`,single:`single`},defaults:{headingLevel:3,showAll:!1,single:!1}},"cf-accordion-item":{attributes:{heading:`heading`,open:`open`},defaults:{heading:``,open:!1}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`]}}},n={name:`Questions with the first open`,args:{headingLevel:3,showAll:!1,single:!1,innerHTML:`<cf-accordion-item heading="Who can request a project?" open>
  <p>
    Any employee of a tenant can start a request. The request needs an approver
    from the tenant, usually the chief technology officer or a delegate.
  </p>
</cf-accordion-item>
<cf-accordion-item heading="What does a project include?">
  <p>
    Each project comes with a billing link, a service account for automation,
    the default network, and read-only access for your team.
  </p>
</cf-accordion-item>
<cf-accordion-item heading="How long does a request take?">
  <p>Most requests finish in 3 business days after the approver signs off.</p>
</cf-accordion-item>
<cf-accordion-item heading="Who pays for the project?">
  <p>
    The tenant pays through its existing cost center. Enter the cost center on
    the request form.
  </p>
</cf-accordion-item>`},parameters:{confection:{tag:`cf-accordion`}}},r={name:`One section open at a time, with a button for all`,args:{headingLevel:2,showAll:!0,single:!0,innerHTML:`<cf-accordion-item heading="Who can request a project?" open>
  <p>
    Any employee of a tenant can start a request. The request needs an approver
    from the tenant, usually the chief technology officer or a delegate.
  </p>
</cf-accordion-item>
<cf-accordion-item heading="What does a project include?">
  <p>
    Each project comes with a billing link, a service account for automation,
    the default network, and read-only access for your team.
  </p>
</cf-accordion-item>
<cf-accordion-item heading="How long does a request take?">
  <p>Most requests finish in 3 business days after the approver signs off.</p>
</cf-accordion-item>
<cf-accordion-item heading="Who pays for the project?">
  <p>
    The tenant pays through its existing cost center. Enter the cost center on
    the request form.
  </p>
</cf-accordion-item>`},parameters:{confection:{tag:`cf-accordion`}}},i={name:`Short list of settings, all open`,args:{headingLevel:4,showAll:!0,single:!1,innerHTML:`<cf-accordion-item heading="Region" open>
  <p>The project runs in the region you choose when you request it.</p>
</cf-accordion-item>
<cf-accordion-item heading="Network" open>
  <p>The default network has one subnet for each region.</p>
</cf-accordion-item>`},parameters:{confection:{tag:`cf-accordion`}}},ie=[`Sample1`,`Sample2`,`Sample3`],n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  "name": "Questions with the first open",
  "args": {
    "headingLevel": 3,
    "showAll": false,
    "single": false,
    "innerHTML": "<cf-accordion-item heading=\\"Who can request a project?\\" open>\\n  <p>\\n    Any employee of a tenant can start a request. The request needs an approver\\n    from the tenant, usually the chief technology officer or a delegate.\\n  </p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"What does a project include?\\">\\n  <p>\\n    Each project comes with a billing link, a service account for automation,\\n    the default network, and read-only access for your team.\\n  </p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"How long does a request take?\\">\\n  <p>Most requests finish in 3 business days after the approver signs off.</p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"Who pays for the project?\\">\\n  <p>\\n    The tenant pays through its existing cost center. Enter the cost center on\\n    the request form.\\n  </p>\\n</cf-accordion-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-accordion"
    }
  }
}`,...n.parameters?.docs?.source}}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  "name": "One section open at a time, with a button for all",
  "args": {
    "headingLevel": 2,
    "showAll": true,
    "single": true,
    "innerHTML": "<cf-accordion-item heading=\\"Who can request a project?\\" open>\\n  <p>\\n    Any employee of a tenant can start a request. The request needs an approver\\n    from the tenant, usually the chief technology officer or a delegate.\\n  </p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"What does a project include?\\">\\n  <p>\\n    Each project comes with a billing link, a service account for automation,\\n    the default network, and read-only access for your team.\\n  </p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"How long does a request take?\\">\\n  <p>Most requests finish in 3 business days after the approver signs off.</p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"Who pays for the project?\\">\\n  <p>\\n    The tenant pays through its existing cost center. Enter the cost center on\\n    the request form.\\n  </p>\\n</cf-accordion-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-accordion"
    }
  }
}`,...r.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Short list of settings, all open",
  "args": {
    "headingLevel": 4,
    "showAll": true,
    "single": false,
    "innerHTML": "<cf-accordion-item heading=\\"Region\\" open>\\n  <p>The project runs in the region you choose when you request it.</p>\\n</cf-accordion-item>\\n<cf-accordion-item heading=\\"Network\\" open>\\n  <p>The default network has one subnet for each region.</p>\\n</cf-accordion-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-accordion"
    }
  }
}`,...i.parameters?.docs?.source}}}})))()}var te=e({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>se,default:()=>oe}),oe,o,s,c,se;function ce(){return(ce=t((()=>{a(),oe={render:l,id:`components-data-display-card-collection`,title:`Components/Data display/Card collection: cf-card-collection`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cards:{control:`object`,name:`cards`,description:`The cards to show, as a list.`,table:{category:`Settings`,type:{summary:`CollectionCard[]`,detail:`export interface CollectionCard {
  readonly id?: string;
  readonly title: string;
  readonly description?: string;
  readonly href?: string;
  readonly eyebrow?: string;
  readonly meta?: string;
  readonly status?: CardStatus;
  /** Any other field of a card can be the sort key of a sort option. */
  readonly [key: string]: FieldValue | CardStatus;
}`},defaultValue:{summary:`[]`}}},emptyMessage:{control:`text`,name:`emptyMessage`,description:'The text shown when there are no cards. Without it, the text `nothingToShow` of the language of the page: "Nothing to show." in English.',table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The accessible name of the list of cards.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noun:{control:`text`,name:`noun`,description:'The word for the cards, used in the count. Without it, the text `items` of the language of the page: "items" in English.',table:{category:`Settings`,type:{summary:`string`}}},nounSingular:{control:`text`,name:`nounSingular`,description:`The word for one card, used when the count is 1.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},serverSide:{control:`boolean`,name:`serverSide`,description:`Leaves sorting and filtering to the server and only announces what the reader asked for.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sort:{control:`text`,name:`sort`,description:`The value of the chosen sort option.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sortOptions:{control:`object`,name:`sortOptions`,description:`The choices of the sort field, each with a value, a label, a key, and a direction.`,table:{category:`Settings`,type:{summary:`SortOption[]`,detail:`export interface SortOption {
  readonly value: string;
  readonly label: string;
  readonly key: string;
  readonly direction?: SortOrder;
}`},defaultValue:{summary:`[]`}}},"cf-card-collection event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-card-collection event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-card-collection event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-card-collection event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-card-collection event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-card-collection event cf-sort":{name:`cf-sort`,description:"The user chose a sort option. `detail` is `{ value, key, direction }`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; key: string | undefined; direction: SortOrder | undefined; }`}}}},parameters:{docs:{description:{component:"A responsive grid of summary or link cards with a count and an optional sort. `cards` is an array of `{ id, title, description, href, eyebrow, meta, status }`, where `status` is `{ label, tone }`. `sortOptions` is an array of `{ value, label, key, direction }`.\n\n`<cf-card-collection>`"}},confection:{title:`Card collection`,guidance:`## When to use

- A page lists 4 to 24 items that each need a title, a short description, and a link, such as account services, service projects, or guides.
- People browse by reading titles and descriptions, and compare few fields.

## When not to use

- People compare many fields across items, or sort and filter by several columns: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- 1 to 3 cards: place [\`card\`](?path=/docs/components-cards-card--docs) elements in a [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- The items are steps in a process: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs), or a [\`table\`](?path=/docs/components-data-display-table--docs) of the tasks with a status on each row.
- The list is longer than 24 items and needs paging: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs) with [\`pagination\`](?path=/docs/components-navigation-pagination--docs).

## Content rules

1. The count is a number and a plural noun: "6 projects". With 1 item the noun is singular.
2. A card title is the name of the item. A description is 1 or 2 sentences, at most 25 words.
3. Sort option labels name the key and the order: "Name, A to Z", "Monthly cost, high to low".
4. The empty message says why and what to do: "No projects to show. Request a project to start."
5. Use sentence case and no final period on titles and labels.

## Accessibility

- 1.3.1 Info and relationships: a list of cards. The sort select has a label.
- 1.4.1 Use of color: a status has text and a shape. The hover state changes the border and the underline.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the card surface in both modes.
- 2.4.4 Link purpose (in context): the link text is the card title.
- 2.4.7 Focus visible: the focus ring sits around the whole card and meets 3:1.
- 2.5.8 Target size (minimum): the whole card is the target.
- 4.1.3 Status messages: the count is a live region, so a sort or a new list is announced.
- ARIA pattern: None.

## Events

Listen on the \`<cf-card-collection>\` itself:

\`\`\`js
document.querySelector('cf-card-collection').addEventListener('cf-sort', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the card in each cell.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): the layout primitive that the collection follows.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): for comparing many fields.
- [\`select\`](?path=/docs/components-inputs-select--docs): the sort control.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the filters that go above the collection.`,components:{"cf-card-collection":{attributes:{emptyMessage:`empty-message`,label:`label`,noun:`noun`,nounSingular:`noun-singular`,serverSide:`server-side`,sort:`sort`},defaults:{cards:[],label:``,nounSingular:``,serverSide:!1,sort:``,sortOptions:[]}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-sort`]}}},o={name:`Cards sorted by name`,args:{cards:[{id:`c1`,title:`Billing export`,description:`Daily export of usage records to storage.`,href:`#billing-export`,eyebrow:`Data`,meta:`Updated 2 days ago`,status:{label:`Active`,tone:`success`},updated:20261208},{id:`c2`,title:`Network peering`,description:`Private link between two projects.`,href:`#network-peering`,eyebrow:`Network`,meta:`Updated 9 days ago`,status:{label:`Pending`,tone:`warning`},updated:20261201},{id:`c3`,title:`Service account keys`,description:`Keys that rotate every 90 days.`,href:`#service-account-keys`,eyebrow:`Security`,meta:`Updated 1 month ago`,status:{label:`Expired`,tone:`error`},updated:20261105},{id:`c4`,title:`Audit log sink`,description:`Sends audit events to the records team.`,href:`#audit-log-sink`,eyebrow:`Security`,meta:`Updated 3 days ago`,status:{label:`Active`,tone:`success`},updated:20261207},{id:`c5`,title:`Budget alerts`,description:`Email when spend passes 80 percent.`,href:`#budget-alerts`,eyebrow:`Billing`,meta:`Updated 5 days ago`,status:{label:`Draft`,tone:`neutral`},updated:20261205}],label:`Project resources`,nounSingular:`resource`,serverSide:!1,sort:`title`,sortOptions:[{value:`title`,label:`Name`,key:`title`,direction:`ascending`},{value:`updated`,label:`Last updated`,key:`updated`,direction:`descending`}],noun:`resources`,innerHTML:``},parameters:{confection:{tag:`cf-card-collection`}}},s={name:`Newest first, server side sorting`,args:{cards:[{id:`c1`,title:`Billing export`,description:`Daily export of usage records to storage.`,href:`#billing-export`,eyebrow:`Data`,meta:`Updated 2 days ago`,status:{label:`Active`,tone:`success`},updated:20261208},{id:`c2`,title:`Network peering`,description:`Private link between two projects.`,href:`#network-peering`,eyebrow:`Network`,meta:`Updated 9 days ago`,status:{label:`Pending`,tone:`warning`},updated:20261201},{id:`c3`,title:`Service account keys`,description:`Keys that rotate every 90 days.`,href:`#service-account-keys`,eyebrow:`Security`,meta:`Updated 1 month ago`,status:{label:`Expired`,tone:`error`},updated:20261105},{id:`c4`,title:`Audit log sink`,description:`Sends audit events to the records team.`,href:`#audit-log-sink`,eyebrow:`Security`,meta:`Updated 3 days ago`,status:{label:`Active`,tone:`success`},updated:20261207},{id:`c5`,title:`Budget alerts`,description:`Email when spend passes 80 percent.`,href:`#budget-alerts`,eyebrow:`Billing`,meta:`Updated 5 days ago`,status:{label:`Draft`,tone:`neutral`},updated:20261205}],label:`Recent resources`,nounSingular:`resource`,serverSide:!0,sort:`updated`,sortOptions:[{value:`title`,label:`Name`,key:`title`,direction:`ascending`},{value:`updated`,label:`Last updated`,key:`updated`,direction:`descending`}],noun:`resources`,innerHTML:``},parameters:{confection:{tag:`cf-card-collection`}}},c={name:`No cards`,args:{cards:[],label:`Project resources`,nounSingular:`resource`,serverSide:!1,sort:`title`,sortOptions:[{value:`title`,label:`Name`,key:`title`,direction:`ascending`},{value:`updated`,label:`Last updated`,key:`updated`,direction:`descending`}],noun:`resources`,emptyMessage:`This project has no resources yet.`,innerHTML:``},parameters:{confection:{tag:`cf-card-collection`}}},se=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Cards sorted by name",
  "args": {
    "cards": [
      {
        "id": "c1",
        "title": "Billing export",
        "description": "Daily export of usage records to storage.",
        "href": "#billing-export",
        "eyebrow": "Data",
        "meta": "Updated 2 days ago",
        "status": {
          "label": "Active",
          "tone": "success"
        },
        "updated": 20261208
      },
      {
        "id": "c2",
        "title": "Network peering",
        "description": "Private link between two projects.",
        "href": "#network-peering",
        "eyebrow": "Network",
        "meta": "Updated 9 days ago",
        "status": {
          "label": "Pending",
          "tone": "warning"
        },
        "updated": 20261201
      },
      {
        "id": "c3",
        "title": "Service account keys",
        "description": "Keys that rotate every 90 days.",
        "href": "#service-account-keys",
        "eyebrow": "Security",
        "meta": "Updated 1 month ago",
        "status": {
          "label": "Expired",
          "tone": "error"
        },
        "updated": 20261105
      },
      {
        "id": "c4",
        "title": "Audit log sink",
        "description": "Sends audit events to the records team.",
        "href": "#audit-log-sink",
        "eyebrow": "Security",
        "meta": "Updated 3 days ago",
        "status": {
          "label": "Active",
          "tone": "success"
        },
        "updated": 20261207
      },
      {
        "id": "c5",
        "title": "Budget alerts",
        "description": "Email when spend passes 80 percent.",
        "href": "#budget-alerts",
        "eyebrow": "Billing",
        "meta": "Updated 5 days ago",
        "status": {
          "label": "Draft",
          "tone": "neutral"
        },
        "updated": 20261205
      }
    ],
    "label": "Project resources",
    "nounSingular": "resource",
    "serverSide": false,
    "sort": "title",
    "sortOptions": [
      {
        "value": "title",
        "label": "Name",
        "key": "title",
        "direction": "ascending"
      },
      {
        "value": "updated",
        "label": "Last updated",
        "key": "updated",
        "direction": "descending"
      }
    ],
    "noun": "resources",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-card-collection"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Newest first, server side sorting",
  "args": {
    "cards": [
      {
        "id": "c1",
        "title": "Billing export",
        "description": "Daily export of usage records to storage.",
        "href": "#billing-export",
        "eyebrow": "Data",
        "meta": "Updated 2 days ago",
        "status": {
          "label": "Active",
          "tone": "success"
        },
        "updated": 20261208
      },
      {
        "id": "c2",
        "title": "Network peering",
        "description": "Private link between two projects.",
        "href": "#network-peering",
        "eyebrow": "Network",
        "meta": "Updated 9 days ago",
        "status": {
          "label": "Pending",
          "tone": "warning"
        },
        "updated": 20261201
      },
      {
        "id": "c3",
        "title": "Service account keys",
        "description": "Keys that rotate every 90 days.",
        "href": "#service-account-keys",
        "eyebrow": "Security",
        "meta": "Updated 1 month ago",
        "status": {
          "label": "Expired",
          "tone": "error"
        },
        "updated": 20261105
      },
      {
        "id": "c4",
        "title": "Audit log sink",
        "description": "Sends audit events to the records team.",
        "href": "#audit-log-sink",
        "eyebrow": "Security",
        "meta": "Updated 3 days ago",
        "status": {
          "label": "Active",
          "tone": "success"
        },
        "updated": 20261207
      },
      {
        "id": "c5",
        "title": "Budget alerts",
        "description": "Email when spend passes 80 percent.",
        "href": "#budget-alerts",
        "eyebrow": "Billing",
        "meta": "Updated 5 days ago",
        "status": {
          "label": "Draft",
          "tone": "neutral"
        },
        "updated": 20261205
      }
    ],
    "label": "Recent resources",
    "nounSingular": "resource",
    "serverSide": true,
    "sort": "updated",
    "sortOptions": [
      {
        "value": "title",
        "label": "Name",
        "key": "title",
        "direction": "ascending"
      },
      {
        "value": "updated",
        "label": "Last updated",
        "key": "updated",
        "direction": "descending"
      }
    ],
    "noun": "resources",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-card-collection"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "No cards",
  "args": {
    "cards": [],
    "label": "Project resources",
    "nounSingular": "resource",
    "serverSide": false,
    "sort": "title",
    "sortOptions": [
      {
        "value": "title",
        "label": "Name",
        "key": "title",
        "direction": "ascending"
      },
      {
        "value": "updated",
        "label": "Last updated",
        "key": "updated",
        "direction": "descending"
      }
    ],
    "noun": "resources",
    "emptyMessage": "This project has no resources yet.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-card-collection"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var ne=e({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=t((()=>{a(),le={render:l,id:`components-data-display-chat-message`,title:`Components/Data display/Chat message: cf-chat-message`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},author:{control:`text`,name:`author`,description:'Who wrote the message. For the user\'s own, the text `you` of the language of the page is read when there is no name: "You" in English.',table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},continued:{control:`boolean`,name:`continued`,description:`The message follows one of the same person, so it shows no name and no picture. The chat sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},datetime:{control:`text`,name:`datetime`,description:`The same moment for a machine to read, such as "2026-10-30T09:42".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},own:{control:`boolean`,name:`own`,description:`The user wrote the message.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},state:{control:`select`,options:[`sent`,`sending`,`failed`,`writing`],name:`state`,description:`What happens with the message: sent, sending, failed, or writing for one that its author is still writing.`,table:{category:`Settings`,type:{summary:`'sent' | 'sending' | 'failed' | 'writing'`},defaultValue:{summary:`"sent"`}}},time:{control:`text`,name:`time`,description:`When it was written, as the text to show, such as "9:42 AM".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-chat-message slot ":{name:`default`,description:`The message: text, a picture, a list, or code.`,control:!1,table:{category:`Slots`}},"cf-chat-message slot avatar":{name:`avatar`,description:"The picture of the person: a [`cf-avatar`](?path=/docs/components-media-avatar--docs) with `decorative`, because the name is beside it.",control:!1,table:{category:`Slots`}},"cf-chat-message event cf-retry":{name:`cf-retry`,description:"The user asks to send the message again, after `state` was failed.",control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{docs:{description:{component:"One message of a [`cf-chat`](?path=/docs/components-data-display-chat--docs), with who wrote it, when, and whether it was sent. The user's own messages are at the end of the line, and those of others at the start.\n\n`<cf-chat-message>`"}},confection:{title:`Chat message`,guidance:`## When to use

- One message in a [\`chat\`](?path=/docs/components-data-display-chat--docs): put one for each message between the tags of the chat, oldest first.

## When not to use

- A quote from somebody in a text: use [\`block-quote\`](?path=/docs/components-content-block-quote--docs).
- An event that has a time but no author: use [\`timeline\`](?path=/docs/components-data-display-timeline--docs).
- Outside of a [\`chat\`](?path=/docs/components-data-display-chat--docs). A new message is then not read by a screen reader.

## Content rules

1. Set \`author\` to the name that the reader knows, and to the same name in each message of that person.
2. Set \`own\` on the messages of the user who is reading.
3. Set \`state\` to sending until the server has the message, and then to sent. Set it to failed when it did not arrive.
4. For a message that is still being written, set \`state\` to writing. Add its text as it arrives, and set sent at the end.
5. Leave \`continued\` alone. The chat sets it.

## Accessibility

- 1.1.1 Non-text content: the picture of the person is decorative, because the name is beside it.
- 1.3.1 Info and relationships: the message is an \`article\` named by its author and time, also where they are not shown.
- 1.4.1 Use of color: a message that was not sent says so in words and with an icon.
- 1.4.10 Reflow: long words wrap, and pictures get smaller.
- 2.2.2 Pause, stop, hide: the dots do not move for a user who asks for less motion.
- 4.1.2 Name, role, value: a message that is being written is marked as busy.
- ARIA pattern: none.

## Events

Listen on the \`<cf-chat-message>\` itself:

\`\`\`js
document.querySelector('cf-chat-message').addEventListener('cf-retry', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`chat\`](?path=/docs/components-data-display-chat--docs): holds the messages, and stays at the newest one.
- [\`avatar\`](?path=/docs/components-media-avatar--docs): the picture of the person.
- [\`code-block\`](?path=/docs/components-content-code-block--docs): code in a message.`,components:{"cf-chat-message":{attributes:{author:`author`,continued:`continued`,datetime:`datetime`,own:`own`,state:`state`,time:`time`},defaults:{author:``,continued:!1,datetime:``,own:!1,state:`sent`,time:``}}},events:[`cf-retry`]}}},u={name:`From another person`,args:{author:`Mara Lind`,continued:!1,datetime:`2026-10-30T09:41`,own:!1,state:`sent`,time:`9:41 AM`,innerHTML:`<cf-avatar
  slot="avatar"
  name="Mara Lind"
  color="charcoal-20"
  size="sm"
  decorative
></cf-avatar>
<p>Hello, my order came today, but one of the lamps is broken.</p>`},parameters:{confection:{tag:`cf-chat-message`}}},d={name:`From the user, and not sent`,args:{author:``,continued:!1,datetime:`2026-10-30T09:43`,own:!0,state:`failed`,time:`9:43 AM`,innerHTML:`<p>I'm sorry about that. A new lamp goes out today.</p>`},parameters:{confection:{tag:`cf-chat-message`}}},f={name:`Still being written`,args:{author:`Assistant`,continued:!1,datetime:``,own:!1,state:`writing`,time:``,innerHTML:`<cf-avatar slot="avatar" name="Assistant" neutral size="sm" decorative></cf-avatar>`},parameters:{confection:{tag:`cf-chat-message`}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "From another person",
  "args": {
    "author": "Mara Lind",
    "continued": false,
    "datetime": "2026-10-30T09:41",
    "own": false,
    "state": "sent",
    "time": "9:41 AM",
    "innerHTML": "<cf-avatar\\n  slot=\\"avatar\\"\\n  name=\\"Mara Lind\\"\\n  color=\\"charcoal-20\\"\\n  size=\\"sm\\"\\n  decorative\\n></cf-avatar>\\n<p>Hello, my order came today, but one of the lamps is broken.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chat-message"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "From the user, and not sent",
  "args": {
    "author": "",
    "continued": false,
    "datetime": "2026-10-30T09:43",
    "own": true,
    "state": "failed",
    "time": "9:43 AM",
    "innerHTML": "<p>I'm sorry about that. A new lamp goes out today.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chat-message"
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Still being written",
  "args": {
    "author": "Assistant",
    "continued": false,
    "datetime": "",
    "own": false,
    "state": "writing",
    "time": "",
    "innerHTML": "<cf-avatar slot=\\"avatar\\" name=\\"Assistant\\" neutral size=\\"sm\\" decorative></cf-avatar>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chat-message"
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var et=e({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=t((()=>{a(),tt={render:l,id:`components-data-display-chat`,title:`Components/Data display/Chat: cf-chat`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'Who or what the conversation is with, for screen readers, such as "Conversation with Mara Lind". Without it, the text `conversation` of the language of the page: "Conversation" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-chat slot ":{name:`default`,description:"The messages: [`cf-chat-message`](?path=/docs/components-data-display-chat-message--docs) elements. Another element between them, such as a divider with a date, starts a new group.",control:!1,table:{category:`Slots`}},"cf-chat event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-chat event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-chat event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-chat event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-chat event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:"The messages of a conversation, oldest first: [`cf-chat-message`](?path=/docs/components-data-display-chat-message--docs) elements between the tags. It stays at the newest message as messages arrive and grow, until the user scrolls up. Then a button says that there are new ones. A screen reader reads each new message once. Messages of one person that follow each other show the name and the picture once. It scrolls when it has a height. The field for a new message is not part of it.\n\n`<cf-chat>`"}},confection:{title:`Chat`,guidance:`## When to use

- A conversation in which people write to each other in turn: with a customer, in a team, or with an assistant.
- An answer that arrives bit by bit: the chat stays at its end as it grows.

## When not to use

- Notes on a record that nobody answers: use [\`timeline\`](?path=/docs/components-data-display-timeline--docs).
- A list of conversations to choose from: use [\`list-and-detail\`](?path=/docs/components-layout-primitives-list-and-detail--docs), with the chat in the detail.
- News that comes from the application and not from a person: use [\`toast\`](?path=/docs/components-feedback-toast--docs) or [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. Put the oldest message first.
2. Give each person the same \`author\` in all of their messages. The name and the picture show once for messages that follow each other.
3. Say when an answer was written by software, in the name: "Assistant".
4. Show the time as the reader knows it: "9:42 AM". Between two days, put a [\`divider\`](?path=/docs/components-content-divider--docs) with the date.
5. Give the chat a height, so that it scrolls and the field for a new message below it stays in sight.
6. Keep the text of a message that was not sent, and send it again on \`cf-retry\`.

## Accessibility

- 1.3.1 Info and relationships: each message is an \`article\` named by its author and time, also where the name is not shown.
- 1.4.1 Use of color: the user's own messages are on the other side, and one that failed says so in words.
- 1.4.10 Reflow: long words wrap, and pictures get smaller. Code scrolls inside its message.
- 2.1.1 Keyboard: the list takes the focus, and the arrow keys scroll it.
- 2.2.2 Pause, stop, hide: the dots of a message that is being written do not move for a user who asks for less motion. Take the message away when nobody writes any more.
- 4.1.3 Status messages: the list is a \`log\`, so a new message is read once, without taking the focus. A message that is being written is marked as busy, so that its parts are not read one by one.
- ARIA pattern: none. The role is \`log\`.

## Events

Listen on the \`<cf-chat>\` itself:

\`\`\`js
document.querySelector('cf-chat').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`chat-message\`](?path=/docs/components-data-display-chat-message--docs): one message.
- [\`textarea\`](?path=/docs/components-inputs-textarea--docs): the field for a new message, with a [\`button\`](?path=/docs/components-actions-button--docs) that sends it.
- [\`avatar\`](?path=/docs/components-media-avatar--docs): the picture of a person.
- [\`timeline\`](?path=/docs/components-data-display-timeline--docs): events in the order they happened.
- [\`divider\`](?path=/docs/components-content-divider--docs): the date between two days.`,components:{"cf-chat":{attributes:{label:`label`},defaults:{}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},p={name:`Two people`,args:{label:`Conversation with Mara Lind`,innerHTML:`<cf-chat-message author="Mara Lind" time="9:41 AM" datetime="2026-10-30T09:41">
  <cf-avatar
    slot="avatar"
    name="Mara Lind"
    color="charcoal-20"
    size="sm"
    decorative
  ></cf-avatar>
  <p>Hello, my order came today, but one of the lamps is broken.</p>
</cf-chat-message>
<cf-chat-message author="Mara Lind" time="9:41 AM" datetime="2026-10-30T09:41">
  <cf-avatar
    slot="avatar"
    name="Mara Lind"
    color="charcoal-20"
    size="sm"
    decorative
  ></cf-avatar>
  <p>Can you send a new one?</p>
</cf-chat-message>
<cf-chat-message own time="9:43 AM" datetime="2026-10-30T09:43">
  <p>
    I'm sorry about that. A new lamp goes out today, and you can keep the broken
    one.
  </p>
</cf-chat-message>
<cf-chat-message author="Mara Lind" state="writing">
  <cf-avatar
    slot="avatar"
    name="Mara Lind"
    color="charcoal-20"
    size="sm"
    decorative
  ></cf-avatar>
</cf-chat-message>`},parameters:{confection:{tag:`cf-chat`}}},m={name:`A message that was not sent`,args:{label:`Conversation with the warehouse`,innerHTML:`<cf-chat-message author="Tomas Berg" time="2:10 PM" datetime="2026-10-30T14:10">
  <cf-avatar
    slot="avatar"
    name="Tomas Berg"
    color="green-20"
    size="sm"
    decorative
  ></cf-avatar>
  <p>Which parcels are still open?</p>
</cf-chat-message>
<cf-chat-message own time="2:12 PM" datetime="2026-10-30T14:12" state="failed">
  <p>These two:</p>
  <ul>
    <li>4821, two lamps</li>
    <li>4830, one chair</li>
  </ul>
</cf-chat-message>
<cf-chat-message own time="2:13 PM" datetime="2026-10-30T14:13" state="sending">
  <p>I'll bring them down at three.</p>
</cf-chat-message>`},parameters:{confection:{tag:`cf-chat`}}},h={name:`With an assistant`,args:{label:`Conversation with the assistant`,innerHTML:`<cf-chat-message own time="11:20 AM" datetime="2026-10-30T11:20">
  <p>How do I count the open orders?</p>
</cf-chat-message>
<cf-chat-message author="Assistant" time="11:20 AM" datetime="2026-10-30T11:20">
  <cf-avatar slot="avatar" name="Assistant" neutral size="sm" decorative></cf-avatar>
  <p>Ask for the orders whose state is open, and count them:</p>
  <cf-code-block language="sql">select count(*) from orders where state = 'open' and warehouse = 'north' and created &gt;= '2026-01-01';</cf-code-block>
  <p>Leave out the last two conditions to count all of them.</p>
</cf-chat-message>`},parameters:{confection:{tag:`cf-chat`}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Two people",
  "args": {
    "label": "Conversation with Mara Lind",
    "innerHTML": "<cf-chat-message author=\\"Mara Lind\\" time=\\"9:41 AM\\" datetime=\\"2026-10-30T09:41\\">\\n  <cf-avatar\\n    slot=\\"avatar\\"\\n    name=\\"Mara Lind\\"\\n    color=\\"charcoal-20\\"\\n    size=\\"sm\\"\\n    decorative\\n  ></cf-avatar>\\n  <p>Hello, my order came today, but one of the lamps is broken.</p>\\n</cf-chat-message>\\n<cf-chat-message author=\\"Mara Lind\\" time=\\"9:41 AM\\" datetime=\\"2026-10-30T09:41\\">\\n  <cf-avatar\\n    slot=\\"avatar\\"\\n    name=\\"Mara Lind\\"\\n    color=\\"charcoal-20\\"\\n    size=\\"sm\\"\\n    decorative\\n  ></cf-avatar>\\n  <p>Can you send a new one?</p>\\n</cf-chat-message>\\n<cf-chat-message own time=\\"9:43 AM\\" datetime=\\"2026-10-30T09:43\\">\\n  <p>\\n    I'm sorry about that. A new lamp goes out today, and you can keep the broken\\n    one.\\n  </p>\\n</cf-chat-message>\\n<cf-chat-message author=\\"Mara Lind\\" state=\\"writing\\">\\n  <cf-avatar\\n    slot=\\"avatar\\"\\n    name=\\"Mara Lind\\"\\n    color=\\"charcoal-20\\"\\n    size=\\"sm\\"\\n    decorative\\n  ></cf-avatar>\\n</cf-chat-message>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chat"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "A message that was not sent",
  "args": {
    "label": "Conversation with the warehouse",
    "innerHTML": "<cf-chat-message author=\\"Tomas Berg\\" time=\\"2:10 PM\\" datetime=\\"2026-10-30T14:10\\">\\n  <cf-avatar\\n    slot=\\"avatar\\"\\n    name=\\"Tomas Berg\\"\\n    color=\\"green-20\\"\\n    size=\\"sm\\"\\n    decorative\\n  ></cf-avatar>\\n  <p>Which parcels are still open?</p>\\n</cf-chat-message>\\n<cf-chat-message own time=\\"2:12 PM\\" datetime=\\"2026-10-30T14:12\\" state=\\"failed\\">\\n  <p>These two:</p>\\n  <ul>\\n    <li>4821, two lamps</li>\\n    <li>4830, one chair</li>\\n  </ul>\\n</cf-chat-message>\\n<cf-chat-message own time=\\"2:13 PM\\" datetime=\\"2026-10-30T14:13\\" state=\\"sending\\">\\n  <p>I'll bring them down at three.</p>\\n</cf-chat-message>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chat"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "With an assistant",
  "args": {
    "label": "Conversation with the assistant",
    "innerHTML": "<cf-chat-message own time=\\"11:20 AM\\" datetime=\\"2026-10-30T11:20\\">\\n  <p>How do I count the open orders?</p>\\n</cf-chat-message>\\n<cf-chat-message author=\\"Assistant\\" time=\\"11:20 AM\\" datetime=\\"2026-10-30T11:20\\">\\n  <cf-avatar slot=\\"avatar\\" name=\\"Assistant\\" neutral size=\\"sm\\" decorative></cf-avatar>\\n  <p>Ask for the orders whose state is open, and count them:</p>\\n  <cf-code-block language=\\"sql\\">select count(*) from orders where state = 'open' and warehouse = 'north' and created &gt;= '2026-01-01';</cf-code-block>\\n  <p>Leave out the last two conditions to count all of them.</p>\\n</cf-chat-message>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chat"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var it=e({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=t((()=>{a(),at={render:l,id:`components-data-display-column-chooser`,title:`Components/Data display/Column chooser: cf-column-chooser`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`Which edge of the button the panel lines up with: start or end. It takes the other edge when the panel would run past the side of the window.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`ChooserColumn[]`,detail:`export interface ChooserColumn {
  readonly key: string;
  readonly label: string;
  /** A locked column is always shown. */
  readonly locked?: boolean;
}`},defaultValue:{summary:`[]`}}},defaultHidden:{control:`object`,name:`defaultHidden`,description:`The keys of the columns that are hidden after a reset.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},hidden:{control:`object`,name:`hidden`,description:`The keys of the columns that are hidden now.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The text of the button that opens the list. The accessible name when only the icon shows. Without it, the text `columns` of the language of the page: "Columns" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the panel is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},show:{control:`select`,options:[`both`,`icon`,`label`],name:`show`,description:`What the button shows: both, icon, or label. The label stays the accessible name.`,table:{category:`Settings`,type:{summary:`ButtonShow`,detail:`export type ButtonShow = 'both' | 'icon' | 'label';`},defaultValue:{summary:`"both"`}}},"cf-column-chooser event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-column-chooser event cf-change":{name:`cf-change`,description:"A column was shown or hidden. `detail.hidden` lists the hidden keys and `detail.visible` lists the shown keys, in table order.",control:!1,table:{category:`Events`,type:{summary:`{ hidden: string[]; visible: string[]; }`}}},"cf-column-chooser event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-column-chooser event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-column-chooser event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-column-chooser event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:"A button that opens a list of checkboxes that show and hide the columns of a data table. It does not change the table: the page passes the visible columns to the table's `columns`. `columns` is an array of `{ key, label, locked }`. `hidden` is the array of hidden column keys.\n\n`<cf-column-chooser>`"}},confection:{title:`Column chooser`,guidance:`## When to use

- A [\`data-table\`](?path=/docs/components-data-display-data-table--docs) has 6 or more columns and different people need different ones, such as project, account, owner, environment, monthly cost, budget, and last scan.
- Expert users work with the table every day and want to keep the columns they need.

## When not to use

- A table with 5 or fewer columns: show every column.
- The user reorders or resizes columns: this version only shows and hides.
- The choice filters rows, not columns: use the filters of [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- The columns are the same for every reader: remove the ones nobody needs.

## Content rules

1. The trigger label is "Columns". The legend is "Show columns".
2. An option is the exact header text of its column.
3. The reset button is "Reset to default". The status reads "5 of 7 columns shown".
4. The hint of a locked column is "Always shown".

## Accessibility

- 1.3.1 Info and relationships: the checkboxes are in a \`fieldset\` with a legend.
- 1.4.1 Use of color: a checked option shows a check mark, not only a fill.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.3 Focus order: focus stays on the control that was used. Escape returns focus to the trigger.
- 2.5.8 Target size (minimum): the trigger and every option row are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets \`aria-expanded\` and \`aria-controls\`. Disabled checkboxes set \`disabled\`.
- 4.1.3 Status messages: the status text is a live region.
- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-column-chooser>\` itself:

\`\`\`js
document.querySelector('cf-column-chooser').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the table whose columns it shows and hides.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the options.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): filters rows.`,components:{"cf-column-chooser":{attributes:{align:`align`,label:`label`,open:`open`,show:`show`},defaults:{align:`start`,columns:[],defaultHidden:[],hidden:[],open:!1,show:`both`}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},g={name:`Open, with two columns hidden`,args:{align:`start`,columns:[{key:`name`,label:`Name`,locked:!0},{key:`owner`,label:`Owner`},{key:`region`,label:`Region`},{key:`status`,label:`Status`},{key:`cost`,label:`Monthly cost`},{key:`created`,label:`Created`}],defaultHidden:[`region`,`created`],hidden:[`region`,`created`],open:!0,show:`both`,innerHTML:``},parameters:{confection:{tag:`cf-column-chooser`}}},_={name:`Icon only, panel open at the end`,args:{align:`end`,columns:[{key:`name`,label:`Name`,locked:!0},{key:`owner`,label:`Owner`},{key:`region`,label:`Region`},{key:`status`,label:`Status`},{key:`cost`,label:`Monthly cost`},{key:`created`,label:`Created`}],defaultHidden:[`created`],hidden:[],open:!0,show:`icon`,label:`Choose columns`,innerHTML:``},parameters:{confection:{tag:`cf-column-chooser`}}},v={name:`Closed button`,args:{align:`start`,columns:[{key:`name`,label:`Name`,locked:!0},{key:`owner`,label:`Owner`},{key:`region`,label:`Region`},{key:`status`,label:`Status`},{key:`cost`,label:`Monthly cost`},{key:`created`,label:`Created`}],defaultHidden:[],hidden:[`cost`],open:!1,show:`both`,label:`Table columns`,innerHTML:``},parameters:{confection:{tag:`cf-column-chooser`}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Open, with two columns hidden",
  "args": {
    "align": "start",
    "columns": [
      {
        "key": "name",
        "label": "Name",
        "locked": true
      },
      {
        "key": "owner",
        "label": "Owner"
      },
      {
        "key": "region",
        "label": "Region"
      },
      {
        "key": "status",
        "label": "Status"
      },
      {
        "key": "cost",
        "label": "Monthly cost"
      },
      {
        "key": "created",
        "label": "Created"
      }
    ],
    "defaultHidden": [
      "region",
      "created"
    ],
    "hidden": [
      "region",
      "created"
    ],
    "open": true,
    "show": "both",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-column-chooser"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Icon only, panel open at the end",
  "args": {
    "align": "end",
    "columns": [
      {
        "key": "name",
        "label": "Name",
        "locked": true
      },
      {
        "key": "owner",
        "label": "Owner"
      },
      {
        "key": "region",
        "label": "Region"
      },
      {
        "key": "status",
        "label": "Status"
      },
      {
        "key": "cost",
        "label": "Monthly cost"
      },
      {
        "key": "created",
        "label": "Created"
      }
    ],
    "defaultHidden": [
      "created"
    ],
    "hidden": [],
    "open": true,
    "show": "icon",
    "label": "Choose columns",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-column-chooser"
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Closed button",
  "args": {
    "align": "start",
    "columns": [
      {
        "key": "name",
        "label": "Name",
        "locked": true
      },
      {
        "key": "owner",
        "label": "Owner"
      },
      {
        "key": "region",
        "label": "Region"
      },
      {
        "key": "status",
        "label": "Status"
      },
      {
        "key": "cost",
        "label": "Monthly cost"
      },
      {
        "key": "created",
        "label": "Created"
      }
    ],
    "defaultHidden": [],
    "hidden": [
      "cost"
    ],
    "open": false,
    "show": "both",
    "label": "Table columns",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-column-chooser"
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ct=e({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=t((()=>{a(),lt={render:l,id:`components-data-display-confidence-indicator`,title:`Components/Data display/Confidence indicator: cf-confidence-indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The basis of the estimate.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},level:{control:`text`,name:`level`,description:"The level: low, medium, or high, or one of your own `levels`, written as it is there.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},levels:{control:`object`,name:`levels`,description:`The names of the levels of your own scale, from the lowest to the highest. The attribute is a comma-separated list.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},percent:{control:`number`,name:`percent`,description:`The confidence as a number from 0 to 100. It takes the place of a level.`,table:{category:`Settings`,type:{summary:`number`}}}},parameters:{docs:{description:{component:'A confidence indicator shows how much to trust an estimate, on the scale that your company uses. For a percentage, set `percent`: it draws a bar and writes "72% confidence". For levels, set `level`: it draws a segment for each level and fills them up to the one that is named. Without more, the levels are low, medium and high, and it writes them in the language of the page. For a scale of your own, list the names in `levels` from the lowest to the highest, as many as you need. The basis of the estimate goes in `detail`.\n\n`<cf-confidence-indicator>`'}},confection:{title:`Confidence indicator`,guidance:`## When to use

- Show the confidence of a cost forecast or a capacity estimate.
- Show the confidence of a result that comes from a model or a sample.

## When not to use

- A health state: use [\`status\`](?path=/docs/components-data-display-status--docs).
- A severity level: use [\`tag\`](?path=/docs/components-data-display-tag--docs) with a tone and \`mark="tone"\`.
- A progress value: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).

## Content rules

1. Use the scale that your readers know, and the same one everywhere: a percentage with \`percent\`, low, medium and high with \`level\`, or your own names in \`levels\`.
2. Give a percentage only when it was measured or calculated. For a judgment, use levels.
3. Name your own levels so that each one makes sense without the segments: "Almost certain" and not "Level 5". Keep to seven at most.
4. The detail names the basis of the estimate.

## Accessibility

- 1.4.1 Use of color: the label states the confidence in words, and the bar or the segments show the same.
- 1.4.11 Non-text contrast: the outline of the bar and of each segment meets 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- A screen reader hears "Confidence:" before a level of your own, because the name alone does not say what it is about.
- In forced colors mode the bar and the segments keep their colors.
- ARIA pattern: none. The bar and the segments are decoration.

## Related items

- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a value against a limit, with \`measure\`.
- [\`status\`](?path=/docs/components-data-display-status--docs): the state of a service.
- [\`tag\`](?path=/docs/components-data-display-tag--docs): a state or a severity level in a word.`,components:{"cf-confidence-indicator":{attributes:{detail:`detail`,level:`level`,levels:`levels`,percent:`percent`},defaults:{detail:``,level:``,levels:[]}}},events:[]}}},y={name:`A percentage`,args:{detail:`From a sample of 400 invoices`,level:``,levels:[],percent:72,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},b={name:`Five levels of your own`,args:{detail:`Two sources agree`,level:`Likely`,levels:[`Remote`,`Unlikely`,`Even chance`,`Likely`,`Almost certain`],innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},x={name:`Low, medium or high`,args:{detail:`24 months of billing data`,level:`high`,levels:[],innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "A percentage",
  "args": {
    "detail": "From a sample of 400 invoices",
    "level": "",
    "levels": [],
    "percent": 72,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Five levels of your own",
  "args": {
    "detail": "Two sources agree",
    "level": "Likely",
    "levels": [
      "Remote",
      "Unlikely",
      "Even chance",
      "Likely",
      "Almost certain"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Low, medium or high",
  "args": {
    "detail": "24 months of billing data",
    "level": "high",
    "levels": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var en=e({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=t((()=>{a(),tn={render:l,id:`components-data-display-data-table`,title:`Components/Data display/Data table: cf-data-table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The caption that names the table.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`DataColumn[]`,detail:`export interface DataColumn {
  readonly key: string;
  readonly label: string;
  readonly sortable?: boolean;
  readonly align?: 'start' | 'end';
  readonly numeric?: boolean;
  readonly width?: string;
  readonly render?: CellRender;
}`},defaultValue:{summary:`[]`}}},density:{control:`select`,options:[`comfortable`,`compact`],name:`density`,description:`How much space a row takes: comfortable or compact.`,table:{category:`Settings`,type:{summary:`'comfortable' | 'compact'`},defaultValue:{summary:`"comfortable"`}}},emptyMessage:{control:`text`,name:`emptyMessage`,description:'The text shown when there are no rows. Without it, the text `noItems` of the language of the page: "No items to show." in English.',table:{category:`Settings`,type:{summary:`string`}}},expandable:{control:`boolean`,name:`expandable`,description:"Adds a button to each row that opens its detail under it. The detail is the content of the slot `detail-<id>` with the id of the row.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},filters:{control:`object`,name:`filters`,description:"Shows only the rows that pass every filter: `[{ key, values }]`, or `[{ search: true, values }]` for words in any column. A [`cf-filter-bar`](?path=/docs/components-inputs-filter-bar--docs) with `table` sets it. With `server-side` it is ignored.",table:{category:`Settings`,type:{summary:`RowFilter[]`,detail:`export interface RowFilter {
  readonly key?: string;
  readonly search?: boolean;
  readonly values: readonly string[];
}`},defaultValue:{summary:`[]`}}},hideCaption:{control:`boolean`,name:`hideCaption`,description:`Hides the caption visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},itemName:{control:`text`,name:`itemName`,description:'The word for the rows, such as "projects". With it, a table with `selectable` says below itself how many are selected: "2 of 12 projects selected".',table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loading:{control:`boolean`,name:`loading`,description:`Shows that content is loading.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},openIds:{control:`object`,name:`openIds`,description:`The ids of the rows whose detail is open.`,table:{category:`Settings`,type:{summary:`SelectedIds`,detail:`export type SelectedIds = Array<string | number>;`},defaultValue:{summary:`[]`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`DataRow[]`,detail:`export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}`},defaultValue:{summary:`[]`}}},selectable:{control:`boolean`,name:`selectable`,description:`Adds a checkbox to each row, a checkbox for all rows, and the bar of actions.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},selectedIds:{control:`object`,name:`selectedIds`,description:`The ids of the selected rows.`,table:{category:`Settings`,type:{summary:`SelectedIds`,detail:`export type SelectedIds = Array<string | number>;`},defaultValue:{summary:`[]`}}},serverSide:{control:`boolean`,name:`serverSide`,description:`Leaves sorting and filtering to the server and only announces what the reader asked for.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonRows:{control:`number`,name:`skeletonRows`,description:`The number of rows that the skeleton draws while it is a skeleton. The default is 5.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},sortDirection:{control:`select`,options:[`ascending`,`descending`,`none`],name:`sortDirection`,description:`The direction of the sort: ascending, descending, or none.`,table:{category:`Settings`,type:{summary:`SortDirection`,detail:`export type SortDirection = 'ascending' | 'descending' | 'none';`},defaultValue:{summary:`"none"`}}},sortKey:{control:`text`,name:`sortKey`,description:`The key of the column the rows are sorted by.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sortedRows:{control:`object`,name:`sortedRows`,description:`The rows in display order. The table keeps it up to date.`,table:{category:`Settings`,type:{summary:`DataRow[]`,detail:`export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}`},defaultValue:{summary:`[]`}}},stickyFirstColumn:{control:`boolean`,name:`stickyFirstColumn`,description:`Keeps the first column in view at every width.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},stickyHeader:{control:`boolean`,name:`stickyHeader`,description:`Keeps the header in view while the rows scroll.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},striped:{control:`boolean`,name:`striped`,description:`Shades every second row.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-data-table slot bulk-actions":{name:`bulk-actions`,description:`Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.`,control:!1,table:{category:`Slots`}},"cf-data-table slot detail-<id>":{name:`detail-<id>`,description:"With `expandable`, the detail of the row with that id. It shows under the row while the row is open.",control:!1,table:{category:`Slots`}},"cf-data-table slot footer":{name:`footer`,description:"Content below the table, such as [`cf-pagination`](?path=/docs/components-navigation-pagination--docs).",control:!1,table:{category:`Slots`}},"cf-data-table slot toolbar":{name:`toolbar`,description:`Search and filters above the table.`,control:!1,table:{category:`Slots`}},"cf-data-table event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-data-table event cf-change":{name:`cf-change`,description:"The selection changed. `detail.ids` lists the selected row ids.",control:!1,table:{category:`Events`,type:{summary:`{ ids: SelectedIds; }`}}},"cf-data-table event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-data-table event cf-close":{name:`cf-close`,description:"When the detail of a row closes. `detail.id` is the id of the row.",control:!1,table:{category:`Events`,type:{summary:`{ id: string | number; }`}}},"cf-data-table event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-data-table event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-data-table event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-data-table event cf-open":{name:`cf-open`,description:"When the detail of a row opens. `detail.id` is the id of the row.",control:!1,table:{category:`Events`,type:{summary:`{ id: string | number; }`}}},"cf-data-table event cf-sort":{name:`cf-sort`,description:"The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`.",control:!1,table:{category:`Events`,type:{summary:`{ key: string; direction: SortDirection; }`}}},"cf-data-table method clearSelection":{name:`clearSelection`,description:"Clears the selection, fires `cf-change`, and moves focus to the select all checkbox.",control:!1,table:{category:`Methods`,type:{summary:`clearSelection() => Promise<void>`}}},"cf-data-table method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A data table shows rows of records in sortable columns, with optional row selection and bulk actions. `columns` is an array of `{ key, label, sortable, align: 'start' | 'end', numeric, width, render }`. `render` is an optional function `(value, row) => markup` for tags and links. `rows` is an array of objects, each with a unique `id`.\n\n`<cf-data-table>`"}},confection:{title:`Data table`,guidance:'## When to use\n\n- Show 5 or more records that share the same fields, such as service projects, budgets, findings, or approvals.\n- Let people find a record by sorting a column or by searching and filtering in the toolbar.\n- Let people choose several records and act on them together, such as exporting or requesting a review.\n- Show a state or a count next to each record with [`tag`](?path=/docs/components-data-display-tag--docs).\n- Let people open a row to read more about a record without leaving the table: set `expandable` and put the detail of each row in the slot `detail-<id>`.\n\n## When not to use\n\n- The table is a short, fixed list that nobody sorts or selects: use [`table`](?path=/docs/components-data-display-table--docs).\n- The table holds one row of totals or a few figures: use [`key-value-list`](?path=/docs/components-content-key-value-list--docs) or [`stat-block`](?path=/docs/components-data-display-stat-block--docs).\n- The user edits cells in place: use [`inline-edit`](?path=/docs/components-inputs-inline-edit--docs) inside a form. This version has no inline editing.\n- The data is a trend over time: use a chart.\n- The content is a long reading list of articles or services: use [`card`](?path=/docs/components-cards-card--docs) in a [`grid`](?path=/docs/components-layout-primitives-grid--docs).\n\n## Content rules\n\n1. The caption names the records and the scope: "Service projects for Example Company". Do not start with "Table of".\n2. Column labels are nouns in sentence case with no final punctuation: "Monthly cost", "Open findings", "Last deployed".\n3. Put the record\'s name in the first column. It is the row header and the name of the row\'s checkbox.\n4. Align numbers to the end and use the same number of decimals in a column. Put the unit in the label or format the value as currency: "$48,200".\n5. Show a state with a [`tag`](?path=/docs/components-data-display-tag--docs) that has `mark="tone"`, never with color alone. Show a count with a [`tag`](?path=/docs/components-data-display-tag--docs) that has `count`. Write dates in full, such as "Oct 22, 2026".\n6. The empty message says why the table is empty and what to do: "No projects match your filters. Clear a filter to see more projects."\n7. Name bulk actions with a verb and a result: "Export", "Request review". With `item-name`, the line below the table reads "2 of 12 projects selected".\n8. The detail of a row holds what does not fit a column: a sentence or two, a short list, or a few fields. Every fact people compare between records stays in a column.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: a native `table` with a `caption`, `th scope="col"` headers, and the first column as `th scope="row"`.\n- 1.3.2 Meaningful sequence: the DOM order is the reading order, and sticky columns do not change it.\n- 1.4.10 Reflow: the table scrolls sideways inside its own region. The rest of the page does not scroll in two directions. The region has `tabindex="0"`, `role="region"`, and a name from the caption, so keyboard users can scroll it.\n- 1.4.1 Use of color: a sorted column shows an arrow, a selected row shows a checked box and a leading bar, and a status shows a shape and a word.\n- 2.1.1 Keyboard: every sort, selection, and bulk action works with the keyboard.\n- 2.4.7 Focus visible: the focus ring meets 3:1 in both modes. The scroller ring sits inside the frame.\n- 2.5.8 Target size (minimum): sort buttons, checkboxes, and links are at least 24 by 24 px.\n- 4.1.2 Name, role, value: each checkbox has an accessible name ("Select storefront-prod"). Sorted headers set `aria-sort`. The button that opens a row is named after the record ("Details of storefront-prod") and says whether it is expanded. The detail comes next in the reading order.\n- 4.1.3 Status messages: sort results, the selected count, and loading are announced with a polite status region.\n- ARIA pattern: Table, with sortable column headers (WAI-ARIA Authoring Practices). It is not a grid, so arrow keys do not move between cells.\n\n## Events\n\nListen on the `<cf-data-table>` itself:\n\n```js\ndocument.querySelector(\'cf-data-table\').addEventListener(\'cf-change\', (event) => console.log(event.detail));\n```\n\nA listener on it also hears the events of the components that you put inside it. `event.target` is the one that sent the event.\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`table`](?path=/docs/components-data-display-table--docs): the static table that the data table builds on.\n- [`tag`](?path=/docs/components-data-display-tag--docs): a state or a count in a cell.\n- [`checkbox`](?path=/docs/components-inputs-checkbox--docs): the look of the selection boxes.\n- [`pagination`](?path=/docs/components-navigation-pagination--docs): goes in the footer slot.\n- [`search-input`](?path=/docs/components-inputs-search-input--docs), [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs): go in the toolbar slot.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): a fuller message for an empty table.\n- [`column-chooser`](?path=/docs/components-data-display-column-chooser--docs): shows and hides columns.\n- [`inline-edit`](?path=/docs/components-inputs-inline-edit--docs): edits a value in place.',components:{"cf-data-table":{attributes:{caption:`caption`,density:`density`,emptyMessage:`empty-message`,expandable:`expandable`,hideCaption:`hide-caption`,itemName:`item-name`,loading:`loading`,selectable:`selectable`,serverSide:`server-side`,skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,sortDirection:`sort-direction`,sortKey:`sort-key`,stickyFirstColumn:`sticky-first-column`,stickyHeader:`sticky-header`,striped:`striped`},defaults:{caption:``,columns:[],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,itemName:``,loading:!1,openIds:[],rows:[],selectable:!1,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`,`cf-sort`]}}},S={name:`Sortable columns, with a row open`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0,align:`end`}],density:`comfortable`,expandable:!0,filters:[],hideCaption:!1,itemName:``,loading:!1,openIds:[`p3`],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!1,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`ascending`,sortKey:`name`,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1,innerHTML:`<p slot="detail-p3">
  Runs the weekly reports. The last run ended on October 22, 2026 with no
  errors.
</p>`},parameters:{confection:{tag:`cf-data-table`}}},C={name:`Compact, striped, with selected rows`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0,align:`end`}],density:`compact`,expandable:!1,filters:[],hideCaption:!1,itemName:`projects`,loading:!1,openIds:[],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!0,selectedIds:[`p1`,`p3`],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!0,innerHTML:`<cf-button slot="bulk-actions" variant="secondary" size="sm">Archive</cf-button>
<span slot="toolbar">Showing 5 projects</span><span slot="footer">Page 1 of
1</span>`},parameters:{confection:{tag:`cf-data-table`}}},w={name:`No rows`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0,align:`end`}],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,itemName:``,loading:!1,openIds:[],rows:[],selectable:!1,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1,emptyMessage:`No projects match the filter.`,innerHTML:``},parameters:{confection:{tag:`cf-data-table`}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Sortable columns, with a row open",
  "args": {
    "caption": "Projects",
    "columns": [
      {
        "key": "name",
        "label": "Project",
        "sortable": true
      },
      {
        "key": "owner",
        "label": "Owner",
        "sortable": true
      },
      {
        "key": "region",
        "label": "Region"
      },
      {
        "key": "cost",
        "label": "Monthly cost",
        "sortable": true,
        "numeric": true,
        "align": "end"
      }
    ],
    "density": "comfortable",
    "expandable": true,
    "filters": [],
    "hideCaption": false,
    "itemName": "",
    "loading": false,
    "openIds": [
      "p3"
    ],
    "rows": [
      {
        "id": "p1",
        "name": "storefront-prod",
        "owner": "Records team",
        "region": "us-east",
        "cost": "$12,480"
      },
      {
        "id": "p2",
        "name": "storefront-test",
        "owner": "Records team",
        "region": "us-east",
        "cost": "$1,920"
      },
      {
        "id": "p3",
        "name": "analytics-prod",
        "owner": "Data team",
        "region": "eu-west",
        "cost": "$8,340"
      },
      {
        "id": "p4",
        "name": "billing-export",
        "owner": "Finance team",
        "region": "us-central",
        "cost": "$2,115"
      },
      {
        "id": "p5",
        "name": "audit-archive",
        "owner": "Security team",
        "region": "eu-west",
        "cost": "$960"
      }
    ],
    "selectable": false,
    "selectedIds": [],
    "serverSide": false,
    "skeletonActive": false,
    "skeletonRows": 5,
    "sortDirection": "ascending",
    "sortKey": "name",
    "sortedRows": [],
    "stickyFirstColumn": false,
    "stickyHeader": false,
    "striped": false,
    "innerHTML": "<p slot=\\"detail-p3\\">\\n  Runs the weekly reports. The last run ended on October 22, 2026 with no\\n  errors.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-data-table"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Compact, striped, with selected rows",
  "args": {
    "caption": "Projects",
    "columns": [
      {
        "key": "name",
        "label": "Project",
        "sortable": true
      },
      {
        "key": "owner",
        "label": "Owner",
        "sortable": true
      },
      {
        "key": "region",
        "label": "Region"
      },
      {
        "key": "cost",
        "label": "Monthly cost",
        "sortable": true,
        "numeric": true,
        "align": "end"
      }
    ],
    "density": "compact",
    "expandable": false,
    "filters": [],
    "hideCaption": false,
    "itemName": "projects",
    "loading": false,
    "openIds": [],
    "rows": [
      {
        "id": "p1",
        "name": "storefront-prod",
        "owner": "Records team",
        "region": "us-east",
        "cost": "$12,480"
      },
      {
        "id": "p2",
        "name": "storefront-test",
        "owner": "Records team",
        "region": "us-east",
        "cost": "$1,920"
      },
      {
        "id": "p3",
        "name": "analytics-prod",
        "owner": "Data team",
        "region": "eu-west",
        "cost": "$8,340"
      },
      {
        "id": "p4",
        "name": "billing-export",
        "owner": "Finance team",
        "region": "us-central",
        "cost": "$2,115"
      },
      {
        "id": "p5",
        "name": "audit-archive",
        "owner": "Security team",
        "region": "eu-west",
        "cost": "$960"
      }
    ],
    "selectable": true,
    "selectedIds": [
      "p1",
      "p3"
    ],
    "serverSide": false,
    "skeletonActive": false,
    "skeletonRows": 5,
    "sortDirection": "none",
    "sortKey": "",
    "sortedRows": [],
    "stickyFirstColumn": false,
    "stickyHeader": false,
    "striped": true,
    "innerHTML": "<cf-button slot=\\"bulk-actions\\" variant=\\"secondary\\" size=\\"sm\\">Archive</cf-button>\\n<span slot=\\"toolbar\\">Showing 5 projects</span><span slot=\\"footer\\">Page 1 of\\n1</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-data-table"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "No rows",
  "args": {
    "caption": "Projects",
    "columns": [
      {
        "key": "name",
        "label": "Project",
        "sortable": true
      },
      {
        "key": "owner",
        "label": "Owner",
        "sortable": true
      },
      {
        "key": "region",
        "label": "Region"
      },
      {
        "key": "cost",
        "label": "Monthly cost",
        "sortable": true,
        "numeric": true,
        "align": "end"
      }
    ],
    "density": "comfortable",
    "expandable": false,
    "filters": [],
    "hideCaption": false,
    "itemName": "",
    "loading": false,
    "openIds": [],
    "rows": [],
    "selectable": false,
    "selectedIds": [],
    "serverSide": false,
    "skeletonActive": false,
    "skeletonRows": 5,
    "sortDirection": "none",
    "sortKey": "",
    "sortedRows": [],
    "stickyFirstColumn": false,
    "stickyHeader": false,
    "striped": false,
    "emptyMessage": "No projects match the filter.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-data-table"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var an=e({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=t((()=>{a(),on={render:l,id:`components-data-display-details`,title:`Components/Data display/Details: cf-details`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},boxed:{control:`boolean`,name:`boxed`,description:`Draws it inside a box.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`A name that several share, of which only one is open at a time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the content is shown.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`The text of the heading that opens and closes the content.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-details slot ":{name:`default`,description:`The content that shows when it is open.`,control:!1,table:{category:`Slots`}},"cf-details event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-details event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-details event cf-close":{name:`cf-close`,description:`When the content closes.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-details event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-details event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-details event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-details event cf-open":{name:`cf-open`,description:`When the content opens.`,control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{docs:{description:{component:"A single heading that shows and hides one block of content. It wraps the native `details` element and adds the animation.\n\n`<cf-details>`"}},confection:{title:`Details`,guidance:`## When to use

- One block of supporting detail is not needed by most readers, such as "How the budget alert thresholds work".
- A page needs an optional explanation next to a form field or a figure.

## When not to use

- 2 or more related sections that read as a list: use [\`accordion\`](?path=/docs/components-data-display-accordion--docs).
- Every reader needs the content to finish the task: show it on the page.
- The content is a required form field: show the field.
- The content is a short hint: use the hint of [\`form-field\`](?path=/docs/components-inputs-form-field--docs).
- The content hides a status or an error: show it.

## Content rules

1. The summary names what is inside, not the action: "How budget alerts work", not "Click to read more".
2. Use sentence case, no final period, and at most 8 words.
3. Do not put the only copy of a required instruction in content that is closed.
4. Content is a few paragraphs or a list. It is not a form step.

## Accessibility

- 1.3.1 Info and relationships: native \`details\` and \`summary\`. The browser exposes the expanded state.
- 1.4.1 Use of color: the icon turn and the content show the state.
- 1.4.3 Contrast (minimum): summary text meets 4.5:1 in both modes.
- 2.1.1 Keyboard: Enter and Space work.
- 2.3.3 Animation from interactions: the animation is off with reduced motion.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the summary is at least 40 px tall.
- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices), provided by the native element.

## Events

Listen on the \`<cf-details>\` itself:

\`\`\`js
document.querySelector('cf-details').addEventListener('cf-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`accordion\`](?path=/docs/components-data-display-accordion--docs): a list of sections with expand all.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): content that every reader should see.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the hint for a short explanation.`,components:{"cf-details":{attributes:{boxed:`boxed`,name:`name`,open:`open`,summary:`summary`},defaults:{boxed:!1,name:``,open:!1,summary:``}}},events:[`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`]}}},T={name:`Closed`,args:{boxed:!1,name:``,open:!1,summary:`What does a project include?`,innerHTML:`Each project comes with a billing link, a service account for automation, the
default network, and read-only access for your team.`},parameters:{confection:{tag:`cf-details`}}},E={name:`Open and boxed`,args:{boxed:!0,name:``,open:!0,summary:`How long does a request take?`,innerHTML:`Most requests finish in 3 business days after the approver signs off.`},parameters:{confection:{tag:`cf-details`}}},D={name:`Open, in a group of one at a time`,args:{boxed:!1,name:`billing-questions`,open:!0,summary:`Who pays for the project?`,innerHTML:`The tenant pays through its existing cost center. Enter the cost center on the
request form.`},parameters:{confection:{tag:`cf-details`}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Closed",
  "args": {
    "boxed": false,
    "name": "",
    "open": false,
    "summary": "What does a project include?",
    "innerHTML": "Each project comes with a billing link, a service account for automation, the\\ndefault network, and read-only access for your team."
  },
  "parameters": {
    "confection": {
      "tag": "cf-details"
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Open and boxed",
  "args": {
    "boxed": true,
    "name": "",
    "open": true,
    "summary": "How long does a request take?",
    "innerHTML": "Most requests finish in 3 business days after the approver signs off."
  },
  "parameters": {
    "confection": {
      "tag": "cf-details"
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Open, in a group of one at a time",
  "args": {
    "boxed": false,
    "name": "billing-questions",
    "open": true,
    "summary": "Who pays for the project?",
    "innerHTML": "The tenant pays through its existing cost center. Enter the cost center on the\\nrequest form."
  },
  "parameters": {
    "confection": {
      "tag": "cf-details"
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var ln=e({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=t((()=>{a(),un={render:l,id:`components-data-display-drill-down`,title:`Components/Data display/Drill-down: cf-drill-down`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:`text`,name:`filter`,description:`The value of the chosen filter.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filterLabel:{control:`text`,name:`filterLabel`,description:'The label of the filter. Without it, the text `filter` of the language of the page: "Filter" in English.',table:{category:`Settings`,type:{summary:`string`}}},filters:{control:`object`,name:`filters`,description:`The choices of the filter, each with a value and a label.`,table:{category:`Settings`,type:{summary:`DrillFilter[]`,detail:`export interface DrillFilter {
  readonly value: string;
  readonly label: string;
  readonly text?: string;
}`},defaultValue:{summary:`[]`}}},fixedFilter:{control:`boolean`,name:`fixedFilter`,description:`Shows the filter as text only, without the field to change it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:"The title of the level that is shown. Without it, the `data-title` of its block.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},level:{control:`text`,name:`level`,description:`The id of the level that is shown. Without it, the level of the first block.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},period:{control:`text`,name:`period`,description:`The period, shown at the start of the context line.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},trail:{control:`object`,name:`trail`,description:`The levels above the one shown, each with an id and a title.`,table:{category:`Settings`,type:{summary:`DrillLevel[]`,detail:`export interface DrillLevel {
  readonly id: string;
  readonly title: string;
  readonly filter?: string;
  readonly scroll?: number;
}`},defaultValue:{summary:`[]`}}},"cf-drill-down slot ":{name:`default`,description:"The blocks of the levels, each with `data-level` and `data-title`, or the figures of the level that is shown.",control:!1,table:{category:`Slots`}},"cf-drill-down event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-drill-down event cf-change":{name:`cf-change`,description:`The user changed the filter. detail: { filter }. The change applies to this level and below.`,control:!1,table:{category:`Events`,type:{summary:`{ filter: string; }`}}},"cf-drill-down event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-drill-down event cf-close":{name:`cf-close`,description:`The user returned to a level above. detail: { level, title, trail, filter }.`,control:!1,table:{category:`Events`,type:{summary:`DrillChange`}}},"cf-drill-down event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-drill-down event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-drill-down event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-drill-down event cf-open":{name:`cf-open`,description:`A link in the figures opened a level. detail: { level, title, trail, filter }.`,control:!1,table:{category:`Events`,type:{summary:`DrillChange`}}}},parameters:{docs:{description:{component:"A drill-down goes from a figure to the figures behind it, one level at a time. Put each level between the tags as a block with `data-level`, the id of the level, and `data-title`, its title. A link in the figures whose `href` is an id after `#` opens that level: the drill-down shows its block, adds the level left to the breadcrumb, and moves the focus to the new title. The breadcrumb and the browser Back button return to a level, with its filter and its scroll position. A block with `data-filter`, the value of a filter, is shown only while that filter is chosen. A level without a block is one that the page loads later: on `cf-open` the page adds its block, or changes the content that is in no block, which every level shows. `trail` is the levels above the current one, \\[{ id, title }]. `filters` is \\[{ value, label, text }]: the choices of the filter that every level carries. `text` is the words in the context line and defaults to the label.\n\n`<cf-drill-down>`"}},confection:{title:`Drill-down`,guidance:`## When to use

- A summary figure has records behind it: company-wide spend by account leads to one account's projects, and one project's spend by service.
- A table row names an entity that has its own page.
- A count of items needing attention leads to the list of those items.

## When not to use

- Showing more fields about one row without leaving the list: use an expandable row or [\`accordion\`](?path=/docs/components-data-display-accordion--docs).
- Opening a record to edit it in place: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or a form page.
- Moving between sibling pages of one section: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) or [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- Moving to a page that has no relation to the figure selected: use a plain [\`link\`](?path=/docs/components-actions-link--docs).

## Content rules

1. Each level is a block between the tags with its id in \`data-level\` and its title in \`data-title\`. A level that is loaded later has no block: the page adds it when it hears \`cf-open\`.
2. A row link names the entity: "Harbor Supply Company". It never says "View" or "Details".
3. A stat block link is the stat block label: "Projects over budget". The figure is read with the label.
4. The destination title is the name of the entity or the condition: "Harbor Supply Company", "Projects over budget".
5. The context line states the period in words and each active filter: "October 2026, all environments".
6. A figure that links to a list says the number of items in the list. The list heading repeats the number: "3 projects over budget".
7. A back link reads "Back to " and the name of the previous level: "Back to Company-wide spend".

## Accessibility

- 2.4.4 Link purpose (in context): every link text names its destination. Two links that go to different places never share the same text.
- 2.4.8 Location: the breadcrumb tells the user where the page is in the set of levels.
- 2.4.3 Focus order and 3.2.2 On input: selecting a link moves focus to the destination's heading. Changing a filter does not move focus. The title is a real heading. The \`heading-level\` attribute (1 to 6, default 1) sets its level.
- 1.3.1 Info and relationships: a linked stat block has one link, so a screen reader reads the label and the figure as one item. The stretched link area uses a pseudo element and adds no extra tab stop.
- 1.4.1 Use of color: links are underlined, and a link is never marked by color alone.
- ARIA pattern: breadcrumb, see [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs). The current page has \`aria-current="page"\`.

## Events

Listen on the \`<cf-drill-down>\` itself:

\`\`\`js
document.querySelector('cf-drill-down').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): shows the path taken.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): the period that every level carries.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the filters that every level carries.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs), [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the sources.
- [\`link\`](?path=/docs/components-actions-link--docs): the link style.`,components:{"cf-drill-down":{attributes:{eyebrow:`eyebrow`,filter:`filter`,filterLabel:`filter-label`,fixedFilter:`fixed-filter`,heading:`heading`,headingLevel:`heading-level`,level:`level`,period:`period`},defaults:{eyebrow:``,filter:``,filters:[],fixedFilter:!1,heading:``,headingLevel:1,level:``,period:``,trail:[]}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`]}}},O={name:`From teams to services: select a name`,args:{eyebrow:`Spend`,filter:``,filters:[],fixedFilter:!1,heading:``,headingLevel:1,level:``,period:`November 2026`,trail:[],innerHTML:`<div data-level="teams" data-title="Spend by team">
  <cf-stat-block label="Records team" value="$14,400" href="#records"></cf-stat-block>
  <cf-stat-block label="Data team" value="$8,340" href="#data"></cf-stat-block>
  <cf-stat-block label="Finance team" value="$2,115" href="#finance"></cf-stat-block>
</div>
<div data-level="records" data-title="Records team">
  <cf-stat-block label="Storefront" value="$12,480" href="#storefront"></cf-stat-block>
  <cf-stat-block label="Reports" value="$1,920" href="#reports"></cf-stat-block>
</div>
<div data-level="data" data-title="Data team">
  <cf-stat-block label="Warehouse" value="$6,210"></cf-stat-block>
  <cf-stat-block label="Pipelines" value="$2,130"></cf-stat-block>
</div>
<div data-level="finance" data-title="Finance team">
  <cf-stat-block label="Billing" value="$2,115"></cf-stat-block>
</div>
<div data-level="storefront" data-title="Storefront">
  <cf-stat-block label="Compute" value="$7,900"></cf-stat-block>
  <cf-stat-block label="Storage" value="$3,100"></cf-stat-block>
  <cf-stat-block label="Network" value="$1,480"></cf-stat-block>
</div>
<div data-level="reports" data-title="Reports">
  <cf-stat-block label="Compute" value="$1,300"></cf-stat-block>
  <cf-stat-block label="Storage" value="$620"></cf-stat-block>
</div>`},parameters:{confection:{tag:`cf-drill-down`}}},k={name:`With a filter that every level keeps`,args:{eyebrow:``,filter:`all`,filters:[{value:`all`,label:`All environments`,text:`all environments`},{value:`production`,label:`Production`,text:`production alone`}],fixedFilter:!1,heading:``,headingLevel:2,level:``,period:`November 2026`,trail:[],filterLabel:`Environment`,innerHTML:`<div data-level="projects" data-title="Spend by project" data-filter="all">
  <cf-stat-block label="Storefront" value="$12,480" href="#storefront"></cf-stat-block>
  <cf-stat-block label="Reports" value="$1,920" href="#reports"></cf-stat-block>
</div>
<div
  data-level="projects"
  data-title="Spend by project"
  data-filter="production"
>
  <cf-stat-block label="Storefront" value="$9,300" href="#storefront"></cf-stat-block>
  <cf-stat-block label="Reports" value="$1,100" href="#reports"></cf-stat-block>
</div>
<div data-level="storefront" data-title="Storefront" data-filter="all">
  <cf-stat-block label="Compute" value="$7,900"></cf-stat-block>
  <cf-stat-block label="Storage" value="$3,100"></cf-stat-block>
  <cf-stat-block label="Network" value="$1,480"></cf-stat-block>
</div>
<div data-level="storefront" data-title="Storefront" data-filter="production">
  <cf-stat-block label="Compute" value="$6,000"></cf-stat-block>
  <cf-stat-block label="Storage" value="$2,200"></cf-stat-block>
  <cf-stat-block label="Network" value="$1,100"></cf-stat-block>
</div>
<div data-level="reports" data-title="Reports" data-filter="all">
  <cf-stat-block label="Compute" value="$1,300"></cf-stat-block>
  <cf-stat-block label="Storage" value="$620"></cf-stat-block>
</div>
<div data-level="reports" data-title="Reports" data-filter="production">
  <cf-stat-block label="Compute" value="$760"></cf-stat-block>
  <cf-stat-block label="Storage" value="$340"></cf-stat-block>
</div>`},parameters:{confection:{tag:`cf-drill-down`}}},A={name:`Opened two levels deep, with a filter that is stated and not changed`,args:{eyebrow:``,filter:`all`,filters:[{value:`all`,label:`All environments`,text:`all environments`},{value:`production`,label:`Production`,text:`production alone`}],fixedFilter:!0,heading:`Storefront`,headingLevel:1,level:`storefront`,period:`November 2026`,trail:[{id:`teams`,title:`Spend by team`,filter:`all`},{id:`records`,title:`Records team`,filter:`all`}],innerHTML:`<div data-level="teams" data-title="Spend by team">
  <cf-stat-block label="Records team" value="$14,400" href="#records"></cf-stat-block>
  <cf-stat-block label="Data team" value="$8,340" href="#data"></cf-stat-block>
  <cf-stat-block label="Finance team" value="$2,115" href="#finance"></cf-stat-block>
</div>
<div data-level="records" data-title="Records team">
  <cf-stat-block label="Storefront" value="$12,480" href="#storefront"></cf-stat-block>
  <cf-stat-block label="Reports" value="$1,920" href="#reports"></cf-stat-block>
</div>
<div data-level="data" data-title="Data team">
  <cf-stat-block label="Warehouse" value="$6,210"></cf-stat-block>
  <cf-stat-block label="Pipelines" value="$2,130"></cf-stat-block>
</div>
<div data-level="finance" data-title="Finance team">
  <cf-stat-block label="Billing" value="$2,115"></cf-stat-block>
</div>
<div data-level="storefront" data-title="Storefront">
  <cf-stat-block label="Compute" value="$7,900"></cf-stat-block>
  <cf-stat-block label="Storage" value="$3,100"></cf-stat-block>
  <cf-stat-block label="Network" value="$1,480"></cf-stat-block>
</div>
<div data-level="reports" data-title="Reports">
  <cf-stat-block label="Compute" value="$1,300"></cf-stat-block>
  <cf-stat-block label="Storage" value="$620"></cf-stat-block>
</div>`},parameters:{confection:{tag:`cf-drill-down`}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "From teams to services: select a name",
  "args": {
    "eyebrow": "Spend",
    "filter": "",
    "filters": [],
    "fixedFilter": false,
    "heading": "",
    "headingLevel": 1,
    "level": "",
    "period": "November 2026",
    "trail": [],
    "innerHTML": "<div data-level=\\"teams\\" data-title=\\"Spend by team\\">\\n  <cf-stat-block label=\\"Records team\\" value=\\"$14,400\\" href=\\"#records\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Data team\\" value=\\"$8,340\\" href=\\"#data\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Finance team\\" value=\\"$2,115\\" href=\\"#finance\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"records\\" data-title=\\"Records team\\">\\n  <cf-stat-block label=\\"Storefront\\" value=\\"$12,480\\" href=\\"#storefront\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Reports\\" value=\\"$1,920\\" href=\\"#reports\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"data\\" data-title=\\"Data team\\">\\n  <cf-stat-block label=\\"Warehouse\\" value=\\"$6,210\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Pipelines\\" value=\\"$2,130\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"finance\\" data-title=\\"Finance team\\">\\n  <cf-stat-block label=\\"Billing\\" value=\\"$2,115\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"storefront\\" data-title=\\"Storefront\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$7,900\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$3,100\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Network\\" value=\\"$1,480\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"reports\\" data-title=\\"Reports\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$1,300\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$620\\"></cf-stat-block>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drill-down"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "With a filter that every level keeps",
  "args": {
    "eyebrow": "",
    "filter": "all",
    "filters": [
      {
        "value": "all",
        "label": "All environments",
        "text": "all environments"
      },
      {
        "value": "production",
        "label": "Production",
        "text": "production alone"
      }
    ],
    "fixedFilter": false,
    "heading": "",
    "headingLevel": 2,
    "level": "",
    "period": "November 2026",
    "trail": [],
    "filterLabel": "Environment",
    "innerHTML": "<div data-level=\\"projects\\" data-title=\\"Spend by project\\" data-filter=\\"all\\">\\n  <cf-stat-block label=\\"Storefront\\" value=\\"$12,480\\" href=\\"#storefront\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Reports\\" value=\\"$1,920\\" href=\\"#reports\\"></cf-stat-block>\\n</div>\\n<div\\n  data-level=\\"projects\\"\\n  data-title=\\"Spend by project\\"\\n  data-filter=\\"production\\"\\n>\\n  <cf-stat-block label=\\"Storefront\\" value=\\"$9,300\\" href=\\"#storefront\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Reports\\" value=\\"$1,100\\" href=\\"#reports\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"storefront\\" data-title=\\"Storefront\\" data-filter=\\"all\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$7,900\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$3,100\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Network\\" value=\\"$1,480\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"storefront\\" data-title=\\"Storefront\\" data-filter=\\"production\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$6,000\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$2,200\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Network\\" value=\\"$1,100\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"reports\\" data-title=\\"Reports\\" data-filter=\\"all\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$1,300\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$620\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"reports\\" data-title=\\"Reports\\" data-filter=\\"production\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$760\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$340\\"></cf-stat-block>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drill-down"
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Opened two levels deep, with a filter that is stated and not changed",
  "args": {
    "eyebrow": "",
    "filter": "all",
    "filters": [
      {
        "value": "all",
        "label": "All environments",
        "text": "all environments"
      },
      {
        "value": "production",
        "label": "Production",
        "text": "production alone"
      }
    ],
    "fixedFilter": true,
    "heading": "Storefront",
    "headingLevel": 1,
    "level": "storefront",
    "period": "November 2026",
    "trail": [
      {
        "id": "teams",
        "title": "Spend by team",
        "filter": "all"
      },
      {
        "id": "records",
        "title": "Records team",
        "filter": "all"
      }
    ],
    "innerHTML": "<div data-level=\\"teams\\" data-title=\\"Spend by team\\">\\n  <cf-stat-block label=\\"Records team\\" value=\\"$14,400\\" href=\\"#records\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Data team\\" value=\\"$8,340\\" href=\\"#data\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Finance team\\" value=\\"$2,115\\" href=\\"#finance\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"records\\" data-title=\\"Records team\\">\\n  <cf-stat-block label=\\"Storefront\\" value=\\"$12,480\\" href=\\"#storefront\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Reports\\" value=\\"$1,920\\" href=\\"#reports\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"data\\" data-title=\\"Data team\\">\\n  <cf-stat-block label=\\"Warehouse\\" value=\\"$6,210\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Pipelines\\" value=\\"$2,130\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"finance\\" data-title=\\"Finance team\\">\\n  <cf-stat-block label=\\"Billing\\" value=\\"$2,115\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"storefront\\" data-title=\\"Storefront\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$7,900\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$3,100\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Network\\" value=\\"$1,480\\"></cf-stat-block>\\n</div>\\n<div data-level=\\"reports\\" data-title=\\"Reports\\">\\n  <cf-stat-block label=\\"Compute\\" value=\\"$1,300\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Storage\\" value=\\"$620\\"></cf-stat-block>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drill-down"
    }
  }
}`,...A.parameters?.docs?.source}}}})))()}var tr=e({Sample1:()=>j,Sample2:()=>M,Sample3:()=>rr,__namedExportsOrder:()=>ir,default:()=>nr}),nr,j,M,rr,ir;function ar(){return(ar=t((()=>{a(),nr={render:l,id:`components-data-display-legend`,title:`Components/Data display/Legend: cf-legend cf-legend-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},framed:{control:`boolean`,name:`framed`,description:`Draws a frame and a surface around the legend, such as for a legend that lies on a diagram.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`A heading above the entries, such as "Legend".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hidden:{control:`object`,name:`hidden`,description:"The keys of the entries that are switched off, in a legend that is `interactive`.",table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},interactive:{control:`boolean`,name:`interactive`,description:`Makes each entry a button that switches its series off and on.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`LegendItem[]`,detail:`export interface LegendItem {
  readonly label: string;
  /** The name of the entry in \`hidden\` and in the event. Without it, the label. */
  readonly key?: string;
  readonly value?: string;
  readonly section?: string;
  readonly color?: number | string;
  /** Draws the neutral color in place of a chart color. */
  readonly tone?: 'neutral';
  readonly symbol?: LegendSymbol;
  readonly shape?: 'square' | 'dot' | 'line' | 'triangle' | 'diamond' | 'box' | 'pill' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note';
  readonly icon?: string;
  /** How much a node stands out. */
  readonly emphasis?: 'none' | 'strong' | 'quiet';
  /** The line of a connector. */
  readonly line?: 'solid' | 'dashed' | 'dotted';
  /** Which ends of a connector have an arrowhead. */
  readonly arrows?: 'end' | 'start' | 'both' | 'none';
  /** Whether the path of a connector carries anything. */
  readonly state?: 'open' | 'closed' | 'broken';
  /** The border of a group. */
  readonly border?: 'solid' | 'dashed';
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the legend, read by a screen reader. Without it, the heading, or else the text `chartLegend` of the language of the page: "Chart legend" in English.',table:{category:`Settings`,type:{summary:`string`}}},layout:{control:`select`,options:[`horizontal`,`vertical`,`columns`],name:`layout`,description:`How the entries lie: in a row that wraps, one below the other, or in columns of one width.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical' | 'columns'`},defaultValue:{summary:`"horizontal"`}}},minVisible:{control:`number`,name:`minVisible`,description:`The fewest entries that must stay on.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},palette:{control:`select`,options:[`standard`,`brand`,`vivid`,`muted`,`contrast`,`monochrome`,`grayscale`],name:`palette`,description:"The set of colors of the marks: the one of the chart that the legend explains. Without one, it takes `chart.defaultPalette` of the config.",table:{category:`Settings`,type:{summary:`ChartPalette`,detail:`export type ChartPalette = 'standard' | 'brand' | 'vivid' | 'muted' | 'contrast' | 'monochrome' | 'grayscale';`}}},shape:{control:`select`,options:[`square`,`line`,`dot`],name:`shape`,description:`The shape of the swatches: square, line, or dot. An entry with a shape of its own keeps it.`,table:{category:`Settings`,type:{summary:`'square' | 'line' | 'dot'`},defaultValue:{summary:`"square"`}}},showValues:{control:`boolean`,name:`showValues`,description:`Shows the value of each entry after its label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-legend slot ":{name:`default`,description:"The entries: `cf-legend-item` elements. They come after the entries of `items`.",control:!1,table:{category:`Slots`}},"cf-legend event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-legend event cf-change":{name:`cf-change`,description:`When an entry is switched or Show all is chosen. detail: { key, visible, hidden }.`,control:!1,table:{category:`Events`,type:{summary:`SeriesToggleDetail`}}},"cf-legend event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-legend event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-legend event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-legend event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-legend-item arrows":{control:!1,options:[`end`,`start`,`both`,`none`],name:`arrows`,description:`Which ends of a connector have an arrowhead.`,table:{category:`Settings of cf-legend-item`,type:{summary:`'end' | 'start' | 'both' | 'none'`},defaultValue:{summary:`"end"`}}},"cf-legend-item border":{control:!1,options:[`solid`,`dashed`],name:`border`,description:`The border of a group.`,table:{category:`Settings of cf-legend-item`,type:{summary:`'solid' | 'dashed'`},defaultValue:{summary:`"solid"`}}},"cf-legend-item color":{control:!1,name:`color`,description:"The color: a chart color of the brand from 1 to 8, a severity level such as `severity-high`, or the name of a palette color. Without it, a swatch takes the color of its place and a symbol is neutral.",table:{category:`Settings of cf-legend-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-legend-item emphasis":{control:!1,options:[`none`,`strong`,`quiet`],name:`emphasis`,description:`How much a node stands out.`,table:{category:`Settings of cf-legend-item`,type:{summary:`'none' | 'strong' | 'quiet'`},defaultValue:{summary:`"none"`}}},"cf-legend-item icon":{control:!1,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`An icon: the mark of a swatch, in its color, or the icon of a node.`,table:{category:`Settings of cf-legend-item`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},"cf-legend-item label":{control:!1,name:`label`,description:`What the mark means, in 1 to 5 words.`,table:{category:`Settings of cf-legend-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-legend-item line":{control:!1,options:[`solid`,`dashed`,`dotted`],name:`line`,description:`The line of a connector.`,table:{category:`Settings of cf-legend-item`,type:{summary:`'solid' | 'dashed' | 'dotted'`},defaultValue:{summary:`"solid"`}}},"cf-legend-item section":{control:!1,name:`section`,description:`The title of the section of the legend that the entry stands in. Entries with the same title stand together.`,table:{category:`Settings of cf-legend-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-legend-item shape":{control:!1,options:[`square`,`dot`,`line`,`triangle`,`diamond`,`box`,`pill`,`cylinder`,`tube`,`document`,`stack`,`note`],name:`shape`,description:`The shape: of a swatch (square, dot, line, triangle, diamond), or of a node (box, pill, diamond, cylinder, tube, document, stack, note).`,table:{category:`Settings of cf-legend-item`,type:{summary:`'square' | 'dot' | 'line' | 'triangle' | 'diamond' | 'box' | 'pill' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note'`}}},"cf-legend-item state":{control:!1,options:[`open`,`closed`,`broken`],name:`state`,description:`Whether the path of a connector carries anything.`,table:{category:`Settings of cf-legend-item`,type:{summary:`'open' | 'closed' | 'broken'`},defaultValue:{summary:`"open"`}}},"cf-legend-item symbol":{control:!1,options:[`color`,`node`,`connector`,`group`,`step`],name:`symbol`,description:`What the mark is: a swatch of a color, or the symbol of a node, a connector, a group, or the number of a step of a diagram.`,table:{category:`Settings of cf-legend-item`,type:{summary:`LegendSymbol`,detail:`export type LegendSymbol = 'color' | 'node' | 'connector' | 'group' | 'step';`},defaultValue:{summary:`"color"`}}},"cf-legend-item value":{control:!1,name:`value`,description:"The value of the entry, drawn after its label when the legend has `show-values`.",table:{category:`Settings of cf-legend-item`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A legend says what the marks of a chart or a diagram mean: a mark and its label. The entries are a property, tags between the tags of the legend, or both. `items` is \\[{ label, value, color, shape, icon, section, key }]. `color` is a chart color from 1 to 8, a severity level (`severity-critical`, `severity-high`, `severity-medium`, or `severity-low`), or the name of a palette color, for a category that is not a chart series. An entry without a `color` takes the chart color of its position. A `cf-legend-item` tag takes the same settings. A mark is a swatch of a color in a shape, an icon, or the symbol of a diagram: a node, a connector, a group or a step (`symbol`). Entries with the same `section` stand together under that title. With `interactive`, each entry is a button that switches its series off and on: `hidden` holds the keys that are off, and a series keeps its color while it is hidden.\n\n`<cf-legend>` `<cf-legend-item>`"}},confection:{title:`Legend`,guidance:`## When to use

- Name the series of a chart when direct labels on the chart do not fit.
- Show the value of each series next to its name, such as spend by service.
- Explain a map or a diagram that uses color to separate categories.
- Let a reader switch the series of a chart off and on: set \`interactive\`. Each entry is then a button, and the chart listens for \`cf-change\`.
- Say what the shapes, the lines and the frames of a diagram mean: give each entry the \`symbol\` and the settings of the node, the connector or the group that it explains, and group the entries in sections.

## When not to use

- A chart with room for direct labels: label the marks directly.
- The meaning of states: use [\`tag\`](?path=/docs/components-data-display-tag--docs), which carries text and a shape.
- A list of categories on a card: use [\`tag\`](?path=/docs/components-data-display-tag--docs).

## Content rules

1. A label is the series name in the same words as the chart, in sentence case, 1 to 3 words, with no final period.
2. The order of the entries equals the order of the series in the chart.
3. Use at most 8 entries. Group the rest as "Other", which takes color 8.
4. A value uses the same format as the chart data labels and the same unit for every entry.
5. A section has a title of 1 or 2 words, such as "Shapes" and "Lines". Use sections when a legend explains more than one kind of mark.
6. A legend on a diagram has the heading "Legend" and a frame.
7. A chart with more than 3 series adds a second cue to the marks, such as direct labels or patterns, because the swatch color alone does not separate them.

## Accessibility

- 1.4.1 Use of color: the swatch shape separates areas, lines, and points from each other, and the label gives the name. A chart with more than 3 series adds a second cue to the marks.
- 1.4.11 Non-text contrast: every swatch color meets 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.3.1 Info and relationships: the legend is a list, and each section is a list that has the title of the section as its name. The swatch has \`aria-hidden="true"\`. The chart itself carries the text description of its data.
- 4.1.2 Name, role, value: an entry that can be pressed is a button with \`aria-pressed\`. The last series that shows stays on, and a status line says each change.
- 2.5.8 Target size (minimum): a button is at least as tall as a small control.
- In forced colors mode the swatch keeps its color, because the color is the content of the legend.
- ARIA pattern: none.

## Events

Listen on the \`<cf-legend>\` itself:

\`\`\`js
document.querySelector('cf-legend').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): figures shown beside a chart.
- [\`tag\`](?path=/docs/components-data-display-tag--docs): a state in a word, which a legend does not give.`,components:{"cf-legend":{attributes:{framed:`framed`,heading:`heading`,interactive:`interactive`,label:`label`,layout:`layout`,minVisible:`min-visible`,palette:`palette`,shape:`shape`,showValues:`show-values`},defaults:{framed:!1,heading:``,hidden:[],interactive:!1,items:[],layout:`horizontal`,minVisible:1,shape:`square`,showValues:!1}},"cf-legend-item":{attributes:{arrows:`arrows`,border:`border`,color:`color`,emphasis:`emphasis`,icon:`icon`,label:`label`,line:`line`,section:`section`,shape:`shape`,state:`state`,symbol:`symbol`,value:`value`},defaults:{arrows:`end`,border:`solid`,color:``,emphasis:`none`,label:``,line:`solid`,section:``,state:`open`,symbol:`color`,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},j={name:`The legend of a chart`,args:{framed:!1,heading:``,hidden:[],interactive:!1,items:[{key:`compute`,label:`Compute`,value:`$7,900`},{key:`storage`,label:`Storage`,value:`$3,100`},{key:`network`,label:`Network`,value:`$1,480`},{key:`support`,label:`Support`,value:`$640`}],layout:`horizontal`,minVisible:1,shape:`square`,showValues:!1,label:`Spend by service`,innerHTML:``},parameters:{confection:{tag:`cf-legend`}}},M={name:`Entries to press, one switched off, with values and shapes`,args:{framed:!1,heading:``,hidden:[`forecast`],interactive:!0,items:[{key:`actual`,label:`Actual`,value:`$13,120`,shape:`line`},{key:`forecast`,label:`Forecast`,value:`$14,000`,shape:`diamond`},{key:`alerts`,label:`Alerts`,value:`3`,shape:`triangle`},{key:`critical`,label:`Critical findings`,value:`1`,color:`severity-critical`,shape:`dot`},{key:`budget`,label:`Budget`,value:`$15,000`,tone:`neutral`,shape:`line`}],layout:`horizontal`,minVisible:1,shape:`square`,showValues:!0,label:`Measures`,innerHTML:``},parameters:{confection:{tag:`cf-legend`}}},rr={name:`The legend of a diagram, in sections`,args:{framed:!0,heading:`Legend`,hidden:[],interactive:!1,items:[],layout:`columns`,minVisible:1,shape:`square`,showValues:!1,label:`Legend of the diagram`,innerHTML:`<cf-legend-item label="Service" section="Shapes" symbol="node"></cf-legend-item>
<cf-legend-item label="Person" section="Shapes" symbol="node" icon="person"></cf-legend-item>
<cf-legend-item
  label="Data store"
  section="Shapes"
  symbol="node"
  shape="cylinder"
></cf-legend-item>
<cf-legend-item label="Queue" section="Shapes" symbol="node" shape="tube"></cf-legend-item>
<cf-legend-item label="Decision" section="Shapes" symbol="node" shape="diamond"></cf-legend-item>
<cf-legend-item
  label="End"
  section="Shapes"
  symbol="node"
  shape="pill"
  emphasis="strong"
></cf-legend-item>
<cf-legend-item
  label="Run by somebody else"
  section="Shapes"
  symbol="node"
  emphasis="quiet"
  icon="external"
></cf-legend-item>
<cf-legend-item label="Data" section="Lines" symbol="connector"></cf-legend-item>
<cf-legend-item label="Event" section="Lines" symbol="connector" line="dashed"></cf-legend-item>
<cf-legend-item
  label="Both ways"
  section="Lines"
  symbol="connector"
  arrows="both"
></cf-legend-item>
<cf-legend-item
  label="Closed on purpose"
  section="Lines"
  symbol="connector"
  state="closed"
></cf-legend-item>
<cf-legend-item label="Number of a step" section="Lines" symbol="step"></cf-legend-item>
<cf-legend-item label="Network" section="Areas" symbol="group" border="dashed"></cf-legend-item>
<cf-legend-item label="Shop team" section="Areas" symbol="group" color="2"></cf-legend-item>
<cf-legend-item
  label="Has a warning"
  section="Marks"
  icon="warning"
  color="severity-high"
></cf-legend-item>
<cf-legend-item label="Checked" section="Marks" icon="check" color="1"></cf-legend-item>`},parameters:{confection:{tag:`cf-legend`}}},ir=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "The legend of a chart",
  "args": {
    "framed": false,
    "heading": "",
    "hidden": [],
    "interactive": false,
    "items": [
      {
        "key": "compute",
        "label": "Compute",
        "value": "$7,900"
      },
      {
        "key": "storage",
        "label": "Storage",
        "value": "$3,100"
      },
      {
        "key": "network",
        "label": "Network",
        "value": "$1,480"
      },
      {
        "key": "support",
        "label": "Support",
        "value": "$640"
      }
    ],
    "layout": "horizontal",
    "minVisible": 1,
    "shape": "square",
    "showValues": false,
    "label": "Spend by service",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-legend"
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Entries to press, one switched off, with values and shapes",
  "args": {
    "framed": false,
    "heading": "",
    "hidden": [
      "forecast"
    ],
    "interactive": true,
    "items": [
      {
        "key": "actual",
        "label": "Actual",
        "value": "$13,120",
        "shape": "line"
      },
      {
        "key": "forecast",
        "label": "Forecast",
        "value": "$14,000",
        "shape": "diamond"
      },
      {
        "key": "alerts",
        "label": "Alerts",
        "value": "3",
        "shape": "triangle"
      },
      {
        "key": "critical",
        "label": "Critical findings",
        "value": "1",
        "color": "severity-critical",
        "shape": "dot"
      },
      {
        "key": "budget",
        "label": "Budget",
        "value": "$15,000",
        "tone": "neutral",
        "shape": "line"
      }
    ],
    "layout": "horizontal",
    "minVisible": 1,
    "shape": "square",
    "showValues": true,
    "label": "Measures",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-legend"
    }
  }
}`,...M.parameters?.docs?.source}}},rr.parameters={...rr.parameters,docs:{...rr.parameters?.docs,source:{originalSource:`{
  "name": "The legend of a diagram, in sections",
  "args": {
    "framed": true,
    "heading": "Legend",
    "hidden": [],
    "interactive": false,
    "items": [],
    "layout": "columns",
    "minVisible": 1,
    "shape": "square",
    "showValues": false,
    "label": "Legend of the diagram",
    "innerHTML": "<cf-legend-item label=\\"Service\\" section=\\"Shapes\\" symbol=\\"node\\"></cf-legend-item>\\n<cf-legend-item label=\\"Person\\" section=\\"Shapes\\" symbol=\\"node\\" icon=\\"person\\"></cf-legend-item>\\n<cf-legend-item\\n  label=\\"Data store\\"\\n  section=\\"Shapes\\"\\n  symbol=\\"node\\"\\n  shape=\\"cylinder\\"\\n></cf-legend-item>\\n<cf-legend-item label=\\"Queue\\" section=\\"Shapes\\" symbol=\\"node\\" shape=\\"tube\\"></cf-legend-item>\\n<cf-legend-item label=\\"Decision\\" section=\\"Shapes\\" symbol=\\"node\\" shape=\\"diamond\\"></cf-legend-item>\\n<cf-legend-item\\n  label=\\"End\\"\\n  section=\\"Shapes\\"\\n  symbol=\\"node\\"\\n  shape=\\"pill\\"\\n  emphasis=\\"strong\\"\\n></cf-legend-item>\\n<cf-legend-item\\n  label=\\"Run by somebody else\\"\\n  section=\\"Shapes\\"\\n  symbol=\\"node\\"\\n  emphasis=\\"quiet\\"\\n  icon=\\"external\\"\\n></cf-legend-item>\\n<cf-legend-item label=\\"Data\\" section=\\"Lines\\" symbol=\\"connector\\"></cf-legend-item>\\n<cf-legend-item label=\\"Event\\" section=\\"Lines\\" symbol=\\"connector\\" line=\\"dashed\\"></cf-legend-item>\\n<cf-legend-item\\n  label=\\"Both ways\\"\\n  section=\\"Lines\\"\\n  symbol=\\"connector\\"\\n  arrows=\\"both\\"\\n></cf-legend-item>\\n<cf-legend-item\\n  label=\\"Closed on purpose\\"\\n  section=\\"Lines\\"\\n  symbol=\\"connector\\"\\n  state=\\"closed\\"\\n></cf-legend-item>\\n<cf-legend-item label=\\"Number of a step\\" section=\\"Lines\\" symbol=\\"step\\"></cf-legend-item>\\n<cf-legend-item label=\\"Network\\" section=\\"Areas\\" symbol=\\"group\\" border=\\"dashed\\"></cf-legend-item>\\n<cf-legend-item label=\\"Shop team\\" section=\\"Areas\\" symbol=\\"group\\" color=\\"2\\"></cf-legend-item>\\n<cf-legend-item\\n  label=\\"Has a warning\\"\\n  section=\\"Marks\\"\\n  icon=\\"warning\\"\\n  color=\\"severity-high\\"\\n></cf-legend-item>\\n<cf-legend-item label=\\"Checked\\" section=\\"Marks\\" icon=\\"check\\" color=\\"1\\"></cf-legend-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-legend"
    }
  }
}`,...rr.parameters?.docs?.source}}}})))()}var or=e({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>cr,default:()=>sr}),sr,N,P,F,cr;function lr(){return(lr=t((()=>{a(),sr={render:l,id:`components-data-display-marker`,title:`Components/Data display/Marker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A marker is a disc, a square, or a letter in one participant's color that shows whose a place is.

\`.cf-marker\``}},confection:{title:`Marker`,guidance:'## When to use\n\n- Build a component of your own that shows who holds a place, such as the owner of a slot or a place on a floor plan. The marker gives the shapes, the states and the colors. The application adds its own motion and behavior.\n- Name a participant inline in a legend or a sentence, with the `inline` variant.\n- Mark a place in a [`cell-grid`](?path=/docs/components-layout-primitives-cell-grid--docs).\n\n## When not to use\n\n- A series in a chart legend: use [`legend`](?path=/docs/components-data-display-legend--docs).\n- A count or a state on an item: use [`tag`](?path=/docs/components-data-display-tag--docs).\n- A person\'s picture or initials: use [`avatar`](?path=/docs/components-media-avatar--docs).\n- A short label that names a category: use [`tag`](?path=/docs/components-data-display-tag--docs).\n\n## Content rules\n\n1. A `glyph` marker holds one letter or symbol.\n2. A marker that is the only carrier of a fact has an accessible name that states the fact, such as "Reserved by Acme Retail".\n3. A legend line names the participant in text next to the marker.\n\n## Accessibility\n\n- 1.4.1 Use of color: color never carries the meaning alone. A marker that is the only carrier of a fact has `role="img"` and an `aria-label`. A marker inside a named cell has `aria-hidden="true"`, and the cell\'s name states the fact. A legend names each participant in text.\n- 1.4.11 Non-text contrast: the categorical colors meet 3:1 on the page background in both modes. An application that sets its own color checks this.\n- 4.1.2 Name, role, value: `aria-current` marks the current marker.\n- 2.3.3 Animation from interactions: `entering` has no motion under `prefers-reduced-motion: reduce`.\n- ARIA pattern: none. A marker used as an image has `role="img"`.\n\n## Related items\n\n- [`cell-grid`](?path=/docs/components-layout-primitives-cell-grid--docs): the grid of cells that a marker is placed in.\n- [`legend`](?path=/docs/components-data-display-legend--docs): a chart legend, with swatches for chart series.\n- [`tag`](?path=/docs/components-data-display-tag--docs): a count, a state or a category on an item.',components:{},events:[]}}},N={name:`Discs for four participants`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <cf-cell-grid rows="1" columns="4">
    <cf-cell-grid-cell column="1">
      <span
        class="cf-marker cf-marker--participant-1"
        role="img"
        aria-label="Participant 1"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="2">
      <span
        class="cf-marker cf-marker--participant-2"
        role="img"
        aria-label="Participant 2"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="3">
      <span
        class="cf-marker cf-marker--participant-3"
        role="img"
        aria-label="Participant 3"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="4">
      <span
        class="cf-marker cf-marker--participant-4"
        role="img"
        aria-label="Participant 4"
      ></span>
    </cf-cell-grid-cell>
  </cf-cell-grid>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P={name:`Squares and letters`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <cf-cell-grid rows="1" columns="4">
    <cf-cell-grid-cell column="1">
      <span
        class="cf-marker cf-marker--square cf-marker--participant-1"
        role="img"
        aria-label="Participant 1"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="2">
      <span
        class="cf-marker cf-marker--square cf-marker--participant-2"
        role="img"
        aria-label="Participant 2"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="3">
      <span
        class="cf-marker cf-marker--glyph cf-marker--participant-3"
        role="img"
        aria-label="Participant 3"
      >
        A
      </span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="4">
      <span
        class="cf-marker cf-marker--glyph cf-marker--participant-4"
        role="img"
        aria-label="Participant 4"
      >
        B
      </span>
    </cf-cell-grid-cell>
  </cf-cell-grid>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`Outlined, ring, dashed, and preview`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <cf-cell-grid rows="1" columns="4">
    <cf-cell-grid-cell column="1">
      <span
        class="cf-marker cf-marker--outlined cf-marker--participant-1"
        role="img"
        aria-label="Participant 1"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="2">
      <span
        class="cf-marker cf-marker--ring cf-marker--participant-2"
        role="img"
        aria-label="Participant 2"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="3">
      <span
        class="cf-marker cf-marker--ring cf-marker--dashed cf-marker--participant-3"
        role="img"
        aria-label="Participant 3"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="4">
      <span
        class="cf-marker cf-marker--preview cf-marker--participant-4"
        role="img"
        aria-label="Participant 4"
      ></span>
    </cf-cell-grid-cell>
  </cf-cell-grid>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cr=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Discs for four participants",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <cf-cell-grid rows=\\"1\\" columns=\\"4\\">\\n    <cf-cell-grid-cell column=\\"1\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-1\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 1\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"2\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-2\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 2\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"3\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-3\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 3\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"4\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-4\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 4\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n  </cf-cell-grid>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Squares and letters",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <cf-cell-grid rows=\\"1\\" columns=\\"4\\">\\n    <cf-cell-grid-cell column=\\"1\\">\\n      <span\\n        class=\\"cf-marker cf-marker--square cf-marker--participant-1\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 1\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"2\\">\\n      <span\\n        class=\\"cf-marker cf-marker--square cf-marker--participant-2\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 2\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"3\\">\\n      <span\\n        class=\\"cf-marker cf-marker--glyph cf-marker--participant-3\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 3\\"\\n      >\\n        A\\n      </span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"4\\">\\n      <span\\n        class=\\"cf-marker cf-marker--glyph cf-marker--participant-4\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 4\\"\\n      >\\n        B\\n      </span>\\n    </cf-cell-grid-cell>\\n  </cf-cell-grid>\\n</div>"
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
  "name": "Outlined, ring, dashed, and preview",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <cf-cell-grid rows=\\"1\\" columns=\\"4\\">\\n    <cf-cell-grid-cell column=\\"1\\">\\n      <span\\n        class=\\"cf-marker cf-marker--outlined cf-marker--participant-1\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 1\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"2\\">\\n      <span\\n        class=\\"cf-marker cf-marker--ring cf-marker--participant-2\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 2\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"3\\">\\n      <span\\n        class=\\"cf-marker cf-marker--ring cf-marker--dashed cf-marker--participant-3\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 3\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"4\\">\\n      <span\\n        class=\\"cf-marker cf-marker--preview cf-marker--participant-4\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 4\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n  </cf-cell-grid>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}var ur=e({Sample1:()=>I,Sample2:()=>L,Sample3:()=>R,__namedExportsOrder:()=>ei,default:()=>dr}),dr,I,L,R,ei;function ti(){return(ti=t((()=>{a(),dr={render:l,id:`components-data-display-metric-strip`,title:`Components/Data display/Metric strip: cf-metric-strip`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`StatBlockData[]`,detail:`export interface StatBlockData {
  readonly label?: string;
  readonly value?: string;
  readonly unit?: string;
  readonly size?: 'medium' | 'large' | 'display';
  readonly centered?: boolean;
  readonly direction?: ChangeDirection;
  readonly sentiment?: ChangeSentiment;
  readonly delta?: string;
  readonly context?: string;
  readonly href?: string;
  readonly linkText?: string;
  readonly variant?: 'default' | 'on-brand';
}`},defaultValue:{summary:`[]`}}},period:{control:`text`,name:`period`,description:`The period that all items share. It is also the name of the strip for assistive technology.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-metric-strip slot ":{name:`default`,description:"The stat blocks, as [`cf-stat-block`](?path=/docs/components-data-display-stat-block--docs) tags.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A metric strip shows 2 to 4 stat blocks in one bordered strip, with the period they share. The stat blocks are [`cf-stat-block`](?path=/docs/components-data-display-stat-block--docs) tags between the tags, or the `items` property: \\[{ label, value, direction, sentiment, delta, context, href }]. An entry with an `href` has its label as a link that covers the whole item, as in a drill-down.\n\n`<cf-metric-strip>`"}},confection:{title:`Metric strip`,guidance:`## When to use

- Open a report or dashboard with 2 to 4 headline figures, such as projects, spend, findings, and accounts onboarded.
- Compare figures that cover the same period and the same scope.

## When not to use

- One figure: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- Figures that each need a chart or a link: use a [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs) in a [\`card\`](?path=/docs/components-cards-card--docs) for each, in a [\`grid\`](?path=/docs/components-layout-primitives-grid--docs), as the example "Metric card" shows.
- Figures from different periods: use separate stat blocks, each with its own context.
- More than 4 figures: use a [\`table\`](?path=/docs/components-data-display-table--docs).

## Content rules

1. The period names the month, quarter, or Example Company fiscal year and the comparison: "October 2026, compared with September 2026".
2. Every item in the strip uses the same period. Write the comparison in each item's context only when it differs.
3. Order the items from the most important to the least important.
4. Each stat block follows the content rules of [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).

## Accessibility

- 1.3.1 Info and relationships: the strip is a labelled group and the items are list items, so a screen reader announces the number of figures. The list keeps its role when \`list-style: none\` is set because the markup states \`role="list"\`.
- 1.4.1 Use of color: each delta has a direction mark and hidden text, as defined by [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- 1.4.10 Reflow: the strip is 1 column at 320 CSS pixels.
- ARIA pattern: none beyond the group label and the list role.

## Related items

- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): the item that the strip holds.
- [\`card\`](?path=/docs/components-cards-card--docs): the panel around a stat block that has a chart or a link.
- [\`table\`](?path=/docs/components-data-display-table--docs): figures that need more than 4 items or more detail.`,components:{"cf-metric-strip":{attributes:{period:`period`},defaults:{items:[],period:``}}},events:[]}}},I={name:`Entries as a setting`,args:{items:[{label:`Active projects`,value:`128`,direction:`increase`,sentiment:`positive`,delta:`6`,context:`vs last month`},{label:`Monthly spend`,value:`$41,200`,direction:`increase`,sentiment:`negative`,delta:`4.2%`,context:`vs last month`},{label:`Open requests`,value:`17`,direction:`decrease`,sentiment:`positive`,delta:`3`,context:`vs last week`},{label:`Uptime`,value:`99.97`,unit:`%`,direction:`none`}],period:`November 2026`,innerHTML:``},parameters:{confection:{tag:`cf-metric-strip`}}},L={name:`Stat blocks as content`,args:{items:[],period:`Last 7 days`,innerHTML:`<cf-stat-block label="Requests" value="1,204"></cf-stat-block>
<cf-stat-block
  label="Errors"
  value="12"
  direction="decrease"
  sentiment="positive"
  delta="5"
></cf-stat-block>
<cf-stat-block label="Median time" value="240" unit="ms"></cf-stat-block>`},parameters:{confection:{tag:`cf-metric-strip`}}},R={name:`Large blocks with links`,args:{items:[{label:`Revenue`,value:`$2.1M`,size:`large`,href:`#revenue`,direction:`increase`,sentiment:`positive`,delta:`9%`},{label:`Costs`,value:`$1.4M`,size:`large`,href:`#costs`,direction:`increase`,sentiment:`negative`,delta:`2%`}],period:`Q4 2026`,innerHTML:``},parameters:{confection:{tag:`cf-metric-strip`}}},ei=[`Sample1`,`Sample2`,`Sample3`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Entries as a setting",
  "args": {
    "items": [
      {
        "label": "Active projects",
        "value": "128",
        "direction": "increase",
        "sentiment": "positive",
        "delta": "6",
        "context": "vs last month"
      },
      {
        "label": "Monthly spend",
        "value": "$41,200",
        "direction": "increase",
        "sentiment": "negative",
        "delta": "4.2%",
        "context": "vs last month"
      },
      {
        "label": "Open requests",
        "value": "17",
        "direction": "decrease",
        "sentiment": "positive",
        "delta": "3",
        "context": "vs last week"
      },
      {
        "label": "Uptime",
        "value": "99.97",
        "unit": "%",
        "direction": "none"
      }
    ],
    "period": "November 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-metric-strip"
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Stat blocks as content",
  "args": {
    "items": [],
    "period": "Last 7 days",
    "innerHTML": "<cf-stat-block label=\\"Requests\\" value=\\"1,204\\"></cf-stat-block>\\n<cf-stat-block\\n  label=\\"Errors\\"\\n  value=\\"12\\"\\n  direction=\\"decrease\\"\\n  sentiment=\\"positive\\"\\n  delta=\\"5\\"\\n></cf-stat-block>\\n<cf-stat-block label=\\"Median time\\" value=\\"240\\" unit=\\"ms\\"></cf-stat-block>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-metric-strip"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Large blocks with links",
  "args": {
    "items": [
      {
        "label": "Revenue",
        "value": "$2.1M",
        "size": "large",
        "href": "#revenue",
        "direction": "increase",
        "sentiment": "positive",
        "delta": "9%"
      },
      {
        "label": "Costs",
        "value": "$1.4M",
        "size": "large",
        "href": "#costs",
        "direction": "increase",
        "sentiment": "negative",
        "delta": "2%"
      }
    ],
    "period": "Q4 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-metric-strip"
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var ni=e({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>ii,default:()=>ri}),ri,z,B,V,ii;function ai(){return(ai=t((()=>{a(),ri={render:l,id:`components-data-display-ranked-bar-list`,title:`Components/Data display/Ranked bar list: cf-ranked-bar-list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`RankedBarItem[]`,detail:`export interface RankedBarItem {
  readonly label: string;
  readonly value: string;
  readonly percent: number;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The name of the list for assistive technology. The default is "Ranked list".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},numbered:{control:`boolean`,name:`numbered`,description:`Shows the rank number before each item.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`medium`,`small`],name:`size`,description:`The size of the list: medium or small.`,table:{category:`Settings`,type:{summary:`'medium' | 'small'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:"A ranked bar list compares items on one measure: each item has a label, a value, and a bar as wide as its share of the largest item. The list order is the rank order. The items are a property: `items` is \\[{ label, value, percent }]. The value is the figure with its unit, and the percent is the bar width from 0 to 100, where the largest item is 100.\n\n`<cf-ranked-bar-list>`"}},confection:{title:`Ranked bar list`,guidance:`## When to use

- Show the top 5 accounts by monthly cloud spend.
- Show the top services by project count in a small area of a dashboard.

## When not to use

- Items with several measures: use [\`table\`](?path=/docs/components-data-display-table--docs).
- Many items or a chart that needs axes: use [\`chart\`](?path=/docs/components-data-visualization-chart--docs) with horizontal bars.
- One value against a limit: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) with \`measure\`.
- Items with no order: use [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs).

## Content rules

1. Sort the items from the largest to the smallest before they enter the list.
2. The label is the name of the item in sentence case, such as "Harbor Supply Company".
3. The value includes the unit and uses digit grouping: "$98,400" or "212 projects".
4. Show at most 10 items. State in the heading above the list how many items it shows, such as "Top 5 accounts by spend".
5. Every item uses the same unit.

## Accessibility

- 1.3.1 Info and relationships: the list is an \`ol\`, so screen readers announce the rank and the count of items. The bars carry no information that the values do not, and they are hidden from assistive technology.
- 1.4.1 Use of color: the value of each item is written as text.
- 1.4.11 Non-text contrast: the fill meets 3:1 on the track and on the surface in both modes.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- In forced colors mode the bar has an outline and the fill uses the highlight color.
- ARIA pattern: none.

## Related items

- [\`chart\`](?path=/docs/components-data-visualization-chart--docs): a full chart with axes.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): one value against a limit, with \`measure\`.
- [\`table\`](?path=/docs/components-data-display-table--docs): items with several measures.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): pairs with no bars.`,components:{"cf-ranked-bar-list":{attributes:{label:`label`,numbered:`numbered`,size:`size`},defaults:{items:[],label:``,numbered:!1,size:`medium`}}},events:[]}}},z={name:`Ranked by spend`,args:{items:[{label:`storefront-prod`,value:`$12,480`,percent:100},{label:`analytics-prod`,value:`$8,340`,percent:67},{label:`billing-export`,value:`$2,115`,percent:17},{label:`storefront-test`,value:`$1,920`,percent:15},{label:`audit-archive`,value:`$960`,percent:8}],label:`Spend by project`,numbered:!1,size:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-ranked-bar-list`}}},B={name:`Numbered`,args:{items:[{label:`storefront-prod`,value:`$12,480`,percent:100},{label:`analytics-prod`,value:`$8,340`,percent:67},{label:`billing-export`,value:`$2,115`,percent:17},{label:`storefront-test`,value:`$1,920`,percent:15},{label:`audit-archive`,value:`$960`,percent:8}],label:`Top projects`,numbered:!0,size:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-ranked-bar-list`}}},V={name:`Small, short list`,args:{items:[{label:`Desktop`,value:`58%`,percent:58},{label:`Phone`,value:`27%`,percent:27},{label:`Tablet`,value:`9%`,percent:9}],label:`Visits by device`,numbered:!1,size:`small`,innerHTML:``},parameters:{confection:{tag:`cf-ranked-bar-list`}}},ii=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Ranked by spend",
  "args": {
    "items": [
      {
        "label": "storefront-prod",
        "value": "$12,480",
        "percent": 100
      },
      {
        "label": "analytics-prod",
        "value": "$8,340",
        "percent": 67
      },
      {
        "label": "billing-export",
        "value": "$2,115",
        "percent": 17
      },
      {
        "label": "storefront-test",
        "value": "$1,920",
        "percent": 15
      },
      {
        "label": "audit-archive",
        "value": "$960",
        "percent": 8
      }
    ],
    "label": "Spend by project",
    "numbered": false,
    "size": "medium",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-ranked-bar-list"
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Numbered",
  "args": {
    "items": [
      {
        "label": "storefront-prod",
        "value": "$12,480",
        "percent": 100
      },
      {
        "label": "analytics-prod",
        "value": "$8,340",
        "percent": 67
      },
      {
        "label": "billing-export",
        "value": "$2,115",
        "percent": 17
      },
      {
        "label": "storefront-test",
        "value": "$1,920",
        "percent": 15
      },
      {
        "label": "audit-archive",
        "value": "$960",
        "percent": 8
      }
    ],
    "label": "Top projects",
    "numbered": true,
    "size": "medium",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-ranked-bar-list"
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Small, short list",
  "args": {
    "items": [
      {
        "label": "Desktop",
        "value": "58%",
        "percent": 58
      },
      {
        "label": "Phone",
        "value": "27%",
        "percent": 27
      },
      {
        "label": "Tablet",
        "value": "9%",
        "percent": 9
      }
    ],
    "label": "Visits by device",
    "numbered": false,
    "size": "small",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-ranked-bar-list"
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var oi=e({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ci,default:()=>si}),si,H,U,W,ci;function li(){return(li=t((()=>{a(),si={render:l,id:`components-data-display-stat-block`,title:`Components/Data display/Stat block: cf-stat-block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},centered:{control:`boolean`,name:`centered`,description:`Centers the content of the block.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},context:{control:`text`,name:`context`,description:`What the change is compared with.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},delta:{control:`text`,name:`delta`,description:`The change, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},direction:{control:`select`,options:[`increase`,`decrease`,`none`],name:`direction`,description:`Where the figure went: increase, decrease, or none.`,table:{category:`Settings`,type:{summary:`ChangeDirection`,detail:`export type ChangeDirection = 'increase' | 'decrease' | 'none';`},defaultValue:{summary:`"none"`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`What the number counts or measures.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},linkText:{control:`text`,name:`linkText`,description:`The text of a link under the figure, such as "View the cost report". Without it, the label is the link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sentiment:{control:`select`,options:[`positive`,`negative`,`neutral`],name:`sentiment`,description:`Whether the change is good or bad: positive, negative, or neutral.`,table:{category:`Settings`,type:{summary:`ChangeSentiment`,detail:`export type ChangeSentiment = 'positive' | 'negative' | 'neutral';`},defaultValue:{summary:`"neutral"`}}},size:{control:`select`,options:[`medium`,`large`,`display`],name:`size`,description:`The size of the number: medium, large, or display. Display is for the one figure of a slide.`,table:{category:`Settings`,type:{summary:`'medium' | 'large' | 'display'`},defaultValue:{summary:`"medium"`}}},unit:{control:`text`,name:`unit`,description:`The unit after the number.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The number, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`on-brand`],name:`variant`,description:`The look: default, or on-brand for a block that stands on the brand color.`,table:{category:`Settings`,type:{summary:`'default' | 'on-brand'`},defaultValue:{summary:`"default"`}}},"cf-stat-block slot chart":{name:`chart`,description:'A trend chart under the figure, such as a [`cf-chart`](?path=/docs/components-data-visualization-chart--docs) with `display="spark"` or an inline svg with a text alternative. It takes the full width of the block.',control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A stat block shows one number with its label, and optionally its change, what the change is compared with, a trend chart and a link. The label, value, unit, change, and context are attributes. The direction says where the figure went. The sentiment says whether that is good or bad. With `href`, the label is a link that covers the whole block; with `link-text` as well, the link is a line of its own under the figure. Inside a [`cf-card`](?path=/docs/components-cards-card--docs) it is a card of one figure. The display size is for the one figure of a slide.\n\n`<cf-stat-block>`"}},confection:{title:`Stat block`,guidance:`## When to use

- Show the headline figure of a report section, such as total monthly cloud spend.
- Show a count that a reader checks often, such as the number of open security findings.
- Show a value next to its change, such as "1,284 projects, up 12 percent since September".
- Show one headline figure with a small trend and a link to its report, on a dashboard: put the stat block in a [\`card\`](?path=/docs/components-cards-card--docs), as the example "Metric card" shows.
- Show the figures of a slide, as in the example "Metrics slide", or the one figure that is the message of a slide, with \`size="display"\`.

## When not to use

- Several stat blocks in one row that share a period: use [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs).
- A chart that needs axes, a legend, or a data table: use [\`chart-layout\`](?path=/docs/components-data-visualization-chart-layout--docs).
- More than 6 figures on a slide: use the example "Table slide".
- A number that a reader compares across many rows: use [\`table\`](?path=/docs/components-data-display-table--docs).
- A trend over time: use a line or bar chart.

## Content rules

1. The label names the thing counted, in sentence case, with no final period. Good: "Open security findings". Bad: "Findings (open)".
2. The value uses digit grouping and no more than 3 significant digits after rounding: write "1,284", "$4.2M", or "98.6%".
3. The delta states the amount and the unit: "12.4%" or "38 projects". The direction comes from the mark and the hidden text, so the delta text does not repeat "up" or "down".
4. The context names the comparison: "since September", "vs. last Example Company fiscal year", or "source: Cloud Billing".
5. The chart shows at most 24 points and one line. It has no axis, no legend, and no tooltip. Its text alternative states the span and the direction in one sentence: "Monthly cloud spend, November 2025 to October 2026, fell from $498K to $412K".
6. A chart drawn as an svg is 5 wide to 1 high, such as \`viewBox="0 0 160 32"\`, and its line has \`vector-effect: non-scaling-stroke\`, so it keeps its thickness when the block gets wider.
7. The delta carries the change as text. The chart is a supporting picture and never the only place a fact appears.
8. The link text names the report: "View the cost report".
9. At the display size the figure has 8 characters or fewer, such as "$412K", "47", or "18 of 26". A slide has 3 to 6 figures, or 1 at the display size.

## Accessibility

- 1.1.1 Non-text content: the chart is an image with a text alternative that states the span and the trend.
- 1.3.1 Info and relationships: the label is in the same element group as the value and comes first in reading order.
- 1.4.1 Use of color: the delta direction is given by a mark and by hidden text, never by color alone.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. With \`variant="on-brand"\`, [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all).
- 1.4.11 Non-text contrast: the line of the chart meets 3:1 against its background in both modes.
- 2.5.8 Target size (minimum): the link under the figure is at least 24 by 24 CSS pixels.
- 1.4.4 Resize text and 1.4.10 Reflow: the value wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none. The stat block is static text. A chart drawn as an svg uses \`role="img"\` with \`aria-label\`.

## Related items

- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): a row of stat blocks that share a period.
- [\`card\`](?path=/docs/components-cards-card--docs): the panel around a stat block, as in the example "Metric card".
- [\`chart\`](?path=/docs/components-data-visualization-chart--docs) with \`display="spark"\`: the trend chart for the \`chart\` slot.
- [\`tag\`](?path=/docs/components-data-display-tag--docs): a change on its own, for use in a table or a list.`,components:{"cf-stat-block":{attributes:{centered:`centered`,context:`context`,delta:`delta`,direction:`direction`,href:`href`,label:`label`,linkText:`link-text`,sentiment:`sentiment`,size:`size`,unit:`unit`,value:`value`,variant:`variant`},defaults:{centered:!1,context:``,delta:``,direction:`none`,href:``,label:``,linkText:``,sentiment:`neutral`,size:`medium`,unit:``,value:``,variant:`default`}}},events:[]}}},H={name:`A rise that is bad, with a trend chart and a link to the report`,args:{centered:!1,context:`vs last month`,delta:`4.2%`,direction:`increase`,href:`#spend`,label:`Monthly spend`,linkText:`View the cost report`,sentiment:`negative`,size:`medium`,unit:``,value:`$41,200`,variant:`default`,innerHTML:`<svg
  slot="chart"
  viewBox="0 0 160 32"
  role="img"
  aria-label="Spend rose through October"
>
  <path
    d="M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6"
    style="fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke"
  ></path>
</svg>`},parameters:{confection:{tag:`cf-stat-block`}}},U={name:`Large, centered, with a unit and a good fall`,args:{centered:!0,context:`vs last month`,delta:`0.8`,direction:`decrease`,href:``,label:`Time to answer`,linkText:``,sentiment:`positive`,size:`large`,unit:`hours`,value:`3.4`,variant:`default`,innerHTML:``},parameters:{confection:{tag:`cf-stat-block`}}},W={name:`The one figure of a slide, on the brand color`,args:{innerHTML:`<div class="cf-band cf-band--brand cf-band--tight">
  <div class="cf-container">
    <cf-stat-block
      size="display"
      variant="on-brand"
      label="Average days to close a finding"
      value="12"
      direction="increase"
      sentiment="negative"
      delta="Up 3 days"
      context="from September"
    ></cf-stat-block>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ci=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "A rise that is bad, with a trend chart and a link to the report",
  "args": {
    "centered": false,
    "context": "vs last month",
    "delta": "4.2%",
    "direction": "increase",
    "href": "#spend",
    "label": "Monthly spend",
    "linkText": "View the cost report",
    "sentiment": "negative",
    "size": "medium",
    "unit": "",
    "value": "$41,200",
    "variant": "default",
    "innerHTML": "<svg\\n  slot=\\"chart\\"\\n  viewBox=\\"0 0 160 32\\"\\n  role=\\"img\\"\\n  aria-label=\\"Spend rose through October\\"\\n>\\n  <path\\n    d=\\"M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6\\"\\n    style=\\"fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke\\"\\n  ></path>\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-stat-block"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Large, centered, with a unit and a good fall",
  "args": {
    "centered": true,
    "context": "vs last month",
    "delta": "0.8",
    "direction": "decrease",
    "href": "",
    "label": "Time to answer",
    "linkText": "",
    "sentiment": "positive",
    "size": "large",
    "unit": "hours",
    "value": "3.4",
    "variant": "default",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stat-block"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "The one figure of a slide, on the brand color",
  "args": {
    "innerHTML": "<div class=\\"cf-band cf-band--brand cf-band--tight\\">\\n  <div class=\\"cf-container\\">\\n    <cf-stat-block\\n      size=\\"display\\"\\n      variant=\\"on-brand\\"\\n      label=\\"Average days to close a finding\\"\\n      value=\\"12\\"\\n      direction=\\"increase\\"\\n      sentiment=\\"negative\\"\\n      delta=\\"Up 3 days\\"\\n      context=\\"from September\\"\\n    ></cf-stat-block>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ui=e({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>ea,default:()=>di}),di,G,K,q,ea;function ta(){return(ta=t((()=>{a(),di={render:l,id:`components-data-display-status`,title:`Components/Data display/Status: cf-status`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The cause or the time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},form:{control:`select`,options:[`text`,`dot`],name:`form`,description:`How it looks: text (with an icon) or dot (with a small dot).`,table:{category:`Settings`,type:{summary:`StatusForm`,detail:`export type StatusForm = 'text' | 'dot';`},defaultValue:{summary:`"text"`}}},label:{control:`text`,name:`label`,description:"The word for the state, in place of the word that `state` brings.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name of the thing that has the state. It stands before the word.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`operational`,`degraded`,`outage`,`maintenance`,`unknown`],name:`state`,description:`A health state, which brings its word, color and icon: operational, degraded, outage, maintenance, or unknown.`,table:{category:`Settings`,type:{summary:`HealthState`,detail:`export type HealthState = 'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown';`},defaultValue:{summary:`"unknown"`}}},tone:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`tone`,description:"The meaning of the state, which sets the color and the icon: neutral, success, warning, error, or info. Without it, `state` sets them.",table:{category:`Settings`,type:{summary:`StatusTone`,detail:`export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';`}}}},parameters:{docs:{description:{component:'Names the state of one thing, such as a service or a request, in a word with a mark in the color of the state. `form` draws it as text with an icon, or with a dot for a dense list. For a state in a filled shape, use a tag with `mark="tone"`. `state` takes a health state and brings its word in the language of the page, its color and its icon. For any other state, write the word in `label` and choose the `tone`. When the word changes while the page is open, a screen reader says the new one.\n\n`<cf-status>`'}},confection:{title:`Status`,guidance:'## When to use\n\n- `form="text"`: the live state of one service in a header or a card, such as "Cloud storage: Operational".\n- `form="dot"`: the state of each item in a dense list, or a state inside running text.\n\n## When not to use\n\n- A state that a reader scans down a column of a table, or the state of a record beside its title: use [`tag`](?path=/docs/components-data-display-tag--docs) with `mark="tone"`.\n- A count, a category, or a word with no state behind it such as "New": use [`tag`](?path=/docs/components-data-display-tag--docs).\n- A message that explains a problem: use [`inline-message`](?path=/docs/components-feedback-inline-message--docs), [`callout`](?path=/docs/components-callouts-callout--docs) or [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- Work that runs and has no known state: use [`spinner`](?path=/docs/components-feedback-spinner--docs).\n\n## Content rules\n\n1. Use `state` for the health of a system. It writes Operational, Degraded, Outage, Maintenance or Unknown in the language of the page.\n2. Write any other state in `label`, in 1 to 3 words in sentence case: "Waiting for approval", "Approved". Use the same word and the same `tone` for the same state in every product.\n3. Use "Unknown" only when a check gave no result.\n4. Put the cause or the time in `detail` and not in the word. Give a time with its time zone: "Checked 10:42 AM UTC".\n\n## Accessibility\n\n- 1.4.1 Use of color: the word names the state. As text, each tone also has an icon of its own shape.\n- 1.4.3 Contrast (minimum): the words meet 4.5:1 in both modes. 1.4.11 Non-text contrast: the mark meets 3:1.\n- 1.3.1 Info and relationships: the mark is decoration and is hidden from a screen reader.\n- 4.1.3 Status messages: a new word is announced once through a `role="status"` region, with the name before it. The first word is silent.\n- 2.2.2 Pause, stop, hide: after a change, a ring around the icon or the dot grows once and ends. It is off under reduced motion.\n\n## Related items\n\n- [`tag`](?path=/docs/components-data-display-tag--docs): a state in a filled shape, a count, or a category.\n- [`timeline`](?path=/docs/components-data-display-timeline--docs): what happened in an incident, step by step.',components:{"cf-status":{attributes:{detail:`detail`,form:`form`,label:`label`,name:`name`,state:`state`,tone:`tone`},defaults:{detail:``,form:`text`,label:``,name:``,state:`unknown`}}},events:[]}}},G={name:`Text with an icon`,args:{detail:`Reports may take longer than usual.`,form:`text`,label:``,name:`Cost reports`,state:`degraded`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},K={name:`A dot, for a dense list`,args:{detail:`No incidents in 30 days`,form:`dot`,label:``,name:``,state:`operational`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},q={name:`A word and a tone of your own`,args:{detail:``,form:`text`,label:`Waiting for approval`,name:`Request 412`,state:`unknown`,tone:`warning`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},ea=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Text with an icon",
  "args": {
    "detail": "Reports may take longer than usual.",
    "form": "text",
    "label": "",
    "name": "Cost reports",
    "state": "degraded",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "A dot, for a dense list",
  "args": {
    "detail": "No incidents in 30 days",
    "form": "dot",
    "label": "",
    "name": "",
    "state": "operational",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "A word and a tone of your own",
  "args": {
    "detail": "",
    "form": "text",
    "label": "Waiting for approval",
    "name": "Request 412",
    "state": "unknown",
    "tone": "warning",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var na=e({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>ra}),ra,J,Y,X,ia;function aa(){return(aa=t((()=>{a(),ra={render:l,id:`components-data-display-table`,title:`Components/Data display/Table: cf-table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The caption that names the table.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},captionEnd:{control:`boolean`,name:`captionEnd`,description:`Puts the caption at the end of the table.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},captionNote:{control:`text`,name:`captionNote`,description:`A note on the unit, the period, or the source, under the caption.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`TableColumn[]`,detail:`export interface TableColumn {
  readonly label: string;
  readonly numeric?: boolean;
}`},defaultValue:{summary:`[]`}}},compact:{control:`boolean`,name:`compact`,description:`Uses less space for each row.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fillCells:{control:`boolean`,name:`fillCells`,description:`Fills each cell that has a tone with the color of the tone, in place of a tag in the cell.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the scroll region. The default is the caption followed by "scrollable".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`TableCell[][]`,detail:`export type TableCell =
  | string
  | number
  | null
  | undefined
  | {
      readonly text?: string;
      readonly tone?: StatusTone;
      readonly icon?: IconName;
      readonly iconOnly?: boolean;
      readonly direction?: ChangeDirection;
      readonly sentiment?: ChangeSentiment;
      readonly amount?: string;
      readonly href?: string;
      readonly slot?: string;
    };`},defaultValue:{summary:`[]`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonRows:{control:`number`,name:`skeletonRows`,description:`The number of rows that the skeleton draws while it is a skeleton. The default is 5.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},stacked:{control:`boolean`,name:`stacked`,description:`Draws each row as a block on a narrow page.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},striped:{control:`boolean`,name:`striped`,description:`Shades every second row.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},subtotal:{control:`boolean`,name:`subtotal`,description:`Draws the totals row as a subtotal.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},totals:{control:`object`,name:`totals`,description:`The values of the totals row, one for each column.`,table:{category:`Settings`,type:{summary:`TableCell[]`,detail:`export type TableCell =
  | string
  | number
  | null
  | undefined
  | {
      readonly text?: string;
      readonly tone?: StatusTone;
      readonly icon?: IconName;
      readonly iconOnly?: boolean;
      readonly direction?: ChangeDirection;
      readonly sentiment?: ChangeSentiment;
      readonly amount?: string;
      readonly href?: string;
      readonly slot?: string;
    };`},defaultValue:{summary:`[]`}}},totalsLabel:{control:`text`,name:`totalsLabel`,description:`The header of the totals row.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-table event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-table event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-table event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-table event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-table event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-table method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A table shows rows and columns of read-only data under a header row. The caption, its note, and the label of the totals row are attributes. The column names, the rows, and the values of the totals row are properties. `columns` is \\[{ label, numeric }]. `rows` is an array of rows, and a row is an array of cells, one for each column. The first cell of a row names the row. A cell is a text, a number, or an object: `{ text, tone }` is a tag (`neutral`, `info`, `success`, `warning`, or `error`), `{ amount, direction, sentiment }` is a tag with the direction of the change, `{ text, href }` is a link, and `{ slot }` holds a tag or other content of your own. `totals` is the values of the totals row for the columns after the first. With `fill-cells`, a cell with a `tone` is filled with the color of the tone, for a table whose cells say a state for each pair of a row and a column. Its `icon` stands before its text, and `iconOnly` shows the icon alone: the text is still read aloud. A cell that holds a tag, a control, or a chart names a slot, and the children of the table that have that slot name are drawn in the cell. Name the slot `<column>-<row>`, for example `status-api-gateway`, so that the markup reads as a table. Children with the same slot name share the cell. A slot name that no cell uses draws nothing. For example, the cell `{ slot: 'action-api-gateway' }` shows `<cf-button slot=\"action-api-gateway\">Restart</cf-button>`. The slot names are chosen by the author, so the element declares no named slot.\n\n`<cf-table>`"}},confection:{title:`Table`,guidance:'## When to use\n\n- Show records that a reader compares across columns, such as service workloads by account with cost and status.\n- Show a short list of figures with a total, such as monthly cost by account.\n- Show a state for each pair of a row and a column, such as each requirement for each product, with `fill-cells`.\n- Publish tabular data in a document or on a page, where each cell has a column name and a row name.\n\n## When not to use\n\n- A table that a reader sorts, filters, selects from, or pages through: use the interactive [`data-table`](?path=/docs/components-data-display-data-table--docs) component.\n- A single figure with its change: use [`stat-block`](?path=/docs/components-data-display-stat-block--docs).\n- Layout of page content: use [`grid`](?path=/docs/components-layout-primitives-grid--docs) or [`stack`](?path=/docs/components-layout-primitives-stack--docs). A table holds data only.\n- A trend or a comparison across time: use a chart.\n\n## Content rules\n\n1. The caption names the subject and the period: "Service workloads by account, October 2026". It has no final period. `caption-note` adds one sentence on the unit, the period, or the source: "Amounts in US dollars. Source: billing export."\n2. A column name is 1 to 3 words in sentence case. It names the data and puts the unit in the name when every cell shares it: "Monthly cost (USD)".\n3. A cell holds one value. Write numbers with digit grouping and the same number of decimals down a column. A column with `numeric` aligns them at the end, in digits of equal width. An identifier, such as a project number, is no such number.\n4. An empty cell is empty. Do not write "N/A" or a dash unless the reader needs to know the value is missing.\n5. The last row, from `totals-label` and `totals`, states a total that the rows above add up to and says which: "Total, 5 workloads". `subtotal` makes it a subtotal. A column with no total stays empty.\n6. With `fill-cells`, name the states in a legend above the table. Give each state its own tone and icon, and a word of one or two words. `iconOnly` suits the state that most cells have, so that the others stand out.\n7. The name of the wrapper repeats the caption and adds "scrollable". The `label` attribute replaces it.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the table draws a `caption`, `th` with `scope`, and `td`. In the stacked form it repeats the table roles on each element, because a block display removes table semantics in some browsers.\n- 1.4.1 Use of color: a status in a cell is given by text and a shape ([`tag`](?path=/docs/components-data-display-tag--docs)), never by color alone. A filled cell has an icon and a word, and with `iconOnly` the word is read aloud. Stripes carry no meaning.\n- 1.4.3 Contrast (minimum): header text meets 4.5:1 on [`color.background.surface-subtle`](?path=/story/tokens-colors--all) in both modes.\n- 1.4.10 Reflow: the wrapper scrolls a wide table inside itself, so the page does not scroll in 2 directions at 320 CSS pixels. The scroll region is focusable, so a keyboard user can scroll it (2.1.1 Keyboard).\n- 1.4.4 Resize text and 1.4.12 Text spacing: cells grow with their text.\n- ARIA pattern: none for the table. The wrapper is a labelled region.\n\n## Events\n\nListen on the `<cf-table>` itself:\n\n```js\ndocument.querySelector(\'cf-table\').addEventListener(\'cf-blur\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`figure-and-caption`](?path=/docs/components-content-figure-and-caption--docs): the caption of a chart or an image.\n- [`tag`](?path=/docs/components-data-display-tag--docs): a state, a count or a change in a cell.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs): the interactive table.',components:{"cf-table":{attributes:{caption:`caption`,captionEnd:`caption-end`,captionNote:`caption-note`,compact:`compact`,fillCells:`fill-cells`,label:`label`,skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,stacked:`stacked`,striped:`striped`,subtotal:`subtotal`,totalsLabel:`totals-label`},defaults:{caption:``,captionEnd:!1,captionNote:``,columns:[],compact:!1,fillCells:!1,label:``,rows:[],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!1,subtotal:!1,totals:[],totalsLabel:``}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},J={name:`States, changes and a subtotal`,args:{caption:`Cost by workload`,captionEnd:!1,captionNote:`Monthly costs in US dollars, November 2026`,columns:[{label:`Workload`},{label:`Status`},{label:`Change`},{label:`Monthly cost`,numeric:!0}],compact:!1,fillCells:!1,label:``,rows:[[`storefront-prod`,{text:`Healthy`,tone:`success`},{amount:`4.2%`,direction:`increase`,sentiment:`negative`},`$12,480`],[`analytics-prod`,{text:`Degraded`,tone:`warning`},{amount:`1.1%`,direction:`decrease`,sentiment:`positive`},`$8,340`],[`billing-export`,{text:`Healthy`,tone:`success`},{amount:`0%`,direction:`none`},`$2,115`],[`audit-archive`,{text:`Failed`,tone:`error`},{amount:`12%`,direction:`increase`,sentiment:`negative`},`$960`]],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!1,subtotal:!0,totals:[``,``,`$23,895`],totalsLabel:`Subtotal, 4 workloads`,innerHTML:``},parameters:{confection:{tag:`cf-table`}}},Y={name:`Compact and striped with a total`,args:{caption:`Cost by workload`,captionEnd:!1,captionNote:``,columns:[{label:`Workload`},{label:`Owner`},{label:`Monthly cost`,numeric:!0}],compact:!0,fillCells:!1,label:``,rows:[[`storefront-prod`,`Records team`,`$12,480`],[`analytics-prod`,`Data team`,`$8,340`],[`billing-export`,`Finance team`,`$2,115`],[`audit-archive`,`Security team`,`$960`]],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!0,subtotal:!1,totals:[``,`$23,895`],totalsLabel:`Total`,innerHTML:``},parameters:{confection:{tag:`cf-table`}}},X={name:`Links, a slot cell, caption at the end`,args:{caption:`Workloads`,captionEnd:!0,captionNote:``,columns:[{label:`Workload`},{label:`Region`},{label:`Action`}],compact:!1,fillCells:!1,label:``,rows:[[{text:`storefront-prod`,href:`#storefront-prod`},`us-east`,{slot:`action-storefront-prod`}],[{text:`analytics-prod`,href:`#analytics-prod`},`eu-west`,{slot:`action-analytics-prod`}],[{text:`billing-export`,href:`#billing-export`},`us-central`,{slot:`action-billing-export`}]],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!1,subtotal:!1,totals:[],totalsLabel:``,innerHTML:`<cf-button slot="action-storefront-prod" size="sm">Restart</cf-button>
<cf-button slot="action-analytics-prod" size="sm">Restart</cf-button>
<cf-button slot="action-billing-export" size="sm">Restart</cf-button>`},parameters:{confection:{tag:`cf-table`}}},ia=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "States, changes and a subtotal",
  "args": {
    "caption": "Cost by workload",
    "captionEnd": false,
    "captionNote": "Monthly costs in US dollars, November 2026",
    "columns": [
      {
        "label": "Workload"
      },
      {
        "label": "Status"
      },
      {
        "label": "Change"
      },
      {
        "label": "Monthly cost",
        "numeric": true
      }
    ],
    "compact": false,
    "fillCells": false,
    "label": "",
    "rows": [
      [
        "storefront-prod",
        {
          "text": "Healthy",
          "tone": "success"
        },
        {
          "amount": "4.2%",
          "direction": "increase",
          "sentiment": "negative"
        },
        "$12,480"
      ],
      [
        "analytics-prod",
        {
          "text": "Degraded",
          "tone": "warning"
        },
        {
          "amount": "1.1%",
          "direction": "decrease",
          "sentiment": "positive"
        },
        "$8,340"
      ],
      [
        "billing-export",
        {
          "text": "Healthy",
          "tone": "success"
        },
        {
          "amount": "0%",
          "direction": "none"
        },
        "$2,115"
      ],
      [
        "audit-archive",
        {
          "text": "Failed",
          "tone": "error"
        },
        {
          "amount": "12%",
          "direction": "increase",
          "sentiment": "negative"
        },
        "$960"
      ]
    ],
    "skeletonActive": false,
    "skeletonRows": 5,
    "stacked": false,
    "striped": false,
    "subtotal": true,
    "totals": [
      "",
      "",
      "$23,895"
    ],
    "totalsLabel": "Subtotal, 4 workloads",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-table"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Compact and striped with a total",
  "args": {
    "caption": "Cost by workload",
    "captionEnd": false,
    "captionNote": "",
    "columns": [
      {
        "label": "Workload"
      },
      {
        "label": "Owner"
      },
      {
        "label": "Monthly cost",
        "numeric": true
      }
    ],
    "compact": true,
    "fillCells": false,
    "label": "",
    "rows": [
      [
        "storefront-prod",
        "Records team",
        "$12,480"
      ],
      [
        "analytics-prod",
        "Data team",
        "$8,340"
      ],
      [
        "billing-export",
        "Finance team",
        "$2,115"
      ],
      [
        "audit-archive",
        "Security team",
        "$960"
      ]
    ],
    "skeletonActive": false,
    "skeletonRows": 5,
    "stacked": false,
    "striped": true,
    "subtotal": false,
    "totals": [
      "",
      "$23,895"
    ],
    "totalsLabel": "Total",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-table"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Links, a slot cell, caption at the end",
  "args": {
    "caption": "Workloads",
    "captionEnd": true,
    "captionNote": "",
    "columns": [
      {
        "label": "Workload"
      },
      {
        "label": "Region"
      },
      {
        "label": "Action"
      }
    ],
    "compact": false,
    "fillCells": false,
    "label": "",
    "rows": [
      [
        {
          "text": "storefront-prod",
          "href": "#storefront-prod"
        },
        "us-east",
        {
          "slot": "action-storefront-prod"
        }
      ],
      [
        {
          "text": "analytics-prod",
          "href": "#analytics-prod"
        },
        "eu-west",
        {
          "slot": "action-analytics-prod"
        }
      ],
      [
        {
          "text": "billing-export",
          "href": "#billing-export"
        },
        "us-central",
        {
          "slot": "action-billing-export"
        }
      ]
    ],
    "skeletonActive": false,
    "skeletonRows": 5,
    "stacked": false,
    "striped": false,
    "subtotal": false,
    "totals": [],
    "totalsLabel": "",
    "innerHTML": "<cf-button slot=\\"action-storefront-prod\\" size=\\"sm\\">Restart</cf-button>\\n<cf-button slot=\\"action-analytics-prod\\" size=\\"sm\\">Restart</cf-button>\\n<cf-button slot=\\"action-billing-export\\" size=\\"sm\\">Restart</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-table"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var oa=e({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=t((()=>{a(),sa={render:l,id:`components-data-display-tag`,title:`Components/Data display/Tag: cf-tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},clickable:{control:`boolean`,name:`clickable`,description:`Makes the tag a button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`text`,name:`color`,description:`The name of a palette color, such as charcoal-20, in place of the color of the tone.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},count:{control:`number`,name:`count`,description:`The number to show. It takes the place of the word.`,table:{category:`Settings`,type:{summary:`number`}}},counts:{control:`text`,name:`counts`,description:`What the number counts, such as "open findings". A screen reader says it, and it is not shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},href:{control:`text`,name:`href`,description:`Makes the tag a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon before the label.`,table:{category:`Settings`,type:{summary:`IconName | ''`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word, when it shows no count.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},mark:{control:`select`,options:[`none`,`tone`,`increase`,`decrease`,`unchanged`],name:`mark`,description:`The shape before the word: none, tone (a shape of its own for each tone, for a state), increase, decrease, or unchanged (for a change).`,table:{category:`Settings`,type:{summary:`TagMark`,detail:`export type TagMark = 'none' | 'tone' | 'increase' | 'decrease' | 'unchanged';`},defaultValue:{summary:`"none"`}}},max:{control:`number`,name:`max`,description:`The highest number it shows. A higher count is shown as this number and a plus sign.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`99`}}},removable:{control:`boolean`,name:`removable`,description:`Shows a button at the end that asks the page to remove the tag.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`medium`,`small`],name:`size`,description:`The size: medium or small.`,table:{category:`Settings`,type:{summary:`'medium' | 'small'`},defaultValue:{summary:`"medium"`}}},solid:{control:`boolean`,name:`solid`,description:`Fills the tag with the strong color of its tone, for the one that matters most.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},tone:{control:`select`,options:[`error`,`info`,`neutral`,`success`,`warning`,`brand`],name:`tone`,description:`The meaning, which sets the color: neutral, brand, success, warning, error, or info.`,table:{category:`Settings`,type:{summary:`TagTone`,detail:`export type TagTone = StatusTone | 'brand';`},defaultValue:{summary:`"neutral"`}}},"cf-tag event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tag event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-tag event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tag event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tag event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tag event cf-remove":{name:`cf-remove`,description:"When the user presses the remove button. `detail.label` is the label of the tag.",control:!1,table:{category:`Events`,type:{summary:`{ label: string; }`}}}},parameters:{docs:{description:{component:'A tag is a word or a count in a small filled shape. It names a category such as "Records team", a stage such as "Beta", or a state such as "Approved"; it counts, such as 47 beside "Findings"; and it says how a figure changed, such as "12.4%" with a triangle that points up. `tone` sets the color by its meaning, and `color` takes a color of the palette. `mark` puts a shape before the word: the shape of the tone for a state, or the direction of a change. `clickable` makes the tag a button, and `href` makes it a link. `removable` adds a button that asks the page to remove the tag: the page takes it away and moves the focus to the next one.\n\n`<cf-tag>`'}},confection:{title:`Tag`,guidance:'## When to use\n\n- A category of an item, such as its team, its service or its due date.\n- The state of a record, such as "Approved" or "In review", beside its title or down a column of a table: use `tone` with `mark="tone"`.\n- A count beside a heading, a tab or a name, such as 47 open findings: use `count`.\n- How a figure changed, such as 12.4% more than last month: use `mark` with `increase`, `decrease` or `unchanged`.\n- The stage of a service that is not finished, such as an alpha, a beta or a pilot: use `solid`, beside a sentence that says what it means for the reader.\n- A choice that a reader can take away, such as a topic added to a record: use `removable`.\n- A way to everything with the same tag: use `href`, or `clickable` when the page stays.\n\n## When not to use\n\n- The live health of a service, which a screen reader must hear when it changes: use [`status`](?path=/docs/components-data-display-status--docs).\n- A figure that is the main thing on a card: use [`stat-block`](?path=/docs/components-data-display-stat-block--docs), which also shows its change.\n- A message that needs a sentence: use [`callout`](?path=/docs/components-callouts-callout--docs).\n- The filters of a list: use [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs).\n- A field that takes several values: use [`multiselect`](?path=/docs/components-inputs-multiselect--docs).\n- A choice that stays on or off: use [`button-group`](?path=/docs/components-actions-button-group--docs) with `selection`, or a checkbox.\n\n## Content rules\n\n1. A label is 1 to 4 words in sentence case with no final period. A name keeps its own capital letters: "Harbor Supply Company".\n2. Use the same word, tone and icon for the same thing everywhere.\n3. Give a count as a number in `count`: the tag writes the number marks of the page and cuts a count above `max`. Say what is counted in `counts`, in the plural: "open findings". Leave the tag out when the count is 0, unless 0 is the answer that the reader needs.\n4. For a change, the label is the amount with its unit: "12.4%" or "38 orders". Leave out "up" and "down". Set the tone from what the change means to the reader: fewer failures is a success. Name the period beside it.\n5. Use `solid` for one tag in a view at most, the one that matters most.\n6. A stage stands before a sentence about it: "This is a new service. Your feedback will help us improve it."\n\n## Accessibility\n\n- 1.4.1 Use of color: the tag always holds text. With `mark="tone"` each tone has a shape of its own, and each direction of a change has one too.\n- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes. 1.4.11 Non-text contrast: the mark meets 3:1.\n- 1.3.1 Info and relationships: a screen reader hears "Increase" or "Decrease" before the amount, and the whole count with what it counts, also when the tag shows "99+". Put a group of tags in a `ul` with `role="list"` when it matters how many there are.\n- 2.1.1 Keyboard: the label of a tag with `clickable` or `href` and the remove button are each a stop of the Tab key.\n- 2.4.3 Focus order: when the page removes a tag, it moves the focus to the next tag, or to the field when none is left.\n- 2.5.8 Target size (minimum): the label and the remove button are at least 24 by 24 px.\n- 4.1.2 Name, role, value: the name of the remove button is "Remove" and the label.\n- ARIA pattern: none. A tag that has no action is not focusable, and a change of its word is not announced.\n\n## Events\n\nListen on the `<cf-tag>` itself:\n\n```js\ndocument.querySelector(\'cf-tag\').addEventListener(\'cf-remove\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`status`](?path=/docs/components-data-display-status--docs): the live health of a service.\n- [`stat-block`](?path=/docs/components-data-display-stat-block--docs): a count or a change as the main figure.\n- [`marker`](?path=/docs/components-data-display-marker--docs): a number or a letter that points at a place.\n- [`table`](?path=/docs/components-data-display-table--docs): a cell draws a tag from `{ text, tone }`, and from `{ amount, direction, sentiment }`.\n- [`cluster`](?path=/docs/components-layout-primitives-cluster--docs): the layout for a group of tags.',components:{"cf-tag":{attributes:{clickable:`clickable`,color:`color`,count:`count`,counts:`counts`,href:`href`,iconName:`icon-name`,label:`label`,mark:`mark`,max:`max`,removable:`removable`,size:`size`,solid:`solid`,tone:`tone`},defaults:{clickable:!1,color:``,counts:``,iconName:``,label:``,mark:`none`,max:99,removable:!1,size:`medium`,solid:!1,tone:`neutral`}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-remove`]}}},Z={name:`A category that can be removed`,args:{clickable:!1,color:``,counts:``,iconName:`shield`,label:`Records team`,mark:`none`,max:99,removable:!0,size:`medium`,solid:!1,tone:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},Q={name:`States, and changes of a figure`,args:{innerHTML:`<div class="cf-stack">
  <div class="cf-cluster">
    <cf-tag tone="success" mark="tone" label="Approved"></cf-tag>
    <cf-tag tone="warning" mark="tone" label="Waiting for approval"></cf-tag>
    <cf-tag tone="error" mark="tone" label="Declined"></cf-tag>
    <cf-tag tone="info" mark="tone" label="In review"></cf-tag>
    <cf-tag mark="tone" label="Draft"></cf-tag>
  </div>
  <div class="cf-cluster">
    <cf-tag tone="success" mark="increase" label="12.4%"></cf-tag>
    <cf-tag tone="error" mark="decrease" label="38 orders"></cf-tag>
    <cf-tag mark="unchanged" label="0%"></cf-tag>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},$={name:`Counts, a stage that stands out, and one to press`,args:{innerHTML:`<div class="cf-cluster">
  <cf-tag count="47" counts="open findings" size="small"></cf-tag>
  <cf-tag
    count="1204"
    max="999"
    counts="failed jobs"
    tone="error"
    size="small"
    solid
  ></cf-tag>
  <cf-tag tone="brand" solid label="Beta"></cf-tag>
  <cf-tag
    label="Due in March"
    color="charcoal-20"
    icon-name="calendar"
    clickable
  ></cf-tag>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "A category that can be removed",
  "args": {
    "clickable": false,
    "color": "",
    "counts": "",
    "iconName": "shield",
    "label": "Records team",
    "mark": "none",
    "max": 99,
    "removable": true,
    "size": "medium",
    "solid": false,
    "tone": "neutral",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "States, and changes of a figure",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <div class=\\"cf-cluster\\">\\n    <cf-tag tone=\\"success\\" mark=\\"tone\\" label=\\"Approved\\"></cf-tag>\\n    <cf-tag tone=\\"warning\\" mark=\\"tone\\" label=\\"Waiting for approval\\"></cf-tag>\\n    <cf-tag tone=\\"error\\" mark=\\"tone\\" label=\\"Declined\\"></cf-tag>\\n    <cf-tag tone=\\"info\\" mark=\\"tone\\" label=\\"In review\\"></cf-tag>\\n    <cf-tag mark=\\"tone\\" label=\\"Draft\\"></cf-tag>\\n  </div>\\n  <div class=\\"cf-cluster\\">\\n    <cf-tag tone=\\"success\\" mark=\\"increase\\" label=\\"12.4%\\"></cf-tag>\\n    <cf-tag tone=\\"error\\" mark=\\"decrease\\" label=\\"38 orders\\"></cf-tag>\\n    <cf-tag mark=\\"unchanged\\" label=\\"0%\\"></cf-tag>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Counts, a stage that stands out, and one to press",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <cf-tag count=\\"47\\" counts=\\"open findings\\" size=\\"small\\"></cf-tag>\\n  <cf-tag\\n    count=\\"1204\\"\\n    max=\\"999\\"\\n    counts=\\"failed jobs\\"\\n    tone=\\"error\\"\\n    size=\\"small\\"\\n    solid\\n  ></cf-tag>\\n  <cf-tag tone=\\"brand\\" solid label=\\"Beta\\"></cf-tag>\\n  <cf-tag\\n    label=\\"Due in March\\"\\n    color=\\"charcoal-20\\"\\n    icon-name=\\"calendar\\"\\n    clickable\\n  ></cf-tag>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var ua=e({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=t((()=>{a(),da={render:l,id:`components-data-display-timeline`,title:`Components/Data display/Timeline: cf-timeline cf-timeline-event`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},alternate:{control:`boolean`,name:`alternate`,description:`The events change sides, one after the other: before and after a vertical line, above and below a horizontal one.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},events:{control:`object`,name:`events`,description:`The events to show, as a list. Events with plain text detail, drawn before the events between the tags.`,table:{category:`Settings`,type:{summary:`TimelineEvent[]`,detail:`export interface TimelineEvent {
  readonly heading: string;
  /** When it happened, as the text to show. */
  readonly time?: string;
  /** The same moment for a machine to read, such as "2026-10-30". */
  readonly datetime?: string;
  readonly status?: TimelineStatus;
  readonly detail?: string;
}`},defaultValue:{summary:`[]`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},orientation:{control:`select`,options:[`vertical`,`horizontal`],name:`orientation`,description:`The direction of the line: from top to bottom, or along the row. A horizontal line goes on in a new row when the events do not fit in one.`,table:{category:`Settings`,type:{summary:`'vertical' | 'horizontal'`},defaultValue:{summary:`"vertical"`}}},"cf-timeline slot ":{name:`default`,description:"The events: `cf-timeline-event` elements.",control:!1,table:{category:`Slots`}},"cf-timeline-event datetime":{control:!1,name:`datetime`,description:`The same moment for a machine to read, such as "2026-10-30" or "2026-10-30T09:42".`,table:{category:`Settings of cf-timeline-event`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-timeline-event heading":{control:!1,name:`heading`,description:`The text of the heading. It says what happened.`,table:{category:`Settings of cf-timeline-event`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-timeline-event status":{control:!1,options:[`neutral`,`info`,`success`,`warning`,`error`,`upcoming`],name:`status`,description:`The kind of event, which sets its mark: neutral, info, success, warning, error, or upcoming.`,table:{category:`Settings of cf-timeline-event`,type:{summary:`TimelineStatus`,detail:`export type TimelineStatus = 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'upcoming';`},defaultValue:{summary:`"neutral"`}}},"cf-timeline-event time":{control:!1,name:`time`,description:`When it happened, as the text to show.`,table:{category:`Settings of cf-timeline-event`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-timeline-event slot ":{name:`default`,description:`The detail of the event: what changed, who did it, or a link to more.`,control:!1,table:{category:`Slots of cf-timeline-event`}}},parameters:{docs:{description:{component:"A timeline shows events in the order they happened, joined by a line. Each event is a `cf-timeline-event` between the tags, with its title as the `heading` attribute, when it happened as the `time` attribute, and its detail as the content. A list of events with plain text detail can also be set with the `events` property. Where there is room, the time is on the other side of the line from the text of its event. In a narrow place every timeline is vertical, with the time above the heading.\n\n`<cf-timeline>` `<cf-timeline-event>`"}},confection:{title:`Timeline`,guidance:`## When to use

- Show what happened to one thing, and when: a request, an order, a case, or an outage.
- Show events that have happened together with the next ones that are planned.

## When not to use

- The reader has to do the steps: use [\`process-list\`](?path=/docs/components-content-process-list--docs).
- The reader is moving through the steps now: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The events have a start and an end, and the length matters: use [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs).
- The reader compares or sorts many events: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. Say what happened in the heading: "Request approved". The mark on the line only repeats it.
2. Keep one order for the whole list. Put the newest event first when the reader wants the current state, and the oldest first when the reader wants the story.
3. Write every time in the same form. Give the time of day only when the events are on one day, and then name the day in the heading above the list.
4. Give the \`datetime\` of each event as well as the text of its time.
5. Keep the detail to 1 or 2 sentences, and link to the rest.
6. Show about 10 events. Link to a page with all of them when there are more.
7. Use the success, warning, and error marks for the events that matter. A list where every event has one says nothing.
8. Use \`orientation="horizontal"\` for a few events with short text, such as the milestones of a year. Use the vertical line for a history that grows.
9. Use \`alternate\` on a wide page where the timeline stands alone. A reader scans a long list faster when all the text is on one side.

## Accessibility

- 1.3.1 Info and relationships: the markup is an \`ol\`, and \`role="list"\` keeps the list semantics when the list style is removed. Each title is a real heading. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline. Each time is a \`time\` element.
- 1.3.2 Meaningful sequence: the time comes before the heading, and the events keep their order, in every direction and at every width. With \`alternate\`, only the place on the screen changes.
- 1.4.1 Use of color: each kind of event has its own shape, and the heading names the event. The marks are hidden from screen readers.
- 1.4.3 Contrast (minimum): the time, title, and detail meet 4.5:1 in both modes.
- 1.4.10 Reflow: where the list is narrower than 600 px, every timeline is vertical, with the time above the heading. A horizontal line goes on in a new row when its events do not fit in one.
- ARIA pattern: none.

## Related items

- [\`process-list\`](?path=/docs/components-content-process-list--docs): the steps of a task, in order.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): where the reader is in a task.
- [\`status\`](?path=/docs/components-data-display-status--docs): the state of one service or record.
- [\`card\`](?path=/docs/components-cards-card--docs): the frame of the history of one record.`,components:{"cf-timeline":{attributes:{alternate:`alternate`,headingLevel:`heading-level`,orientation:`orientation`},defaults:{alternate:!1,events:[],headingLevel:3,orientation:`vertical`}},"cf-timeline-event":{attributes:{datetime:`datetime`,heading:`heading`,status:`status`,time:`time`},defaults:{datetime:``,heading:``,status:`neutral`,time:``}}},events:[]}}},eo={name:`History of a request, newest first`,args:{alternate:!1,events:[],headingLevel:3,orientation:`vertical`,innerHTML:`<cf-timeline-event
  heading="Account opens"
  time="November 6, 2026"
  datetime="2026-11-06"
  status="upcoming"
></cf-timeline-event>
<cf-timeline-event
  heading="Request approved"
  time="November 3, 2026"
  datetime="2026-11-03"
  status="success"
>
  Dana Ortiz approved the request. <a href="#decision">Read the decision</a>
</cf-timeline-event>
<cf-timeline-event
  heading="More information asked for"
  time="October 31, 2026"
  datetime="2026-10-31"
  status="warning"
>
  The team asked for the name of the billing contact.
</cf-timeline-event>
<cf-timeline-event
  heading="Request sent"
  time="October 30, 2026"
  datetime="2026-10-30"
></cf-timeline-event>`},parameters:{confection:{tag:`cf-timeline`}}},to={name:`One day of an outage, on changing sides, from a list of events`,args:{alternate:!0,events:[{time:`9:12 a.m.`,datetime:`2026-10-30T09:12`,heading:`Sign-in stopped working`,status:`error`,detail:`People who were already signed in were not affected.`},{time:`9:20 a.m.`,datetime:`2026-10-30T09:20`,heading:`Cause found`,status:`info`,detail:`A certificate had expired.`},{time:`9:41 a.m.`,datetime:`2026-10-30T09:41`,heading:`Sign-in works again`,status:`success`}],headingLevel:4,orientation:`vertical`,innerHTML:``},parameters:{confection:{tag:`cf-timeline`}}},no={name:`Horizontal: the text on one side, then on changing sides`,args:{innerHTML:`<div class="cf-stack cf-stack--loose">
  <cf-timeline orientation="horizontal">
    <cf-timeline-event
      heading="Plan approved"
      time="January"
      datetime="2026-01"
      status="success"
    >
      The board agreed to the budget.
    </cf-timeline-event>
    <cf-timeline-event
      heading="Building starts"
      time="March"
      datetime="2026-03"
    >
      Two crews work on the site.
    </cf-timeline-event>
    <cf-timeline-event heading="Roof finished" time="August" datetime="2026-08">
      The work inside no longer waits for dry weather.
    </cf-timeline-event>
    <cf-timeline-event
      heading="Doors open"
      time="November"
      datetime="2026-11"
      status="upcoming"
    ></cf-timeline-event>
  </cf-timeline>
  <cf-timeline orientation="horizontal" alternate>
    <cf-timeline-event
      heading="Plan approved"
      time="January"
      datetime="2026-01"
      status="success"
    >
      The board agreed to the budget.
    </cf-timeline-event>
    <cf-timeline-event
      heading="Building starts"
      time="March"
      datetime="2026-03"
    >
      Two crews work on the site.
    </cf-timeline-event>
    <cf-timeline-event heading="Roof finished" time="August" datetime="2026-08">
      The work inside no longer waits for dry weather.
    </cf-timeline-event>
    <cf-timeline-event
      heading="Doors open"
      time="November"
      datetime="2026-11"
      status="upcoming"
    ></cf-timeline-event>
  </cf-timeline>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "History of a request, newest first",
  "args": {
    "alternate": false,
    "events": [],
    "headingLevel": 3,
    "orientation": "vertical",
    "innerHTML": "<cf-timeline-event\\n  heading=\\"Account opens\\"\\n  time=\\"November 6, 2026\\"\\n  datetime=\\"2026-11-06\\"\\n  status=\\"upcoming\\"\\n></cf-timeline-event>\\n<cf-timeline-event\\n  heading=\\"Request approved\\"\\n  time=\\"November 3, 2026\\"\\n  datetime=\\"2026-11-03\\"\\n  status=\\"success\\"\\n>\\n  Dana Ortiz approved the request. <a href=\\"#decision\\">Read the decision</a>\\n</cf-timeline-event>\\n<cf-timeline-event\\n  heading=\\"More information asked for\\"\\n  time=\\"October 31, 2026\\"\\n  datetime=\\"2026-10-31\\"\\n  status=\\"warning\\"\\n>\\n  The team asked for the name of the billing contact.\\n</cf-timeline-event>\\n<cf-timeline-event\\n  heading=\\"Request sent\\"\\n  time=\\"October 30, 2026\\"\\n  datetime=\\"2026-10-30\\"\\n></cf-timeline-event>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-timeline"
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "One day of an outage, on changing sides, from a list of events",
  "args": {
    "alternate": true,
    "events": [
      {
        "time": "9:12 a.m.",
        "datetime": "2026-10-30T09:12",
        "heading": "Sign-in stopped working",
        "status": "error",
        "detail": "People who were already signed in were not affected."
      },
      {
        "time": "9:20 a.m.",
        "datetime": "2026-10-30T09:20",
        "heading": "Cause found",
        "status": "info",
        "detail": "A certificate had expired."
      },
      {
        "time": "9:41 a.m.",
        "datetime": "2026-10-30T09:41",
        "heading": "Sign-in works again",
        "status": "success"
      }
    ],
    "headingLevel": 4,
    "orientation": "vertical",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-timeline"
    }
  }
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
  "name": "Horizontal: the text on one side, then on changing sides",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\">\\n  <cf-timeline orientation=\\"horizontal\\">\\n    <cf-timeline-event\\n      heading=\\"Plan approved\\"\\n      time=\\"January\\"\\n      datetime=\\"2026-01\\"\\n      status=\\"success\\"\\n    >\\n      The board agreed to the budget.\\n    </cf-timeline-event>\\n    <cf-timeline-event\\n      heading=\\"Building starts\\"\\n      time=\\"March\\"\\n      datetime=\\"2026-03\\"\\n    >\\n      Two crews work on the site.\\n    </cf-timeline-event>\\n    <cf-timeline-event heading=\\"Roof finished\\" time=\\"August\\" datetime=\\"2026-08\\">\\n      The work inside no longer waits for dry weather.\\n    </cf-timeline-event>\\n    <cf-timeline-event\\n      heading=\\"Doors open\\"\\n      time=\\"November\\"\\n      datetime=\\"2026-11\\"\\n      status=\\"upcoming\\"\\n    ></cf-timeline-event>\\n  </cf-timeline>\\n  <cf-timeline orientation=\\"horizontal\\" alternate>\\n    <cf-timeline-event\\n      heading=\\"Plan approved\\"\\n      time=\\"January\\"\\n      datetime=\\"2026-01\\"\\n      status=\\"success\\"\\n    >\\n      The board agreed to the budget.\\n    </cf-timeline-event>\\n    <cf-timeline-event\\n      heading=\\"Building starts\\"\\n      time=\\"March\\"\\n      datetime=\\"2026-03\\"\\n    >\\n      Two crews work on the site.\\n    </cf-timeline-event>\\n    <cf-timeline-event heading=\\"Roof finished\\" time=\\"August\\" datetime=\\"2026-08\\">\\n      The work inside no longer waits for dry weather.\\n    </cf-timeline-event>\\n    <cf-timeline-event\\n      heading=\\"Doors open\\"\\n      time=\\"November\\"\\n      datetime=\\"2026-11\\"\\n      status=\\"upcoming\\"\\n    ></cf-timeline-event>\\n  </cf-timeline>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...no.parameters?.docs?.source}}}})))()}var ao=e({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=t((()=>{a(),oo={render:l,id:`components-data-display-tree-view`,title:`Components/Data display/Tree view: cf-tree-view`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},expanded:{control:`object`,name:`expanded`,description:`The ids of the branches that are open.`,table:{category:`Settings`,type:{summary:`string[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the tree. Without it, the text `hierarchy` of the language of the page: "Hierarchy" in English.',table:{category:`Settings`,type:{summary:`string`}}},nodes:{control:`object`,name:`nodes`,description:`The tree, as nodes with an id, a label, and children.`,table:{category:`Settings`,type:{summary:`TreeNode[]`,detail:`export interface TreeNode {
  readonly id: string;
  readonly label: string;
  /** Optional text beside the label, in your own words: a count, a size, a date or a state. A list of texts shows as columns at the end of the row. */
  readonly detail?: string | readonly string[];
  readonly icon?: IconName;
  readonly children?: readonly TreeNode[];
}`}}},selected:{control:`text`,name:`selected`,description:`The id of the selected node.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-tree-view slot <id>":{name:`<id>`,description:`What shows in the row of the node with this id, in place of its icon, its label and the text beside it.`,control:!1,table:{category:`Slots`}},"cf-tree-view slot <id>-end":{name:`<id>-end`,description:`What stands at the end of the row of the node with this id, such as a button.`,control:!1,table:{category:`Slots`}},"cf-tree-view event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tree-view event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-tree-view event cf-close":{name:`cf-close`,description:"When a branch closes. `detail.id` is its id.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; }`}}},"cf-tree-view event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tree-view event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tree-view event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tree-view event cf-open":{name:`cf-open`,description:"When a branch opens. `detail.id` is its id.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; }`}}},"cf-tree-view event cf-select":{name:`cf-select`,description:"The user selected a node. `detail.id` is its id and `detail.node` is the node.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; node: TreeNode; }`}}}},parameters:{docs:{description:{component:'A nested list that expands and collapses to browse a hierarchy of any depth, such as folders and files. It follows the Tree View pattern of the WAI-ARIA Authoring Practices, with single selection. A row can hold any content of the page. `nodes` is an array of `{ id, label, detail, icon, children }`. `detail` is optional text beside the label, such as "12 files", or a list of texts that line up in columns, such as `["4.2 GB", "October 3"]`. `expanded` is the array of expanded node ids.\n\n`<cf-tree-view>`'}},confection:{title:`Tree view`,guidance:`## When to use

- The data is a hierarchy that people browse by position, such as the folders and files of a drive. It can have any number of levels.
- A person needs to see where an item sits among its parents and siblings.

## When not to use

- The data is a flat list: use a [\`data-table\`](?path=/docs/components-data-display-data-table--docs) or a list.
- The levels are site pages: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs).
- The user picks 1 value from a short list: use [\`select\`](?path=/docs/components-inputs-select--docs).
- The hierarchy is shallow and always fully shown: use nested lists.
- The user checks several nodes to select them: this version has single selection.

## Content rules

1. A label is the name of the node: "Harbor Supply Company", "storefront-prod".
2. The detail beside a label is optional, and it holds any text: a count ("12 files"), a size ("4.2 GB"), a state ("Archived"). Leave it out when the label says enough.
3. A \`detail\` that is a list of texts shows as columns that line up at every level: \`["1.8 MB", "October 3"]\`. Give every node the same number of texts, in the same order. In a narrow tree they are a line below the label.
4. A row can hold any component. An element in the tree with \`slot="lease"\` shows in the row of the node with the id \`lease\`, in place of its icon and its label. With \`slot="lease-end"\` it stands at the end of that row, such as a button.
5. Use an icon only when it separates kinds of nodes. Every node of a kind has the same icon.
6. Name the tree by what it holds: "Service resource hierarchy".

## Accessibility

- 1.3.1 Info and relationships: \`tree\`, \`treeitem\`, and \`group\` roles with \`aria-level\`, \`aria-setsize\`, and \`aria-posinset\`.
- 1.4.1 Use of color: the selected item has a bar. The expanded state is shown by the toggle and the children.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: the arrow keys, Home, End and typed letters move between the rows, and Enter selects one. The Tab key reaches the controls in the rows, and each keeps its own keys.
- 2.4.6 Headings and labels: the content that you put in a row is also what a screen reader reads for it, so it says the name of the node. A button in a row names its node: "Copy the link to Notes.txt".
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every item is at least 40 px tall.
- 4.1.2 Name, role, value: \`aria-expanded\` on branches and \`aria-selected\` on the selected item.
- ARIA pattern: Tree View (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-tree-view>\` itself:

\`\`\`js
document.querySelector('cf-tree-view').addEventListener('cf-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): nested site navigation.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): flat lists of records.
- [\`accordion\`](?path=/docs/components-data-display-accordion--docs), [\`details\`](?path=/docs/components-data-display-details--docs): single show and hide.
- [\`diagram-canvas\`](?path=/docs/components-canvases-diagram-canvas--docs): a hierarchy as a diagram.`,components:{"cf-tree-view":{attributes:{label:`label`,selected:`selected`},defaults:{selected:``}}},events:[`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`,`cf-select`]}}},so={name:`Branches open, one selected`,args:{selected:`storefront-prod`,nodes:[{id:`org`,label:`Example organization`,icon:`folder-open`,children:[{id:`records`,label:`Records team`,detail:`2 projects`,icon:`folder-open`,children:[{id:`storefront-prod`,label:`storefront-prod`,icon:`document`},{id:`storefront-test`,label:`storefront-test`,icon:`document`}]},{id:`data`,label:`Data team`,detail:`1 project`,icon:`folder-open`,children:[{id:`analytics-prod`,label:`analytics-prod`,icon:`document`}]},{id:`finance`,label:`Finance team`,detail:`1 project`,icon:`folder-open`,children:[{id:`billing-export`,label:`billing-export`,icon:`document`}]}]}],expanded:[`org`,`records`,`data`],label:`Organization`,innerHTML:``},parameters:{confection:{tag:`cf-tree-view`}}},co={name:`Files with sizes, dates and buttons, one of them on its way`,args:{selected:``,nodes:[{id:`shared`,label:`Shared drive`,detail:[`4.2 GB`,`December 12`],icon:`folder-open`,children:[{id:`contracts`,label:`Contracts`,detail:[`24 MB`,`December 12`],icon:`folder-open`,children:[{id:`lease`,label:`Office lease.pdf`,detail:[`1.8 MB`,`October 3`],icon:`document`},{id:`supply`,label:`Supply agreement.pdf`,detail:[`620 KB`,`December 12`],icon:`document`}]},{id:`photos`,label:`Photos`},{id:`notes`,label:`Notes.txt`,detail:[`4 KB`,`March 28`],icon:`document`}]}],expanded:[`shared`,`contracts`],label:`Shared drive`,innerHTML:`<cf-progress-bar
  slot="photos"
  size="sm"
  label="Uploading Photos"
  value="64"
  value-text="64%"
></cf-progress-bar>
<cf-button
  slot="lease-end"
  show="icon"
  size="sm"
  variant="tertiary"
  icon-start="link"
  label="Copy the link to Office lease.pdf"
></cf-button>
<cf-button
  slot="supply-end"
  show="icon"
  size="sm"
  variant="tertiary"
  icon-start="link"
  label="Copy the link to Supply agreement.pdf"
></cf-button>
<cf-button
  slot="notes-end"
  show="icon"
  size="sm"
  variant="tertiary"
  icon-start="link"
  label="Copy the link to Notes.txt"
></cf-button>`},parameters:{confection:{tag:`cf-tree-view`}}},lo={name:`Labels alone`,args:{selected:`travel`,nodes:[{id:`guide`,label:`Handbook`,children:[{id:`start`,label:`First week`,children:[{id:`accounts`,label:`Accounts and access`}]},{id:`travel`,label:`Travel`},{id:`expenses`,label:`Expenses`}]}],expanded:[`guide`,`start`],label:`Handbook`,innerHTML:``},parameters:{confection:{tag:`cf-tree-view`}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Branches open, one selected",
  "args": {
    "selected": "storefront-prod",
    "nodes": [
      {
        "id": "org",
        "label": "Example organization",
        "icon": "folder-open",
        "children": [
          {
            "id": "records",
            "label": "Records team",
            "detail": "2 projects",
            "icon": "folder-open",
            "children": [
              {
                "id": "storefront-prod",
                "label": "storefront-prod",
                "icon": "document"
              },
              {
                "id": "storefront-test",
                "label": "storefront-test",
                "icon": "document"
              }
            ]
          },
          {
            "id": "data",
            "label": "Data team",
            "detail": "1 project",
            "icon": "folder-open",
            "children": [
              {
                "id": "analytics-prod",
                "label": "analytics-prod",
                "icon": "document"
              }
            ]
          },
          {
            "id": "finance",
            "label": "Finance team",
            "detail": "1 project",
            "icon": "folder-open",
            "children": [
              {
                "id": "billing-export",
                "label": "billing-export",
                "icon": "document"
              }
            ]
          }
        ]
      }
    ],
    "expanded": [
      "org",
      "records",
      "data"
    ],
    "label": "Organization",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tree-view"
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "Files with sizes, dates and buttons, one of them on its way",
  "args": {
    "selected": "",
    "nodes": [
      {
        "id": "shared",
        "label": "Shared drive",
        "detail": [
          "4.2 GB",
          "December 12"
        ],
        "icon": "folder-open",
        "children": [
          {
            "id": "contracts",
            "label": "Contracts",
            "detail": [
              "24 MB",
              "December 12"
            ],
            "icon": "folder-open",
            "children": [
              {
                "id": "lease",
                "label": "Office lease.pdf",
                "detail": [
                  "1.8 MB",
                  "October 3"
                ],
                "icon": "document"
              },
              {
                "id": "supply",
                "label": "Supply agreement.pdf",
                "detail": [
                  "620 KB",
                  "December 12"
                ],
                "icon": "document"
              }
            ]
          },
          {
            "id": "photos",
            "label": "Photos"
          },
          {
            "id": "notes",
            "label": "Notes.txt",
            "detail": [
              "4 KB",
              "March 28"
            ],
            "icon": "document"
          }
        ]
      }
    ],
    "expanded": [
      "shared",
      "contracts"
    ],
    "label": "Shared drive",
    "innerHTML": "<cf-progress-bar\\n  slot=\\"photos\\"\\n  size=\\"sm\\"\\n  label=\\"Uploading Photos\\"\\n  value=\\"64\\"\\n  value-text=\\"64%\\"\\n></cf-progress-bar>\\n<cf-button\\n  slot=\\"lease-end\\"\\n  show=\\"icon\\"\\n  size=\\"sm\\"\\n  variant=\\"tertiary\\"\\n  icon-start=\\"link\\"\\n  label=\\"Copy the link to Office lease.pdf\\"\\n></cf-button>\\n<cf-button\\n  slot=\\"supply-end\\"\\n  show=\\"icon\\"\\n  size=\\"sm\\"\\n  variant=\\"tertiary\\"\\n  icon-start=\\"link\\"\\n  label=\\"Copy the link to Supply agreement.pdf\\"\\n></cf-button>\\n<cf-button\\n  slot=\\"notes-end\\"\\n  show=\\"icon\\"\\n  size=\\"sm\\"\\n  variant=\\"tertiary\\"\\n  icon-start=\\"link\\"\\n  label=\\"Copy the link to Notes.txt\\"\\n></cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tree-view"
    }
  }
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "Labels alone",
  "args": {
    "selected": "travel",
    "nodes": [
      {
        "id": "guide",
        "label": "Handbook",
        "children": [
          {
            "id": "start",
            "label": "First week",
            "children": [
              {
                "id": "accounts",
                "label": "Accounts and access"
              }
            ]
          },
          {
            "id": "travel",
            "label": "Travel"
          },
          {
            "id": "expenses",
            "label": "Expenses"
          }
        ]
      }
    ],
    "expanded": [
      "guide",
      "start"
    ],
    "label": "Handbook",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tree-view"
    }
  }
}`,...lo.parameters?.docs?.source}}}})))()}export{ee as accordion_stories_exports,te as card_collection_stories_exports,ne as chat_message_stories_exports,et as chat_stories_exports,it as column_chooser_stories_exports,ct as confidence_indicator_stories_exports,en as data_table_stories_exports,an as details_stories_exports,ln as drill_down_stories_exports,ae as init_accordion_stories,ce as init_card_collection_stories,de as init_chat_message_stories,rt as init_chat_stories,st as init_column_chooser_stories,dt as init_confidence_indicator_stories,rn as init_data_table_stories,cn as init_details_stories,er as init_drill_down_stories,ar as init_legend_stories,lr as init_marker_stories,ti as init_metric_strip_stories,ai as init_ranked_bar_list_stories,li as init_stat_block_stories,ta as init_status_stories,aa as init_table_stories,la as init_tag_stories,io as init_timeline_stories,es as init_tree_view_stories,tr as legend_stories_exports,or as marker_stories_exports,ur as metric_strip_stories_exports,ni as ranked_bar_list_stories_exports,oi as stat_block_stories_exports,ui as status_stories_exports,na as table_stories_exports,oa as tag_stories_exports,ua as timeline_stories_exports,ao as tree_view_stories_exports};