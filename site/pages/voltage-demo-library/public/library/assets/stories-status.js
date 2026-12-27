import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_U3SVJJFR as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function c(){return(c=e((()=>{n(),te={render:r,title:`Components/Status/Badge`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A badge shows a count or one short status word on or beside another element.

\`.cf-badge\``}},confection:{guidance:`## When to use

- Show a count next to a heading or a navigation item, such as 47 open findings.
- Show a short state of a record in a list, such as "Read only" or "Approved".
- Show a lifecycle stage such as "In review" with the neutral variant.
- Mark a feature as "Beta" or "New".

## When not to use

- The health of a system, which needs a leading shape: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- A category of an item, such as a service or an account: use [\`tag\`](?path=/docs/components-status-tag--docs).
- A message that needs a sentence: use a callout.
- A removable or selectable filter: use a chip component.

## Content rules

1. A badge holds a number or 1 to 2 words in sentence case, with no final period.
2. A count above 99 reads "99+". The accessible name states the full count where it matters.
3. The word names the state: "Approved", "Blocked", "Expiring". Do not use "OK" or "Bad".
4. Show only the number when the element that the badge sits on already names what is counted.
5. Use the same variant for the same state everywhere.

## Accessibility

- 1.4.1 Use of color: the badge always contains text, so the state never depends on color alone. A count badge next to a heading is read as part of the heading.
- 1.4.3 Contrast (minimum): every text and background pair meets 4.5:1 in both modes, as the status tokens require.
- 1.4.4 Resize text: the badge grows with its text.
- ARIA pattern: none. Add visually hidden text when a bare number needs a unit, such as "47 open findings".

## Related items

- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): the health of a system, with a leading shape.
- [\`tag\`](?path=/docs/components-status-tag--docs): a category label.
- [\`status-dot\`](?path=/docs/components-status-status-dot--docs): a status mark with no text.`,components:{},events:[]}}},i={name:`Neutral, subtle and solid`,args:{innerHTML:`<span class="cf-badge">Archived</span> <span class="cf-badge cf-badge--solid">12</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`Success and warning`,args:{innerHTML:`<span class="cf-badge cf-badge--success">Approved</span> <span class="cf-badge cf-badge--warning cf-badge--solid">7</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`Error, info, and brand`,args:{innerHTML:`<span class="cf-badge cf-badge--error">Blocked</span> <span class="cf-badge cf-badge--info">Read only</span> <span class="cf-badge cf-badge--brand cf-badge--solid">Beta</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Neutral, subtle and solid",
  "args": {
    "innerHTML": "<span class=\\"cf-badge\\">Archived</span> <span class=\\"cf-badge cf-badge--solid\\">12</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Success and warning",
  "args": {
    "innerHTML": "<span class=\\"cf-badge cf-badge--success\\">Approved</span> <span class=\\"cf-badge cf-badge--warning cf-badge--solid\\">7</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Error, info, and brand",
  "args": {
    "innerHTML": "<span class=\\"cf-badge cf-badge--error\\">Blocked</span> <span class=\\"cf-badge cf-badge--info\\">Read only</span> <span class=\\"cf-badge cf-badge--brand cf-badge--solid\\">Beta</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>re,default:()=>l}),l,u,d,f,re;function ie(){return(ie=e((()=>{n(),l={render:r,title:`Components/Status/Confidence indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The basis of the estimate.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},level:{control:`select`,options:[`high`,`medium`,`low`],name:`level`,description:`How much to trust the estimate: high, medium, or low.`,table:{category:`Settings`,type:{summary:`'high' | 'medium' | 'low'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:'A confidence indicator shows how much to trust an estimate, as 3 segments and a word. The `level` attribute is `high` (3 segments filled), `medium` (2), or `low` (1). The element writes the word, such as "High confidence". The basis of the estimate is the `detail` attribute.\n\n`<cf-confidence-indicator>`'}},confection:{guidance:`## When to use

- Show the confidence of a cost forecast or a capacity estimate.
- Show the confidence of a result that comes from a model or a sample.

## When not to use

- A health state: use [\`status-dot\`](?path=/docs/components-status-status-dot--docs).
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
- [\`status-dot\`](?path=/docs/components-status-status-dot--docs): a state with a dot.
- [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs): a severity level with a shape.`,components:{"cf-confidence-indicator":{attributes:{detail:`detail`,level:`level`},defaults:{detail:``,level:`medium`}}},events:[]}}},u={name:`High`,args:{detail:`24 months of billing data`,level:`high`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},d={name:`Medium`,args:{detail:`9 months of billing data`,level:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},f={name:`Low, with no detail`,args:{detail:``,level:`low`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},re=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>oe}),oe,p,m,h,g;function _(){return(_=e((()=>{n(),oe={render:r,title:`Components/Status/Count pill`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`text`,name:`count`,description:`The number to show, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},counts:{control:`text`,name:`counts`,description:`The words for what the number counts, read by a screen reader and not shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},tone:{control:`select`,options:[`neutral`,`brand`,`error`],name:`tone`,description:`The color of the pill: neutral, brand, or error.`,table:{category:`Settings`,type:{summary:`'neutral' | 'brand' | 'error'`},defaultValue:{summary:`"neutral"`}}}},parameters:{docs:{description:{component:"A count pill shows a number in a small rounded shape beside a heading, a tab, or a navigation item. The number and the words for what it counts are attributes. The `tone` attribute is `neutral`, `brand`, or `error`.\n\n`<cf-count-pill>`"}},confection:{guidance:`## When to use

- Show the number of items behind a tab, such as 47 open findings.
- Show a count beside a section heading or a navigation item.

## When not to use

- A state word: use [\`badge\`](?path=/docs/components-status-badge--docs) or [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- A count that is the main figure: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A category: use [\`tag\`](?path=/docs/components-status-tag--docs).

## Content rules

1. The content is a number with digit grouping. Show "99+" for a count above 99.
2. Add hidden text after the number to say what it counts: "47 open findings".
3. Hide the pill when the count is 0, unless 0 is the answer the reader needs.

## Accessibility

- 1.4.1 Use of color: the number is text. The variant color is an extra cue.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- In forced colors mode the pill has an outline.
- ARIA pattern: none. The hidden text gives the count its meaning.

## Related items

- [\`badge\`](?path=/docs/components-status-badge--docs): a count or a short state with square corners.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): the usual place for a count pill.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a count as the main figure.`,components:{"cf-count-pill":{attributes:{count:`count`,counts:`counts`,tone:`tone`},defaults:{count:``,counts:``,tone:`neutral`}}},events:[]}}},p={name:`Neutral`,args:{count:`47`,counts:`open findings`,tone:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-count-pill`}}},m={name:`Brand, more than the pill shows`,args:{count:`99+`,counts:`open findings`,tone:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-count-pill`}}},h={name:`Error`,args:{count:`3`,counts:`failed jobs`,tone:`error`,innerHTML:``},parameters:{confection:{tag:`cf-count-pill`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Neutral",
  "args": {
    "count": "47",
    "counts": "open findings",
    "tone": "neutral",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-count-pill"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Brand, more than the pill shows",
  "args": {
    "count": "99+",
    "counts": "open findings",
    "tone": "brand",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-count-pill"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Error",
  "args": {
    "count": "3",
    "counts": "failed jobs",
    "tone": "error",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-count-pill"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ce,default:()=>v}),v,y,b,x,ce;function le(){return(le=e((()=>{n(),v={render:r,title:`Components/Status/Draft marker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The version or the date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word that states the draft, such as "Draft".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`label`,`banner`,`lg`],name:`variant`,description:`The look of the marker: label (inline), banner (the full width of its container), or lg (larger type for a cover).`,table:{category:`Settings`,type:{summary:`'label' | 'banner' | 'lg'`},defaultValue:{summary:`"label"`}}}},parameters:{docs:{description:{component:"A draft marker states that a page, a document, or a slide is not approved. The label and the detail are attributes. The `variant` attribute is `label` (inline), `banner` (the full width of its container), or `lg` (larger type for a cover).\n\n`<cf-draft-marker>`"}},confection:{guidance:`## When to use

- Mark a policy, memo, or report that is not approved.
- Mark a screen or a slide that shows content under review.

## When not to use

- A state of a record in a list, such as "In review": use [\`badge\`](?path=/docs/components-status-badge--docs).
- A notice that a service is not final: use a callout.
- A page that is final: add nothing.

## Content rules

1. The label is the word "Draft", which the style shows in capital letters.
2. The detail gives the version or the date and not the reason.
3. Remove the marker when the content is approved.

## Accessibility

- 1.4.1 Use of color: the marker is a word. The dashed outline and the color are extra cues.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- The marker prints with its background kept.
- ARIA pattern: none.

## Related items

- [\`badge\`](?path=/docs/components-status-badge--docs): a short state in a list.
- [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs): a page-level notice.
- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): the place for a marker on every page.`,components:{"cf-draft-marker":{attributes:{detail:`detail`,label:`label`,variant:`variant`},defaults:{detail:``,label:``,variant:`label`}}},events:[]}}},y={name:`Label`,args:{detail:`Version 0.3, October 30, 2026`,label:`Draft`,variant:`label`,innerHTML:``},parameters:{confection:{tag:`cf-draft-marker`}}},b={name:`Banner`,args:{detail:`Not approved. Do not share outside the team.`,label:`Draft`,variant:`banner`,innerHTML:``},parameters:{confection:{tag:`cf-draft-marker`}}},x={name:`Large`,args:{detail:`Version 0.3`,label:`Draft`,variant:`lg`,innerHTML:``},parameters:{confection:{tag:`cf-draft-marker`}}},ce=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Label",
  "args": {
    "detail": "Version 0.3, October 30, 2026",
    "label": "Draft",
    "variant": "label",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-draft-marker"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Banner",
  "args": {
    "detail": "Not approved. Do not share outside the team.",
    "label": "Draft",
    "variant": "banner",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-draft-marker"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Large",
  "args": {
    "detail": "Version 0.3",
    "label": "Draft",
    "variant": "lg",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-draft-marker"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var ue=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>et,default:()=>de}),de,S,C,w,et;function T(){return(T=e((()=>{n(),de={render:r,title:`Components/Status/Freshness banner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The date and time in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},detail:{control:`text`,name:`detail`,description:`What is late and what the user should do. Shown for the stale banner only.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},interval:{control:`text`,name:`interval`,description:`The sentence shown after the date when the data is fresh, such as how often it updates.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The date and time as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},late:{control:`text`,name:`late`,description:'The sentence shown after the date when the data is late. Without it, the text `updateLate` of the language of the page: "The update is late." in English.',table:{category:`Settings`,type:{summary:`string`}}},stale:{control:`boolean`,name:`stale`,description:`Shows the warning form: the data is later than expected.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-freshness-banner slot action":{name:`action`,description:`A button or a link that acts on the stale data, such as "Refresh now".`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A freshness banner states when the data on a page was last updated, and warns the user when the data is later than expected. The time, the interval, and the detail are attributes. The action, such as a Refresh now button or a link to the service status, is the content of the `action` slot. A stale banner has the status role, so it is announced. A fresh banner is a quiet line.\n\n`<cf-freshness-banner>`"}},confection:{guidance:`## When to use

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
- 4.1.3 Status messages: role \`status\` for a banner present at load, a polite announcement when it changes.
- 1.3.1 Info and relationships: the time is a \`time\` element.
- 2.5.8 Target size (minimum): the action is at least 32 px high.
- ARIA pattern: None.

## Related items

- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): for page-wide messages that are not about data age.
- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the status entry when a refresh job is down.
- [\`kpi-strip\`](?path=/docs/components-data-display-kpi-strip--docs), [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): the data the banner describes.`,components:{"cf-freshness-banner":{attributes:{datetime:`datetime`,detail:`detail`,interval:`interval`,label:`label`,late:`late`,stale:`stale`},defaults:{datetime:``,detail:``,interval:``,label:``,stale:!1}}},events:[]}}},S={name:`Fresh`,args:{datetime:`2026-10-30T06:00:00Z`,detail:``,interval:`Updates every hour.`,label:`October 30, 2026, 6:00 a.m. UTC`,stale:!1,innerHTML:``},parameters:{confection:{tag:`cf-freshness-banner`}}},C={name:`Stale, with a detail and an action`,args:{datetime:`2026-10-30T06:00:00Z`,detail:`The figures below may not include the last three hours of spend.`,interval:`Updates every hour.`,label:`October 30, 2026, 6:00 a.m. UTC`,stale:!0,late:`The hourly update is late.`,innerHTML:`<cf-button slot="action" variant="secondary" size="sm">Refresh now</cf-button>`},parameters:{confection:{tag:`cf-freshness-banner`}}},w={name:`Stale, with the words alone`,args:{datetime:`2026-10-28T08:15:00Z`,detail:``,interval:`Updates every day.`,label:`October 28, 2026, 8:15 a.m. UTC`,stale:!0,late:`The daily update is late.`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-banner`}}},et=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}var tt=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Status/Freshness timestamp`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The time in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word before the time, such as "Updated".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},note:{control:`text`,name:`note`,description:`The state in words, shown for stale and failed.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`fresh`,`stale`,`failed`],name:`state`,description:`How old the data is: fresh, stale, or failed.`,table:{category:`Settings`,type:{summary:`'fresh' | 'stale' | 'failed'`},defaultValue:{summary:`"fresh"`}}},time:{control:`text`,name:`time`,description:`The time as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A freshness timestamp states when data was last updated, and shows that the data is stale or that a refresh failed. The label, the time, the machine-readable time, and the note are attributes. The consumer sets `state` from the age of the data. The note is drawn for `stale` and `failed` only.\n\n`<cf-freshness-timestamp>`"}},confection:{guidance:`## When to use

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
- [\`status-dot\`](?path=/docs/components-status-status-dot--docs): a state with a dot.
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
}`,...k.parameters?.docs?.source}}}})))()}var nt=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>I,default:()=>M}),M,N,P,F,I;function L(){return(L=e((()=>{n(),M={render:r,title:`Components/Status/Incident communication`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`What users should do now. Shown only when set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},affected:{control:`object`,name:`affected`,description:`The services affected, each with a name and a status.`,table:{category:`Settings`,type:{summary:`AffectedService[]`,detail:`export interface AffectedService {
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
}`},defaultValue:{summary:`[]`}}},"cf-incident-communication slot ":{name:`default`,description:`Links in the side column, such as "View service status".`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"Incident communication tells users about an incident from first notice to resolution: what is affected, what they should do now, and when the next update comes. The title, the eyebrow, the stage word, the action text, and the next update time are attributes. The `stage` attribute is `Investigating`, `Identified`, `Monitoring`, or `Resolved`, and the element picks the pill tone. The updates are the `updates` property, an array of `{ stage, at, datetime, text }` with the newest first. The affected services are the `affected` property, an array of `{ name, status }` where status is `Operational`, `Degraded`, `Outage`, or `Maintenance`. Links, such as the link to the service status, go between the tags. The banner that every affected page shows is a separate [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n\n`<cf-incident-communication>`"}},confection:{guidance:`## When to use

- A service is degraded or down and users are affected.
- A fix is in progress and users need to know the impact and the next update time.
- An incident has ended and users need to know what happened and that it is over.

## When not to use

- One region of a page failed to load for one user: use [\`error-state\`](?path=/docs/components-feedback-error-state--docs).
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
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): the stage and service status words.
- [\`status-page\`](?path=/docs/components-page-status-page--docs): where the entry lives.
- [\`error-page\`](?path=/docs/components-page-error-page--docs): a 503 page can link to the entry.
- [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs): data is late because of the incident.`,components:{"cf-incident-communication":{attributes:{action:`action`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,nextUpdate:`next-update`,nextUpdateDatetime:`next-update-datetime`,stage:`stage`},defaults:{action:``,affected:[],eyebrow:``,heading:``,headingLevel:2,nextUpdate:``,nextUpdateDatetime:``,stage:``,updates:[]}}},events:[]}}},N={name:`Identified, with updates and services`,args:{action:`You can still file. Wait for the confirmation before you pay again.`,affected:[{name:`Payment confirmations`,status:`Degraded`},{name:`Online filing`,status:`Operational`}],eyebrow:`Incident on October 30, 2026`,heading:`Payment confirmations are slow`,headingLevel:2,nextUpdate:`11:00 a.m. UTC`,nextUpdateDatetime:`2026-10-30T11:00:00Z`,stage:`Identified`,updates:[{stage:`Identified`,at:`10:20 a.m. UTC`,datetime:`2026-10-30T10:20:00Z`,text:`A full disk on the payment queue is the cause. Engineers are adding capacity.`},{stage:`Investigating`,at:`9:45 a.m. UTC`,datetime:`2026-10-30T09:45:00Z`,text:`Payment confirmations are slow. Engineers are looking for the cause.`}],innerHTML:`Payment confirmations take up to 90 seconds. Filings are not affected.`},parameters:{confection:{tag:`cf-incident-communication`}}},P={name:`Investigating, the first notice`,args:{action:``,affected:[{name:`Booking phone line`,status:`Outage`}],eyebrow:``,heading:`The booking phone line is down`,headingLevel:3,nextUpdate:``,nextUpdateDatetime:``,stage:`Investigating`,updates:[],innerHTML:`Callers cannot reach the booking line. The on-call team is looking for the cause.`},parameters:{confection:{tag:`cf-incident-communication`}}},F={name:`Resolved`,args:{action:``,affected:[],eyebrow:`Incident on October 30, 2026`,heading:`Payment confirmations are back to normal`,headingLevel:2,nextUpdate:``,nextUpdateDatetime:``,stage:`Resolved`,updates:[{stage:`Resolved`,at:`11:40 a.m. UTC`,datetime:`2026-10-30T11:40:00Z`,text:`Capacity was added and confirmations take under 2 seconds again.`}],innerHTML:`The incident lasted 1 hour and 55 minutes.`},parameters:{confection:{tag:`cf-incident-communication`}}},I=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
    "innerHTML": "Callers cannot reach the booking line. The on-call team is looking for the cause."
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
}`,...F.parameters?.docs?.source}}}})))()}var rt=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>it,default:()=>R}),R,z,B,V,it;function H(){return(H=e((()=>{n(),R={render:r,title:`Components/Status/Severity swatch`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A severity swatch places a shape and a color before the word that states a severity level.

\`.cf-severity-swatch\``}},confection:{guidance:`## When to use

- Show the severity of a security finding, a risk, or an incident in a table or a list.
- Show the level of a vulnerability next to its name.

## When not to use

- A health state: use [\`status-dot\`](?path=/docs/components-status-status-dot--docs) or [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- A count: use [\`count-pill\`](?path=/docs/components-status-count-pill--docs) or [\`badge\`](?path=/docs/components-status-badge--docs).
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

- [\`status-dot\`](?path=/docs/components-status-status-dot--docs): a state with a circle.
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): a health state with a shape.
- [\`count-pill\`](?path=/docs/components-status-count-pill--docs): a number beside a heading.`,components:{},events:[]}}},z={name:`Critical`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--critical">Critical</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`High and medium`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--high">High</span> <span class="cf-severity-swatch cf-severity-swatch--medium">Medium</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},V={name:`Low`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--low">Low</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},it=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
    "innerHTML": "<span class=\\"cf-severity-swatch cf-severity-swatch--high\\">High</span> <span class=\\"cf-severity-swatch cf-severity-swatch--medium\\">Medium</span>"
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
}`,...V.parameters?.docs?.source}}}})))()}var at=t({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>st,default:()=>ot}),ot,U,W,G,st;function ct(){return(ct=e((()=>{n(),ot={render:r,title:`Components/Status/Status dot`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The cause or the time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The state word.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},tone:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`tone`,description:`The color of the dot: neutral, success, warning, error, or info.`,table:{category:`Settings`,type:{summary:`'neutral' | 'success' | 'warning' | 'error' | 'info'`},defaultValue:{summary:`"neutral"`}}}},parameters:{docs:{description:{component:"A status dot places a small colored circle before a word that states a state. The state word and the detail are attributes. The `tone` attribute sets the dot color: `neutral`, `success`, `warning`, `error`, or `info`.\n\n`<cf-status-dot>`"}},confection:{guidance:`## When to use

- Show the state of an item beside its name in a list, such as "Healthy" beside a workload.
- Show a state inside running text or a key-value list where [\`status-pill\`](?path=/docs/components-status-status-pill--docs) is too heavy.

## When not to use

- A state a reader scans down a table column: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs), which also has a shape per state.
- A count or a short label: use [\`badge\`](?path=/docs/components-status-badge--docs).
- A state without a word. The word is required.
- Severity: use [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs).

## Content rules

1. The label is 1 word in sentence case and uses the same word for the same state in every product.
2. The label is always present. Never place the dot alone.
3. State the cause or the time in \`detail\`, not in the label.

## Accessibility

- 1.4.1 Use of color: the label names the state in text. The dot color is an extra cue.
- 1.4.11 Non-text contrast: the dot meets 3:1 on its background.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.3.1 Info and relationships: the dot is decoration with no text alternative.
- ARIA pattern: none. Do not use \`role="status"\`.

## Related items

- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): a bordered pill with a shape per state.
- [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs): shape and word for severity.
- [\`badge\`](?path=/docs/components-status-badge--docs): a count or short label.`,components:{"cf-status-dot":{attributes:{detail:`detail`,label:`label`,tone:`tone`},defaults:{detail:``,label:``,tone:`neutral`}}},events:[]}}},U={name:`Healthy`,args:{detail:`No incidents in 30 days`,label:`Healthy`,tone:`success`,innerHTML:``},parameters:{confection:{tag:`cf-status-dot`}}},W={name:`Degraded`,args:{detail:`Elevated latency since 9:40 a.m. UTC`,label:`Degraded`,tone:`warning`,innerHTML:``},parameters:{confection:{tag:`cf-status-dot`}}},G={name:`Outage, with no detail`,args:{detail:``,label:`Outage`,tone:`error`,innerHTML:``},parameters:{confection:{tag:`cf-status-dot`}}},st=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Healthy",
  "args": {
    "detail": "No incidents in 30 days",
    "label": "Healthy",
    "tone": "success",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-dot"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Degraded",
  "args": {
    "detail": "Elevated latency since 9:40 a.m. UTC",
    "label": "Degraded",
    "tone": "warning",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-dot"
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Outage, with no detail",
  "args": {
    "detail": "",
    "label": "Outage",
    "tone": "error",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-dot"
    }
  }
}`,...G.parameters?.docs?.source}}}})))()}var lt=t({Sample1:()=>K,Sample2:()=>q,Sample3:()=>J,__namedExportsOrder:()=>Y,default:()=>ut}),ut,K,q,J,Y;function dt(){return(dt=e((()=>{n(),ut={render:r,title:`Components/Status/Status pill`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A status pill states the health of a system in one word, with a leading shape that gives the same meaning without color.

\`.cf-status-pill\``}},confection:{guidance:`## When to use

- Show the health of a service, a workload, a pipeline, or a scan in a table or a card.
- Show a state that a reader scans down a list, such as Healthy, Degraded, or Outage.

## When not to use

- A count or a state with no health meaning, such as "New": use [\`badge\`](?path=/docs/components-status-badge--docs).
- A category: use [\`tag\`](?path=/docs/components-status-tag--docs).
- A compact status in a dense list or table cell: use [\`status-dot\`](?path=/docs/components-status-status-dot--docs), a dot with a short word.
- A message about an event: use a callout.

## Content rules

1. The word is 1 word in sentence case: Healthy, Degraded, Outage, Maintenance, Unknown.
2. Use the same word for the same state in every product.
3. Success and neutral share the dot shape and differ by word and tone. Do not use a neutral pill where a success or error state is known.
4. State the cause or the time in the text beside the pill and not in the pill.

## Accessibility

- 1.4.1 Use of color: each state has a word and its own shape. The shape also differs between warning (triangle), error (diamond), and info (ring).
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes. 1.4.11 Non-text contrast: the shape meets 3:1 on its background.
- 1.3.1 Info and relationships: the shape is decoration with no text alternative, because the word carries the meaning.
- In forced colors mode the shape keeps its color.
- ARIA pattern: none. Do not use \`role="status"\`, because the pill does not announce changes.

## Related items

- [\`badge\`](?path=/docs/components-status-badge--docs): a count or a short state with no leading shape.
- [\`status-dot\`](?path=/docs/components-status-status-dot--docs): a dot with a short word, for dense lists. Severity levels use [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs), with the same shapes.
- [\`table\`](?path=/docs/components-data-display-table--docs): the usual place for a column of pills.`,components:{},events:[]}}},K={name:`Neutral and success`,args:{innerHTML:`<span class="cf-status-pill">Unknown</span> <span class="cf-status-pill cf-status-pill--success">Healthy</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Warning and error`,args:{innerHTML:`<span class="cf-status-pill cf-status-pill--warning">Degraded</span> <span class="cf-status-pill cf-status-pill--error">Outage</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},J={name:`Info`,args:{innerHTML:`<span class="cf-status-pill cf-status-pill--info">Maintenance</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y=[`Sample1`,`Sample2`,`Sample3`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Neutral and success",
  "args": {
    "innerHTML": "<span class=\\"cf-status-pill\\">Unknown</span> <span class=\\"cf-status-pill cf-status-pill--success\\">Healthy</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Warning and error",
  "args": {
    "innerHTML": "<span class=\\"cf-status-pill cf-status-pill--warning\\">Degraded</span> <span class=\\"cf-status-pill cf-status-pill--error\\">Outage</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Info",
  "args": {
    "innerHTML": "<span class=\\"cf-status-pill cf-status-pill--info\\">Maintenance</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...J.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>X,Sample2:()=>Z,Sample3:()=>Q,__namedExportsOrder:()=>nn,default:()=>tn}),tn,X,Z,Q,nn;function $(){return($=e((()=>{n(),tn={render:r,title:`Components/Status/Tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},clickable:{control:`boolean`,name:`clickable`,description:`Makes the label a button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`text`,name:`color`,description:`The name of a palette color, such as purple-20.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},href:{control:`text`,name:`href`,description:`Makes the label a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon before the label.`,table:{category:`Settings`,type:{summary:`IconName | ''`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The category name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},removable:{control:`boolean`,name:`removable`,description:`Shows a button at the end that asks the page to remove the tag.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`neutral`,`brand`],name:`variant`,description:`The look of the tag: neutral or brand.`,table:{category:`Settings`,type:{summary:`'neutral' | 'brand'`},defaultValue:{summary:`"neutral"`}}},"cf-tag event cf-remove":{name:`cf-remove`,description:"When the user presses the remove button. `detail.label` is the label of the tag.",control:!1,table:{category:`Events`,type:{summary:`{ label: string; }`}}}},parameters:{docs:{description:{component:"A tag names the category of an item, such as a service or an owner. The label, the variant, the palette color, and the icon are attributes. A tag has no content between the tags. `clickable` makes the label a button, and `href` makes it a link. `removable` adds a button that asks the page to remove the tag: the page takes the tag away and moves the focus to the next tag.\n\n`<cf-tag>`"}},confection:{guidance:`## When to use

- Name the services a workload uses.
- Name the account or program that owns a record.
- Add a date, a stage, or a compliance scope to a card or a list row.
- Show a choice that a reader can take away, such as a topic added to a record: use \`removable\`.
- Lead from a tag to everything with the same tag: use \`href\`, or \`clickable\` when the page stays.

## When not to use

- A count or a state: use [\`badge\`](?path=/docs/components-status-badge--docs).
- The health of a system: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- The filters of a list: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- A field that takes several values: use [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs).
- A choice that stays on or off: use [\`segmented-control\`](?path=/docs/components-actions-segmented-control--docs) or a checkbox.

## Content rules

1. A label is the official name in its own capitalization: "BigQuery", "Cloud Run", "Harbor Supply Company".
2. A label is 1 to 4 words with no final period.
3. List tags in descending order of importance. Put the account first and the services after it.
4. Use the same icon for the same kind of tag everywhere.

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
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): system health.
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): the layout for a group of tags.`,components:{"cf-tag":{attributes:{clickable:`clickable`,color:`color`,href:`href`,iconName:`icon-name`,label:`label`,removable:`removable`,variant:`variant`},defaults:{clickable:!1,color:``,iconName:``,label:``,removable:!1,variant:`neutral`}}},events:[`cf-remove`]}}},X={name:`Neutral`,args:{clickable:!1,color:``,iconName:``,label:`Data pipeline`,removable:!1,variant:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},Z={name:`Brand, with an icon and a remove button`,args:{clickable:!1,color:``,iconName:`shield`,label:`Records team`,removable:!0,variant:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},Q={name:`Neutral, with an icon and a click`,args:{clickable:!0,color:``,iconName:`calendar`,label:`Due in March`,removable:!1,variant:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},nn=[`Sample1`,`Sample2`,`Sample3`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Neutral",
  "args": {
    "clickable": false,
    "color": "",
    "iconName": "",
    "label": "Data pipeline",
    "removable": false,
    "variant": "neutral",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Brand, with an icon and a remove button",
  "args": {
    "clickable": false,
    "color": "",
    "iconName": "shield",
    "label": "Records team",
    "removable": true,
    "variant": "brand",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Neutral, with an icon and a click",
  "args": {
    "clickable": true,
    "color": "",
    "iconName": "calendar",
    "label": "Due in March",
    "removable": false,
    "variant": "neutral",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{ee as badge_stories_exports,ne as confidence_indicator_stories_exports,ae as count_pill_stories_exports,se as draft_marker_stories_exports,ue as freshness_banner_stories_exports,tt as freshness_timestamp_stories_exports,nt as incident_communication_stories_exports,c as init_badge_stories,ie as init_confidence_indicator_stories,_ as init_count_pill_stories,le as init_draft_marker_stories,T as init_freshness_banner_stories,j as init_freshness_timestamp_stories,L as init_incident_communication_stories,H as init_severity_swatch_stories,ct as init_status_dot_stories,dt as init_status_pill_stories,$ as init_tag_stories,rt as severity_swatch_stories_exports,at as status_dot_stories_exports,lt as status_pill_stories_exports,en as tag_stories_exports};