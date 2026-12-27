import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_FRFFSHHU as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Cards/Card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`The category line above the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The heading of the card.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},horizontal:{control:`boolean`,name:`horizontal`,description:`Puts the media at the start of the card instead of the top.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},meta:{control:`text`,name:`meta`,description:`The line of supporting facts under the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-card slot ":{name:`default`,description:`The body: paragraphs, lists, stat blocks, or a table.`,control:!1,table:{category:`Slots`}},"cf-card slot footer":{name:`footer`,description:`Badges, a source line, or links, set apart from the body by a rule.`,control:!1,table:{category:`Slots`}},"cf-card slot media":{name:`media`,description:"An image or chart at the top, or at the start with `horizontal`.",control:!1,table:{category:`Slots`}},"cf-card method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A card groups the content about one subject inside a bounded surface. The heading, eyebrow, and meta line are attributes. The body is the content between the tags. With `skeleton`, the heading, eyebrow, and meta line are drawn as shapes and what is placed inside the card is left as it is. With `skeleton="cascade"`, every component inside the card that takes the flag is a skeleton too.\n\n`<cf-card>`'}},confection:{guidance:`## When to use

- Show a summary of one project, service, or account next to others of the same kind.
- Group a heading, a short description, and supporting details that belong together on a dashboard or report page.
- Hold a chart, a table, or a stat block with its title and source line.

## When not to use

- The whole surface is one link: use [\`link-card\`](?path=/docs/components-cards-link-card--docs).
- The card shows only one number: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).
- The content is a message to the reader: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The content is long-form text: use a page section with [\`section-heading\`](?path=/docs/components-text-styles-section-heading--docs), because cards break reading flow.

## Content rules

1. The title names the subject, in sentence case, with no final period: "Example Company Services overview".
2. The eyebrow names the category or the owning account in 1 to 3 words: "Harbor Supply Company".
3. The meta line holds facts only, separated by a vertical bar: "Owner: support team | Updated October 28, 2026".
4. The body states the most important fact first. Keep it under 60 words.
5. Every image in \`media\` has alt text that states what the image shows, or empty alt text when it is decoration.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 1.4.3 Contrast (minimum) and 1.4.11 Non-text contrast: the border is decoration and carries no information; the card boundary is also given by the surface color and the heading.
- 1.4.10 Reflow: the horizontal variant stacks at the \`narrow\` range, so nothing scrolls sideways at 320 CSS pixels.
- 1.1.1 Non-text content: images in \`media\` carry alt text.
- ARIA pattern: none. Use \`article\` for a card that makes sense on its own, and \`section\` or \`div\` otherwise.

## Related items

- [\`link-card\`](?path=/docs/components-cards-link-card--docs): a card whose whole surface is one link.
- [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): a card that holds one stat block and an optional chart.
- [\`summary-card\`](?path=/docs/components-cards-summary-card--docs), [\`status-card\`](?path=/docs/components-cards-status-card--docs), [\`contact-card\`](?path=/docs/components-cards-contact-card--docs): cards with a fixed content structure.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): lays out several cards in columns.`,components:{"cf-card":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,horizontal:`horizontal`,meta:`meta`,skeletonActive:`skeleton-active`,variant:`variant`},defaults:{eyebrow:``,heading:``,headingLevel:3,horizontal:!1,meta:``,skeletonActive:!1,variant:`outlined`}}},events:[]}}},o={name:`Outlined, with a heading and text`,args:{eyebrow:`Guide`,heading:`Request a new project`,headingLevel:3,horizontal:!1,meta:`Updated October 28, 2026`,skeletonActive:!1,variant:`outlined`,innerHTML:`<p>
  Fill in the request form. The platform team reviews each request within two
  working days.
</p>`},parameters:{confection:{tag:`cf-card`}}},s={name:`Accent, with a footer`,args:{eyebrow:`Featured`,heading:`The landing zone reaches 19 teams`,headingLevel:2,horizontal:!1,meta:``,skeletonActive:!1,variant:`accent`,innerHTML:`<p>Nineteen teams now run their workloads in the shared landing zone.</p>
<span slot="footer">Published October 2026</span>`},parameters:{confection:{tag:`cf-card`}}},c={name:`Elevated, horizontal, with media`,args:{eyebrow:``,heading:`Cost report for October`,headingLevel:3,horizontal:!0,meta:``,skeletonActive:!1,variant:`elevated`,innerHTML:`<svg
  slot="media"
  width="160"
  height="120"
  viewBox="0 0 160 120"
  preserveAspectRatio="xMidYMid slice"
  role="img"
  aria-label="Bar chart of spending for 5 weeks"
  style="background: var(--cf-color-background-surface-subtle)"
>
  <rect
    x="20"
    y="70"
    width="16"
    height="30"
    fill="var(--cf-color-background-brand)"
  ></rect>
  <rect
    x="46"
    y="52"
    width="16"
    height="48"
    fill="var(--cf-color-background-brand)"
  ></rect>
  <rect
    x="72"
    y="60"
    width="16"
    height="40"
    fill="var(--cf-color-background-brand)"
  ></rect>
  <rect
    x="98"
    y="38"
    width="16"
    height="62"
    fill="var(--cf-color-background-brand)"
  ></rect>
  <rect
    x="124"
    y="46"
    width="16"
    height="54"
    fill="var(--cf-color-background-brand)"
  ></rect>
  <line
    x1="12"
    y1="100"
    x2="148"
    y2="100"
    stroke="var(--cf-color-border-strong)"
    stroke-width="2"
  ></line>
</svg>
<p>Spending stayed under the monthly budget.</p>`},parameters:{confection:{tag:`cf-card`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Outlined, with a heading and text",
  "args": {
    "eyebrow": "Guide",
    "heading": "Request a new project",
    "headingLevel": 3,
    "horizontal": false,
    "meta": "Updated October 28, 2026",
    "skeletonActive": false,
    "variant": "outlined",
    "innerHTML": "<p>\\n  Fill in the request form. The platform team reviews each request within two\\n  working days.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-card"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Accent, with a footer",
  "args": {
    "eyebrow": "Featured",
    "heading": "The landing zone reaches 19 teams",
    "headingLevel": 2,
    "horizontal": false,
    "meta": "",
    "skeletonActive": false,
    "variant": "accent",
    "innerHTML": "<p>Nineteen teams now run their workloads in the shared landing zone.</p>\\n<span slot=\\"footer\\">Published October 2026</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-card"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Elevated, horizontal, with media",
  "args": {
    "eyebrow": "",
    "heading": "Cost report for October",
    "headingLevel": 3,
    "horizontal": true,
    "meta": "",
    "skeletonActive": false,
    "variant": "elevated",
    "innerHTML": "<svg\\n  slot=\\"media\\"\\n  width=\\"160\\"\\n  height=\\"120\\"\\n  viewBox=\\"0 0 160 120\\"\\n  preserveAspectRatio=\\"xMidYMid slice\\"\\n  role=\\"img\\"\\n  aria-label=\\"Bar chart of spending for 5 weeks\\"\\n  style=\\"background: var(--cf-color-background-surface-subtle)\\"\\n>\\n  <rect\\n    x=\\"20\\"\\n    y=\\"70\\"\\n    width=\\"16\\"\\n    height=\\"30\\"\\n    fill=\\"var(--cf-color-background-brand)\\"\\n  ></rect>\\n  <rect\\n    x=\\"46\\"\\n    y=\\"52\\"\\n    width=\\"16\\"\\n    height=\\"48\\"\\n    fill=\\"var(--cf-color-background-brand)\\"\\n  ></rect>\\n  <rect\\n    x=\\"72\\"\\n    y=\\"60\\"\\n    width=\\"16\\"\\n    height=\\"40\\"\\n    fill=\\"var(--cf-color-background-brand)\\"\\n  ></rect>\\n  <rect\\n    x=\\"98\\"\\n    y=\\"38\\"\\n    width=\\"16\\"\\n    height=\\"62\\"\\n    fill=\\"var(--cf-color-background-brand)\\"\\n  ></rect>\\n  <rect\\n    x=\\"124\\"\\n    y=\\"46\\"\\n    width=\\"16\\"\\n    height=\\"54\\"\\n    fill=\\"var(--cf-color-background-brand)\\"\\n  ></rect>\\n  <line\\n    x1=\\"12\\"\\n    y1=\\"100\\"\\n    x2=\\"148\\"\\n    y2=\\"100\\"\\n    stroke=\\"var(--cf-color-border-strong)\\"\\n    stroke-width=\\"2\\"\\n  ></line>\\n</svg>\\n<p>Spending stayed under the monthly budget.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-card"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Cards/Contact card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},avatar:{control:`boolean`,name:`avatar`,description:`Shows a circle with the person icon before the name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},email:{control:`text`,name:`email`,description:`The email address of the contact.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`The line above the heading, usually the organization.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The team or role name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},hours:{control:`text`,name:`hours`,description:`When the contact answers.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},phone:{control:`text`,name:`phone`,description:`The phone number of the contact.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}}},parameters:{docs:{description:{component:`A contact card shows how to reach a team or a role: an email address, a phone number, and the hours when someone answers. All content is set with attributes.

\`<cf-contact-card>\``}},confection:{guidance:`## When to use

- Tell the reader whom to contact for help with a service.
- List the owning team or the account liaison for a workload.

## When not to use

- The page needs one email link in a sentence: use [\`link\`](?path=/docs/components-actions-link--docs).
- The contact is a form: use a form layout.
- The person needs a photo and a biography: this item has no photo part.

## Content rules

1. Use the name of a team or a role as the title, such as "support team" or "Account cloud liaison". Use a personal name only when the person has agreed and the page has an owner who keeps it current.
2. Use a team mailbox or a group address. Never use a personal address for a team.
3. Write a phone number as 303-555-0142, with the area code.
4. State the hours with the days and the time zone: "Monday to Friday, 8:00 a.m. to 5:00 p.m. UTC".
5. Each link has hidden text that names the kind, such as "Email: " before the address.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 2.4.4 Link purpose: each link text is the address or the number, and hidden text names the kind.
- 1.4.1 Use of color: links are underlined, and each method has an icon.
- 2.5.8 Target size (minimum): each link is at least 24 px tall.
- 1.4.10 Reflow: long addresses wrap, so nothing scrolls sideways at 320 CSS pixels.
- ARIA pattern: none.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the shell and parts.
- [\`link-card\`](?path=/docs/components-cards-link-card--docs), [\`summary-card\`](?path=/docs/components-cards-summary-card--docs), [\`status-card\`](?path=/docs/components-cards-status-card--docs): cards with a fixed content structure.
- [\`icon\`](?path=/docs/components-media-icon--docs): the mail, phone, and person icons.`,components:{"cf-contact-card":{attributes:{avatar:`avatar`,email:`email`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,hours:`hours`,phone:`phone`,variant:`variant`},defaults:{avatar:!1,email:``,eyebrow:``,heading:``,headingLevel:3,hours:``,phone:``,variant:`outlined`}}},events:[]}}},p={name:`Every way to reach the team`,args:{avatar:!0,email:`help-desk@example.test`,eyebrow:`Support`,heading:`Platform help desk`,headingLevel:3,hours:`Monday to Friday, 8:00 a.m. to 5:00 p.m.`,phone:`555-0100`,variant:`outlined`,innerHTML:``},parameters:{confection:{tag:`cf-contact-card`}}},m={name:`Email only, subtle`,args:{avatar:!1,email:`billing@example.test`,eyebrow:``,heading:`Billing questions`,headingLevel:3,hours:``,phone:``,variant:`subtle`,innerHTML:``},parameters:{confection:{tag:`cf-contact-card`}}},h={name:`Accent, with a larger heading`,args:{avatar:!1,email:``,eyebrow:`On call`,heading:`Security response team`,headingLevel:2,hours:`Every day, at any hour`,phone:`555-0142`,variant:`accent`,innerHTML:``},parameters:{confection:{tag:`cf-contact-card`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Every way to reach the team",
  "args": {
    "avatar": true,
    "email": "help-desk@example.test",
    "eyebrow": "Support",
    "heading": "Platform help desk",
    "headingLevel": 3,
    "hours": "Monday to Friday, 8:00 a.m. to 5:00 p.m.",
    "phone": "555-0100",
    "variant": "outlined",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-contact-card"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Email only, subtle",
  "args": {
    "avatar": false,
    "email": "billing@example.test",
    "eyebrow": "",
    "heading": "Billing questions",
    "headingLevel": 3,
    "hours": "",
    "phone": "",
    "variant": "subtle",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-contact-card"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Accent, with a larger heading",
  "args": {
    "avatar": false,
    "email": "",
    "eyebrow": "On call",
    "heading": "Security response team",
    "headingLevel": 2,
    "hours": "Every day, at any hour",
    "phone": "555-0142",
    "variant": "accent",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-contact-card"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Cards/Link card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cue:{control:`text`,name:`cue`,description:`The text of the cue at the bottom of the card, before the arrow. Without it no cue is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},external:{control:`boolean`,name:`external`,description:`The address is on another site: the link opens a new tab.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`The category line above the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The heading of the card. It is the text of the link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-link-card slot ":{name:`default`,description:`The body: 1 to 2 sentences.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A link card is a card whose whole surface is one link. The heading is the link text, and the address is the `href` attribute. The body is the content between the tags. An `external` card opens a new tab, shows the external-site icon after the link text, and names that in hidden text, as the link does.\n\n`<cf-link-card>`"}},confection:{guidance:`## When to use

- Show 2 to 6 destinations side by side, each with a title and a short description.
- Link to guides, services, or reports from a landing page.

## When not to use

- The card holds more than one link or a button: use [\`card\`](?path=/docs/components-cards-card--docs).
- The links are plain text rows: use [\`link-list\`](?path=/docs/components-content-link-list--docs).
- The link is inside a sentence: use [\`link\`](?path=/docs/components-actions-link--docs).

## Content rules

1. The title names the destination in 1 to 8 words: "Request a service project".
2. The description is 1 or 2 sentences and does not repeat the title.
3. The cue says what the reader gets: "Read the guide". Do not use "Click here".
4. A card that links to another domain always opens in a new tab: give it the \`external\` attribute, which adds the hidden text and the external icon. A card that links within the company opens in the same tab, as [\`link\`](?path=/docs/components-actions-link--docs) says.
5. Do not put a button, a second link, or a form control inside the card.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 2.4.4 Link purpose: the link text is the title, which names the destination.
- 2.4.7 Focus visible: the focus ring surrounds the whole card.
- 2.5.8 Target size (minimum): the whole card is the target.
- 1.4.1 Use of color: links are underlined, and the arrow cue shows the card is a link.
- ARIA pattern: none. The cue is hidden from assistive technology because the title already names the link.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the shell and parts.
- [\`link-list\`](?path=/docs/components-content-link-list--docs): links as rows.
- [\`summary-card\`](?path=/docs/components-cards-summary-card--docs), [\`status-card\`](?path=/docs/components-cards-status-card--docs), [\`contact-card\`](?path=/docs/components-cards-contact-card--docs): other cards with a fixed content structure.
- [\`icon\`](?path=/docs/components-media-icon--docs): the arrow and external icons.`,components:{"cf-link-card":{attributes:{cue:`cue`,external:`external`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,href:`href`,variant:`variant`},defaults:{cue:``,external:!1,eyebrow:``,heading:``,headingLevel:3,href:``,variant:`outlined`}}},events:[]}}},b={name:`Link to a page of the site`,args:{cue:`Read the guide`,external:!1,eyebrow:`Guide`,heading:`Request a new project`,headingLevel:3,href:`#request`,variant:`outlined`,innerHTML:`What to prepare, who approves, and how long a request takes.`},parameters:{confection:{tag:`cf-link-card`}}},x={name:`Accent`,args:{cue:``,external:!1,eyebrow:`Start here`,heading:`Landing zone quick start`,headingLevel:2,href:`#quick-start`,variant:`accent`,innerHTML:`Set up a first project in the landing zone in about ten minutes.`},parameters:{confection:{tag:`cf-link-card`}}},S={name:`Link to another site, elevated`,args:{cue:`Open documentation`,external:!0,eyebrow:`Hosting provider`,heading:`Hosting service documentation`,headingLevel:3,href:`#documentation`,variant:`elevated`,innerHTML:`The reference of the hosting provider for every service.`},parameters:{confection:{tag:`cf-link-card`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Link to a page of the site",
  "args": {
    "cue": "Read the guide",
    "external": false,
    "eyebrow": "Guide",
    "heading": "Request a new project",
    "headingLevel": 3,
    "href": "#request",
    "variant": "outlined",
    "innerHTML": "What to prepare, who approves, and how long a request takes."
  },
  "parameters": {
    "confection": {
      "tag": "cf-link-card"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Accent",
  "args": {
    "cue": "",
    "external": false,
    "eyebrow": "Start here",
    "heading": "Landing zone quick start",
    "headingLevel": 2,
    "href": "#quick-start",
    "variant": "accent",
    "innerHTML": "Set up a first project in the landing zone in about ten minutes."
  },
  "parameters": {
    "confection": {
      "tag": "cf-link-card"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Link to another site, elevated",
  "args": {
    "cue": "Open documentation",
    "external": true,
    "eyebrow": "Hosting provider",
    "heading": "Hosting service documentation",
    "headingLevel": 3,
    "href": "#documentation",
    "variant": "elevated",
    "innerHTML": "The reference of the hosting provider for every service."
  },
  "parameters": {
    "confection": {
      "tag": "cf-link-card"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Cards/Metric card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},context:{control:`text`,name:`context`,description:`What the change is compared with, such as last month.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},delta:{control:`text`,name:`delta`,description:`The size of the change, such as +4%.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},direction:{control:`select`,options:[`increase`,`decrease`,`none`],name:`direction`,description:`The direction of the change: increase, decrease, or none.`,table:{category:`Settings`,type:{summary:`ChangeDirection`,detail:`export type ChangeDirection = 'increase' | 'decrease' | 'none';`},defaultValue:{summary:`"none"`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`What the figure measures.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},linkText:{control:`text`,name:`linkText`,description:`The text of the link to the report. Without it no link is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sentiment:{control:`select`,options:[`positive`,`negative`,`neutral`],name:`sentiment`,description:`Whether the change is good or bad: positive, negative, or neutral.`,table:{category:`Settings`,type:{summary:`ChangeSentiment`,detail:`export type ChangeSentiment = 'positive' | 'negative' | 'neutral';`},defaultValue:{summary:`"neutral"`}}},value:{control:`text`,name:`value`,description:`The figure.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-metric-card slot chart":{name:`chart`,description:`A sparkline drawn as an inline svg with a text alternative, across the full width of the card.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A metric card shows one figure with its change, an optional trend chart, and an optional link to the report the figure comes from. The label, value, change, and link text are attributes. The chart is the content of the `chart` slot.\n\n`<cf-metric-card>`"}},confection:{guidance:`## When to use

- Show one headline figure with its change and a small trend, such as monthly cloud spend for the last 12 months.
- Show a row of figures that each link to a report, on a dashboard.

## When not to use

- Several figures that share a period and need no chart or link: use [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs).
- A number with no border and no chart: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A chart that needs axes, a legend, or a data table: use [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs).
- Several facts about one subject: use [\`summary-card\`](?path=/docs/components-cards-summary-card--docs).

## Content rules

1. The label, value, delta, and context follow the content rules of [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
2. The chart shows at most 24 points and one line. It has no axis, no legend, and no tooltip.
3. The chart label states the span and the direction in one sentence: "Monthly cloud spend, November 2025 to October 2026, fell from $498K to $412K".
4. The link text names the report: "View cost report".
5. The drawing of the chart is 5 wide to 1 high, such as \`viewBox="0 0 160 32"\`, so the line runs from one edge of the card to the other. The line has \`vector-effect: non-scaling-stroke\`, so it keeps its thickness when the card gets wider.
6. The delta carries the change as text. The chart is a supporting picture and never the only place a fact appears.

## Accessibility

- 1.1.1 Non-text content: the chart is an image with a text alternative that states the span and the trend.
- 1.4.1 Use of color: the trend is given by the shape of the line and by the delta text.
- 1.4.11 Non-text contrast: the line meets 3:1 against the card surface in both modes. The area fill is decoration.
- 1.3.1 Info and relationships: the stat block keeps its label before its value in reading order.
- 2.5.8 Target size (minimum): the link is at least 24 by 24 CSS pixels.
- ARIA pattern: none. The chart uses \`role="img"\` with \`aria-label\`.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the shell.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): the figure.
- [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs): the chart on its own.
- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs): a row of stat blocks without cards.
- [\`summary-card\`](?path=/docs/components-cards-summary-card--docs): a card with several labeled facts.`,components:{"cf-metric-card":{attributes:{context:`context`,delta:`delta`,direction:`direction`,href:`href`,label:`label`,linkText:`link-text`,sentiment:`sentiment`,value:`value`,variant:`variant`},defaults:{context:``,delta:``,direction:`none`,href:``,label:``,linkText:``,sentiment:`neutral`,value:``,variant:`outlined`}}},events:[]}}},D={name:`A rise that is bad, with a chart and a link`,args:{context:`compared with September`,delta:`8.2%`,direction:`increase`,href:`#cost-report`,label:`Spend this month`,linkText:`View the cost report`,sentiment:`negative`,value:`$68,400`,variant:`outlined`,innerHTML:`<svg
  slot="chart"
  viewBox="0 0 160 32"
  role="img"
  aria-label="Spend rose through October"
>
  <path
    d="M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6"
    style="fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke"
  ></path>
</svg>`},parameters:{confection:{tag:`cf-metric-card`}}},O={name:`A fall that is good, accent`,args:{context:`since last week`,delta:`11`,direction:`decrease`,href:``,label:`Open findings`,linkText:``,sentiment:`positive`,value:`42`,variant:`accent`,innerHTML:``},parameters:{confection:{tag:`cf-metric-card`}}},k={name:`No change, subtle`,args:{context:`as of October 31, 2026`,delta:``,direction:`none`,href:``,label:`Active projects`,linkText:``,sentiment:`neutral`,value:`214`,variant:`subtle`,innerHTML:``},parameters:{confection:{tag:`cf-metric-card`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "A rise that is bad, with a chart and a link",
  "args": {
    "context": "compared with September",
    "delta": "8.2%",
    "direction": "increase",
    "href": "#cost-report",
    "label": "Spend this month",
    "linkText": "View the cost report",
    "sentiment": "negative",
    "value": "$68,400",
    "variant": "outlined",
    "innerHTML": "<svg\\n  slot=\\"chart\\"\\n  viewBox=\\"0 0 160 32\\"\\n  role=\\"img\\"\\n  aria-label=\\"Spend rose through October\\"\\n>\\n  <path\\n    d=\\"M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6\\"\\n    style=\\"fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke\\"\\n  ></path>\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-metric-card"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "A fall that is good, accent",
  "args": {
    "context": "since last week",
    "delta": "11",
    "direction": "decrease",
    "href": "",
    "label": "Open findings",
    "linkText": "",
    "sentiment": "positive",
    "value": "42",
    "variant": "accent",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-metric-card"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "No change, subtle",
  "args": {
    "context": "as of October 31, 2026",
    "delta": "",
    "direction": "none",
    "href": "",
    "label": "Active projects",
    "linkText": "",
    "sentiment": "neutral",
    "value": "214",
    "variant": "subtle",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-metric-card"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,title:`Components/Cards/Status card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The time of the last check, as a machine readable date and time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},detail:{control:`text`,name:`detail`,description:`A short phrase about the state.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`The category line above the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},freshness:{control:`text`,name:`freshness`,description:`The time of the last check, as text. Without it no freshness line is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The name of the service.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},stale:{control:`boolean`,name:`stale`,description:`Says the status is out of date, so the freshness line warns the reader.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},state:{control:`select`,options:[`Operational`,`Degraded`,`Outage`,`Maintenance`,`Unknown`],name:`state`,description:`The state of the service: Operational, Degraded, Outage, Maintenance, or Unknown.`,table:{category:`Settings`,type:{summary:`'Operational' | 'Degraded' | 'Outage' | 'Maintenance' | 'Unknown'`},defaultValue:{summary:`"Unknown"`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-status-card slot ":{name:`default`,description:`The impact: 1 to 2 sentences.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A status card shows the state of one service as a word with a shape and a tone, with the time of the last check. The heading, state, detail, and check time are attributes. The impact text is the content between the tags.

\`<cf-status-card>\``}},confection:{guidance:`## When to use

- Show the health of several services side by side on a status page.
- Show the state of one workload with a short explanation and when it was last checked.

## When not to use

- The state is a single word inside a table row: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- The card reports an incident with updates: use [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs).
- The card shows one number: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).

## Content rules

1. The title is the service name, as users know it: "Storefront platform".
2. The pill word is one of: Operational, Degraded, Outage, Maintenance, Unknown.
3. The body states the impact on users, not the cause.
4. The freshness line says when the status was checked: "Checked 4 minutes ago". Include a \`time\` element.
5. Mark the status as stale when the last check is older than twice the refresh interval.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline. The time is in a \`time\` element.
- 1.4.1 Use of color: the pill has a word and a shape for every state, and a stale status has an icon and a word.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 in both modes.
- 4.1.3 Status messages: when a page updates a status without a reload, announce a change to Degraded or Outage through a \`role="status"\` region.
- ARIA pattern: none.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the shell and parts.
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): the state indicator.
- [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs): the freshness of a whole page.
- [\`icon\`](?path=/docs/components-media-icon--docs): the clock and warning icons.`,components:{"cf-status-card":{attributes:{datetime:`datetime`,detail:`detail`,eyebrow:`eyebrow`,freshness:`freshness`,heading:`heading`,headingLevel:`heading-level`,stale:`stale`,state:`state`,variant:`variant`},defaults:{datetime:``,detail:``,eyebrow:``,freshness:``,heading:``,headingLevel:3,stale:!1,state:`Unknown`,variant:`outlined`}}},events:[]}}},P={name:`Operational`,args:{datetime:`2026-10-31T09:40:00Z`,detail:`All checks pass`,eyebrow:`Records team`,freshness:`2 minutes ago`,heading:`Online filing`,headingLevel:3,stale:!1,state:`Operational`,variant:`outlined`,innerHTML:`Filings and payments work as usual.`},parameters:{confection:{tag:`cf-status-card`}}},F={name:`Degraded, elevated`,args:{datetime:``,detail:`Slow payment confirmations`,eyebrow:`Payments team`,freshness:``,heading:`Payment confirmations`,headingLevel:2,stale:!1,state:`Degraded`,variant:`elevated`,innerHTML:`Payment confirmations take up to 90 seconds. Filings are not affected.`},parameters:{confection:{tag:`cf-status-card`}}},I={name:`Outage, with a reading that is old`,args:{datetime:`2026-10-31T06:42:00Z`,detail:`Service unavailable`,eyebrow:`Contact center`,freshness:`3 hours ago`,heading:`Appointment phone line`,headingLevel:3,stale:!0,state:`Outage`,variant:`outlined`,innerHTML:`Callers cannot reach the booking line. The on-call team started a failover.`},parameters:{confection:{tag:`cf-status-card`}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Operational",
  "args": {
    "datetime": "2026-10-31T09:40:00Z",
    "detail": "All checks pass",
    "eyebrow": "Records team",
    "freshness": "2 minutes ago",
    "heading": "Online filing",
    "headingLevel": 3,
    "stale": false,
    "state": "Operational",
    "variant": "outlined",
    "innerHTML": "Filings and payments work as usual."
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-card"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Degraded, elevated",
  "args": {
    "datetime": "",
    "detail": "Slow payment confirmations",
    "eyebrow": "Payments team",
    "freshness": "",
    "heading": "Payment confirmations",
    "headingLevel": 2,
    "stale": false,
    "state": "Degraded",
    "variant": "elevated",
    "innerHTML": "Payment confirmations take up to 90 seconds. Filings are not affected."
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-card"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Outage, with a reading that is old",
  "args": {
    "datetime": "2026-10-31T06:42:00Z",
    "detail": "Service unavailable",
    "eyebrow": "Contact center",
    "freshness": "3 hours ago",
    "heading": "Appointment phone line",
    "headingLevel": 3,
    "stale": true,
    "state": "Outage",
    "variant": "outlined",
    "innerHTML": "Callers cannot reach the booking line. The on-call team started a failover."
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-card"
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,title:`Components/Cards/Summary card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`The category line above the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The heading of the card.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},linkText:{control:`text`,name:`linkText`,description:`The text of the link to the full record. Without it no link is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`SummaryRow[]`,detail:`export interface SummaryRow {
  readonly label: string;
  readonly value: string;
}`},defaultValue:{summary:`[]`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonRows:{control:`number`,name:`skeletonRows`,description:`The number of rows that the skeleton draws while it is a skeleton. The default is 5.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-summary-card method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A summary card shows the key facts about one subject as a short list of labeled values, with an optional link to the full record. The heading, eyebrow, and link text are attributes. The rows are the `rows` property.\n\n`<cf-summary-card>`"}},confection:{guidance:`## When to use

- Show the main facts about one project, workload, or account, such as owner, environment, and renewal date.
- Show several subjects of the same kind side by side, each with the same labels in the same order.
- Offer a path to the full record from a dashboard or an index page.

## When not to use

- The card shows one number with a trend: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).
- The facts do not fit in 6 label and value rows: use [\`table\`](?path=/docs/components-data-display-table--docs) or a page section.
- The whole surface is one link: use [\`link-card\`](?path=/docs/components-cards-link-card--docs).
- The content is a message to the reader: use [\`callout\`](?path=/docs/components-callouts-callout--docs).

## Content rules

1. Every card in a group uses the same labels in the same order.
2. The label is a noun phrase in sentence case with no colon: "Owner", "Environment", "Renewal date".
3. The value is plain text of 1 to 6 words. Write dates as "October 28, 2026".
4. The link text names the destination: "View details". Do not repeat the card title in the link text. Give the link an accessible name with the title when several cards sit on one page.
5. Do not use the value to carry a status by color. Write the status word, such as "Active" or "Retiring".

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 1.3.1 Info and relationships: the rows are a description list (\`dl\`, \`dt\`, \`dd\`), so each label is tied to its value.
- 2.4.4 Link purpose (in context): the link text and the card title together name the destination. Add a visually hidden suffix with the title when the page has several "View details" links.
- 1.4.3 Contrast (minimum): label, value, and link meet 4.5:1 on the card surface in both modes.
- 1.4.10 Reflow: rows stack at the \`narrow\` range, so long values wrap without sideways scrolling at 320 CSS pixels.
- 2.5.8 Target size (minimum): the link is at least 24 by 24 CSS pixels.
- ARIA pattern: none. The title is a real heading at the level that fits the page outline.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the shell. The summary card draws the same shell.
- [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): a card around one number.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): label and value rows outside a card.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): lays out several summary cards.`,components:{"cf-summary-card":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,href:`href`,linkText:`link-text`,skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,variant:`variant`},defaults:{eyebrow:``,heading:``,headingLevel:3,href:``,linkText:``,rows:[],skeletonActive:!1,skeletonRows:5,variant:`outlined`}}},events:[]}}},V={name:`Rows and a link`,args:{eyebrow:`Project`,heading:`records-storefront-prod`,headingLevel:3,href:`#project`,linkText:`View the project`,rows:[{label:`Owner`,value:`Records team`},{label:`Environment`,value:`Production`},{label:`Monthly spend`,value:`$12,480`},{label:`Renewal date`,value:`March 1, 2027`}],skeletonActive:!1,skeletonRows:5,variant:`outlined`,innerHTML:``},parameters:{confection:{tag:`cf-summary-card`}}},H={name:`Subtle, two rows`,args:{eyebrow:``,heading:`Billing account`,headingLevel:2,href:``,linkText:``,rows:[{label:`Account`,value:`01F867-99257B-001217`},{label:`Status`,value:`Open`}],skeletonActive:!1,skeletonRows:5,variant:`subtle`,innerHTML:``},parameters:{confection:{tag:`cf-summary-card`}}},U={name:`While the rows load`,args:{innerHTML:`<cf-summary-card
  skeleton
  variant="elevated"
  heading="Project summary"
  skeleton-rows="3"
></cf-summary-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Rows and a link",
  "args": {
    "eyebrow": "Project",
    "heading": "records-storefront-prod",
    "headingLevel": 3,
    "href": "#project",
    "linkText": "View the project",
    "rows": [
      {
        "label": "Owner",
        "value": "Records team"
      },
      {
        "label": "Environment",
        "value": "Production"
      },
      {
        "label": "Monthly spend",
        "value": "$12,480"
      },
      {
        "label": "Renewal date",
        "value": "March 1, 2027"
      }
    ],
    "skeletonActive": false,
    "skeletonRows": 5,
    "variant": "outlined",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-summary-card"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Subtle, two rows",
  "args": {
    "eyebrow": "",
    "heading": "Billing account",
    "headingLevel": 2,
    "href": "",
    "linkText": "",
    "rows": [
      {
        "label": "Account",
        "value": "01F867-99257B-001217"
      },
      {
        "label": "Status",
        "value": "Open"
      }
    ],
    "skeletonActive": false,
    "skeletonRows": 5,
    "variant": "subtle",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-summary-card"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "While the rows load",
  "args": {
    "innerHTML": "<cf-summary-card\\n  skeleton\\n  variant=\\"elevated\\"\\n  heading=\\"Project summary\\"\\n  skeleton-rows=\\"3\\"\\n></cf-summary-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}export{i as card_stories_exports,d as contact_card_stories_exports,u as init_card_stories,_ as init_contact_card_stories,w as init_link_card_stories,j as init_metric_card_stories,R as init_status_card_stories,G as init_summary_card_stories,v as link_card_stories_exports,T as metric_card_stories_exports,M as status_card_stories_exports,z as summary_card_stories_exports};