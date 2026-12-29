import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>a,Sample2:()=>o,Sample3:()=>s,__namedExportsOrder:()=>c,default:()=>i}),i,a,o,s,c;function l(){return(l=e((()=>{n(),i={render:r,id:`components-status-badge`,title:`Components/Status/Badge: cf-badge`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`number`,name:`count`,description:`The number to show. It takes the place of the word.`,table:{category:`Settings`,type:{summary:`number`}}},counts:{control:`text`,name:`counts`,description:`What the number counts, such as "open findings". A screen reader says it, and it is not shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word, when it shows no count.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest number it shows. A higher count is shown as this number and a plus sign.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`99`}}},solid:{control:`boolean`,name:`solid`,description:`Fills the badge with the strong color of its tone, for the one that matters most.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},tone:{control:`select`,options:[`error`,`info`,`neutral`,`success`,`warning`,`brand`],name:`tone`,description:`The color: neutral, brand, success, warning, error, or info.`,table:{category:`Settings`,type:{summary:`BadgeTone`,detail:`export type BadgeTone = StatusTone | 'brand';`},defaultValue:{summary:`"neutral"`}}}},parameters:{docs:{description:{component:'Shows a count or a short word beside another element, such as 47 beside "Findings" or "Beta" beside the name of a feature. A `count` is written with the number marks of the page, and one above `max` is cut to "99+". A screen reader hears the whole count, and what it counts when `counts` says it.\n\n`<cf-badge>`'}},confection:{title:`Badge`,guidance:`## When to use

- A count beside a heading, a tab or a navigation item, such as 47 open findings.
- A short word on a feature or a record, such as "Beta", "New" or "Read only".

## When not to use

- The state of a service or a request, such as "Outage" or "Approved": use [\`status\`](?path=/docs/components-status-status--docs).
- A category of an item, such as a service or an account: use [\`tag\`](?path=/docs/components-status-tag--docs).
- A count that is the main figure: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A message that needs a sentence: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- A filter that a person can remove: use [\`tag\`](?path=/docs/components-status-tag--docs) with \`removable\`.

## Content rules

1. Give a count as a number in \`count\`. The badge writes the number marks of the page and cuts a count above \`max\`.
2. Say what is counted in \`counts\`, in the plural: "open findings". Leave it out only when the element beside the badge already says it to a screen reader.
3. Leave the badge out when the count is 0, unless 0 is the answer that the reader needs.
4. A word badge holds 1 or 2 words in sentence case, with no final period.
5. Use \`solid\` for one badge in a view at most, the one that matters most.

## Accessibility

- 1.4.1 Use of color: the badge always holds text. The color is an extra cue.
- 1.4.3 Contrast (minimum): every text and background pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: a screen reader hears the whole count and what it counts, also when the badge shows "99+".
- In forced colors mode the badge has an outline.
- ARIA pattern: none. A change of the count is not announced.

## Related items

- [\`status\`](?path=/docs/components-status-status--docs): the state of a service or a request.
- [\`tag\`](?path=/docs/components-status-tag--docs): a category, or a filter that can be removed.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): a usual place for a count.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a count as the main figure.`,components:{"cf-badge":{attributes:{count:`count`,counts:`counts`,label:`label`,max:`max`,solid:`solid`,tone:`tone`},defaults:{counts:``,label:``,max:99,solid:!1,tone:`neutral`}}},events:[]}}},a={name:`A count`,args:{counts:`open findings`,label:``,max:99,solid:!1,tone:`neutral`,count:47,innerHTML:``},parameters:{confection:{tag:`cf-badge`}}},o={name:`A count above the highest number it shows`,args:{counts:`failed jobs`,label:``,max:999,solid:!0,tone:`error`,count:1204,innerHTML:``},parameters:{confection:{tag:`cf-badge`}}},s={name:`A word`,args:{counts:``,label:`Beta`,max:99,solid:!1,tone:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-badge`}}},c=[`Sample1`,`Sample2`,`Sample3`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "A count",
  "args": {
    "counts": "open findings",
    "label": "",
    "max": 99,
    "solid": false,
    "tone": "neutral",
    "count": 47,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-badge"
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "A count above the highest number it shows",
  "args": {
    "counts": "failed jobs",
    "label": "",
    "max": 999,
    "solid": true,
    "tone": "error",
    "count": 1204,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-badge"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "A word",
  "args": {
    "counts": "",
    "label": "Beta",
    "max": 99,
    "solid": false,
    "tone": "brand",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-badge"
    }
  }
}`,...s.parameters?.docs?.source}}}})))()}var te=t({Sample1:()=>d,Sample2:()=>f,Sample3:()=>p,__namedExportsOrder:()=>m,default:()=>u}),u,d,f,p,m;function h(){return(h=e((()=>{n(),u={render:r,id:`components-status-confidence-indicator`,title:`Components/Status/Confidence indicator: cf-confidence-indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The basis of the estimate.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},level:{control:`select`,options:[`high`,`medium`,`low`],name:`level`,description:`How much to trust the estimate: high, medium, or low.`,table:{category:`Settings`,type:{summary:`'high' | 'medium' | 'low'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:'A confidence indicator shows how much to trust an estimate, as 3 segments and a word. The `level` attribute is `high` (3 segments filled), `medium` (2), or `low` (1). The element writes the word, such as "High confidence". The basis of the estimate is the `detail` attribute.\n\n`<cf-confidence-indicator>`'}},confection:{title:`Confidence indicator`,guidance:`## When to use

- Show the confidence of a cost forecast or a capacity estimate.
- Show the confidence of a result that comes from a model or a sample.

## When not to use

- A health state: use [\`status\`](?path=/docs/components-status-status--docs).
- A severity level: use [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs).
- A progress value: use [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs).

## Content rules

1. The label is the level followed by the word "confidence".
2. The detail names the basis of the estimate.
3. Use only High, Medium, and Low.

## Accessibility

- 1.4.1 Use of color: the label states the level in words and the segments give the same level by count.
- 1.4.11 Non-text contrast: the segment outline meets 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- In forced colors mode the segments keep their colors.
- ARIA pattern: none. The segments are decoration.

## Related items

- [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs): a value against a limit.
- [\`status\`](?path=/docs/components-status-status--docs): the state of a service or a request.
- [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs): a severity level with a shape.`,components:{"cf-confidence-indicator":{attributes:{detail:`detail`,level:`level`},defaults:{detail:``,level:`medium`}}},events:[]}}},d={name:`High`,args:{detail:`24 months of billing data`,level:`high`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},f={name:`Medium`,args:{detail:`9 months of billing data`,level:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},p={name:`Low, with no detail`,args:{detail:``,level:`low`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},m=[`Sample1`,`Sample2`,`Sample3`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "High",
  "args": {
    "detail": "24 months of billing data",
    "level": "high",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Medium",
  "args": {
    "detail": "9 months of billing data",
    "level": "medium",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Low, with no detail",
  "args": {
    "detail": "",
    "level": "low",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>_,Sample2:()=>v,Sample3:()=>y,__namedExportsOrder:()=>b,default:()=>g}),g,_,v,y,b;function x(){return(x=e((()=>{n(),g={render:r,id:`components-status-confidential-label`,title:`Components/Status/Confidential label: cf-confidential-label`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},block:{control:`boolean`,name:`block`,description:`Spans the width of the page or the section.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},level:{control:`select`,options:[`confidential`,`restricted`],name:`level`,description:`The handling level: confidential or restricted.`,table:{category:`Settings`,type:{summary:`'confidential' | 'restricted'`},defaultValue:{summary:`"confidential"`}}},note:{control:`text`,name:`note`,description:`The handling instruction.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A confidential label states the handling level of a page, a report, or an export, in words and with a lock icon. The `level` attribute is `confidential` or `restricted`, and the element writes the word. The handling instruction is the `note` attribute. The `block` attribute spans the width of the page or the section.\n\n`<cf-confidential-label>`"}},confection:{title:`Confidential label`,guidance:`## When to use

- Mark a page, a report, or an export that holds data classified Confidential or Restricted under the company data classification.
- Repeat the level at the top of a document, so a reader who prints or forwards it still sees the level.

## When not to use

- Content with no classification above the level the account publishes: show no label.
- The legal limits and the handling rules of PCI, PII, or HIPAA data: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`restricted\`, which can contain this label.
- A page the user may not open: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`restricted\`.
- A warning about an outage or a deadline: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. The level is "Confidential" or "Restricted", spelled as the company data classification spells it.
2. The note is one sentence of at most 12 words that says what the reader must do: "Share only with Harbor Supply Company staff."
3. Never include a sample of the data in the label.
4. Put the label before the content it classifies, and repeat it in the document footer.

## Accessibility

- 1.4.1 Use of color: the word and the lock icon carry the meaning, and the 2 levels also differ in fill.
- 1.4.3 Contrast (minimum): each text and surface pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: the label is text that comes before the content it classifies in the source order.
- 1.1.1 Non-text content: the icon is decoration and is hidden from assistive technology.
- ARIA pattern: none. The label is static text and has no live region.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): its type \`restricted\` states the legal limits and the handling rules.
- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): carries the classification on every page of a document.
- [\`tag\`](?path=/docs/components-status-tag--docs): a category label.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a warning about an event.`,components:{"cf-confidential-label":{attributes:{block:`block`,level:`level`,note:`note`},defaults:{block:!1,level:`confidential`,note:``}}},events:[]}}},_={name:`Confidential with a note`,args:{block:!1,level:`confidential`,note:`Share only with Records team staff.`,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},v={name:`Restricted with a note`,args:{block:!1,level:`restricted`,note:`Do not copy or forward. Open only on a managed device.`,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},y={name:`Confidential across the page`,args:{block:!0,level:`confidential`,note:``,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},b=[`Sample1`,`Sample2`,`Sample3`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Confidential with a note",
  "args": {
    "block": false,
    "level": "confidential",
    "note": "Share only with Records team staff.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidential-label"
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Restricted with a note",
  "args": {
    "block": false,
    "level": "restricted",
    "note": "Do not copy or forward. Open only on a managed device.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidential-label"
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Confidential across the page",
  "args": {
    "block": true,
    "level": "confidential",
    "note": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidential-label"
    }
  }
}`,...y.parameters?.docs?.source}}}})))()}var re=t({Sample1:()=>C,Sample2:()=>w,Sample3:()=>T,__namedExportsOrder:()=>ie,default:()=>S}),S,C,w,T,ie;function ae(){return(ae=e((()=>{n(),S={render:r,id:`components-status-freshness-banner`,title:`Components/Status/Freshness banner: cf-freshness-banner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The date and time in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},detail:{control:`text`,name:`detail`,description:`What is late and what the user should do. Shown for the stale banner only.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},interval:{control:`text`,name:`interval`,description:`The sentence shown after the date when the data is fresh, such as how often it updates.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The date and time as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},late:{control:`text`,name:`late`,description:'The sentence shown after the date when the data is late. Without it, the text `updateLate` of the language of the page: "The update is late." in English.',table:{category:`Settings`,type:{summary:`string`}}},stale:{control:`boolean`,name:`stale`,description:`Shows the warning form: the data is later than expected.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-freshness-banner slot action":{name:`action`,description:`A button or a link that acts on the stale data, such as "Refresh now".`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A freshness banner states when the data on a page was last updated, and warns the user when the data is later than expected. The time, the interval, and the detail are attributes. The action, such as a Refresh now button or a link to the service status, is the content of the `action` slot. A stale banner has the status role, so it is announced. A fresh banner is a quiet line.\n\n`<cf-freshness-banner>`"}},confection:{title:`Freshness banner`,guidance:`## When to use

- A page shows figures that a scheduled job refreshes, such as spending, findings counts, or service health.
- Users decide or report from the figures and must know how old they are.
- A refresh job failed or is late, and the figures on the page are older than the expected interval.

## When not to use

- The data is live and updates on every view: do not show a banner.
- The page is a report with a fixed date range: state the period in the page title.
- The whole service is down: use [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs).

## Content rules

1. Fresh text: "Data as of October 30, 2026, 6:00 a.m. UTC. Updates every hour." Use the month name, day, year, time with a.m. or p.m., and the time zone.
2. Stale text: "Data as of October 30, 2026, 6:00 a.m. UTC. The hourly update is late." Name the interval that is late.
3. The detail says what the user should do: "Figures may not match the console. Refresh now, or check service status."
4. The element for the time is a \`time\` element with a machine-readable \`datetime\` in ISO 8601 form.
5. Name the interval in words: "Updates every hour", "Updates every day at 6:00 a.m. UTC", "Updates every 15 minutes".
6. Do not use "real time" or "live" unless the data updates on every view.
7. Do not blame a system or a person. State what is late.

## Accessibility

- 1.4.1 Use of color: the clock and warning icons, and the words "late", say what the state is. Color is not the only cue.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on both surfaces in both modes.
- 4.1.3 Status messages: role [\`status\`](?path=/docs/components-status-status--docs) for a banner present at load, a polite announcement when it changes.
- 1.3.1 Info and relationships: the time is a \`time\` element.
- 2.5.8 Target size (minimum): the action is at least 32 px high.
- ARIA pattern: None.

## Related items

- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): for page-wide messages that are not about data age.
- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the status entry when a refresh job is down.
- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs), [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): the data the banner describes.`,components:{"cf-freshness-banner":{attributes:{datetime:`datetime`,detail:`detail`,interval:`interval`,label:`label`,late:`late`,stale:`stale`},defaults:{datetime:``,detail:``,interval:``,label:``,stale:!1}}},events:[]}}},C={name:`Fresh`,args:{datetime:`2026-10-30T06:00:00Z`,detail:``,interval:`Updates every hour.`,label:`October 30, 2026, 6:00 a.m. UTC`,stale:!1,innerHTML:``},parameters:{confection:{tag:`cf-freshness-banner`}}},w={name:`Stale, with a detail and an action`,args:{datetime:`2026-10-30T06:00:00Z`,detail:`The figures below may not include the last three hours of spend.`,interval:`Updates every hour.`,label:`October 30, 2026, 6:00 a.m. UTC`,stale:!0,late:`The hourly update is late.`,innerHTML:`<cf-button slot="action" variant="secondary" size="sm">Refresh now</cf-button>`},parameters:{confection:{tag:`cf-freshness-banner`}}},T={name:`Stale, with the words alone`,args:{datetime:`2026-10-28T08:15:00Z`,detail:``,interval:`Updates every day.`,label:`October 28, 2026, 8:15 a.m. UTC`,stale:!0,late:`The daily update is late.`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-banner`}}},ie=[`Sample1`,`Sample2`,`Sample3`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Fresh",
  "args": {
    "datetime": "2026-10-30T06:00:00Z",
    "detail": "",
    "interval": "Updates every hour.",
    "label": "October 30, 2026, 6:00 a.m. UTC",
    "stale": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-freshness-banner"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Stale, with a detail and an action",
  "args": {
    "datetime": "2026-10-30T06:00:00Z",
    "detail": "The figures below may not include the last three hours of spend.",
    "interval": "Updates every hour.",
    "label": "October 30, 2026, 6:00 a.m. UTC",
    "stale": true,
    "late": "The hourly update is late.",
    "innerHTML": "<cf-button slot=\\"action\\" variant=\\"secondary\\" size=\\"sm\\">Refresh now</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-freshness-banner"
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Stale, with the words alone",
  "args": {
    "datetime": "2026-10-28T08:15:00Z",
    "detail": "",
    "interval": "Updates every day.",
    "label": "October 28, 2026, 8:15 a.m. UTC",
    "stale": true,
    "late": "The daily update is late.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-freshness-banner"
    }
  }
}`,...T.parameters?.docs?.source}}}})))()}var oe=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-status-freshness-timestamp`,title:`Components/Status/Freshness timestamp: cf-freshness-timestamp`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The time in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word before the time, such as "Updated".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},note:{control:`text`,name:`note`,description:`The state in words, shown for stale and failed.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`fresh`,`stale`,`failed`],name:`state`,description:`How old the data is: fresh, stale, or failed.`,table:{category:`Settings`,type:{summary:`'fresh' | 'stale' | 'failed'`},defaultValue:{summary:`"fresh"`}}},time:{control:`text`,name:`time`,description:`The time as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A freshness timestamp states when data was last updated, and shows that the data is stale or that a refresh failed. The label, the time, the machine-readable time, and the note are attributes. The consumer sets `state` from the age of the data. The note is drawn for `stale` and `failed` only.\n\n`<cf-freshness-timestamp>`"}},confection:{title:`Freshness timestamp`,guidance:`## When to use

- Show the refresh time under a dashboard or a card, such as "Updated 9:42 a.m. UTC, October 30, 2026".
- Show that data is stale or that a refresh failed.

## When not to use

- A message above a whole page about outdated data: use [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs).
- A date inside prose: use plain text.
- An event time in a log: use plain text with ISO 8601.

## Content rules

1. Write the time, the time zone, and the date, in that order: "9:42 a.m. UTC, October 30, 2026".
2. The label is "Updated" for data that is refreshed on a schedule.
3. The note states the age or the failure: "Older than 24 hours" or "Last refresh failed".

## Accessibility

- 1.4.1 Use of color: stale and failed have a shape and a note in words.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.3.1 Info and relationships: the \`time\` element holds a machine-readable \`datetime\`.
- ARIA pattern: none. Do not use \`role="status"\` or a live region unless the page updates the time without a reload.

## Related items

- [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs): a message for a whole page.
- [\`status\`](?path=/docs/components-status-status--docs): the state of a service or a request.
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): small text under a figure.`,components:{"cf-freshness-timestamp":{attributes:{datetime:`datetime`,label:`label`,note:`note`,state:`state`,time:`time`},defaults:{datetime:``,label:``,note:``,state:`fresh`,time:``}}},events:[]}}},D={name:`Fresh`,args:{datetime:`2026-10-30T09:00:00Z`,label:`Data as of`,note:``,state:`fresh`,time:`9:00 a.m. UTC, October 30, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-timestamp`}}},O={name:`Stale`,args:{datetime:`2026-10-28T08:15:00Z`,label:`Data as of`,note:`Older than 24 hours`,state:`stale`,time:`8:15 a.m. UTC, October 28, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-timestamp`}}},k={name:`Failed`,args:{datetime:`2026-10-30T03:00:00Z`,label:`Last refreshed`,note:`Last refresh failed`,state:`failed`,time:`3:00 a.m. UTC, October 30, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-timestamp`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Fresh",
  "args": {
    "datetime": "2026-10-30T09:00:00Z",
    "label": "Data as of",
    "note": "",
    "state": "fresh",
    "time": "9:00 a.m. UTC, October 30, 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-freshness-timestamp"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Stale",
  "args": {
    "datetime": "2026-10-28T08:15:00Z",
    "label": "Data as of",
    "note": "Older than 24 hours",
    "state": "stale",
    "time": "8:15 a.m. UTC, October 28, 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-freshness-timestamp"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Failed",
  "args": {
    "datetime": "2026-10-30T03:00:00Z",
    "label": "Last refreshed",
    "note": "Last refresh failed",
    "state": "failed",
    "time": "3:00 a.m. UTC, October 30, 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-freshness-timestamp"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>I,default:()=>M}),M,N,P,F,I;function L(){return(L=e((()=>{n(),M={render:r,id:`components-status-incident-communication`,title:`Components/Status/Incident communication: cf-incident-communication`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`What users should do now. Shown only when set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},affected:{control:`object`,name:`affected`,description:`The services affected, each with a name and a status.`,table:{category:`Settings`,type:{summary:`AffectedService[]`,detail:`export interface AffectedService {
  readonly name: string;
  readonly status: ServiceState;
}`},defaultValue:{summary:`[]`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},nextUpdate:{control:`text`,name:`nextUpdate`,description:`The time of the next update, as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nextUpdateDatetime:{control:`text`,name:`nextUpdateDatetime`,description:`The time of the next update in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},stage:{control:`select`,options:[``,`Investigating`,`Identified`,`Monitoring`,`Resolved`],name:`stage`,description:`The stage of the incident: Investigating, Identified, Monitoring, or Resolved.`,table:{category:`Settings`,type:{summary:`'' | 'Investigating' | 'Identified' | 'Monitoring' | 'Resolved'`},defaultValue:{summary:`""`}}},updates:{control:`object`,name:`updates`,description:`The updates, newest first, each with a stage, a time, and a text.`,table:{category:`Settings`,type:{summary:`IncidentUpdate[]`,detail:`export interface IncidentUpdate {
  /** The stage when the update was written, such as Investigating or Resolved. */
  readonly stage: string;
  /** The time of the update, as the text to show. */
  readonly at: string;
  /** The time of the update in a form a program can read. */
  readonly datetime?: string;
  /** What the update says. */
  readonly text: string;
}`},defaultValue:{summary:`[]`}}},"cf-incident-communication slot ":{name:`default`,description:`Links in the side column, such as "View service status".`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"Incident communication tells users about an incident from first notice to resolution: what is affected, what they should do now, and when the next update comes. The title, the eyebrow, the stage word, the action text, and the next update time are attributes. The `stage` attribute is `Investigating`, `Identified`, `Monitoring`, or `Resolved`, and the element picks the pill tone. The updates are the `updates` property, an array of `{ stage, at, datetime, text }` with the newest first. The affected services are the `affected` property, an array of `{ name, status }` where status is `Operational`, `Degraded`, `Outage`, or `Maintenance`. Links, such as the link to the service status, go between the tags. The banner that every affected page shows is a separate [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n\n`<cf-incident-communication>`"}},confection:{title:`Incident communication`,guidance:`## When to use

- A service is degraded or down and users are affected.
- A fix is in progress and users need to know the impact and the next update time.
- An incident has ended and users need to know what happened and that it is over.

## When not to use

- One region of a page failed to load for one user: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs) with \`kind="error"\`.
- The data on a page is late: use [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs).
- A company emergency: use the emergency variant of [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs), and still publish a status entry.
- A security incident under investigation: follow the Example Company security incident process. Publish only what the process approves. Never publish details of an open security incident through this component.

## Content rules

1. The title states what users see, not the cause: "Project requests are failing". Never "Elevated error rate".
2. Use plain language. Name the service the way users do: "Example Company Services portal", not an internal system name.
3. Every time has a date when it is not today, and always has the time zone: "14:30 UTC". Use 24-hour time.
4. The action block says what to do now: "Wait to submit project requests. Requests you already submitted are safe." Say "No action is needed" when that is true.
5. State the impact before the cause: "You cannot create or change projects. Running workloads are not affected."
6. State the next update time as a time: "Next update by 15:30 UTC". Never "soon" or "shortly".
7. Do not speculate about the cause, and do not blame a vendor, a team, or a person.
8. Do not say "we apologize for the inconvenience". Say what happened and what users can do.
9. The resolved update says "Resolved at 16:05 UTC" and what users should check.

## Accessibility

- 1.4.1 Use of color: each stage has a word, and each service status has a shape and a word.
- 4.1.3 Status messages: a banner that appears after load uses role \`alert\`. Each new update on an open entry is announced once through the polite status region.
- 1.3.1 Info and relationships: the updates are an ordered list. Each time is a \`time\` element with \`datetime\`.
- 2.4.6 Headings and labels: the entry title is a real heading element. The \`heading-level\` setting (1 to 6, default 2) gives it the level that fits the page outline. The headings of the sections inside the entry (what to do now, the updates, the affected services) are one level below it.
- 3.1.5 Reading level: the text is written at lower secondary reading level.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), for a banner that appears after load.

## Related items

- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): the banner on affected services.
- [\`status\`](?path=/docs/components-status-status--docs): the stage and service status words.
- [\`status-page\`](?path=/docs/components-page-status-page--docs): where the entry lives.
- [\`error-page\`](?path=/docs/components-page-error-page--docs): a 503 page can link to the entry.
- [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs): data is late because of the incident.`,components:{"cf-incident-communication":{attributes:{action:`action`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,nextUpdate:`next-update`,nextUpdateDatetime:`next-update-datetime`,stage:`stage`},defaults:{action:``,affected:[],eyebrow:``,heading:``,headingLevel:2,nextUpdate:``,nextUpdateDatetime:``,stage:``,updates:[]}}},events:[]}}},N={name:`Identified, with updates and services`,args:{action:`You can still file. Wait for the confirmation before you pay again.`,affected:[{name:`Payment confirmations`,status:`Degraded`},{name:`Online filing`,status:`Operational`}],eyebrow:`Incident on October 30, 2026`,heading:`Payment confirmations are slow`,headingLevel:2,nextUpdate:`11:00 a.m. UTC`,nextUpdateDatetime:`2026-10-30T11:00:00Z`,stage:`Identified`,updates:[{stage:`Identified`,at:`10:20 a.m. UTC`,datetime:`2026-10-30T10:20:00Z`,text:`A full disk on the payment queue is the cause. Engineers are adding capacity.`},{stage:`Investigating`,at:`9:45 a.m. UTC`,datetime:`2026-10-30T09:45:00Z`,text:`Payment confirmations are slow. Engineers are looking for the cause.`}],innerHTML:`Payment confirmations take up to 90 seconds. Filings are not affected.`},parameters:{confection:{tag:`cf-incident-communication`}}},P={name:`Investigating, the first notice`,args:{action:``,affected:[{name:`Booking phone line`,status:`Outage`}],eyebrow:``,heading:`The booking phone line is down`,headingLevel:3,nextUpdate:``,nextUpdateDatetime:``,stage:`Investigating`,updates:[],innerHTML:`Callers cannot reach the booking line. The on-call team is looking for the
cause.`},parameters:{confection:{tag:`cf-incident-communication`}}},F={name:`Resolved`,args:{action:``,affected:[],eyebrow:`Incident on October 30, 2026`,heading:`Payment confirmations are back to normal`,headingLevel:2,nextUpdate:``,nextUpdateDatetime:``,stage:`Resolved`,updates:[{stage:`Resolved`,at:`11:40 a.m. UTC`,datetime:`2026-10-30T11:40:00Z`,text:`Capacity was added and confirmations take under 2 seconds again.`}],innerHTML:`The incident lasted 1 hour and 55 minutes.`},parameters:{confection:{tag:`cf-incident-communication`}}},I=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Identified, with updates and services",
  "args": {
    "action": "You can still file. Wait for the confirmation before you pay again.",
    "affected": [
      {
        "name": "Payment confirmations",
        "status": "Degraded"
      },
      {
        "name": "Online filing",
        "status": "Operational"
      }
    ],
    "eyebrow": "Incident on October 30, 2026",
    "heading": "Payment confirmations are slow",
    "headingLevel": 2,
    "nextUpdate": "11:00 a.m. UTC",
    "nextUpdateDatetime": "2026-10-30T11:00:00Z",
    "stage": "Identified",
    "updates": [
      {
        "stage": "Identified",
        "at": "10:20 a.m. UTC",
        "datetime": "2026-10-30T10:20:00Z",
        "text": "A full disk on the payment queue is the cause. Engineers are adding capacity."
      },
      {
        "stage": "Investigating",
        "at": "9:45 a.m. UTC",
        "datetime": "2026-10-30T09:45:00Z",
        "text": "Payment confirmations are slow. Engineers are looking for the cause."
      }
    ],
    "innerHTML": "Payment confirmations take up to 90 seconds. Filings are not affected."
  },
  "parameters": {
    "confection": {
      "tag": "cf-incident-communication"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Investigating, the first notice",
  "args": {
    "action": "",
    "affected": [
      {
        "name": "Booking phone line",
        "status": "Outage"
      }
    ],
    "eyebrow": "",
    "heading": "The booking phone line is down",
    "headingLevel": 3,
    "nextUpdate": "",
    "nextUpdateDatetime": "",
    "stage": "Investigating",
    "updates": [],
    "innerHTML": "Callers cannot reach the booking line. The on-call team is looking for the\\ncause."
  },
  "parameters": {
    "confection": {
      "tag": "cf-incident-communication"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Resolved",
  "args": {
    "action": "",
    "affected": [],
    "eyebrow": "Incident on October 30, 2026",
    "heading": "Payment confirmations are back to normal",
    "headingLevel": 2,
    "nextUpdate": "",
    "nextUpdateDatetime": "",
    "stage": "Resolved",
    "updates": [
      {
        "stage": "Resolved",
        "at": "11:40 a.m. UTC",
        "datetime": "2026-10-30T11:40:00Z",
        "text": "Capacity was added and confirmations take under 2 seconds again."
      }
    ],
    "innerHTML": "The incident lasted 1 hour and 55 minutes."
  },
  "parameters": {
    "confection": {
      "tag": "cf-incident-communication"
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>H,default:()=>R}),R,z,B,V,H;function U(){return(U=e((()=>{n(),R={render:r,id:`components-status-severity-swatch`,title:`Components/Status/Severity swatch`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A severity swatch places a shape and a color before the word that states a severity level.

\`.cf-severity-swatch\``}},confection:{title:`Severity swatch`,guidance:`## When to use

- Show the severity of a security finding, a risk, or an incident in a table or a list.
- Show the level of a vulnerability next to its name.

## When not to use

- A health state: use [\`status\`](?path=/docs/components-status-status--docs).
- A count: use [\`badge\`](?path=/docs/components-status-badge--docs).
- A swatch for a chart series: use [\`legend\`](?path=/docs/components-data-display-legend--docs).

## Content rules

1. The word is one of Critical, High, Medium, or Low, in sentence case.
2. Use the four words in every product and the same order.
3. Do not add other levels. Informational findings use Low.

## Accessibility

- 1.4.1 Use of color: each level has its own shape and its own word.
- 1.4.11 Non-text contrast: the shape meets 3:1 on its background in both modes.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- In forced colors mode the shape keeps its color.
- ARIA pattern: none. The shape is decoration.

## Related items

- [\`status\`](?path=/docs/components-status-status--docs): the state of a service or a request.
- [\`badge\`](?path=/docs/components-status-badge--docs): a number beside a heading.`,components:{},events:[]}}},z={name:`Critical`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--critical">Critical</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`High and medium`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--high">High</span>
<span class="cf-severity-swatch cf-severity-swatch--medium">Medium</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},V={name:`Low`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--low">Low</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Critical",
  "args": {
    "innerHTML": "<span class=\\"cf-severity-swatch cf-severity-swatch--critical\\">Critical</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "High and medium",
  "args": {
    "innerHTML": "<span class=\\"cf-severity-swatch cf-severity-swatch--high\\">High</span>\\n<span class=\\"cf-severity-swatch cf-severity-swatch--medium\\">Medium</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Low",
  "args": {
    "innerHTML": "<span class=\\"cf-severity-swatch cf-severity-swatch--low\\">Low</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var le=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>J,default:()=>W}),W,G,K,q,J;function Y(){return(Y=e((()=>{n(),W={render:r,id:`components-status-status`,title:`Components/Status/Status: cf-status`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The cause or the time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},form:{control:`select`,options:[`text`,`dot`,`pill`],name:`form`,description:`How it looks: text (with an icon), dot (with a small dot), or pill (a filled shape around the word).`,table:{category:`Settings`,type:{summary:`StatusForm`,detail:`export type StatusForm = 'text' | 'dot' | 'pill';`},defaultValue:{summary:`"text"`}}},label:{control:`text`,name:`label`,description:"The word for the state, in place of the word that `state` brings.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name of the thing that has the state. It stands before the word.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`operational`,`degraded`,`outage`,`maintenance`,`unknown`],name:`state`,description:`A health state, which brings its word, color and icon: operational, degraded, outage, maintenance, or unknown.`,table:{category:`Settings`,type:{summary:`HealthState`,detail:`export type HealthState = 'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown';`},defaultValue:{summary:`"unknown"`}}},tone:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`tone`,description:"The meaning of the state, which sets the color and the icon: neutral, success, warning, error, or info. Without it, `state` sets them.",table:{category:`Settings`,type:{summary:`StatusTone`,detail:`export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';`}}}},parameters:{docs:{description:{component:"Names the state of one thing, such as a service or a request, in a word with a mark in the color of the state. `form` draws it as text with an icon, as a dot for a dense list, or as a pill that stands out in a table. `state` takes a health state and brings its word in the language of the page, its color and its icon. For any other state, write the word in `label` and choose the `tone`. When the word changes while the page is open, a screen reader says the new one.\n\n`<cf-status>`"}},confection:{title:`Status`,guidance:'## When to use\n\n- `form="text"`: the live state of one service in a header or a card, such as "Cloud storage: Operational".\n- `form="dot"`: the state of each item in a dense list, or a state inside running text.\n- `form="pill"`: a state that a reader scans down a column of a table, or the state of a record beside its title.\n\n## When not to use\n\n- A count, or a word with no state behind it such as "New": use [`badge`](?path=/docs/components-status-badge--docs).\n- A category: use [`tag`](?path=/docs/components-status-tag--docs).\n- How bad a finding is: use [`severity-swatch`](?path=/docs/components-status-severity-swatch--docs).\n- A message that explains a problem: use [`inline-message`](?path=/docs/components-feedback-inline-message--docs), [`callout`](?path=/docs/components-callouts-callout--docs) or [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- Work that runs and has no known state: use [`spinner`](?path=/docs/components-feedback-spinner--docs).\n\n## Content rules\n\n1. Use `state` for the health of a system. It writes Operational, Degraded, Outage, Maintenance or Unknown in the language of the page.\n2. Write any other state in `label`, in 1 to 3 words in sentence case: "Waiting for approval", "Approved". Use the same word and the same `tone` for the same state in every product.\n3. Use "Unknown" only when a check gave no result.\n4. Put the cause or the time in `detail` and not in the word. Give a time with its time zone: "Checked 10:42 AM UTC".\n\n## Accessibility\n\n- 1.4.1 Use of color: the word names the state. As text and as a pill, each tone also has its own shape.\n- 1.4.3 Contrast (minimum): the words meet 4.5:1 in both modes. 1.4.11 Non-text contrast: the mark meets 3:1.\n- 1.3.1 Info and relationships: the mark is decoration and is hidden from a screen reader.\n- 4.1.3 Status messages: a new word is announced once through a `role="status"` region, with the name before it. The first word is silent.\n- 2.2.2 Pause, stop, hide: after a change, a ring around the icon or the dot grows once and ends. It is off under reduced motion.\n\n## Related items\n\n- [`badge`](?path=/docs/components-status-badge--docs): a count, or a short word with no state.\n- [`tag`](?path=/docs/components-status-tag--docs): a category.\n- [`severity-swatch`](?path=/docs/components-status-severity-swatch--docs): how bad something is.\n- [`incident-communication`](?path=/docs/components-status-incident-communication--docs): what happened in an incident, step by step.',components:{"cf-status":{attributes:{detail:`detail`,form:`form`,label:`label`,name:`name`,state:`state`,tone:`tone`},defaults:{detail:``,form:`text`,label:``,name:``,state:`unknown`}}},events:[]}}},G={name:`Text with an icon`,args:{detail:`Reports may take longer than usual.`,form:`text`,label:``,name:`Cost reports`,state:`degraded`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},K={name:`A dot, for a dense list`,args:{detail:`No incidents in 30 days`,form:`dot`,label:``,name:``,state:`operational`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},q={name:`A pill, with its own word`,args:{detail:``,form:`pill`,label:`Waiting for approval`,name:``,state:`unknown`,tone:`warning`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},J=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
  "name": "A pill, with its own word",
  "args": {
    "detail": "",
    "form": "pill",
    "label": "Waiting for approval",
    "name": "",
    "state": "unknown",
    "tone": "warning",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var ue=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>de,default:()=>X}),X,Z,Q,$,de;function et(){return(et=e((()=>{n(),X={render:r,id:`components-status-tag`,title:`Components/Status/Tag: cf-tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},clickable:{control:`boolean`,name:`clickable`,description:`Makes the label a button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`text`,name:`color`,description:`The name of a palette color, such as charcoal-20.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},href:{control:`text`,name:`href`,description:`Makes the label a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon before the label.`,table:{category:`Settings`,type:{summary:`IconName | ''`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The category name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},removable:{control:`boolean`,name:`removable`,description:`Shows a button at the end that asks the page to remove the tag.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},solid:{control:`boolean`,name:`solid`,description:`Fills the tag with its color, so it stands out: for a stage such as Alpha or Beta. A tag with a palette color is filled already.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`neutral`,`brand`],name:`variant`,description:`The look of the tag: neutral or brand.`,table:{category:`Settings`,type:{summary:`'neutral' | 'brand'`},defaultValue:{summary:`"neutral"`}}},"cf-tag event cf-remove":{name:`cf-remove`,description:"When the user presses the remove button. `detail.label` is the label of the tag.",control:!1,table:{category:`Events`,type:{summary:`{ label: string; }`}}}},parameters:{docs:{description:{component:"A tag names the category of an item, such as a service or an owner, or its stage, such as a beta. The label, the variant, the palette color, and the icon are attributes. A tag has no content between the tags. `clickable` makes the label a button, and `href` makes it a link. `removable` adds a button that asks the page to remove the tag: the page takes the tag away and moves the focus to the next tag.\n\n`<cf-tag>`"}},confection:{title:`Tag`,guidance:`## When to use

- Name the services a workload uses.
- Name the account or program that owns a record.
- Add a date, a stage, or a compliance scope to a card or a list row.
- Say that a service is not finished yet, such as an alpha, a beta or a pilot: use \`solid\`, beside a sentence that says what it means for the reader.
- Show a choice that a reader can take away, such as a topic added to a record: use \`removable\`.
- Lead from a tag to everything with the same tag: use \`href\`, or \`clickable\` when the page stays.

## When not to use

- A finished service needs no tag for its stage.
- A count or a state: use [\`badge\`](?path=/docs/components-status-badge--docs).
- The health of a system: use [\`status\`](?path=/docs/components-status-status--docs).
- The filters of a list: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- A field that takes several values: use [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs).
- A choice that stays on or off: use [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`, or a checkbox.

## Content rules

1. A label is the official name in its own capitalization: "BigQuery", "Cloud Run", "Harbor Supply Company".
2. A label is 1 to 4 words with no final period.
3. List tags in descending order of importance. Put the account first and the services after it.
4. A stage stands before a sentence about it: "This is a new service. Your feedback will help us improve it."
5. Use the same icon for the same kind of tag everywhere.

## Accessibility

- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes.
- 1.4.11 Non-text contrast: the outline is decoration. The label carries the meaning.
- 1.3.1 Info and relationships: a group of tags is a list when the count matters. Put the tags in a \`ul\` with \`role="list"\` in that case.
- 2.1.1 Keyboard: the label of a tag with \`clickable\` or \`href\` and the remove button are each a stop of the Tab key.
- 2.4.3 Focus order: when the page removes a tag, it moves the focus to the next tag, or to the field when none is left.
- 2.5.8 Target size (minimum): the label and the remove button are at least 24 by 24 px.
- 4.1.2 Name, role, value: the name of the remove button is "Remove" and the label.
- ARIA pattern: none. A tag that has no action is not focusable.

## Related items

- [\`badge\`](?path=/docs/components-status-badge--docs): a count or a short state.
- [\`status\`](?path=/docs/components-status-status--docs): system health.
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): the layout for a group of tags.`,components:{"cf-tag":{attributes:{clickable:`clickable`,color:`color`,href:`href`,iconName:`icon-name`,label:`label`,removable:`removable`,solid:`solid`,variant:`variant`},defaults:{clickable:!1,color:``,iconName:``,label:``,removable:!1,solid:!1,variant:`neutral`}}},events:[`cf-remove`]}}},Z={name:`Solid, for the stage of a service`,args:{innerHTML:`<cf-card variant="subtle">
  <p class="cf-body-text">
    <cf-tag variant="brand" solid label="Beta"></cf-tag>
    This is a new service. Your feedback will help us improve it.
    <cf-link href="#feedback">Send feedback about the request form</cf-link>
  </p>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q={name:`Brand, with an icon and a remove button`,args:{clickable:!1,color:``,iconName:`shield`,label:`Records team`,removable:!0,solid:!1,variant:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},$={name:`Neutral, with an icon and a click`,args:{clickable:!0,color:``,iconName:`calendar`,label:`Due in March`,removable:!1,solid:!1,variant:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},de=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Solid, for the stage of a service",
  "args": {
    "innerHTML": "<cf-card variant=\\"subtle\\">\\n  <p class=\\"cf-body-text\\">\\n    <cf-tag variant=\\"brand\\" solid label=\\"Beta\\"></cf-tag>\\n    This is a new service. Your feedback will help us improve it.\\n    <cf-link href=\\"#feedback\\">Send feedback about the request form</cf-link>\\n  </p>\\n</cf-card>"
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
  "name": "Brand, with an icon and a remove button",
  "args": {
    "clickable": false,
    "color": "",
    "iconName": "shield",
    "label": "Records team",
    "removable": true,
    "solid": false,
    "variant": "brand",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Neutral, with an icon and a click",
  "args": {
    "clickable": true,
    "color": "",
    "iconName": "calendar",
    "label": "Due in March",
    "removable": false,
    "solid": false,
    "variant": "neutral",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}export{ee as badge_stories_exports,te as confidence_indicator_stories_exports,ne as confidential_label_stories_exports,re as freshness_banner_stories_exports,oe as freshness_timestamp_stories_exports,se as incident_communication_stories_exports,l as init_badge_stories,h as init_confidence_indicator_stories,x as init_confidential_label_stories,ae as init_freshness_banner_stories,j as init_freshness_timestamp_stories,L as init_incident_communication_stories,U as init_severity_swatch_stories,Y as init_status_stories,et as init_tag_stories,ce as severity_swatch_stories_exports,le as status_stories_exports,ue as tag_stories_exports};