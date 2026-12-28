import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>ne,default:()=>te}),te,i,a,o,ne;function re(){return(re=e((()=>{n(),te={render:r,title:`Components/Data display/Accordion`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},headingLevel:{control:`number`,name:`headingLevel`,description:`The heading level of the items, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},showAll:{control:`boolean`,name:`showAll`,description:`Shows a button that opens or closes every item.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},single:{control:`boolean`,name:`single`,description:`Keeps one item open at a time.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-accordion slot ":{name:`default`,description:"The `cf-accordion-item` children.",control:!1,table:{category:`Slots`}},"cf-accordion-item heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-accordion-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-accordion-item open":{control:!1,name:`open`,description:`Whether the item is open.`,table:{category:`Settings of cf-accordion-item`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-accordion-item slot ":{name:`default`,description:`The section content.`,control:!1,table:{category:`Slots of cf-accordion-item`}},"cf-accordion-item event cf-toggle":{name:`cf-toggle`,description:"The section opened or closed. `detail.open` is the new state.",control:!1,table:{category:`Events of cf-accordion-item`,type:{summary:`{ open: boolean; }`}}},"cf-accordion-item method setOpen":{name:`setOpen`,description:"Opens or closes the section. Pass `emit` to fire `cf-toggle`.",control:!1,table:{category:`Methods of cf-accordion-item`,type:{summary:`setOpen(open: boolean, emit?: boolean) => Promise<void>`}}}},parameters:{docs:{description:{component:"An accordion is a stack of `cf-accordion-item` sections that each open to show content.\n\n`<cf-accordion>` `<cf-accordion-item>`"}},confection:{guidance:`## When to use

- Answer frequently asked questions where most readers need only one or two answers.
- Group long reference content, such as the parts of a policy, so readers scroll less.
- Hold secondary content that supports a task but is not needed to finish it.

## When not to use

- Every reader needs the content: show it on the page.
- A single section hides one extra detail: use [\`disclosure\`](?path=/docs/components-data-display-disclosure--docs).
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

## Related items

- [\`disclosure\`](?path=/docs/components-data-display-disclosure--docs): one section that opens.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): peer sections that replace each other.
- [\`heading\`](?path=/docs/components-content-heading--docs): the level of the headings above and inside the accordion.
- [\`paragraph\`](?path=/docs/components-content-paragraph--docs), [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs), [\`table\`](?path=/docs/components-data-display-table--docs): content inside a section.`,components:{"cf-accordion":{attributes:{headingLevel:`heading-level`,showAll:`show-all`,single:`single`},defaults:{headingLevel:3,showAll:!1,single:!1}},"cf-accordion-item":{attributes:{heading:`heading`,open:`open`},defaults:{heading:``,open:!1}}},events:[`cf-toggle`]}}},i={name:`Questions with the first open`,args:{headingLevel:3,showAll:!1,single:!1,innerHTML:`<cf-accordion-item heading="Who can request a project?" open>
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
</cf-accordion-item>`},parameters:{confection:{tag:`cf-accordion`}}},a={name:`One section open at a time, with a button for all`,args:{headingLevel:2,showAll:!0,single:!0,innerHTML:`<cf-accordion-item heading="Who can request a project?" open>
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
</cf-accordion-item>`},parameters:{confection:{tag:`cf-accordion`}}},o={name:`Short list of settings, all open`,args:{headingLevel:4,showAll:!0,single:!1,innerHTML:`<cf-accordion-item heading="Region" open>
  <p>The project runs in the region you choose when you request it.</p>
</cf-accordion-item>
<cf-accordion-item heading="Network" open>
  <p>The default network has one subnet for each region.</p>
</cf-accordion-item>`},parameters:{confection:{tag:`cf-accordion`}}},ne=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>s,Sample2:()=>c,Sample3:()=>l,__namedExportsOrder:()=>oe,default:()=>ae}),ae,s,c,l,oe;function se(){return(se=e((()=>{n(),ae={render:r,title:`Components/Data display/Card collection`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cards:{control:`object`,name:`cards`,description:`The cards to show, as a list.`,table:{category:`Settings`,type:{summary:`CollectionCard[]`,detail:`export interface CollectionCard {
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
}`},defaultValue:{summary:`[]`}}},"cf-card-collection event cf-sort":{name:`cf-sort`,description:"The user chose a sort option. `detail` is `{ value, key, direction }`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; key: string | undefined; direction: SortOrder | undefined; }`}}}},parameters:{docs:{description:{component:"A responsive grid of summary or link cards with a count and an optional sort. `cards` is an array of `{ id, title, description, href, eyebrow, meta, status }`, where `status` is `{ label, tone }`. `sortOptions` is an array of `{ value, label, key, direction }`.\n\n`<cf-card-collection>`"}},confection:{guidance:`## When to use

- A page lists 4 to 24 items that each need a title, a short description, and a link, such as account services, service projects, or guides.
- People browse by reading titles and descriptions, and compare few fields.

## When not to use

- People compare many fields across items, or sort and filter by several columns: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- 1 to 3 cards: place [\`card\`](?path=/docs/components-cards-card--docs) elements in a [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- The items are steps in a process: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs) or [\`task-list\`](?path=/docs/components-data-display-task-list--docs).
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

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the card in each cell.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): the layout primitive that the collection follows.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): for comparing many fields.
- [\`select\`](?path=/docs/components-inputs-select--docs): the sort control.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the filters that go above the collection.`,components:{"cf-card-collection":{attributes:{emptyMessage:`empty-message`,label:`label`,noun:`noun`,nounSingular:`noun-singular`,serverSide:`server-side`,sort:`sort`},defaults:{cards:[],label:``,nounSingular:``,serverSide:!1,sort:``,sortOptions:[]}}},events:[`cf-sort`]}}},s={name:`Cards sorted by name`,args:{cards:[{id:`c1`,title:`Billing export`,description:`Daily export of usage records to storage.`,href:`#billing-export`,eyebrow:`Data`,meta:`Updated 2 days ago`,status:{label:`Active`,tone:`success`},updated:20261208},{id:`c2`,title:`Network peering`,description:`Private link between two projects.`,href:`#network-peering`,eyebrow:`Network`,meta:`Updated 9 days ago`,status:{label:`Pending`,tone:`warning`},updated:20261201},{id:`c3`,title:`Service account keys`,description:`Keys that rotate every 90 days.`,href:`#service-account-keys`,eyebrow:`Security`,meta:`Updated 1 month ago`,status:{label:`Expired`,tone:`error`},updated:20261105},{id:`c4`,title:`Audit log sink`,description:`Sends audit events to the records team.`,href:`#audit-log-sink`,eyebrow:`Security`,meta:`Updated 3 days ago`,status:{label:`Active`,tone:`success`},updated:20261207},{id:`c5`,title:`Budget alerts`,description:`Email when spend passes 80 percent.`,href:`#budget-alerts`,eyebrow:`Billing`,meta:`Updated 5 days ago`,status:{label:`Draft`,tone:`neutral`},updated:20261205}],label:`Project resources`,nounSingular:`resource`,serverSide:!1,sort:`title`,sortOptions:[{value:`title`,label:`Name`,key:`title`,direction:`ascending`},{value:`updated`,label:`Last updated`,key:`updated`,direction:`descending`}],noun:`resources`,innerHTML:``},parameters:{confection:{tag:`cf-card-collection`}}},c={name:`Newest first, server side sorting`,args:{cards:[{id:`c1`,title:`Billing export`,description:`Daily export of usage records to storage.`,href:`#billing-export`,eyebrow:`Data`,meta:`Updated 2 days ago`,status:{label:`Active`,tone:`success`},updated:20261208},{id:`c2`,title:`Network peering`,description:`Private link between two projects.`,href:`#network-peering`,eyebrow:`Network`,meta:`Updated 9 days ago`,status:{label:`Pending`,tone:`warning`},updated:20261201},{id:`c3`,title:`Service account keys`,description:`Keys that rotate every 90 days.`,href:`#service-account-keys`,eyebrow:`Security`,meta:`Updated 1 month ago`,status:{label:`Expired`,tone:`error`},updated:20261105},{id:`c4`,title:`Audit log sink`,description:`Sends audit events to the records team.`,href:`#audit-log-sink`,eyebrow:`Security`,meta:`Updated 3 days ago`,status:{label:`Active`,tone:`success`},updated:20261207},{id:`c5`,title:`Budget alerts`,description:`Email when spend passes 80 percent.`,href:`#budget-alerts`,eyebrow:`Billing`,meta:`Updated 5 days ago`,status:{label:`Draft`,tone:`neutral`},updated:20261205}],label:`Recent resources`,nounSingular:`resource`,serverSide:!0,sort:`updated`,sortOptions:[{value:`title`,label:`Name`,key:`title`,direction:`ascending`},{value:`updated`,label:`Last updated`,key:`updated`,direction:`descending`}],noun:`resources`,innerHTML:``},parameters:{confection:{tag:`cf-card-collection`}}},l={name:`No cards`,args:{cards:[],label:`Project resources`,nounSingular:`resource`,serverSide:!1,sort:`title`,sortOptions:[{value:`title`,label:`Name`,key:`title`,direction:`ascending`},{value:`updated`,label:`Last updated`,key:`updated`,direction:`descending`}],noun:`resources`,emptyMessage:`This project has no resources yet.`,innerHTML:``},parameters:{confection:{tag:`cf-card-collection`}}},oe=[`Sample1`,`Sample2`,`Sample3`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=e((()=>{n(),le={render:r,title:`Components/Data display/Column chooser`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`Which edge of the button the panel lines up with: start or end. It takes the other edge when the panel would run past the side of the window.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`ChooserColumn[]`,detail:`export interface ChooserColumn {
  readonly key: string;
  readonly label: string;
  /** A locked column is always shown. */
  readonly locked?: boolean;
}`},defaultValue:{summary:`[]`}}},defaultHidden:{control:`object`,name:`defaultHidden`,description:`The keys of the columns that are hidden after a reset.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},hidden:{control:`object`,name:`hidden`,description:`The keys of the columns that are hidden now.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The text of the button that opens the list. The accessible name when only the icon shows. Without it, the text `columns` of the language of the page: "Columns" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the panel is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},show:{control:`select`,options:[`both`,`icon`,`label`],name:`show`,description:`What the button shows: both, icon, or label. The label stays the accessible name.`,table:{category:`Settings`,type:{summary:`ButtonShow`,detail:`export type ButtonShow = 'both' | 'icon' | 'label';`},defaultValue:{summary:`"both"`}}},"cf-column-chooser event cf-columns-change":{name:`cf-columns-change`,description:"A column was shown or hidden. `detail.hidden` lists the hidden keys and `detail.visible` lists the shown keys, in table order.",control:!1,table:{category:`Events`,type:{summary:`{ hidden: string[]; visible: string[]; }`}}}},parameters:{docs:{description:{component:"A button that opens a list of checkboxes that show and hide the columns of a data table. It does not change the table: the page passes the visible columns to the table's `columns`. `columns` is an array of `{ key, label, locked }`. `hidden` is the array of hidden column keys.\n\n`<cf-column-chooser>`"}},confection:{guidance:`## When to use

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

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the table whose columns it shows and hides.
- [\`selectable-table\`](?path=/docs/components-data-display-selectable-table--docs): a data table with row selection. The chooser works with it.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the options.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): filters rows.`,components:{"cf-column-chooser":{attributes:{align:`align`,label:`label`,open:`open`,show:`show`},defaults:{align:`start`,columns:[],defaultHidden:[],hidden:[],open:!1,show:`both`}}},events:[`cf-columns-change`]}}},u={name:`Open, with two columns hidden`,args:{align:`start`,columns:[{key:`name`,label:`Name`,locked:!0},{key:`owner`,label:`Owner`},{key:`region`,label:`Region`},{key:`status`,label:`Status`},{key:`cost`,label:`Monthly cost`},{key:`created`,label:`Created`}],defaultHidden:[`region`,`created`],hidden:[`region`,`created`],open:!0,show:`both`,innerHTML:``},parameters:{confection:{tag:`cf-column-chooser`}}},d={name:`Icon only, panel open at the end`,args:{align:`end`,columns:[{key:`name`,label:`Name`,locked:!0},{key:`owner`,label:`Owner`},{key:`region`,label:`Region`},{key:`status`,label:`Status`},{key:`cost`,label:`Monthly cost`},{key:`created`,label:`Created`}],defaultHidden:[`created`],hidden:[],open:!0,show:`icon`,label:`Choose columns`,innerHTML:``},parameters:{confection:{tag:`cf-column-chooser`}}},f={name:`Closed button`,args:{align:`start`,columns:[{key:`name`,label:`Name`,locked:!0},{key:`owner`,label:`Owner`},{key:`region`,label:`Region`},{key:`status`,label:`Status`},{key:`cost`,label:`Monthly cost`},{key:`created`,label:`Created`}],defaultHidden:[],hidden:[`cost`],open:!1,show:`both`,label:`Table columns`,innerHTML:``},parameters:{confection:{tag:`cf-column-chooser`}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,title:`Components/Data display/Data table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The caption that names the table.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`DataColumn[]`,detail:`export interface DataColumn {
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
}`},defaultValue:{summary:`[]`}}},hideCaption:{control:`boolean`,name:`hideCaption`,description:`Hides the caption visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},loading:{control:`boolean`,name:`loading`,description:`Shows that content is loading.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},openIds:{control:`object`,name:`openIds`,description:`The ids of the rows whose detail is open.`,table:{category:`Settings`,type:{summary:`SelectedIds`,detail:`export type SelectedIds = Array<string | number>;`},defaultValue:{summary:`[]`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`DataRow[]`,detail:`export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}`},defaultValue:{summary:`[]`}}},selectable:{control:`boolean`,name:`selectable`,description:`Adds a checkbox to each row, a checkbox for all rows, and the bar of actions.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},selectedIds:{control:`object`,name:`selectedIds`,description:`The ids of the selected rows.`,table:{category:`Settings`,type:{summary:`SelectedIds`,detail:`export type SelectedIds = Array<string | number>;`},defaultValue:{summary:`[]`}}},serverSide:{control:`boolean`,name:`serverSide`,description:`Leaves sorting and filtering to the server and only announces what the reader asked for.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonRows:{control:`number`,name:`skeletonRows`,description:`The number of rows that the skeleton draws while it is a skeleton. The default is 5.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},sortDirection:{control:`select`,options:[`ascending`,`descending`,`none`],name:`sortDirection`,description:`The direction of the sort: ascending, descending, or none.`,table:{category:`Settings`,type:{summary:`SortDirection`,detail:`export type SortDirection = 'ascending' | 'descending' | 'none';`},defaultValue:{summary:`"none"`}}},sortKey:{control:`text`,name:`sortKey`,description:`The key of the column the rows are sorted by.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sortedRows:{control:`object`,name:`sortedRows`,description:`The rows in display order. The table keeps it up to date.`,table:{category:`Settings`,type:{summary:`DataRow[]`,detail:`export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}`},defaultValue:{summary:`[]`}}},stickyFirstColumn:{control:`boolean`,name:`stickyFirstColumn`,description:`Keeps the first column in view at every width.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},stickyHeader:{control:`boolean`,name:`stickyHeader`,description:`Keeps the header in view while the rows scroll.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},striped:{control:`boolean`,name:`striped`,description:`Shades every second row.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-data-table slot bulk-actions":{name:`bulk-actions`,description:`Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.`,control:!1,table:{category:`Slots`}},"cf-data-table slot detail-<id>":{name:`detail-<id>`,description:"With `expandable`, the detail of the row with that id. It shows under the row while the row is open.",control:!1,table:{category:`Slots`}},"cf-data-table slot footer":{name:`footer`,description:"Content below the table, such as [`cf-pagination`](?path=/docs/components-navigation-pagination--docs).",control:!1,table:{category:`Slots`}},"cf-data-table slot toolbar":{name:`toolbar`,description:`Search and filters above the table.`,control:!1,table:{category:`Slots`}},"cf-data-table event cf-row-toggle":{name:`cf-row-toggle`,description:"The user opened or closed the detail of a row. `detail.id` is the row id and `detail.open` says whether it is open now.",control:!1,table:{category:`Events`,type:{summary:`{ id: string | number; open: boolean; }`}}},"cf-data-table event cf-selection-change":{name:`cf-selection-change`,description:"The selection changed. `detail.ids` lists the selected row ids.",control:!1,table:{category:`Events`,type:{summary:`{ ids: SelectedIds; }`}}},"cf-data-table event cf-sort":{name:`cf-sort`,description:"The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`.",control:!1,table:{category:`Events`,type:{summary:`{ key: string; direction: SortDirection; }`}}},"cf-data-table method clearSelection":{name:`clearSelection`,description:"Clears the selection, fires `cf-selection-change`, and moves focus to the select all checkbox.",control:!1,table:{category:`Methods`,type:{summary:`clearSelection() => Promise<void>`}}},"cf-data-table method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A data table shows rows of records in sortable columns, with optional row selection and bulk actions. `columns` is an array of `{ key, label, sortable, align: 'start' | 'end', numeric, width, render }`. `render` is an optional function `(value, row) => markup` for status pills, links, and badges. `rows` is an array of objects, each with a unique `id`.\n\n`<cf-data-table>`"}},confection:{guidance:'## When to use\n\n- Show 5 or more records that share the same fields, such as service projects, budgets, findings, or approvals.\n- Let people find a record by sorting a column or by searching and filtering in the toolbar.\n- Let people choose several records and act on them together, such as exporting or requesting a review.\n- Show status and counts next to each record with [`status`](?path=/docs/components-status-status--docs), [`badge`](?path=/docs/components-status-badge--docs), and [`numeric-cell`](?path=/docs/components-data-display-numeric-cell--docs).\n- Let people open a row to read more about a record without leaving the table: set `expandable` and put the detail of each row in the slot `detail-<id>`.\n\n## When not to use\n\n- The table is a short, fixed list that nobody sorts or selects: use [`table`](?path=/docs/components-data-display-table--docs).\n- The table holds one row of totals or a few figures: use [`key-value-list`](?path=/docs/components-content-key-value-list--docs) or [`stat-block`](?path=/docs/components-data-display-stat-block--docs).\n- The user edits cells in place: use [`inline-edit`](?path=/docs/components-inputs-inline-edit--docs) inside a form. This version has no inline editing.\n- The data is a trend over time: use a chart.\n- The content is a long reading list of articles or services: use [`card`](?path=/docs/components-cards-card--docs) in a [`grid`](?path=/docs/components-layout-primitives-grid--docs).\n\n## Content rules\n\n1. The caption names the records and the scope: "Service projects for Example Company". Do not start with "Table of".\n2. Column labels are nouns in sentence case with no final punctuation: "Monthly cost", "Open findings", "Last deployed".\n3. Put the record\'s name in the first column. It is the row header and the name of the row\'s checkbox.\n4. Align numbers to the end and use the same number of decimals in a column. Put the unit in the label or format the value as currency: "$48,200".\n5. Show a status with [`status`](?path=/docs/components-status-status--docs) and `form="pill"`, never with color alone. Show a count with [`badge`](?path=/docs/components-status-badge--docs). Write dates in full, such as "Oct 22, 2026".\n6. The empty message says why the table is empty and what to do: "No projects match your filters. Clear a filter to see more projects."\n7. Name bulk actions with a verb and a result: "Export", "Request review".\n8. The detail of a row holds what does not fit a column: a sentence or two, a short list, or a few fields. Every fact people compare between records stays in a column.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: a native `table` with a `caption`, `th scope="col"` headers, and the first column as `th scope="row"`.\n- 1.3.2 Meaningful sequence: the DOM order is the reading order, and sticky columns do not change it.\n- 1.4.10 Reflow: the table scrolls sideways inside its own region. The rest of the page does not scroll in two directions. The region has `tabindex="0"`, `role="region"`, and a name from the caption, so keyboard users can scroll it.\n- 1.4.1 Use of color: a sorted column shows an arrow, a selected row shows a checked box and a leading bar, and a status shows a shape and a word.\n- 2.1.1 Keyboard: every sort, selection, and bulk action works with the keyboard.\n- 2.4.7 Focus visible: the focus ring meets 3:1 in both modes. The scroller ring sits inside the frame.\n- 2.5.8 Target size (minimum): sort buttons, checkboxes, and links are at least 24 by 24 px.\n- 4.1.2 Name, role, value: each checkbox has an accessible name ("Select storefront-prod"). Sorted headers set `aria-sort`. The button that opens a row is named after the record ("Details of storefront-prod") and says whether it is expanded. The detail comes next in the reading order.\n- 4.1.3 Status messages: sort results, the selected count, and loading are announced with a polite status region.\n- ARIA pattern: Table, with sortable column headers (WAI-ARIA Authoring Practices). It is not a grid, so arrow keys do not move between cells.\n\n## Related items\n\n- [`table`](?path=/docs/components-data-display-table--docs): the static table that the data table builds on.\n- [`numeric-cell`](?path=/docs/components-data-display-numeric-cell--docs), [`status`](?path=/docs/components-status-status--docs), [`badge`](?path=/docs/components-status-badge--docs): the content of cells.\n- [`checkbox`](?path=/docs/components-inputs-checkbox--docs): the look of the selection boxes.\n- [`pagination`](?path=/docs/components-navigation-pagination--docs): goes in the footer slot.\n- [`search-input`](?path=/docs/components-inputs-search-input--docs), [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs): go in the toolbar slot.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): a fuller message for an empty table.\n- [`selectable-table`](?path=/docs/components-data-display-selectable-table--docs): a future item. This table already includes row selection.\n- [`column-chooser`](?path=/docs/components-data-display-column-chooser--docs): a future item that shows and hides columns.\n- [`inline-edit`](?path=/docs/components-inputs-inline-edit--docs): a future item for editing a cell in place.',components:{"cf-data-table":{attributes:{caption:`caption`,density:`density`,emptyMessage:`empty-message`,expandable:`expandable`,hideCaption:`hide-caption`,loading:`loading`,selectable:`selectable`,serverSide:`server-side`,skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,sortDirection:`sort-direction`,sortKey:`sort-key`,stickyFirstColumn:`sticky-first-column`,stickyHeader:`sticky-header`,striped:`striped`},defaults:{caption:``,columns:[],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,loading:!1,openIds:[],rows:[],selectable:!1,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1}}},events:[`cf-row-toggle`,`cf-selection-change`,`cf-sort`]}}},p={name:`Sortable columns, with a row open`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0,align:`end`}],density:`comfortable`,expandable:!0,filters:[],hideCaption:!1,loading:!1,openIds:[`p3`],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!1,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`ascending`,sortKey:`name`,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1,innerHTML:`<p slot="detail-p3">
  Runs the weekly reports. The last run ended on October 22, 2026 with no
  errors.
</p>`},parameters:{confection:{tag:`cf-data-table`}}},m={name:`Compact, striped, with selected rows`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0,align:`end`}],density:`compact`,expandable:!1,filters:[],hideCaption:!1,loading:!1,openIds:[],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!0,selectedIds:[`p1`,`p3`],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!0,innerHTML:`<span slot="toolbar">Showing 5 projects</span><span slot="footer">Page 1 of
1</span>`},parameters:{confection:{tag:`cf-data-table`}}},h={name:`No rows`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0,align:`end`}],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,loading:!1,openIds:[],rows:[],selectable:!1,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1,emptyMessage:`No projects match the filter.`,innerHTML:``},parameters:{confection:{tag:`cf-data-table`}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
    "innerHTML": "<span slot=\\"toolbar\\">Showing 5 projects</span><span slot=\\"footer\\">Page 1 of\\n1</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-data-table"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=e((()=>{n(),at={render:r,title:`Components/Data display/Delta indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},amount:{control:`text`,name:`amount`,description:`The amount of the change, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},direction:{control:`select`,options:[`increase`,`decrease`,`none`],name:`direction`,description:`Where the figure went: increase, decrease, or none.`,table:{category:`Settings`,type:{summary:`ChangeDirection`,detail:`export type ChangeDirection = 'increase' | 'decrease' | 'none';`},defaultValue:{summary:`"none"`}}},sentiment:{control:`select`,options:[`positive`,`negative`,`neutral`],name:`sentiment`,description:`Whether the change is good or bad: positive, negative, or neutral.`,table:{category:`Settings`,type:{summary:`ChangeSentiment`,detail:`export type ChangeSentiment = 'positive' | 'negative' | 'neutral';`},defaultValue:{summary:`"neutral"`}}},size:{control:`select`,options:[`medium`,`small`],name:`size`,description:`The size of the indicator: medium or small.`,table:{category:`Settings`,type:{summary:`'medium' | 'small'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:`A delta indicator shows how a figure changed: a direction mark, the amount, and hidden text that says the direction in words. The direction says where the figure went. The sentiment says whether that is good or bad.

\`<cf-delta-indicator>\``}},confection:{guidance:`## When to use

- Show the change in a table cell, such as "12.4%" next to a monthly cost.
- Show a change inside a list or a card where [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs) is too large.

## When not to use

- A headline figure with its change: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), which has the same delta in its footer.
- A trend over many periods: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs) or a line chart.
- A status that is not a change: use [\`status\`](?path=/docs/components-status-status--docs).

## Content rules

1. The amount states the number and the unit: "12.4%" or "38 projects". The direction comes from the mark and the hidden text, so the amount does not repeat "up" or "down".
2. Set the sentiment from what the change means to the reader and not from its sign.
3. Name the comparison period in the text next to the indicator, such as "since September".

## Accessibility

- 1.4.1 Use of color: the direction is given by the mark and by hidden text. The sentiment color is an extra cue.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.11 Non-text contrast: the mark meets 3:1 on its background in both modes.
- In forced colors mode the mark keeps its color.
- ARIA pattern: none. The indicator is static text.

## Related items

- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): shows the same delta in its footer, with the same marks and colors.
- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): a row of stat blocks.
- [\`table\`](?path=/docs/components-data-display-table--docs): the usual place for a column of indicators. A table cell takes \`{ amount, direction, sentiment }\` and draws one.
- [\`numeric-cell\`](?path=/docs/components-data-display-numeric-cell--docs): end-aligns the cell that holds the indicator.`,components:{"cf-delta-indicator":{attributes:{amount:`amount`,direction:`direction`,sentiment:`sentiment`,size:`size`},defaults:{amount:``,direction:`none`,sentiment:`neutral`,size:`medium`}}},events:[]}}},g={name:`Increase that is good`,args:{amount:`12.4%`,direction:`increase`,sentiment:`positive`,size:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-delta-indicator`}}},_={name:`Increase that is bad, small`,args:{amount:`8 incidents`,direction:`increase`,sentiment:`negative`,size:`small`,innerHTML:``},parameters:{confection:{tag:`cf-delta-indicator`}}},v={name:`Decrease that is good`,args:{amount:`3.1%`,direction:`decrease`,sentiment:`positive`,size:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-delta-indicator`}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Increase that is good",
  "args": {
    "amount": "12.4%",
    "direction": "increase",
    "sentiment": "positive",
    "size": "medium",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-delta-indicator"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Increase that is bad, small",
  "args": {
    "amount": "8 incidents",
    "direction": "increase",
    "sentiment": "negative",
    "size": "small",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-delta-indicator"
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Decrease that is good",
  "args": {
    "amount": "3.1%",
    "direction": "decrease",
    "sentiment": "positive",
    "size": "medium",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-delta-indicator"
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=e((()=>{n(),lt={render:r,title:`Components/Data display/Disclosure`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},boxed:{control:`boolean`,name:`boxed`,description:`Draws the disclosure inside a box.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`A name shared by disclosures of which only one is open at a time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:"Whether the content is shown. The disclosure fires `toggle` when it opens or closes.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`The text of the heading that opens and closes the content.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-disclosure slot ":{name:`default`,description:`The content that shows when the disclosure is open.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A single heading that shows and hides one block of content. It wraps the native `details` element and adds the animation.\n\n`<cf-disclosure>`"}},confection:{guidance:`## When to use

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
3. Do not put the only copy of a required instruction in a disclosure.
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

## Related items

- [\`accordion\`](?path=/docs/components-data-display-accordion--docs): a list of disclosures with expand all.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): content that every reader should see.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the hint for a short explanation.`,components:{"cf-disclosure":{attributes:{boxed:`boxed`,name:`name`,open:`open`,summary:`summary`},defaults:{boxed:!1,name:``,open:!1,summary:``}}},events:[]}}},y={name:`Closed`,args:{boxed:!1,name:``,open:!1,summary:`What does a project include?`,innerHTML:`Each project comes with a billing link, a service account for automation, the
default network, and read-only access for your team.`},parameters:{confection:{tag:`cf-disclosure`}}},b={name:`Open and boxed`,args:{boxed:!0,name:``,open:!0,summary:`How long does a request take?`,innerHTML:`Most requests finish in 3 business days after the approver signs off.`},parameters:{confection:{tag:`cf-disclosure`}}},x={name:`Open, in a group of one at a time`,args:{boxed:!1,name:`billing-questions`,open:!0,summary:`Who pays for the project?`,innerHTML:`The tenant pays through its existing cost center. Enter the cost center on the
request form.`},parameters:{confection:{tag:`cf-disclosure`}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
      "tag": "cf-disclosure"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
      "tag": "cf-disclosure"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
      "tag": "cf-disclosure"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=e((()=>{n(),tn={render:r,title:`Components/Data display/Drill-down`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filter:{control:`text`,name:`filter`,description:`The value of the chosen filter.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filterLabel:{control:`text`,name:`filterLabel`,description:'The label of the filter. Without it, the text `filter` of the language of the page: "Filter" in English.',table:{category:`Settings`,type:{summary:`string`}}},filters:{control:`object`,name:`filters`,description:`The choices of the filter, each with a value and a label.`,table:{category:`Settings`,type:{summary:`DrillFilter[]`,detail:`export interface DrillFilter {
  readonly value: string;
  readonly label: string;
  readonly text?: string;
}`},defaultValue:{summary:`[]`}}},fixedFilter:{control:`boolean`,name:`fixedFilter`,description:`Shows the filter as text only, without the field to change it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},level:{control:`text`,name:`level`,description:`The id of the level that is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},period:{control:`text`,name:`period`,description:`The period, shown at the start of the context line.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},trail:{control:`object`,name:`trail`,description:`The levels above the one shown, each with an id and a title.`,table:{category:`Settings`,type:{summary:`DrillLevel[]`,detail:`export interface DrillLevel {
  readonly id: string;
  readonly title: string;
  readonly filter?: string;
  readonly scroll?: number;
}`},defaultValue:{summary:`[]`}}},"cf-drill-down slot ":{name:`default`,description:`The figures of the level: stat blocks, a table, or a list.`,control:!1,table:{category:`Slots`}},"cf-drill-down event cf-drill-back":{name:`cf-drill-back`,description:`The user returned to a level above. detail: { level, title, trail, filter }.`,control:!1,table:{category:`Events`,type:{summary:`DrillChange`}}},"cf-drill-down event cf-drill-open":{name:`cf-drill-open`,description:`A link in the figures opened a level. detail: { level, title, trail, filter }.`,control:!1,table:{category:`Events`,type:{summary:`DrillChange`}}},"cf-drill-down event cf-filter-change":{name:`cf-filter-change`,description:`The user changed the filter. detail: { filter }. The change applies to this level and below.`,control:!1,table:{category:`Events`,type:{summary:`{ filter: string; }`}}}},parameters:{docs:{description:{component:"A drill-down is the frame of a page that a figure opens: the breadcrumb of the levels passed through, the title of the level, the line that states the carried period and filter, and the figures of the level between the tags. A link in the figures whose `href` is an id after `#` opens that level. The drill-down moves to it, keeps the trail, the filter, and the scroll position of every level, moves focus to the new title, and fires `cf-drill-open`. The page then sets the content and the attributes of the new level. The breadcrumb and the browser Back button return to a level and fire `cf-drill-back`. `trail` is the levels above the current one, \\[{ id, title }]. `filters` is \\[{ value, label, text }]: the choices of the filter that every level carries. `text` is the words in the context line and defaults to the label.\n\n`<cf-drill-down>`"}},confection:{guidance:`## When to use

- A summary figure has records behind it: company-wide spend by account leads to one account's projects, and one project's spend by service.
- A table row names an entity that has its own page.
- A count of items needing attention leads to the list of those items.

## When not to use

- Showing more fields about one row without leaving the list: use an expandable row or [\`accordion\`](?path=/docs/components-data-display-accordion--docs).
- Opening a record to edit it in place: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or a form page.
- Moving between sibling pages of one section: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) or [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- Moving to a page that has no relation to the figure selected: use a plain [\`link\`](?path=/docs/components-actions-link--docs).

## Content rules

1. A row link names the entity: "Harbor Supply Company". It never says "View" or "Details".
2. A stat block link is the stat block label: "Projects over budget". The figure is read with the label.
3. The destination title is the name of the entity or the condition: "Harbor Supply Company", "Projects over budget".
4. The context line states the period in words and each active filter: "October 2026, all environments".
5. A figure that links to a list says the number of items in the list. The list heading repeats the number: "3 projects over budget".
6. A back link reads "Back to " and the name of the previous level: "Back to Company-wide spend".

## Accessibility

- 2.4.4 Link purpose (in context): every link text names its destination. Two links that go to different places never share the same text.
- 2.4.8 Location: the breadcrumb tells the user where the page is in the set of levels.
- 2.4.3 Focus order and 3.2.2 On input: selecting a link moves focus to the destination's heading. Changing a filter does not move focus. The title is a real heading. The \`heading-level\` attribute (1 to 6, default 1) sets its level.
- 1.3.1 Info and relationships: a linked stat block has one link, so a screen reader reads the label and the figure as one item. The stretched link area uses a pseudo element and adds no extra tab stop.
- 1.4.1 Use of color: links are underlined, and a link is never marked by color alone.
- ARIA pattern: breadcrumb, see [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs). The current page has \`aria-current="page"\`.

## Related items

- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): shows the path taken.
- [\`date-range-picker\`](?path=/docs/components-inputs-date-range-picker--docs): the period that every level carries.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the filters that every level carries.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs), [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the sources.
- [\`link\`](?path=/docs/components-actions-link--docs): the link style.`,components:{"cf-drill-down":{attributes:{eyebrow:`eyebrow`,filter:`filter`,filterLabel:`filter-label`,fixedFilter:`fixed-filter`,heading:`heading`,headingLevel:`heading-level`,level:`level`,period:`period`},defaults:{eyebrow:``,filter:``,filters:[],fixedFilter:!1,heading:``,headingLevel:1,level:``,period:``,trail:[]}}},events:[`cf-drill-back`,`cf-drill-open`,`cf-filter-change`]}}},S={name:`Top level with links to the next level`,args:{eyebrow:`Spend`,filter:`all`,filters:[{value:`all`,label:`All teams`,text:`all teams`},{value:`records`,label:`Records team`,text:`the Records team`},{value:`data`,label:`Data team`,text:`the Data team`},{value:`finance`,label:`Finance team`,text:`the Finance team`}],fixedFilter:!1,heading:`Spend by team`,headingLevel:1,level:`teams`,period:`November 2026`,trail:[],innerHTML:`<cf-stat-block label="Records team" value="$14,400" href="#records"></cf-stat-block>
<cf-stat-block label="Data team" value="$8,340" href="#data"></cf-stat-block>
<cf-stat-block label="Finance team" value="$2,115" href="#finance"></cf-stat-block>`},parameters:{confection:{tag:`cf-drill-down`}}},C={name:`Second level with a trail`,args:{eyebrow:`Spend`,filter:`records`,filters:[{value:`all`,label:`All teams`,text:`all teams`},{value:`records`,label:`Records team`,text:`the Records team`},{value:`data`,label:`Data team`,text:`the Data team`},{value:`finance`,label:`Finance team`,text:`the Finance team`}],fixedFilter:!1,heading:`Records team`,headingLevel:2,level:`records`,period:`November 2026`,trail:[{id:`teams`,title:`Spend by team`}],innerHTML:`<cf-stat-block label="storefront-prod" value="$12,480" href="#storefront-prod"></cf-stat-block>
<cf-stat-block label="storefront-test" value="$1,920" href="#storefront-test"></cf-stat-block>`},parameters:{confection:{tag:`cf-drill-down`}}},w={name:`Fixed filter, two levels deep`,args:{eyebrow:``,filter:`records`,filters:[{value:`all`,label:`All teams`,text:`all teams`},{value:`records`,label:`Records team`,text:`the Records team`},{value:`data`,label:`Data team`,text:`the Data team`},{value:`finance`,label:`Finance team`,text:`the Finance team`}],fixedFilter:!0,heading:`storefront-prod`,headingLevel:1,level:`storefront-prod`,period:`November 2026`,trail:[{id:`teams`,title:`Spend by team`},{id:`records`,title:`Records team`}],filterLabel:`Team`,innerHTML:`<cf-stat-block label="Compute" value="$7,900" href="#compute"></cf-stat-block>
<cf-stat-block label="Storage" value="$3,100" href="#storage"></cf-stat-block>
<cf-stat-block label="Network" value="$1,480" href="#network"></cf-stat-block>`},parameters:{confection:{tag:`cf-drill-down`}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Top level with links to the next level",
  "args": {
    "eyebrow": "Spend",
    "filter": "all",
    "filters": [
      {
        "value": "all",
        "label": "All teams",
        "text": "all teams"
      },
      {
        "value": "records",
        "label": "Records team",
        "text": "the Records team"
      },
      {
        "value": "data",
        "label": "Data team",
        "text": "the Data team"
      },
      {
        "value": "finance",
        "label": "Finance team",
        "text": "the Finance team"
      }
    ],
    "fixedFilter": false,
    "heading": "Spend by team",
    "headingLevel": 1,
    "level": "teams",
    "period": "November 2026",
    "trail": [],
    "innerHTML": "<cf-stat-block label=\\"Records team\\" value=\\"$14,400\\" href=\\"#records\\"></cf-stat-block>\\n<cf-stat-block label=\\"Data team\\" value=\\"$8,340\\" href=\\"#data\\"></cf-stat-block>\\n<cf-stat-block label=\\"Finance team\\" value=\\"$2,115\\" href=\\"#finance\\"></cf-stat-block>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drill-down"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Second level with a trail",
  "args": {
    "eyebrow": "Spend",
    "filter": "records",
    "filters": [
      {
        "value": "all",
        "label": "All teams",
        "text": "all teams"
      },
      {
        "value": "records",
        "label": "Records team",
        "text": "the Records team"
      },
      {
        "value": "data",
        "label": "Data team",
        "text": "the Data team"
      },
      {
        "value": "finance",
        "label": "Finance team",
        "text": "the Finance team"
      }
    ],
    "fixedFilter": false,
    "heading": "Records team",
    "headingLevel": 2,
    "level": "records",
    "period": "November 2026",
    "trail": [
      {
        "id": "teams",
        "title": "Spend by team"
      }
    ],
    "innerHTML": "<cf-stat-block label=\\"storefront-prod\\" value=\\"$12,480\\" href=\\"#storefront-prod\\"></cf-stat-block>\\n<cf-stat-block label=\\"storefront-test\\" value=\\"$1,920\\" href=\\"#storefront-test\\"></cf-stat-block>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drill-down"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Fixed filter, two levels deep",
  "args": {
    "eyebrow": "",
    "filter": "records",
    "filters": [
      {
        "value": "all",
        "label": "All teams",
        "text": "all teams"
      },
      {
        "value": "records",
        "label": "Records team",
        "text": "the Records team"
      },
      {
        "value": "data",
        "label": "Data team",
        "text": "the Data team"
      },
      {
        "value": "finance",
        "label": "Finance team",
        "text": "the Finance team"
      }
    ],
    "fixedFilter": true,
    "heading": "storefront-prod",
    "headingLevel": 1,
    "level": "storefront-prod",
    "period": "November 2026",
    "trail": [
      {
        "id": "teams",
        "title": "Spend by team"
      },
      {
        "id": "records",
        "title": "Records team"
      }
    ],
    "filterLabel": "Team",
    "innerHTML": "<cf-stat-block label=\\"Compute\\" value=\\"$7,900\\" href=\\"#compute\\"></cf-stat-block>\\n<cf-stat-block label=\\"Storage\\" value=\\"$3,100\\" href=\\"#storage\\"></cf-stat-block>\\n<cf-stat-block label=\\"Network\\" value=\\"$1,480\\" href=\\"#network\\"></cf-stat-block>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drill-down"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var an=t({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=e((()=>{n(),on={render:r,title:`Components/Data display/Legend`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`LegendItem[]`,detail:`export interface LegendItem {
  readonly label: string;
  readonly value?: string;
  readonly slot?: number | string;
  readonly color?: string;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the legend, read by a screen reader. Without it, the text `chartLegend` of the language of the page: "Chart legend" in English.',table:{category:`Settings`,type:{summary:`string`}}},layout:{control:`select`,options:[`horizontal`,`vertical`],name:`layout`,description:`The direction of the entries: horizontal or vertical.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"horizontal"`}}},shape:{control:`select`,options:[`square`,`line`,`dot`],name:`shape`,description:`The shape of the swatches: square, line, or dot.`,table:{category:`Settings`,type:{summary:`'square' | 'line' | 'dot'`},defaultValue:{summary:`"square"`}}},showValues:{control:`boolean`,name:`showValues`,description:`Shows the value of each entry after its label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}}},parameters:{docs:{description:{component:"A legend names the series of a chart: a swatch with the color and the shape of the series, and its label. The entries are a property: `items` is \\[{ label, value, slot, color }]. `slot` is the chart color from 1 to 8, or a severity level (`severity-critical`, `severity-high`, `severity-medium`, or `severity-low`). An entry with no `slot` takes the color of its position. `color` is a palette color name, for a category that is not a chart series.\n\n`<cf-legend>`"}},confection:{guidance:`## When to use

- Name the series of a chart when direct labels on the chart do not fit.
- Show the value of each series next to its name, such as spend by service.
- Explain a map or a diagram that uses color to separate categories.

## When not to use

- A chart with room for direct labels: label the marks directly.
- Status meanings: use [\`status\`](?path=/docs/components-status-status--docs) or [\`badge\`](?path=/docs/components-status-badge--docs), which carry text and a shape.
- A list of categories on a card: use [\`tag\`](?path=/docs/components-status-tag--docs).

## Content rules

1. A label is the series name in the same words as the chart, in sentence case, 1 to 3 words, with no final period.
2. The order of the entries equals the order of the series in the chart.
3. Use at most 8 entries. Group the rest as "Other", which takes color 8.
4. A value uses the same format as the chart data labels and the same unit for every entry.
5. A chart with more than 3 series adds a second cue to the marks, such as direct labels or patterns, because the swatch color alone does not separate them.

## Accessibility

- 1.4.1 Use of color: the swatch shape separates areas, lines, and points from each other, and the label gives the name. A chart with more than 3 series adds a second cue to the marks.
- 1.4.11 Non-text contrast: every swatch color meets 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.3.1 Info and relationships: the legend is a list. The swatch has \`aria-hidden="true"\`. The chart itself carries the text description of its data.
- In forced colors mode the swatch keeps its color, because the color is the content of the legend.
- ARIA pattern: none.

## Related items

- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): figures shown beside a chart.
- [\`status\`](?path=/docs/components-status-status--docs), [\`badge\`](?path=/docs/components-status-badge--docs): status words, which a legend does not state.`,components:{"cf-legend":{attributes:{label:`label`,layout:`layout`,shape:`shape`,showValues:`show-values`},defaults:{items:[],layout:`horizontal`,shape:`square`,showValues:!1}}},events:[]}}},T={name:`Horizontal squares`,args:{items:[{label:`Compute`,value:`$7,900`},{label:`Storage`,value:`$3,100`},{label:`Network`,value:`$1,480`},{label:`Support`,value:`$640`}],layout:`horizontal`,shape:`square`,showValues:!1,label:`Spend by service`,innerHTML:``},parameters:{confection:{tag:`cf-legend`}}},E={name:`Vertical dots with values`,args:{items:[{label:`Compute`,value:`$7,900`},{label:`Storage`,value:`$3,100`},{label:`Network`,value:`$1,480`},{label:`Support`,value:`$640`}],layout:`vertical`,shape:`dot`,showValues:!0,label:`Spend by service`,innerHTML:``},parameters:{confection:{tag:`cf-legend`}}},D={name:`Lines and severity colors`,args:{items:[{label:`Critical`,slot:`severity-critical`},{label:`High`,slot:`severity-high`},{label:`Medium`,slot:`severity-medium`},{label:`Low`,slot:`severity-low`}],layout:`horizontal`,shape:`line`,showValues:!1,label:`Findings by severity`,innerHTML:``},parameters:{confection:{tag:`cf-legend`}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Horizontal squares",
  "args": {
    "items": [
      {
        "label": "Compute",
        "value": "$7,900"
      },
      {
        "label": "Storage",
        "value": "$3,100"
      },
      {
        "label": "Network",
        "value": "$1,480"
      },
      {
        "label": "Support",
        "value": "$640"
      }
    ],
    "layout": "horizontal",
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Vertical dots with values",
  "args": {
    "items": [
      {
        "label": "Compute",
        "value": "$7,900"
      },
      {
        "label": "Storage",
        "value": "$3,100"
      },
      {
        "label": "Network",
        "value": "$1,480"
      },
      {
        "label": "Support",
        "value": "$640"
      }
    ],
    "layout": "vertical",
    "shape": "dot",
    "showValues": true,
    "label": "Spend by service",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-legend"
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Lines and severity colors",
  "args": {
    "items": [
      {
        "label": "Critical",
        "slot": "severity-critical"
      },
      {
        "label": "High",
        "slot": "severity-high"
      },
      {
        "label": "Medium",
        "slot": "severity-medium"
      },
      {
        "label": "Low",
        "slot": "severity-low"
      }
    ],
    "layout": "horizontal",
    "shape": "line",
    "showValues": false,
    "label": "Findings by severity",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-legend"
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var ln=t({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=e((()=>{n(),un={render:r,title:`Components/Data display/Marker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A marker is a disc, a square, or a letter in one participant's color that shows whose a place is.

\`.cf-marker\``}},confection:{guidance:'## When to use\n\n- Build a component of your own that shows who holds a place, such as the owner of a slot or a place on a floor plan. The marker gives the shapes, the states and the colors. The application adds its own motion and behavior.\n- Name a participant inline in a legend or a sentence, with the `inline` variant.\n- Mark a place in a [`cell-grid`](?path=/docs/components-layout-primitives-cell-grid--docs).\n\n## When not to use\n\n- A series in a chart legend: use [`legend`](?path=/docs/components-data-display-legend--docs).\n- A count or a status on an item: use [`badge`](?path=/docs/components-status-badge--docs) or [`status`](?path=/docs/components-status-status--docs).\n- A person\'s picture or initials: use [`avatar`](?path=/docs/components-media-avatar--docs).\n- A short label that names a category: use [`tag`](?path=/docs/components-status-tag--docs).\n\n## Content rules\n\n1. A `glyph` marker holds one letter or symbol.\n2. A marker that is the only carrier of a fact has an accessible name that states the fact, such as "Reserved by Acme Retail".\n3. A legend line names the participant in text next to the marker.\n\n## Accessibility\n\n- 1.4.1 Use of color: color never carries the meaning alone. A marker that is the only carrier of a fact has `role="img"` and an `aria-label`. A marker inside a named cell has `aria-hidden="true"`, and the cell\'s name states the fact. A legend names each participant in text.\n- 1.4.11 Non-text contrast: the categorical colors meet 3:1 on the page background in both modes. An application that sets its own color checks this.\n- 4.1.2 Name, role, value: `aria-current` marks the current marker.\n- 2.3.3 Animation from interactions: `entering` has no motion under `prefers-reduced-motion: reduce`.\n- ARIA pattern: none. A marker used as an image has `role="img"`.\n\n## Related items\n\n- [`cell-grid`](?path=/docs/components-layout-primitives-cell-grid--docs): the grid of cells that a marker is placed in.\n- [`legend`](?path=/docs/components-data-display-legend--docs): a chart legend, with swatches for chart series.\n- [`badge`](?path=/docs/components-status-badge--docs): a count or a status on an item.',components:{},events:[]}}},O={name:`Discs for four participants`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`Squares and letters`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A={name:`Outlined, ring, dashed, and preview`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}}})))()}var tr=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>rr,__namedExportsOrder:()=>ir,default:()=>nr}),nr,j,M,rr,ir;function ar(){return(ar=e((()=>{n(),nr={render:r,title:`Components/Data display/Meter bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`What is measured.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},percent:{control:`number`,name:`percent`,description:`The used part of the limit, from 0 to 100.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},size:{control:`select`,options:[`medium`,`small`],name:`size`,description:`The size of the meter: medium or small.`,table:{category:`Settings`,type:{summary:`'medium' | 'small'`},defaultValue:{summary:`"medium"`}}},state:{control:`select`,options:[`normal`,`warning`,`error`],name:`state`,description:`The state of the meter: normal, warning, or error.`,table:{category:`Settings`,type:{summary:`'normal' | 'warning' | 'error'`},defaultValue:{summary:`"normal"`}}},status:{control:`text`,name:`status`,description:`The line that names the state. It is drawn for a warning or an error.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The figures in words, such as "42 GB of 100 GB".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:`A meter bar shows how much of a limit is used: a label, the figures in words, a bar, and, for a warning or an error, a line that names the state. The consumer sets the state from its own thresholds.

\`<cf-meter-bar>\``}},confection:{guidance:`## When to use

- Show budget used against a budget, such as $412K of $500K.
- Show quota, storage, or capacity used against its limit.

## When not to use

- A task that is running and will finish: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).
- A share of a whole across several parts: use a stacked bar chart.
- Items compared with each other: use [\`ranked-bar-list\`](?path=/docs/components-data-display-ranked-bar-list--docs).
- A value with no limit: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).

## Content rules

1. The label names the measure in sentence case: "Monthly budget", "Storage used".
2. The value states the used amount, the limit, and the percentage: "$412K of $500K used (82 percent)".
3. The status text names the state and the threshold: "Over 80 percent of budget". It does not use "Warning" alone.
4. Use the same thresholds for the same measure in every product.

## Accessibility

- 1.4.1 Use of color: the warning and error states have a shape and words in [\`status\`](?path=/docs/components-status-status--docs). The color of the fill is an extra cue.
- 1.1.1 Non-text content: the figures are text, so the bar needs no text alternative.
- 1.4.11 Non-text contrast: the fill and the track edge meet 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- In forced colors mode the track has an outline and the fill uses the highlight color.
- ARIA pattern: none. The bar is decorative and the text carries the meaning.

## Related items

- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a bar for a task that is running.
- [\`ranked-bar-list\`](?path=/docs/components-data-display-ranked-bar-list--docs): bars that compare items.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): the figure without a bar.
- [\`status\`](?path=/docs/components-status-status--docs): a state mark beside text.`,components:{"cf-meter-bar":{attributes:{label:`label`,percent:`percent`,size:`size`,state:`state`,status:`status`,value:`value`},defaults:{label:``,percent:0,size:`medium`,state:`normal`,status:``,value:``}}},events:[]}}},j={name:`Normal`,args:{label:`Storage used`,percent:42,size:`medium`,state:`normal`,status:``,value:`42 GB of 100 GB`,innerHTML:``},parameters:{confection:{tag:`cf-meter-bar`}}},M={name:`Warning, with a status line`,args:{label:`Monthly budget`,percent:84,size:`medium`,state:`warning`,status:`Close to the limit`,value:`$8,400 of $10,000`,innerHTML:``},parameters:{confection:{tag:`cf-meter-bar`}}},rr={name:`Error, small`,args:{label:`API quota`,percent:100,size:`small`,state:`error`,status:`Limit reached`,value:`10,000 of 10,000 calls`,innerHTML:``},parameters:{confection:{tag:`cf-meter-bar`}}},ir=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Normal",
  "args": {
    "label": "Storage used",
    "percent": 42,
    "size": "medium",
    "state": "normal",
    "status": "",
    "value": "42 GB of 100 GB",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-meter-bar"
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Warning, with a status line",
  "args": {
    "label": "Monthly budget",
    "percent": 84,
    "size": "medium",
    "state": "warning",
    "status": "Close to the limit",
    "value": "$8,400 of $10,000",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-meter-bar"
    }
  }
}`,...M.parameters?.docs?.source}}},rr.parameters={...rr.parameters,docs:{...rr.parameters?.docs,source:{originalSource:`{
  "name": "Error, small",
  "args": {
    "label": "API quota",
    "percent": 100,
    "size": "small",
    "state": "error",
    "status": "Limit reached",
    "value": "10,000 of 10,000 calls",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-meter-bar"
    }
  }
}`,...rr.parameters?.docs?.source}}}})))()}var or=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>cr,default:()=>sr}),sr,N,P,F,cr;function lr(){return(lr=e((()=>{n(),sr={render:r,title:`Components/Data display/Metric strip`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`StatBlockData[]`,detail:`export interface StatBlockData {
  readonly label?: string;
  readonly value?: string;
  readonly unit?: string;
  readonly size?: 'medium' | 'large';
  readonly centered?: boolean;
  readonly direction?: ChangeDirection;
  readonly sentiment?: ChangeSentiment;
  readonly delta?: string;
  readonly context?: string;
  readonly href?: string;
}`},defaultValue:{summary:`[]`}}},period:{control:`text`,name:`period`,description:`The period that all items share. It is also the name of the strip for assistive technology.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-metric-strip slot ":{name:`default`,description:"The stat blocks, as [`cf-stat-block`](?path=/docs/components-data-display-stat-block--docs) tags.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A metric strip shows 2 to 4 stat blocks in one bordered strip, with the period they share. The stat blocks are [`cf-stat-block`](?path=/docs/components-data-display-stat-block--docs) tags between the tags, or the `items` property: \\[{ label, value, direction, sentiment, delta, context, href }]. An entry with an `href` has its label as a link that covers the whole item, as in a drill-down.\n\n`<cf-metric-strip>`"}},confection:{guidance:`## When to use

- Open a report or dashboard with 2 to 4 headline figures, such as projects, spend, findings, and accounts onboarded.
- Compare figures that cover the same period and the same scope.

## When not to use

- One figure: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- Figures that each need a chart or a link: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs) in a [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- Figures from different periods: use separate stat blocks, each with its own context.
- More than 4 figures: use a [\`table\`](?path=/docs/components-data-display-table--docs) with [\`numeric-cell\`](?path=/docs/components-data-display-numeric-cell--docs).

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
- [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): a stat block in a card with a chart or a link.
- [\`table\`](?path=/docs/components-data-display-table--docs): figures that need more than 4 items or more detail.`,components:{"cf-metric-strip":{attributes:{period:`period`},defaults:{items:[],period:``}}},events:[]}}},N={name:`Entries as a setting`,args:{items:[{label:`Active projects`,value:`128`,direction:`increase`,sentiment:`positive`,delta:`6`,context:`vs last month`},{label:`Monthly spend`,value:`$41,200`,direction:`increase`,sentiment:`negative`,delta:`4.2%`,context:`vs last month`},{label:`Open requests`,value:`17`,direction:`decrease`,sentiment:`positive`,delta:`3`,context:`vs last week`},{label:`Uptime`,value:`99.97`,unit:`%`,direction:`none`}],period:`November 2026`,innerHTML:``},parameters:{confection:{tag:`cf-metric-strip`}}},P={name:`Stat blocks as content`,args:{items:[],period:`Last 7 days`,innerHTML:`<cf-stat-block label="Requests" value="1,204"></cf-stat-block>
<cf-stat-block
  label="Errors"
  value="12"
  direction="decrease"
  sentiment="positive"
  delta="5"
></cf-stat-block>
<cf-stat-block label="Median time" value="240" unit="ms"></cf-stat-block>`},parameters:{confection:{tag:`cf-metric-strip`}}},F={name:`Large blocks with links`,args:{items:[{label:`Revenue`,value:`$2.1M`,size:`large`,href:`#revenue`,direction:`increase`,sentiment:`positive`,delta:`9%`},{label:`Costs`,value:`$1.4M`,size:`large`,href:`#costs`,direction:`increase`,sentiment:`negative`,delta:`2%`}],period:`Q4 2026`,innerHTML:``},parameters:{confection:{tag:`cf-metric-strip`}}},cr=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}}})))()}var ur=t({Sample1:()=>I,Sample2:()=>L,Sample3:()=>R,__namedExportsOrder:()=>ei,default:()=>dr}),dr,I,L,R,ei;function ti(){return(ti=e((()=>{n(),dr={render:r,title:`Components/Data display/Numeric cell`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A numeric cell aligns a number at the end of a table cell with digits of equal width.

\`.cf-numeric-cell\``}},confection:{guidance:`## When to use

- Hold a number in a [\`table\`](?path=/docs/components-data-display-table--docs) cell, such as a cost, a count, or a percentage.
- Align the header of a numeric column with its cells.
- Mark a total in a footer row.

## When not to use

- A number that is an identifier, such as a project number or a ZIP code: use a normal cell, because the reader does not compare it with other numbers.
- A number outside a table: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A change between 2 values: use [\`delta-indicator\`](?path=/docs/components-data-display-delta-indicator--docs).

## Content rules

1. Every cell in a column uses the same number of decimals, so the digits line up.
2. The unit goes in the column name when every cell shares it. A currency symbol stays in the cell.
3. A negative number uses a minus sign: "-$1,200".
4. The header of a numeric column also has the class, so the name sits above the numbers.

## Accessibility

- 1.3.1 Info and relationships: alignment is presentation only. The cell keeps its table semantics.
- 1.4.3 Contrast (minimum): the total variant keeps [\`color.text.primary\`](?path=/story/tokens-colors--all), which meets 4.5:1 on the table surfaces.
- ARIA pattern: none. Do not add \`aria-label\` to override the number.

## Related items

- [\`table\`](?path=/docs/components-data-display-table--docs): the element that holds numeric cells.
- [\`delta-indicator\`](?path=/docs/components-data-display-delta-indicator--docs): a change shown beside a number.`,components:{},events:[]}}},I={name:`Column of amounts`,args:{innerHTML:`<table class="cf-table">
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Project</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480.00</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-test
      </th>
      <td class="cf-table__cell cf-numeric-cell">$1,920.50</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340.00</td>
    </tr>
  </tbody>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L={name:`Amounts with a total`,args:{innerHTML:`<table class="cf-table">
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Project</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480.00</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340.00</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        Total
      </th>
      <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
        $20,820.00
      </td>
    </tr>
  </tbody>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`Percentages and counts`,args:{innerHTML:`<table class="cf-table">
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Project</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        Requests
      </th>
      <td class="cf-table__cell cf-numeric-cell">1,204</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        Error rate
      </th>
      <td class="cf-table__cell cf-numeric-cell">0.8%</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        Median time
      </th>
      <td class="cf-table__cell cf-numeric-cell">240 ms</td>
    </tr>
  </tbody>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ei=[`Sample1`,`Sample2`,`Sample3`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Column of amounts",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Project</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480.00</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-test\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$1,920.50</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340.00</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Amounts with a total",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Project</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480.00</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340.00</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        Total\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n        $20,820.00\\n      </td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Percentages and counts",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Project</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        Requests\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">1,204</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        Error rate\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">0.8%</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        Median time\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">240 ms</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var ni=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>ii,default:()=>ri}),ri,z,B,V,ii;function ai(){return(ai=e((()=>{n(),ri={render:r,title:`Components/Data display/Ranked bar list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`RankedBarItem[]`,detail:`export interface RankedBarItem {
  readonly label: string;
  readonly value: string;
  readonly percent: number;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The name of the list for assistive technology. The default is "Ranked list".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},numbered:{control:`boolean`,name:`numbered`,description:`Shows the rank number before each item.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`medium`,`small`],name:`size`,description:`The size of the list: medium or small.`,table:{category:`Settings`,type:{summary:`'medium' | 'small'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:"A ranked bar list compares items on one measure: each item has a label, a value, and a bar as wide as its share of the largest item. The list order is the rank order. The items are a property: `items` is \\[{ label, value, percent }]. The value is the figure with its unit, and the percent is the bar width from 0 to 100, where the largest item is 100.\n\n`<cf-ranked-bar-list>`"}},confection:{guidance:`## When to use

- Show the top 5 accounts by monthly cloud spend.
- Show the top services by project count in a small area of a dashboard.

## When not to use

- Items with several measures: use [\`table\`](?path=/docs/components-data-display-table--docs).
- Many items or a chart that needs axes: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- One value against a limit: use [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs).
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

- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): a full chart with axes.
- [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs): one value against a limit.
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
}`,...V.parameters?.docs?.source}}}})))()}var oi=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ci,default:()=>si}),si,H,U,W,ci;function li(){return(li=e((()=>{n(),si={render:r,title:`Components/Data display/Selectable table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The caption that names the table.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`DataColumn[]`,detail:`export interface DataColumn {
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
}`},defaultValue:{summary:`[]`}}},hideCaption:{control:`boolean`,name:`hideCaption`,description:`Hides the caption visually. It stays available to screen readers.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},itemName:{control:`text`,name:`itemName`,description:'The word for the rows in the summary, such as "projects". Without it, the text `rows` of the language of the page: "rows" in English.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Shows that content is loading.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},openIds:{control:`object`,name:`openIds`,description:`The ids of the rows whose detail is open.`,table:{category:`Settings`,type:{summary:`SelectedIds`,detail:`export type SelectedIds = Array<string | number>;`},defaultValue:{summary:`[]`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`DataRow[]`,detail:`export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}`},defaultValue:{summary:`[]`}}},selectable:{control:`boolean`,name:`selectable`,description:`Adds a checkbox to each row, a checkbox for all rows, and the bar of actions. On by default for this table.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},selectedIds:{control:`object`,name:`selectedIds`,description:`The ids of the selected rows.`,table:{category:`Settings`,type:{summary:`SelectedIds`,detail:`export type SelectedIds = Array<string | number>;`},defaultValue:{summary:`[]`}}},serverSide:{control:`boolean`,name:`serverSide`,description:`Leaves sorting and filtering to the server and only announces what the reader asked for.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonRows:{control:`number`,name:`skeletonRows`,description:`The number of rows that the skeleton draws while it is a skeleton. The default is 5.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},sortDirection:{control:`select`,options:[`ascending`,`descending`,`none`],name:`sortDirection`,description:`The direction of the sort: ascending, descending, or none.`,table:{category:`Settings`,type:{summary:`SortDirection`,detail:`export type SortDirection = 'ascending' | 'descending' | 'none';`},defaultValue:{summary:`"none"`}}},sortKey:{control:`text`,name:`sortKey`,description:`The key of the column the rows are sorted by.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sortedRows:{control:`object`,name:`sortedRows`,description:`The rows in display order. The table keeps it up to date.`,table:{category:`Settings`,type:{summary:`DataRow[]`,detail:`export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}`},defaultValue:{summary:`[]`}}},stickyFirstColumn:{control:`boolean`,name:`stickyFirstColumn`,description:`Keeps the first column in view at every width.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},stickyHeader:{control:`boolean`,name:`stickyHeader`,description:`Keeps the header in view while the rows scroll.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},striped:{control:`boolean`,name:`striped`,description:`Shades every second row.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-selectable-table slot bulk-actions":{name:`bulk-actions`,description:`Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.`,control:!1,table:{category:`Slots`}},"cf-selectable-table slot detail-<id>":{name:`detail-<id>`,description:"With `expandable`, the detail of the row with that id. It shows under the row while the row is open.",control:!1,table:{category:`Slots`}},"cf-selectable-table slot footer":{name:`footer`,description:"Content below the table, such as [`cf-pagination`](?path=/docs/components-navigation-pagination--docs).",control:!1,table:{category:`Slots`}},"cf-selectable-table slot toolbar":{name:`toolbar`,description:`Search and filters above the table.`,control:!1,table:{category:`Slots`}},"cf-selectable-table event cf-row-toggle":{name:`cf-row-toggle`,description:"The user opened or closed the detail of a row. `detail.id` is the row id and `detail.open` says whether it is open now.",control:!1,table:{category:`Events`,type:{summary:`{ id: string | number; open: boolean; }`}}},"cf-selectable-table event cf-selection-change":{name:`cf-selection-change`,description:"The selection changed. `detail.ids` lists the selected row ids.",control:!1,table:{category:`Events`,type:{summary:`{ ids: SelectedIds; }`}}},"cf-selectable-table event cf-sort":{name:`cf-sort`,description:"The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`.",control:!1,table:{category:`Events`,type:{summary:`{ key: string; direction: SortDirection; }`}}},"cf-selectable-table method clearSelection":{name:`clearSelection`,description:"Clears the selection, fires `cf-selection-change`, and moves focus to the select all checkbox.",control:!1,table:{category:`Methods`,type:{summary:`clearSelection() => Promise<void>`}}},"cf-selectable-table method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A data table with a checkbox on each row and a summary of how many rows are selected. It is a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs) with row selection already on, and has all of its properties, slots, events, and parts.\n\n`<cf-selectable-table>`"}},confection:{guidance:`## When to use

- People choose several records and act on them together, such as exporting 4 service projects or requesting a review of 6 findings.
- The page needs a count of chosen rows that stays visible below the table.

## When not to use

- Nobody acts on the rows together: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs) without selection, or [\`table\`](?path=/docs/components-data-display-table--docs).
- The user chooses 1 record to open: use a link in the first column.
- The user edits cells in place: use [\`inline-edit\`](?path=/docs/components-inputs-inline-edit--docs).
- The user acts on every record at once, with no choice: use a button in the toolbar.

## Content rules

The content rules of [\`data-table\`](?path=/docs/components-data-display-data-table--docs), plus:

1. The summary reads "N of M" followed by the plural noun for the records and "selected": "2 of 12 projects selected".
2. Name bulk actions with a verb and a result: "Export", "Request review".

## Accessibility

The requirements of [\`data-table\`](?path=/docs/components-data-display-data-table--docs), plus:

- 1.3.1 Info and relationships: the summary is text in the document order after the table.
- 4.1.3 Status messages: selection changes are announced by the status region of [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- 2.5.8 Target size (minimum): each row checkbox is at least 32 px tall.
- ARIA pattern: Table (WAI-ARIA Authoring Practices). Not a grid.

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the component it extends.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the look of the selection boxes.
- [\`column-chooser\`](?path=/docs/components-data-display-column-chooser--docs): shows and hides columns.`,components:{"cf-selectable-table":{attributes:{caption:`caption`,density:`density`,emptyMessage:`empty-message`,expandable:`expandable`,hideCaption:`hide-caption`,itemName:`item-name`,loading:`loading`,selectable:`selectable`,serverSide:`server-side`,skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,sortDirection:`sort-direction`,sortKey:`sort-key`,stickyFirstColumn:`sticky-first-column`,stickyHeader:`sticky-header`,striped:`striped`},defaults:{caption:``,columns:[],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,loading:!1,openIds:[],rows:[],selectable:!0,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1}}},events:[`cf-row-toggle`,`cf-selection-change`,`cf-sort`]}}},H={name:`Nothing selected`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,numeric:!0,align:`end`}],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,loading:!1,openIds:[],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!0,selectedIds:[],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1,itemName:`projects`,innerHTML:``},parameters:{confection:{tag:`cf-selectable-table`}}},U={name:`Two rows selected with an action`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,numeric:!0,align:`end`}],density:`comfortable`,expandable:!1,filters:[],hideCaption:!1,loading:!1,openIds:[],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!0,selectedIds:[`p1`,`p3`],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!1,itemName:`projects`,innerHTML:`<cf-button slot="bulk-actions" variant="secondary" size="sm">Archive</cf-button>`},parameters:{confection:{tag:`cf-selectable-table`}}},W={name:`Compact and striped, with a row open`,args:{caption:`Projects`,columns:[{key:`name`,label:`Project`,sortable:!0},{key:`owner`,label:`Owner`,sortable:!0},{key:`region`,label:`Region`},{key:`cost`,label:`Monthly cost`,numeric:!0,align:`end`}],density:`compact`,expandable:!0,filters:[],hideCaption:!1,loading:!1,openIds:[`p2`],rows:[{id:`p1`,name:`storefront-prod`,owner:`Records team`,region:`us-east`,cost:`$12,480`},{id:`p2`,name:`storefront-test`,owner:`Records team`,region:`us-east`,cost:`$1,920`},{id:`p3`,name:`analytics-prod`,owner:`Data team`,region:`eu-west`,cost:`$8,340`},{id:`p4`,name:`billing-export`,owner:`Finance team`,region:`us-central`,cost:`$2,115`},{id:`p5`,name:`audit-archive`,owner:`Security team`,region:`eu-west`,cost:`$960`}],selectable:!0,selectedIds:[`p5`],serverSide:!1,skeletonActive:!1,skeletonRows:5,sortDirection:`none`,sortKey:``,sortedRows:[],stickyFirstColumn:!1,stickyHeader:!1,striped:!0,itemName:`projects`,innerHTML:`<p slot="detail-p2">
  A copy of storefront-prod for trying changes. Its data is replaced every
  night.
</p>`},parameters:{confection:{tag:`cf-selectable-table`}}},ci=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Nothing selected",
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
        "numeric": true,
        "align": "end"
      }
    ],
    "density": "comfortable",
    "expandable": false,
    "filters": [],
    "hideCaption": false,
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
    "itemName": "projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-selectable-table"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Two rows selected with an action",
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
        "numeric": true,
        "align": "end"
      }
    ],
    "density": "comfortable",
    "expandable": false,
    "filters": [],
    "hideCaption": false,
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
    "striped": false,
    "itemName": "projects",
    "innerHTML": "<cf-button slot=\\"bulk-actions\\" variant=\\"secondary\\" size=\\"sm\\">Archive</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-selectable-table"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Compact and striped, with a row open",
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
        "numeric": true,
        "align": "end"
      }
    ],
    "density": "compact",
    "expandable": true,
    "filters": [],
    "hideCaption": false,
    "loading": false,
    "openIds": [
      "p2"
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
    "selectable": true,
    "selectedIds": [
      "p5"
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
    "itemName": "projects",
    "innerHTML": "<p slot=\\"detail-p2\\">\\n  A copy of storefront-prod for trying changes. Its data is replaced every\\n  night.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-selectable-table"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ui=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>ea,default:()=>di}),di,G,K,q,ea;function ta(){return(ta=e((()=>{n(),di={render:r,title:`Components/Data display/Stat block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},centered:{control:`boolean`,name:`centered`,description:`Centers the content of the block.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},context:{control:`text`,name:`context`,description:`What the change is compared with.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},delta:{control:`text`,name:`delta`,description:`The change, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},direction:{control:`select`,options:[`increase`,`decrease`,`none`],name:`direction`,description:`Where the figure went: increase, decrease, or none.`,table:{category:`Settings`,type:{summary:`ChangeDirection`,detail:`export type ChangeDirection = 'increase' | 'decrease' | 'none';`},defaultValue:{summary:`"none"`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`What the number counts or measures.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sentiment:{control:`select`,options:[`positive`,`negative`,`neutral`],name:`sentiment`,description:`Whether the change is good or bad: positive, negative, or neutral.`,table:{category:`Settings`,type:{summary:`ChangeSentiment`,detail:`export type ChangeSentiment = 'positive' | 'negative' | 'neutral';`},defaultValue:{summary:`"neutral"`}}},size:{control:`select`,options:[`medium`,`large`],name:`size`,description:`The size of the block: medium or large.`,table:{category:`Settings`,type:{summary:`'medium' | 'large'`},defaultValue:{summary:`"medium"`}}},unit:{control:`text`,name:`unit`,description:`The unit after the number.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The number, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A stat block shows one number with its label, and optionally its change and what the change is compared with. The label, value, unit, change, and context are attributes. The direction says where the figure went. The sentiment says whether that is good or bad. With `href`, the label is a link that covers the whole block.\n\n`<cf-stat-block>`"}},confection:{guidance:`## When to use

- Show the headline figure of a report section, such as total monthly cloud spend.
- Show a count that a reader checks often, such as the number of open security findings.
- Show a value next to its change, such as "1,284 projects, up 12 percent since September".

## When not to use

- Several stat blocks in one row that share a period: use [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs).
- A number inside a bordered panel with a chart or a link: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).
- A number that a reader compares across many rows: use [\`table\`](?path=/docs/components-data-display-table--docs) with [\`numeric-cell\`](?path=/docs/components-data-display-numeric-cell--docs).
- A trend over time: use a line or bar chart.

## Content rules

1. The label names the thing counted, in sentence case, with no final period. Good: "Open security findings". Bad: "Findings (open)".
2. The value uses digit grouping and no more than 3 significant digits after rounding: write "1,284", "$4.2M", or "98.6%".
3. The delta states the amount and the unit: "12.4%" or "38 projects". The direction comes from the mark and the hidden text, so the delta text does not repeat "up" or "down".
4. The context names the comparison: "since September", "vs. last Example Company fiscal year", or "source: Cloud Billing".

## Accessibility

- 1.3.1 Info and relationships: the label is in the same element group as the value and comes first in reading order.
- 1.4.1 Use of color: the delta direction is given by a mark and by hidden text, never by color alone.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the value wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none. The stat block is static text.

## Related items

- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): a row of stat blocks that share a period.
- [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): a stat block inside a card with an optional chart and link.
- [\`delta-indicator\`](?path=/docs/components-data-display-delta-indicator--docs): the delta part on its own, for use inside tables.`,components:{"cf-stat-block":{attributes:{centered:`centered`,context:`context`,delta:`delta`,direction:`direction`,href:`href`,label:`label`,sentiment:`sentiment`,size:`size`,unit:`unit`,value:`value`},defaults:{centered:!1,context:``,delta:``,direction:`none`,href:``,label:``,sentiment:`neutral`,size:`medium`,unit:``,value:``}}},events:[]}}},G={name:`Figure with a good increase`,args:{centered:!1,context:`vs last month`,delta:`6`,direction:`increase`,href:``,label:`Active projects`,sentiment:`positive`,size:`medium`,unit:``,value:`128`,innerHTML:``},parameters:{confection:{tag:`cf-stat-block`}}},K={name:`Large, centered, with a unit`,args:{centered:!0,context:``,delta:``,direction:`none`,href:``,label:`Uptime`,sentiment:`neutral`,size:`large`,unit:`%`,value:`99.97`,innerHTML:``},parameters:{confection:{tag:`cf-stat-block`}}},q={name:`Link with a bad change`,args:{centered:!1,context:`vs last month`,delta:`4.2%`,direction:`increase`,href:`#spend`,label:`Monthly spend`,sentiment:`negative`,size:`medium`,unit:``,value:`$41,200`,innerHTML:``},parameters:{confection:{tag:`cf-stat-block`}}},ea=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Figure with a good increase",
  "args": {
    "centered": false,
    "context": "vs last month",
    "delta": "6",
    "direction": "increase",
    "href": "",
    "label": "Active projects",
    "sentiment": "positive",
    "size": "medium",
    "unit": "",
    "value": "128",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stat-block"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Large, centered, with a unit",
  "args": {
    "centered": true,
    "context": "",
    "delta": "",
    "direction": "none",
    "href": "",
    "label": "Uptime",
    "sentiment": "neutral",
    "size": "large",
    "unit": "%",
    "value": "99.97",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stat-block"
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Link with a bad change",
  "args": {
    "centered": false,
    "context": "vs last month",
    "delta": "4.2%",
    "direction": "increase",
    "href": "#spend",
    "label": "Monthly spend",
    "sentiment": "negative",
    "size": "medium",
    "unit": "",
    "value": "$41,200",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stat-block"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var na=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>ra}),ra,J,Y,X,ia;function aa(){return(aa=e((()=>{n(),ra={render:r,title:`Components/Data display/Table caption`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A table caption names a table and, when needed, adds a note about its units, period, or source.

\`.cf-table-caption\``}},confection:{guidance:'## When to use\n\n- Name a table in the page: "Service workloads by account, October 2026".\n- Add a note that applies to the whole table, such as the unit ("Amounts in US dollars") or the source ("Source: Cloud Billing export").\n\n## When not to use\n\n- A title with no table under it: use [`section-heading`](?path=/docs/components-text-styles-section-heading--docs) or [`subheading`](?path=/docs/components-text-styles-subheading--docs).\n- A caption for a chart or an image: use [`figure-and-caption`](?path=/docs/components-content-figure-and-caption--docs).\n- A table whose name the surrounding heading already gives and that needs no note: use the `caption` part of [`table`](?path=/docs/components-data-display-table--docs).\n\n## Content rules\n\n1. The title names the content and the period, in sentence case, with no final period. Good: "Service workloads by account, October 2026".\n2. The note is one sentence and states the unit, the period, or the source. Good: "Amounts in US dollars. Source: Cloud Billing export."\n3. Do not repeat the heading of the section in the title.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the `caption` element gives the table its accessible name, and the title and note are both part of that name.\n- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [`color.background.surface`](?path=/story/tokens-colors--all) and [`color.background.canvas`](?path=/story/tokens-colors--all) in both modes.\n- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.\n- ARIA pattern: none. Do not add `aria-label` to the table when a caption exists.\n\n## Related items\n\n- [`table`](?path=/docs/components-data-display-table--docs): the table that the caption names. The `caption` and `caption-note` attributes of [`table`](?path=/docs/components-data-display-table--docs) draw it.\n- [`table-totals-row`](?path=/docs/components-data-display-table-totals-row--docs): the closing row of the same table.\n- [`figure-and-caption`](?path=/docs/components-content-figure-and-caption--docs): the caption of a chart or an image.',components:{},events:[]}}},J={name:`Title only`,args:{innerHTML:`<table class="cf-table">
  <caption class="cf-table-caption">
    <span class="cf-table-caption__title">Cost by workload</span>
  </caption>
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Workload</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340</td>
    </tr>
  </tbody>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Title and note`,args:{innerHTML:`<table class="cf-table">
  <caption class="cf-table-caption">
    <span class="cf-table-caption__title">Cost by
    workload</span><span class="cf-table-caption__note">Monthly costs in US
    dollars, November 2026</span>
  </caption>
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Workload</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340</td>
    </tr>
  </tbody>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X={name:`Caption at the end`,args:{innerHTML:`<table class="cf-table">
  <caption class="cf-table-caption cf-table-caption--end">
    <span class="cf-table-caption__title">Cost by
    workload</span><span class="cf-table-caption__note">Source: billing
    export</span>
  </caption>
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Workload</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340</td>
    </tr>
  </tbody>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ia=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Title only",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <caption class=\\"cf-table-caption\\">\\n    <span class=\\"cf-table-caption__title\\">Cost by workload</span>\\n  </caption>\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Workload</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Title and note",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <caption class=\\"cf-table-caption\\">\\n    <span class=\\"cf-table-caption__title\\">Cost by\\n    workload</span><span class=\\"cf-table-caption__note\\">Monthly costs in US\\n    dollars, November 2026</span>\\n  </caption>\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Workload</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Caption at the end",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <caption class=\\"cf-table-caption cf-table-caption--end\\">\\n    <span class=\\"cf-table-caption__title\\">Cost by\\n    workload</span><span class=\\"cf-table-caption__note\\">Source: billing\\n    export</span>\\n  </caption>\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Workload</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340</td>\\n    </tr>\\n  </tbody>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=e((()=>{n(),sa={render:r,title:`Components/Data display/Table totals row`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A table totals row closes a table with the total or subtotal of its numeric columns.

\`.cf-table-totals-row\``}},confection:{guidance:`## When to use

- Show the total of a cost, count, or quantity column, such as total monthly spend for 5 workloads.
- Show a subtotal inside a long table, such as the subtotal for one account.

## When not to use

- A figure that matters more than the table itself: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A sum that the reader does not need to check against the rows: leave it out.
- A row of data: use a regular row of [\`table\`](?path=/docs/components-data-display-table--docs).

## Content rules

1. The label starts with "Total" or "Subtotal" and names the scope: "Total, 5 workloads" or "Subtotal, Harbor Supply Company".
2. The values use the same format and unit as the column above them.
3. Leave a column with no total empty. Do not fill it with a dash.
4. A total row shows a sum that the rows above produce.

## Accessibility

- 1.3.1 Info and relationships: the label is a row header with \`scope="row"\`, and the row sits in \`tfoot\` or \`tbody\` of the same table so that screen readers announce the column names for each total.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none.

## Related items

- [\`table\`](?path=/docs/components-data-display-table--docs): the table that holds the row.
- [\`numeric-cell\`](?path=/docs/components-data-display-numeric-cell--docs): end-aligns a numeric cell. The \`value\` part has the same alignment.
- [\`table-caption\`](?path=/docs/components-data-display-table-caption--docs): the title and note of the same table.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a single figure outside a table.`,components:{},events:[]}}},Z={name:`Total`,args:{innerHTML:`<table class="cf-table">
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Workload</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340</td>
    </tr>
  </tbody>
  <tfoot class="cf-table__foot">
    <tr class="cf-table-totals-row">
      <th scope="row" class="cf-table-totals-row__label">Total</th>
      <td class="cf-table-totals-row__value">$20,820</td>
    </tr>
  </tfoot>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q={name:`Subtotal`,args:{innerHTML:`<table class="cf-table">
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Workload</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340</td>
    </tr>
  </tbody>
  <tfoot class="cf-table__foot">
    <tr class="cf-table-totals-row cf-table-totals-row--subtotal">
      <th scope="row" class="cf-table-totals-row__label">Subtotal</th>
      <td class="cf-table-totals-row__value">$20,820</td>
    </tr>
  </tfoot>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},$={name:`Compact table with a total`,args:{innerHTML:`<table class="cf-table cf-table--compact">
  <thead class="cf-table__head">
    <tr class="cf-table__row">
      <th scope="col" class="cf-table__header-cell">Workload</th>
      <th scope="col" class="cf-table__header-cell cf-numeric-cell">
        Monthly cost
      </th>
    </tr>
  </thead>
  <tbody class="cf-table__body">
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        storefront-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$12,480</td>
    </tr>
    <tr class="cf-table__row">
      <th scope="row" class="cf-table__cell cf-table__cell--row-header">
        analytics-prod
      </th>
      <td class="cf-table__cell cf-numeric-cell">$8,340</td>
    </tr>
  </tbody>
  <tfoot class="cf-table__foot">
    <tr class="cf-table-totals-row cf-table-totals-row--compact">
      <th scope="row" class="cf-table-totals-row__label">Total</th>
      <td class="cf-table-totals-row__value">$20,820</td>
    </tr>
  </tfoot>
</table>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Total",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Workload</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340</td>\\n    </tr>\\n  </tbody>\\n  <tfoot class=\\"cf-table__foot\\">\\n    <tr class=\\"cf-table-totals-row\\">\\n      <th scope=\\"row\\" class=\\"cf-table-totals-row__label\\">Total</th>\\n      <td class=\\"cf-table-totals-row__value\\">$20,820</td>\\n    </tr>\\n  </tfoot>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Subtotal",
  "args": {
    "innerHTML": "<table class=\\"cf-table\\">\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Workload</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340</td>\\n    </tr>\\n  </tbody>\\n  <tfoot class=\\"cf-table__foot\\">\\n    <tr class=\\"cf-table-totals-row cf-table-totals-row--subtotal\\">\\n      <th scope=\\"row\\" class=\\"cf-table-totals-row__label\\">Subtotal</th>\\n      <td class=\\"cf-table-totals-row__value\\">$20,820</td>\\n    </tr>\\n  </tfoot>\\n</table>"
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
  "name": "Compact table with a total",
  "args": {
    "innerHTML": "<table class=\\"cf-table cf-table--compact\\">\\n  <thead class=\\"cf-table__head\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Workload</th>\\n      <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n        Monthly cost\\n      </th>\\n    </tr>\\n  </thead>\\n  <tbody class=\\"cf-table__body\\">\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        storefront-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$12,480</td>\\n    </tr>\\n    <tr class=\\"cf-table__row\\">\\n      <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n        analytics-prod\\n      </th>\\n      <td class=\\"cf-table__cell cf-numeric-cell\\">$8,340</td>\\n    </tr>\\n  </tbody>\\n  <tfoot class=\\"cf-table__foot\\">\\n    <tr class=\\"cf-table-totals-row cf-table-totals-row--compact\\">\\n      <th scope=\\"row\\" class=\\"cf-table-totals-row__label\\">Total</th>\\n      <td class=\\"cf-table-totals-row__value\\">$20,820</td>\\n    </tr>\\n  </tfoot>\\n</table>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var ua=t({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=e((()=>{n(),da={render:r,title:`Components/Data display/Table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The caption that names the table.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},captionEnd:{control:`boolean`,name:`captionEnd`,description:`Puts the caption at the end of the table.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},captionNote:{control:`text`,name:`captionNote`,description:`A note on the unit, the period, or the source, under the caption.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list.`,table:{category:`Settings`,type:{summary:`TableColumn[]`,detail:`export interface TableColumn {
  readonly label: string;
  readonly numeric?: boolean;
}`},defaultValue:{summary:`[]`}}},compact:{control:`boolean`,name:`compact`,description:`Uses less space for each row.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the scroll region. The default is the caption followed by "scrollable".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`TableCell[][]`,detail:`export type TableCell =
  | string
  | number
  | null
  | undefined
  | {
      readonly text?: string;
      readonly tone?: StatusTone;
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
      readonly direction?: ChangeDirection;
      readonly sentiment?: ChangeSentiment;
      readonly amount?: string;
      readonly href?: string;
      readonly slot?: string;
    };`},defaultValue:{summary:`[]`}}},totalsLabel:{control:`text`,name:`totalsLabel`,description:`The header of the totals row.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-table method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A table shows rows and columns of read-only data under a header row. The caption, its note, and the label of the totals row are attributes. The column names, the rows, and the values of the totals row are properties. `columns` is \\[{ label, numeric }]. `rows` is an array of rows, and a row is an array of cells, one for each column. The first cell of a row names the row. A cell is a text, a number, or an object: `{ text, tone }` is a status pill (`neutral`, `info`, `success`, `warning`, or `error`), `{ amount, direction, sentiment }` is a delta indicator, `{ text, href }` is a link, and `{ slot }` holds a tag or other content of your own. `totals` is the values of the totals row for the columns after the first. A cell that holds a tag, a control, or a chart names a slot, and the children of the table that have that slot name are drawn in the cell. Name the slot `<column>-<row>`, for example `status-api-gateway`, so that the markup reads as a table. Children with the same slot name share the cell. A slot name that no cell uses draws nothing. For example, the cell `{ slot: 'action-api-gateway' }` shows `<cf-button slot=\"action-api-gateway\">Restart</cf-button>`. The slot names are chosen by the author, so the element declares no named slot.\n\n`<cf-table>`"}},confection:{guidance:'## When to use\n\n- Show records that a reader compares across columns, such as service workloads by account with cost and status.\n- Show a short list of figures with a total, such as monthly cost by account.\n- Publish tabular data in a document or on a page, where each cell has a column name and a row name.\n\n## When not to use\n\n- A table that a reader sorts, filters, selects from, or pages through: use the interactive [`data-table`](?path=/docs/components-data-display-data-table--docs) component.\n- A single figure with its change: use [`stat-block`](?path=/docs/components-data-display-stat-block--docs).\n- Layout of page content: use [`grid`](?path=/docs/components-layout-primitives-grid--docs) or [`stack`](?path=/docs/components-layout-primitives-stack--docs). A table holds data only.\n- A trend or a comparison across time: use a chart.\n\n## Content rules\n\n1. The caption names the subject and the period: "Service workloads by account, October 2026". It has no final period.\n2. A column name is 1 to 3 words in sentence case. It names the data and puts the unit in the name when every cell shares it: "Monthly cost (USD)".\n3. A cell holds one value. Write numbers with digit grouping and the same number of decimals down a column.\n4. An empty cell is empty. Do not write "N/A" or a dash unless the reader needs to know the value is missing.\n5. The footer row states a total or a count and says which: "Total, 5 workloads".\n6. The name of the wrapper repeats the caption and adds "scrollable". The `label` attribute replaces it.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the table draws a `caption`, `th` with `scope`, and `td`. In the stacked form it repeats the table roles on each element, because a block display removes table semantics in some browsers.\n- 1.4.1 Use of color: a status in a cell is given by text and a shape ([`status`](?path=/docs/components-status-status--docs)), never by color alone. Stripes carry no meaning.\n- 1.4.3 Contrast (minimum): header text meets 4.5:1 on [`color.background.surface-subtle`](?path=/story/tokens-colors--all) in both modes.\n- 1.4.10 Reflow: the wrapper scrolls a wide table inside itself, so the page does not scroll in 2 directions at 320 CSS pixels. The scroll region is focusable, so a keyboard user can scroll it (2.1.1 Keyboard).\n- 1.4.4 Resize text and 1.4.12 Text spacing: cells grow with their text.\n- ARIA pattern: none for the table. The wrapper is a labelled region.\n\n## Related items\n\n- [`numeric-cell`](?path=/docs/components-data-display-numeric-cell--docs): the end-aligned style of a cell that holds a number. A column with `numeric` set uses it.\n- [`table-caption`](?path=/docs/components-data-display-table-caption--docs): the caption and its note. The `caption` and `caption-note` attributes draw it.\n- [`table-totals-row`](?path=/docs/components-data-display-table-totals-row--docs): the totals row. The `totals-label` attribute and the `totals` property draw it.\n- [`status`](?path=/docs/components-status-status--docs): a status in a cell.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs): the interactive table.\n- [`delta-indicator`](?path=/docs/components-data-display-delta-indicator--docs): the change in a figure, for use in a cell.',components:{"cf-table":{attributes:{caption:`caption`,captionEnd:`caption-end`,captionNote:`caption-note`,compact:`compact`,label:`label`,skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,stacked:`stacked`,striped:`striped`,subtotal:`subtotal`,totalsLabel:`totals-label`},defaults:{caption:``,captionEnd:!1,captionNote:``,columns:[],compact:!1,label:``,rows:[],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!1,subtotal:!1,totals:[],totalsLabel:``}}},events:[]}}},eo={name:`Status pills and changes`,args:{caption:`Cost by workload`,captionEnd:!1,captionNote:`Monthly costs in US dollars, November 2026`,columns:[{label:`Workload`},{label:`Status`},{label:`Change`},{label:`Monthly cost`,numeric:!0}],compact:!1,label:``,rows:[[`storefront-prod`,{text:`Healthy`,tone:`success`},{amount:`4.2%`,direction:`increase`,sentiment:`negative`},`$12,480`],[`analytics-prod`,{text:`Degraded`,tone:`warning`},{amount:`1.1%`,direction:`decrease`,sentiment:`positive`},`$8,340`],[`billing-export`,{text:`Healthy`,tone:`success`},{amount:`0%`,direction:`none`},`$2,115`],[`audit-archive`,{text:`Failed`,tone:`error`},{amount:`12%`,direction:`increase`,sentiment:`negative`},`$960`]],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!1,subtotal:!1,totals:[],totalsLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-table`}}},to={name:`Compact and striped with a total`,args:{caption:`Cost by workload`,captionEnd:!1,captionNote:``,columns:[{label:`Workload`},{label:`Owner`},{label:`Monthly cost`,numeric:!0}],compact:!0,label:``,rows:[[`storefront-prod`,`Records team`,`$12,480`],[`analytics-prod`,`Data team`,`$8,340`],[`billing-export`,`Finance team`,`$2,115`],[`audit-archive`,`Security team`,`$960`]],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!0,subtotal:!1,totals:[``,`$23,895`],totalsLabel:`Total`,innerHTML:``},parameters:{confection:{tag:`cf-table`}}},no={name:`Links, a slot cell, caption at the end`,args:{caption:`Workloads`,captionEnd:!0,captionNote:``,columns:[{label:`Workload`},{label:`Region`},{label:`Action`}],compact:!1,label:``,rows:[[{text:`storefront-prod`,href:`#storefront-prod`},`us-east`,{slot:`action-storefront-prod`}],[{text:`analytics-prod`,href:`#analytics-prod`},`eu-west`,{slot:`action-analytics-prod`}],[{text:`billing-export`,href:`#billing-export`},`us-central`,{slot:`action-billing-export`}]],skeletonActive:!1,skeletonRows:5,stacked:!1,striped:!1,subtotal:!1,totals:[],totalsLabel:``,innerHTML:`<cf-button slot="action-storefront-prod" size="sm">Restart</cf-button>
<cf-button slot="action-analytics-prod" size="sm">Restart</cf-button>
<cf-button slot="action-billing-export" size="sm">Restart</cf-button>`},parameters:{confection:{tag:`cf-table`}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "Status pills and changes",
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
    "subtotal": false,
    "totals": [],
    "totalsLabel": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-table"
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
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
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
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
}`,...no.parameters?.docs?.source}}}})))()}var ao=t({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=e((()=>{n(),oo={render:r,title:`Components/Data display/Task list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the headings, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},sections:{control:`object`,name:`sections`,description:`The numbered sections, each with a heading and its tasks.`,table:{category:`Settings`,type:{summary:`TaskSection[]`,detail:`export interface TaskSection {
  readonly heading: string;
  readonly tasks?: readonly TaskItem[];
}`},defaultValue:{summary:`[]`}}},submitHeading:{control:`text`,name:`submitHeading`,description:`The heading of the submit section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},submitLabel:{control:`text`,name:`submitLabel`,description:`The text of the submit button. The submit section is drawn only when this is set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-task-list event cf-task-open":{name:`cf-task-open`,description:`The user selected a task link. detail: { id }. The page shows the task.`,control:!1,table:{category:`Events`,type:{summary:`{ id: string; }`}}},"cf-task-list event cf-task-submit":{name:`cf-task-submit`,description:`The user selected the submit button, which is enabled when every task is complete.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-task-list method focusTask":{name:`focusTask`,description:`Moves focus to the link of a task, for a page that returns to the list from the task.`,control:!1,table:{category:`Methods`,type:{summary:`focusTask(id: string) => Promise<void>`}}}},parameters:{docs:{description:{component:"A task list shows the tasks of one piece of work in numbered sections, with a status for each task, a count of the completed tasks, and a submit section that opens when every task is complete. A task that waits on other tasks is shown as Cannot start yet, with no link, until those tasks are completed. `sections` is \\[{ heading, tasks: \\[{ id, name, hint, status, needs, needsText }] }]. `status` is `Not started`, `In progress`, or `Completed`. `needs` lists the ids of the tasks that must be completed first, and `needsText` is the hint to show while they are not. The section headings and the submit heading are headings at `heading-level`.\n\n`<cf-task-list>`"}},confection:{guidance:`## When to use

- The work has 5 or more tasks that the user can do in any order, over more than one visit, such as onboarding an account workload to service.
- Some tasks depend on others, and the user needs to see which tasks wait.
- Different people may complete different tasks before one person submits.

## When not to use

- The tasks must be done in a fixed order and each has 1 or 2 fields: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- The user fills 1 short form: use [\`form-page\`](?path=/docs/components-page-form-page--docs).
- The user tracks a request that someone else is reviewing: use [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs).
- There are fewer than 5 tasks: use a single page with [\`form-field\`](?path=/docs/components-inputs-form-field--docs) groups.

## Content rules

1. Section headings name the topic: "Account and workload", "Access", "Network and security", "Budget".
2. Task names start with a verb and name the object: "Add user groups", "Complete the data classification form".
3. Status words are exactly: Not started, In progress, Completed, Cannot start yet.
4. A Cannot start yet hint names the blocking task: "Add user groups first."
5. The progress sentence uses digits: "You have completed 2 of 8 tasks."
6. The submit text says how many tasks remain, in digits.
7. A task title on the task page matches the task name on the list exactly.
8. A task name is unique on the page, so a link has one meaning.

## Accessibility

- 1.3.1 Info and relationships: each section is a heading followed by a list. The status is text inside the list item. The headings are real headings. The \`heading-level\` attribute (1 to 6, default 2) sets their level.
- 2.4.4 Link purpose: the link text is the task name. The row also reads the status, because the status follows the link in the same list item.
- 1.4.1 Use of color: every status is a word. Cannot start yet has no link and a hint.
- 2.5.8 Target size: the link covers the whole row, 44 CSS pixels tall at least.
- 4.1.3 Status messages: the progress sentence is inside a polite status region.
- 2.4.3 Focus order: Tab visits the task links in section order, and focus returns to the opened task link.
- ARIA pattern: None.

## Related items

- [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs): the layout for a fixed order.
- [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs): the layout after the user submits.
- [\`status\`](?path=/docs/components-status-status--docs): the status words.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs): page navigation.
- [\`button\`](?path=/docs/components-actions-button--docs): the submit action.`,components:{"cf-task-list":{attributes:{headingLevel:`heading-level`,submitHeading:`submit-heading`,submitLabel:`submit-label`},defaults:{headingLevel:2,sections:[],submitHeading:``,submitLabel:``}}},events:[`cf-task-open`,`cf-task-submit`]}}},so={name:`Some tasks waiting on others`,args:{headingLevel:2,sections:[{heading:`Prepare the request`,tasks:[{id:`owner`,name:`Name the project owner`,status:`Completed`},{id:`cost`,name:`Add the cost center`,hint:`Ask the Finance team if you do not know it.`,status:`In progress`}]},{heading:`Set up the project`,tasks:[{id:`network`,name:`Choose the network`,status:`Not started`},{id:`access`,name:`Add team access`,status:`Not started`,needs:[`owner`,`cost`],needsText:`Complete the owner and the cost center first.`}]}],submitHeading:``,submitLabel:``,innerHTML:``},parameters:{confection:{tag:`cf-task-list`}}},co={name:`All complete, with a submit section`,args:{headingLevel:2,sections:[{heading:`Prepare the request`,tasks:[{id:`owner`,name:`Name the project owner`,status:`Completed`},{id:`cost`,name:`Add the cost center`,status:`Completed`}]},{heading:`Set up the project`,tasks:[{id:`network`,name:`Choose the network`,status:`Completed`}]}],submitHeading:`Send the request`,submitLabel:`Submit request`,innerHTML:``},parameters:{confection:{tag:`cf-task-list`}}},lo={name:`Not complete, with a submit section`,args:{headingLevel:3,sections:[{heading:`Prepare the request`,tasks:[{id:`owner`,name:`Name the project owner`,status:`Completed`},{id:`cost`,name:`Add the cost center`,hint:`Ask the Finance team if you do not know it.`,status:`In progress`}]},{heading:`Set up the project`,tasks:[{id:`network`,name:`Choose the network`,status:`Not started`},{id:`access`,name:`Add team access`,status:`Not started`,needs:[`owner`,`cost`],needsText:`Complete the owner and the cost center first.`}]}],submitHeading:`Send the request`,submitLabel:`Submit request`,innerHTML:``},parameters:{confection:{tag:`cf-task-list`}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Some tasks waiting on others",
  "args": {
    "headingLevel": 2,
    "sections": [
      {
        "heading": "Prepare the request",
        "tasks": [
          {
            "id": "owner",
            "name": "Name the project owner",
            "status": "Completed"
          },
          {
            "id": "cost",
            "name": "Add the cost center",
            "hint": "Ask the Finance team if you do not know it.",
            "status": "In progress"
          }
        ]
      },
      {
        "heading": "Set up the project",
        "tasks": [
          {
            "id": "network",
            "name": "Choose the network",
            "status": "Not started"
          },
          {
            "id": "access",
            "name": "Add team access",
            "status": "Not started",
            "needs": [
              "owner",
              "cost"
            ],
            "needsText": "Complete the owner and the cost center first."
          }
        ]
      }
    ],
    "submitHeading": "",
    "submitLabel": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-task-list"
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "All complete, with a submit section",
  "args": {
    "headingLevel": 2,
    "sections": [
      {
        "heading": "Prepare the request",
        "tasks": [
          {
            "id": "owner",
            "name": "Name the project owner",
            "status": "Completed"
          },
          {
            "id": "cost",
            "name": "Add the cost center",
            "status": "Completed"
          }
        ]
      },
      {
        "heading": "Set up the project",
        "tasks": [
          {
            "id": "network",
            "name": "Choose the network",
            "status": "Completed"
          }
        ]
      }
    ],
    "submitHeading": "Send the request",
    "submitLabel": "Submit request",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-task-list"
    }
  }
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "Not complete, with a submit section",
  "args": {
    "headingLevel": 3,
    "sections": [
      {
        "heading": "Prepare the request",
        "tasks": [
          {
            "id": "owner",
            "name": "Name the project owner",
            "status": "Completed"
          },
          {
            "id": "cost",
            "name": "Add the cost center",
            "hint": "Ask the Finance team if you do not know it.",
            "status": "In progress"
          }
        ]
      },
      {
        "heading": "Set up the project",
        "tasks": [
          {
            "id": "network",
            "name": "Choose the network",
            "status": "Not started"
          },
          {
            "id": "access",
            "name": "Add team access",
            "status": "Not started",
            "needs": [
              "owner",
              "cost"
            ],
            "needsText": "Complete the owner and the cost center first."
          }
        ]
      }
    ],
    "submitHeading": "Send the request",
    "submitLabel": "Submit request",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-task-list"
    }
  }
}`,...lo.parameters?.docs?.source}}}})))()}var ts=t({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=e((()=>{n(),ns={render:r,title:`Components/Data display/Timeline`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},alternate:{control:`boolean`,name:`alternate`,description:`The events change sides, one after the other: before and after a vertical line, above and below a horizontal one.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},events:{control:`object`,name:`events`,description:`The events to show, as a list. Events with plain text detail, drawn before the events between the tags.`,table:{category:`Settings`,type:{summary:`TimelineEvent[]`,detail:`export interface TimelineEvent {
  readonly heading: string;
  /** When it happened, as the text to show. */
  readonly time?: string;
  /** The same moment for a machine to read, such as "2026-10-30". */
  readonly datetime?: string;
  readonly status?: TimelineStatus;
  readonly detail?: string;
}`},defaultValue:{summary:`[]`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},orientation:{control:`select`,options:[`vertical`,`horizontal`],name:`orientation`,description:`The direction of the line: from top to bottom, or along the row. A horizontal line goes on in a new row when the events do not fit in one.`,table:{category:`Settings`,type:{summary:`'vertical' | 'horizontal'`},defaultValue:{summary:`"vertical"`}}},"cf-timeline slot ":{name:`default`,description:"The events: `cf-timeline-event` elements.",control:!1,table:{category:`Slots`}},"cf-timeline-event datetime":{control:!1,name:`datetime`,description:`The same moment for a machine to read, such as "2026-10-30" or "2026-10-30T09:42".`,table:{category:`Settings of cf-timeline-event`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-timeline-event heading":{control:!1,name:`heading`,description:`The text of the heading. It says what happened.`,table:{category:`Settings of cf-timeline-event`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-timeline-event status":{control:!1,options:[`neutral`,`info`,`success`,`warning`,`error`,`upcoming`],name:`status`,description:`The kind of event, which sets its mark: neutral, info, success, warning, error, or upcoming.`,table:{category:`Settings of cf-timeline-event`,type:{summary:`TimelineStatus`,detail:`export type TimelineStatus = 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'upcoming';`},defaultValue:{summary:`"neutral"`}}},"cf-timeline-event time":{control:!1,name:`time`,description:`When it happened, as the text to show.`,table:{category:`Settings of cf-timeline-event`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-timeline-event slot ":{name:`default`,description:`The detail of the event: what changed, who did it, or a link to more.`,control:!1,table:{category:`Slots of cf-timeline-event`}}},parameters:{docs:{description:{component:"A timeline shows events in the order they happened, joined by a line. Each event is a `cf-timeline-event` between the tags, with its title as the `heading` attribute, when it happened as the `time` attribute, and its detail as the content. A list of events with plain text detail can also be set with the `events` property. Where there is room, the time is on the other side of the line from the text of its event. In a narrow place every timeline is vertical, with the time above the heading.\n\n`<cf-timeline>` `<cf-timeline-event>`"}},confection:{guidance:`## When to use

- Show what happened to one thing, and when: a request, an order, a case, or an outage.
- Show events that have happened together with the next ones that are planned.

## When not to use

- The reader has to do the steps: use [\`process-list\`](?path=/docs/components-content-process-list--docs).
- The reader is moving through the steps now: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The events have a start and an end, and the length matters: use [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs) or [\`roadmap-chart\`](?path=/docs/components-data-visualization-roadmap-chart--docs).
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
- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the updates about one outage.
- [\`detail-panel\`](?path=/docs/components-page-detail-panel--docs): a panel that lists the history of one item.`,components:{"cf-timeline":{attributes:{alternate:`alternate`,headingLevel:`heading-level`,orientation:`orientation`},defaults:{alternate:!1,events:[],headingLevel:3,orientation:`vertical`}},"cf-timeline-event":{attributes:{datetime:`datetime`,heading:`heading`,status:`status`,time:`time`},defaults:{datetime:``,heading:``,status:`neutral`,time:``}}},events:[]}}},rs={name:`History of a request, newest first`,args:{alternate:!1,events:[],headingLevel:3,orientation:`vertical`,innerHTML:`<cf-timeline-event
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
></cf-timeline-event>`},parameters:{confection:{tag:`cf-timeline`}}},is={name:`One day of an outage, on changing sides, from a list of events`,args:{alternate:!0,events:[{time:`9:12 a.m.`,datetime:`2026-10-30T09:12`,heading:`Sign-in stopped working`,status:`error`,detail:`People who were already signed in were not affected.`},{time:`9:20 a.m.`,datetime:`2026-10-30T09:20`,heading:`Cause found`,status:`info`,detail:`A certificate had expired.`},{time:`9:41 a.m.`,datetime:`2026-10-30T09:41`,heading:`Sign-in works again`,status:`success`}],headingLevel:4,orientation:`vertical`,innerHTML:``},parameters:{confection:{tag:`cf-timeline`}}},as={name:`Horizontal: the text on one side, then on changing sides`,args:{innerHTML:`<div class="cf-stack cf-stack--loose">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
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
}`,...rs.parameters?.docs?.source}}},is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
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
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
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
}`,...as.parameters?.docs?.source}}}})))()}var cs=t({Sample1:()=>us,Sample2:()=>ds,Sample3:()=>ec,__namedExportsOrder:()=>tc,default:()=>ls}),ls,us,ds,ec,tc;function nc(){return(nc=e((()=>{n(),ls={render:r,title:`Components/Data display/Tree view`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},expanded:{control:`object`,name:`expanded`,description:`The ids of the branches that are open.`,table:{category:`Settings`,type:{summary:`string[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the tree. Without it, the text `hierarchy` of the language of the page: "Hierarchy" in English.',table:{category:`Settings`,type:{summary:`string`}}},nodes:{control:`object`,name:`nodes`,description:`The tree, as nodes with an id, a label, and children.`,table:{category:`Settings`,type:{summary:`TreeNode[]`,detail:`export interface TreeNode {
  readonly id: string;
  readonly label: string;
  /** Optional text beside the label, in your own words: a count, a size, a date or a state. */
  readonly detail?: string;
  readonly icon?: IconName;
  readonly children?: readonly TreeNode[];
}`}}},selected:{control:`text`,name:`selected`,description:`The id of the selected node.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-tree-view event cf-select":{name:`cf-select`,description:"The user selected a node. `detail.id` is its id and `detail.node` is the node.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; node: TreeNode; }`}}},"cf-tree-view event cf-toggle":{name:`cf-toggle`,description:"The user expanded or collapsed a branch. `detail.id` is its id and `detail.expanded` is the new state.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; expanded: boolean; }`}}}},parameters:{docs:{description:{component:'A nested list that expands and collapses to browse a hierarchy, such as the folders and projects of the service organization. It follows the Tree View pattern of the WAI-ARIA Authoring Practices, with single selection. `nodes` is an array of `{ id, label, detail, icon, children }`. `detail` is optional text beside the label, such as "12 files" or "4.2 GB". `expanded` is the array of expanded node ids.\n\n`<cf-tree-view>`'}},confection:{guidance:`## When to use

- The data is a hierarchy of 2 or more levels that people browse by position, such as the service organization, an account folder, and a project.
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
3. Use an icon only when it separates kinds of nodes. Every node of a kind has the same icon.
4. Name the tree by what it holds: "Service resource hierarchy".

## Accessibility

- 1.3.1 Info and relationships: \`tree\`, \`treeitem\`, and \`group\` roles with \`aria-level\`, \`aria-setsize\`, and \`aria-posinset\`.
- 1.4.1 Use of color: the selected item has a bar. The expanded state is shown by the toggle and the children.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every item is at least 40 px tall.
- 4.1.2 Name, role, value: \`aria-expanded\` on branches and \`aria-selected\` on the selected item.
- ARIA pattern: Tree View (WAI-ARIA Authoring Practices).

## Related items

- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): nested site navigation.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): flat lists of records.
- [\`accordion\`](?path=/docs/components-data-display-accordion--docs), [\`disclosure\`](?path=/docs/components-data-display-disclosure--docs): single show and hide.
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): a hierarchy as a diagram.`,components:{"cf-tree-view":{attributes:{label:`label`,selected:`selected`},defaults:{selected:``}}},events:[`cf-select`,`cf-toggle`]}}},us={name:`Branches open, one selected`,args:{selected:`storefront-prod`,nodes:[{id:`org`,label:`Example organization`,icon:`folder-open`,children:[{id:`records`,label:`Records team`,detail:`2 projects`,icon:`folder-open`,children:[{id:`storefront-prod`,label:`storefront-prod`,icon:`document`},{id:`storefront-test`,label:`storefront-test`,icon:`document`}]},{id:`data`,label:`Data team`,detail:`1 project`,icon:`folder-open`,children:[{id:`analytics-prod`,label:`analytics-prod`,icon:`document`}]},{id:`finance`,label:`Finance team`,detail:`1 project`,icon:`folder-open`,children:[{id:`billing-export`,label:`billing-export`,icon:`document`}]}]}],expanded:[`org`,`records`,`data`],label:`Organization`,innerHTML:``},parameters:{confection:{tag:`cf-tree-view`}}},ds={name:`Files with a size or a count`,args:{selected:``,nodes:[{id:`shared`,label:`Shared drive`,detail:`4.2 GB`,icon:`folder-open`,children:[{id:`contracts`,label:`Contracts`,detail:`12 files`,icon:`folder-open`,children:[{id:`lease`,label:`Office lease.pdf`,detail:`1.8 MB`,icon:`document`}]},{id:`photos`,label:`Photos`,detail:`640 files, archived`,icon:`folder-open`},{id:`notes`,label:`Notes.txt`,icon:`document`}]}],expanded:[`shared`,`contracts`],label:`Shared drive`,innerHTML:``},parameters:{confection:{tag:`cf-tree-view`}}},ec={name:`Labels alone`,args:{selected:`travel`,nodes:[{id:`guide`,label:`Handbook`,children:[{id:`start`,label:`First week`,children:[{id:`accounts`,label:`Accounts and access`}]},{id:`travel`,label:`Travel`},{id:`expenses`,label:`Expenses`}]}],expanded:[`guide`,`start`],label:`Handbook`,innerHTML:``},parameters:{confection:{tag:`cf-tree-view`}}},tc=[`Sample1`,`Sample2`,`Sample3`],us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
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
}`,...us.parameters?.docs?.source}}},ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
  "name": "Files with a size or a count",
  "args": {
    "selected": "",
    "nodes": [
      {
        "id": "shared",
        "label": "Shared drive",
        "detail": "4.2 GB",
        "icon": "folder-open",
        "children": [
          {
            "id": "contracts",
            "label": "Contracts",
            "detail": "12 files",
            "icon": "folder-open",
            "children": [
              {
                "id": "lease",
                "label": "Office lease.pdf",
                "detail": "1.8 MB",
                "icon": "document"
              }
            ]
          },
          {
            "id": "photos",
            "label": "Photos",
            "detail": "640 files, archived",
            "icon": "folder-open"
          },
          {
            "id": "notes",
            "label": "Notes.txt",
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
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tree-view"
    }
  }
}`,...ds.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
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
}`,...ec.parameters?.docs?.source}}}})))()}export{ee as accordion_stories_exports,ie as card_collection_stories_exports,ce as column_chooser_stories_exports,et as data_table_stories_exports,it as delta_indicator_stories_exports,ct as disclosure_stories_exports,en as drill_down_stories_exports,re as init_accordion_stories,se as init_card_collection_stories,de as init_column_chooser_stories,rt as init_data_table_stories,st as init_delta_indicator_stories,dt as init_disclosure_stories,rn as init_drill_down_stories,cn as init_legend_stories,er as init_marker_stories,ar as init_meter_bar_stories,lr as init_metric_strip_stories,ti as init_numeric_cell_stories,ai as init_ranked_bar_list_stories,li as init_selectable_table_stories,ta as init_stat_block_stories,aa as init_table_caption_stories,io as init_table_stories,la as init_table_totals_row_stories,es as init_task_list_stories,ss as init_timeline_stories,nc as init_tree_view_stories,an as legend_stories_exports,ln as marker_stories_exports,tr as meter_bar_stories_exports,or as metric_strip_stories_exports,ur as numeric_cell_stories_exports,ni as ranked_bar_list_stories_exports,oi as selectable_table_stories_exports,ui as stat_block_stories_exports,na as table_caption_stories_exports,ua as table_stories_exports,oa as table_totals_row_stories_exports,ao as task_list_stories_exports,ts as timeline_stories_exports,cs as tree_view_stories_exports};