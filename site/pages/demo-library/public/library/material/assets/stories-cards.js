import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-cards-card`,title:`Components/Cards/Card: cf-card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cue:{control:`text`,name:`cue`,description:`The text at the bottom of a card with an address, before an arrow, such as "Read the guide". Without it no such line is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},external:{control:`boolean`,name:`external`,description:`The address is on another site: the link opens a new tab.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`The category line above the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The heading of the card.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},horizontal:{control:`boolean`,name:`horizontal`,description:`Puts the media at the start of the card instead of the top.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`The address that a click anywhere on the card opens. The heading is the text of the link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},meta:{control:`text`,name:`meta`,description:`The line of supporting facts under the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-card slot ":{name:`default`,description:`The body: paragraphs, lists, stat blocks, or a table.`,control:!1,table:{category:`Slots`}},"cf-card slot footer":{name:`footer`,description:`Badges, a source line, or links, set apart from the body by a rule.`,control:!1,table:{category:`Slots`}},"cf-card slot media":{name:`media`,description:"An image or chart at the top, or at the start with `horizontal`.",control:!1,table:{category:`Slots`}},"cf-card method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A card groups the content about one subject inside a bounded surface. The heading, eyebrow, and meta line are attributes. The body is the content between the tags. With `href`, the whole card is one link and its heading is the text of the link, so such a card needs a heading. A button or another link inside the card keeps its own click. An `external` card opens a new tab, shows the external-site icon after its heading, and names that in hidden text. `cue` adds a line with an arrow at the bottom. With `skeleton`, the heading, eyebrow, and meta line are drawn as shapes and what is placed inside the card is left as it is. With `skeleton="cascade"`, every component inside the card that takes the flag is a skeleton too.\n\n`<cf-card>`'}},confection:{title:`Card`,guidance:'## When to use\n\n- Show a summary of one project, service, or account next to others of the same kind.\n- Group a heading, a short description, and supporting details that belong together on a dashboard or report page.\n- Show 2 to 6 destinations side by side: give each card an `href`, and a click anywhere on it opens the address.\n- Hold a chart, a table, or a stat block with its title and source line.\n\n## When not to use\n\n- The links are plain rows of text: use [`link-list`](?path=/docs/components-content-link-list--docs). The link is inside a sentence: use [`link`](?path=/docs/components-actions-link--docs).\n- The card shows only one number: use [`metric-card`](?path=/docs/components-cards-metric-card--docs).\n- The content is a message to the reader: use [`callout`](?path=/docs/components-callouts-callout--docs).\n- The content is long-form text: use a page section with [`section-heading`](?path=/docs/components-text-styles-section-heading--docs), because cards break reading flow.\n\n## Content rules\n\n1. The title names the subject, in sentence case, with no final period: "Example Company Services overview".\n2. The eyebrow names the category or the owning account in 1 to 3 words: "Harbor Supply Company".\n3. The meta line holds facts only, separated by a vertical bar: "Owner: support team | Updated October 28, 2026".\n4. The body states the most important fact first. Keep it under 60 words.\n5. The heading of a card with an `href` names the destination: "Request a service project". The cue says what the reader gets: "Read the guide", never "Click here".\n6. A card with an `href` to another domain has the `external` attribute, which opens a new tab and says so. A card that links within the company opens in the same tab, as [`link`](?path=/docs/components-actions-link--docs) says.\n7. Keep to one button or link of its own in a card with an `href`, such as "Save for later".\n8. Every image in `media` has alt text that states what the image shows, or empty alt text when it is decoration.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline.\n- 1.4.3 Contrast (minimum) and 1.4.11 Non-text contrast: the border is decoration and carries no information; the card boundary is also given by the surface color and the heading.\n- 1.4.10 Reflow: the horizontal variant stacks at the `narrow` range, so nothing scrolls sideways at 320 CSS pixels.\n- 2.4.4 Link purpose: a card with an `href` is one link, and its heading is the text of that link. The cue is hidden from a screen reader, because the heading names the link already.\n- 2.4.7 Focus visible: the focus ring of the link surrounds the whole card.\n- 2.5.8 Target size (minimum): the whole card is the target of the link.\n- 1.1.1 Non-text content: images in `media` carry alt text.\n- ARIA pattern: none. Use `article` for a card that makes sense on its own, and [`section`](?path=/docs/components-content-section--docs) or `div` otherwise.\n\n## Related items\n\n- [`link-list`](?path=/docs/components-content-link-list--docs): links as rows of text.\n- [`metric-card`](?path=/docs/components-cards-metric-card--docs): a card that holds one stat block and an optional chart.\n- [`key-value-list`](?path=/docs/components-content-key-value-list--docs), [`status`](?path=/docs/components-status-status--docs), [`freshness-timestamp`](?path=/docs/components-status-freshness-timestamp--docs): the content of a card about a record, a contact or a service. The examples "Summary card", "Contact card" and "Status card" show them.\n- [`grid`](?path=/docs/components-layout-primitives-grid--docs): lays out several cards in columns.',components:{"cf-card":{attributes:{cue:`cue`,external:`external`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,horizontal:`horizontal`,href:`href`,meta:`meta`,skeletonActive:`skeleton-active`,variant:`variant`},defaults:{cue:``,external:!1,eyebrow:``,heading:``,headingLevel:3,horizontal:!1,href:``,meta:``,skeletonActive:!1,variant:`outlined`}}},events:[]}}},o={name:`Outlined, with a heading and text`,args:{cue:``,external:!1,eyebrow:`Guide`,heading:`Request a new project`,headingLevel:3,horizontal:!1,href:``,meta:`Updated October 28, 2026`,skeletonActive:!1,variant:`outlined`,innerHTML:`<p>
  Fill in the request form. The platform team reviews each request within two
  working days.
</p>`},parameters:{confection:{tag:`cf-card`}}},s={name:`Accent, the whole card is a link, with a button of its own`,args:{cue:`Read the guide`,external:!1,eyebrow:`Guide`,heading:`Landing zone quick start`,headingLevel:2,horizontal:!1,href:`#quick-start`,meta:``,skeletonActive:!1,variant:`accent`,innerHTML:`<p>Set up a first project in the landing zone in about ten minutes.</p>
<cf-button slot="footer" variant="secondary" size="sm" icon-start="bookmark">Save for later</cf-button>`},parameters:{confection:{tag:`cf-card`}}},c={name:`Elevated, horizontal, with media`,args:{cue:``,external:!1,eyebrow:``,heading:`Cost report for October`,headingLevel:3,horizontal:!0,href:``,meta:``,skeletonActive:!1,variant:`elevated`,innerHTML:`<svg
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
    "cue": "",
    "external": false,
    "eyebrow": "Guide",
    "heading": "Request a new project",
    "headingLevel": 3,
    "horizontal": false,
    "href": "",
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
  "name": "Accent, the whole card is a link, with a button of its own",
  "args": {
    "cue": "Read the guide",
    "external": false,
    "eyebrow": "Guide",
    "heading": "Landing zone quick start",
    "headingLevel": 2,
    "horizontal": false,
    "href": "#quick-start",
    "meta": "",
    "skeletonActive": false,
    "variant": "accent",
    "innerHTML": "<p>Set up a first project in the landing zone in about ten minutes.</p>\\n<cf-button slot=\\"footer\\" variant=\\"secondary\\" size=\\"sm\\" icon-start=\\"bookmark\\">Save for later</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-card"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Elevated, horizontal, with media",
  "args": {
    "cue": "",
    "external": false,
    "eyebrow": "",
    "heading": "Cost report for October",
    "headingLevel": 3,
    "horizontal": true,
    "href": "",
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
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-cards-metric-card`,title:`Components/Cards/Metric card: cf-metric-card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},context:{control:`text`,name:`context`,description:`What the change is compared with, such as last month.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},delta:{control:`text`,name:`delta`,description:`The size of the change, such as +4%.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},direction:{control:`select`,options:[`increase`,`decrease`,`none`],name:`direction`,description:`The direction of the change: increase, decrease, or none.`,table:{category:`Settings`,type:{summary:`ChangeDirection`,detail:`export type ChangeDirection = 'increase' | 'decrease' | 'none';`},defaultValue:{summary:`"none"`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`What the figure measures.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},linkText:{control:`text`,name:`linkText`,description:`The text of the link to the report. Without it no link is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sentiment:{control:`select`,options:[`positive`,`negative`,`neutral`],name:`sentiment`,description:`Whether the change is good or bad: positive, negative, or neutral.`,table:{category:`Settings`,type:{summary:`ChangeSentiment`,detail:`export type ChangeSentiment = 'positive' | 'negative' | 'neutral';`},defaultValue:{summary:`"neutral"`}}},value:{control:`text`,name:`value`,description:`The figure.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`outlined`,`elevated`,`subtle`,`accent`],name:`variant`,description:`The look of the surface.`,table:{category:`Settings`,type:{summary:`CardVariant`,detail:`export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';`},defaultValue:{summary:`"outlined"`}}},"cf-metric-card slot chart":{name:`chart`,description:`A sparkline drawn as an inline svg with a text alternative, across the full width of the card.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A metric card shows one figure with its change, an optional trend chart, and an optional link to the report the figure comes from. The label, value, change, and link text are attributes. The chart is the content of the `chart` slot.\n\n`<cf-metric-card>`"}},confection:{title:`Metric card`,guidance:`## When to use

- Show one headline figure with its change and a small trend, such as monthly cloud spend for the last 12 months.
- Show a row of figures that each link to a report, on a dashboard.

## When not to use

- Several figures that share a period and need no chart or link: use [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs).
- A number with no border and no chart: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A chart that needs axes, a legend, or a data table: use [\`chart-layout\`](?path=/docs/components-data-visualization-chart-layout--docs).
- Several facts about one subject: use [\`card\`](?path=/docs/components-cards-card--docs) with a [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs) in it.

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
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): several labeled facts, in a [\`card\`](?path=/docs/components-cards-card--docs).`,components:{"cf-metric-card":{attributes:{context:`context`,delta:`delta`,direction:`direction`,href:`href`,label:`label`,linkText:`link-text`,sentiment:`sentiment`,value:`value`,variant:`variant`},defaults:{context:``,delta:``,direction:`none`,href:``,label:``,linkText:``,sentiment:`neutral`,value:``,variant:`outlined`}}},events:[]}}},p={name:`A rise that is bad, with a chart and a link`,args:{context:`compared with September`,delta:`8.2%`,direction:`increase`,href:`#cost-report`,label:`Spend this month`,linkText:`View the cost report`,sentiment:`negative`,value:`$68,400`,variant:`outlined`,innerHTML:`<svg
  slot="chart"
  viewBox="0 0 160 32"
  role="img"
  aria-label="Spend rose through October"
>
  <path
    d="M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6"
    style="fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke"
  ></path>
</svg>`},parameters:{confection:{tag:`cf-metric-card`}}},m={name:`A fall that is good, accent`,args:{context:`since last week`,delta:`11`,direction:`decrease`,href:``,label:`Open findings`,linkText:``,sentiment:`positive`,value:`42`,variant:`accent`,innerHTML:``},parameters:{confection:{tag:`cf-metric-card`}}},h={name:`No change, subtle`,args:{context:`as of October 31, 2026`,delta:``,direction:`none`,href:``,label:`Active projects`,linkText:``,sentiment:`neutral`,value:`214`,variant:`subtle`,innerHTML:``},parameters:{confection:{tag:`cf-metric-card`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}export{i as card_stories_exports,u as init_card_stories,_ as init_metric_card_stories,d as metric_card_stories_exports};