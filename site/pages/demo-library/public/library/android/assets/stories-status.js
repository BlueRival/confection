import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function c(){return(c=e((()=>{n(),te={render:r,title:`Components/Status/Badge`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A badge shows a count or one short status word on or beside another element.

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
- [\`status-dot\`](?path=/docs/components-status-status-dot--docs): a status mark with no text.`,components:{},events:[]}}},i={name:`Neutral, subtle and solid`,args:{innerHTML:`<span class="cf-badge">Archived</span>
<span class="cf-badge cf-badge--solid">12</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`Success and warning`,args:{innerHTML:`<span class="cf-badge cf-badge--success">Approved</span>
<span class="cf-badge cf-badge--warning cf-badge--solid">7</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`Error, info, and brand`,args:{innerHTML:`<span class="cf-badge cf-badge--error">Blocked</span>
<span class="cf-badge cf-badge--info">Read only</span>
<span class="cf-badge cf-badge--brand cf-badge--solid">Beta</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Neutral, subtle and solid",
  "args": {
    "innerHTML": "<span class=\\"cf-badge\\">Archived</span>\\n<span class=\\"cf-badge cf-badge--solid\\">12</span>"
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
    "innerHTML": "<span class=\\"cf-badge cf-badge--success\\">Approved</span>\\n<span class=\\"cf-badge cf-badge--warning cf-badge--solid\\">7</span>"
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
    "innerHTML": "<span class=\\"cf-badge cf-badge--error\\">Blocked</span>\\n<span class=\\"cf-badge cf-badge--info\\">Read only</span>\\n<span class=\\"cf-badge cf-badge--brand cf-badge--solid\\">Beta</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>l,Sample2:()=>u,Sample3:()=>d,__namedExportsOrder:()=>ie,default:()=>re}),re,l,u,d,ie;function ae(){return(ae=e((()=>{n(),re={render:r,title:`Components/Status/Confidence indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The basis of the estimate.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},level:{control:`select`,options:[`high`,`medium`,`low`],name:`level`,description:`How much to trust the estimate: high, medium, or low.`,table:{category:`Settings`,type:{summary:`'high' | 'medium' | 'low'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:'A confidence indicator shows how much to trust an estimate, as 3 segments and a word. The `level` attribute is `high` (3 segments filled), `medium` (2), or `low` (1). The element writes the word, such as "High confidence". The basis of the estimate is the `detail` attribute.\n\n`<cf-confidence-indicator>`'}},confection:{guidance:`## When to use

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
- [\`severity-swatch\`](?path=/docs/components-status-severity-swatch--docs): a severity level with a shape.`,components:{"cf-confidence-indicator":{attributes:{detail:`detail`,level:`level`},defaults:{detail:``,level:`medium`}}},events:[]}}},l={name:`High`,args:{detail:`24 months of billing data`,level:`high`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},u={name:`Medium`,args:{detail:`9 months of billing data`,level:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},d={name:`Low, with no detail`,args:{detail:``,level:`low`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},ie=[`Sample1`,`Sample2`,`Sample3`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}})))()}var oe=t({Sample1:()=>f,Sample2:()=>p,Sample3:()=>m,__namedExportsOrder:()=>h,default:()=>se}),se,f,p,m,h;function g(){return(g=e((()=>{n(),se={render:r,title:`Components/Status/Confidential label`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},block:{control:`boolean`,name:`block`,description:`Spans the width of the page or the section.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},level:{control:`select`,options:[`confidential`,`restricted`],name:`level`,description:`The handling level: confidential or restricted.`,table:{category:`Settings`,type:{summary:`'confidential' | 'restricted'`},defaultValue:{summary:`"confidential"`}}},note:{control:`text`,name:`note`,description:`The handling instruction.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A confidential label states the handling level of a page, a report, or an export, in words and with a lock icon. The `level` attribute is `confidential` or `restricted`, and the element writes the word. The handling instruction is the `note` attribute. The `block` attribute spans the width of the page or the section.\n\n`<cf-confidential-label>`"}},confection:{guidance:`## When to use

- Mark a page, a report, or an export that holds data classified Confidential or Restricted under the company data classification.
- Repeat the level at the top of a document, so a reader who prints or forwards it still sees the level.

## When not to use

- Content with no classification above the level the account publishes: show no label.
- The legal limits and the handling rules of PCI, PII, or HIPAA data: use [\`restricted-access-notice\`](?path=/docs/components-callouts-restricted-access-notice--docs), which can contain this label.
- A page the user may not open: use [\`restricted-access-notice\`](?path=/docs/components-callouts-restricted-access-notice--docs).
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

- [\`restricted-access-notice\`](?path=/docs/components-callouts-restricted-access-notice--docs): the component that states the legal limits and the handling rules.
- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): carries the classification on every page of a document.
- [\`tag\`](?path=/docs/components-status-tag--docs): a category label.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a warning about an event.`,components:{"cf-confidential-label":{attributes:{block:`block`,level:`level`,note:`note`},defaults:{block:!1,level:`confidential`,note:``}}},events:[]}}},f={name:`Confidential with a note`,args:{block:!1,level:`confidential`,note:`Share only with Records team staff.`,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},p={name:`Restricted with a note`,args:{block:!1,level:`restricted`,note:`Do not copy or forward. Open only on a managed device.`,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},m={name:`Confidential across the page`,args:{block:!0,level:`confidential`,note:``,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},h=[`Sample1`,`Sample2`,`Sample3`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>v,Sample2:()=>y,Sample3:()=>b,__namedExportsOrder:()=>le,default:()=>_}),_,v,y,b,le;function ue(){return(ue=e((()=>{n(),_={render:r,title:`Components/Status/Count pill`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`text`,name:`count`,description:`The number to show, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},counts:{control:`text`,name:`counts`,description:`The words for what the number counts, read by a screen reader and not shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},tone:{control:`select`,options:[`neutral`,`brand`,`error`],name:`tone`,description:`The color of the pill: neutral, brand, or error.`,table:{category:`Settings`,type:{summary:`'neutral' | 'brand' | 'error'`},defaultValue:{summary:`"neutral"`}}}},parameters:{docs:{description:{component:"A count pill shows a number in a small rounded shape beside a heading, a tab, or a navigation item. The number and the words for what it counts are attributes. The `tone` attribute is `neutral`, `brand`, or `error`.\n\n`<cf-count-pill>`"}},confection:{guidance:`## When to use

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
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a count as the main figure.`,components:{"cf-count-pill":{attributes:{count:`count`,counts:`counts`,tone:`tone`},defaults:{count:``,counts:``,tone:`neutral`}}},events:[]}}},v={name:`Neutral`,args:{count:`47`,counts:`open findings`,tone:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-count-pill`}}},y={name:`Brand, more than the pill shows`,args:{count:`99+`,counts:`open findings`,tone:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-count-pill`}}},b={name:`Error`,args:{count:`3`,counts:`failed jobs`,tone:`error`,innerHTML:``},parameters:{confection:{tag:`cf-count-pill`}}},le=[`Sample1`,`Sample2`,`Sample3`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}})))()}var de=t({Sample1:()=>x,Sample2:()=>S,Sample3:()=>C,__namedExportsOrder:()=>tt,default:()=>et}),et,x,S,C,tt;function nt(){return(nt=e((()=>{n(),et={render:r,title:`Components/Status/Draft marker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The version or the date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word that states the draft, such as "Draft".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`label`,`banner`,`lg`],name:`variant`,description:`The look of the marker: label (inline), banner (the full width of its container), or lg (larger type for a cover).`,table:{category:`Settings`,type:{summary:`'label' | 'banner' | 'lg'`},defaultValue:{summary:`"label"`}}}},parameters:{docs:{description:{component:"A draft marker states that a page, a document, or a slide is not approved. The label and the detail are attributes. The `variant` attribute is `label` (inline), `banner` (the full width of its container), or `lg` (larger type for a cover).\n\n`<cf-draft-marker>`"}},confection:{guidance:`## When to use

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
- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): the place for a marker on every page.`,components:{"cf-draft-marker":{attributes:{detail:`detail`,label:`label`,variant:`variant`},defaults:{detail:``,label:``,variant:`label`}}},events:[]}}},x={name:`Label`,args:{detail:`Version 0.3, October 30, 2026`,label:`Draft`,variant:`label`,innerHTML:``},parameters:{confection:{tag:`cf-draft-marker`}}},S={name:`Banner`,args:{detail:`Not approved. Do not share outside the team.`,label:`Draft`,variant:`banner`,innerHTML:``},parameters:{confection:{tag:`cf-draft-marker`}}},C={name:`Large`,args:{detail:`Version 0.3`,label:`Draft`,variant:`lg`,innerHTML:``},parameters:{confection:{tag:`cf-draft-marker`}}},tt=[`Sample1`,`Sample2`,`Sample3`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}})))()}var rt=t({Sample1:()=>w,Sample2:()=>T,Sample3:()=>E,__namedExportsOrder:()=>at,default:()=>it}),it,w,T,E,at;function D(){return(D=e((()=>{n(),it={render:r,title:`Components/Status/Freshness banner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The date and time in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},detail:{control:`text`,name:`detail`,description:`What is late and what the user should do. Shown for the stale banner only.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},interval:{control:`text`,name:`interval`,description:`The sentence shown after the date when the data is fresh, such as how often it updates.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The date and time as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},late:{control:`text`,name:`late`,description:'The sentence shown after the date when the data is late. Without it, the text `updateLate` of the language of the page: "The update is late." in English.',table:{category:`Settings`,type:{summary:`string`}}},stale:{control:`boolean`,name:`stale`,description:`Shows the warning form: the data is later than expected.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-freshness-banner slot action":{name:`action`,description:`A button or a link that acts on the stale data, such as "Refresh now".`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A freshness banner states when the data on a page was last updated, and warns the user when the data is later than expected. The time, the interval, and the detail are attributes. The action, such as a Refresh now button or a link to the service status, is the content of the `action` slot. A stale banner has the status role, so it is announced. A fresh banner is a quiet line.\n\n`<cf-freshness-banner>`"}},confection:{guidance:`## When to use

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
- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs), [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): the data the banner describes.`,components:{"cf-freshness-banner":{attributes:{datetime:`datetime`,detail:`detail`,interval:`interval`,label:`label`,late:`late`,stale:`stale`},defaults:{datetime:``,detail:``,interval:``,label:``,stale:!1}}},events:[]}}},w={name:`Fresh`,args:{datetime:`2026-10-30T06:00:00Z`,detail:``,interval:`Updates every hour.`,label:`October 30, 2026, 6:00 a.m. UTC`,stale:!1,innerHTML:``},parameters:{confection:{tag:`cf-freshness-banner`}}},T={name:`Stale, with a detail and an action`,args:{datetime:`2026-10-30T06:00:00Z`,detail:`The figures below may not include the last three hours of spend.`,interval:`Updates every hour.`,label:`October 30, 2026, 6:00 a.m. UTC`,stale:!0,late:`The hourly update is late.`,innerHTML:`<cf-button slot="action" variant="secondary" size="sm">Refresh now</cf-button>`},parameters:{confection:{tag:`cf-freshness-banner`}}},E={name:`Stale, with the words alone`,args:{datetime:`2026-10-28T08:15:00Z`,detail:``,interval:`Updates every day.`,label:`October 28, 2026, 8:15 a.m. UTC`,stale:!0,late:`The daily update is late.`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-banner`}}},at=[`Sample1`,`Sample2`,`Sample3`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}}})))()}var ot=t({Sample1:()=>k,Sample2:()=>A,Sample3:()=>j,__namedExportsOrder:()=>M,default:()=>O}),O,k,A,j,M;function N(){return(N=e((()=>{n(),O={render:r,title:`Components/Status/Freshness timestamp`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},datetime:{control:`text`,name:`datetime`,description:`The time in a form a program can read.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word before the time, such as "Updated".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},note:{control:`text`,name:`note`,description:`The state in words, shown for stale and failed.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`fresh`,`stale`,`failed`],name:`state`,description:`How old the data is: fresh, stale, or failed.`,table:{category:`Settings`,type:{summary:`'fresh' | 'stale' | 'failed'`},defaultValue:{summary:`"fresh"`}}},time:{control:`text`,name:`time`,description:`The time as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A freshness timestamp states when data was last updated, and shows that the data is stale or that a refresh failed. The label, the time, the machine-readable time, and the note are attributes. The consumer sets `state` from the age of the data. The note is drawn for `stale` and `failed` only.\n\n`<cf-freshness-timestamp>`"}},confection:{guidance:`## When to use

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
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): small text under a figure.`,components:{"cf-freshness-timestamp":{attributes:{datetime:`datetime`,label:`label`,note:`note`,state:`state`,time:`time`},defaults:{datetime:``,label:``,note:``,state:`fresh`,time:``}}},events:[]}}},k={name:`Fresh`,args:{datetime:`2026-10-30T09:00:00Z`,label:`Data as of`,note:``,state:`fresh`,time:`9:00 a.m. UTC, October 30, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-timestamp`}}},A={name:`Stale`,args:{datetime:`2026-10-28T08:15:00Z`,label:`Data as of`,note:`Older than 24 hours`,state:`stale`,time:`8:15 a.m. UTC, October 28, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-timestamp`}}},j={name:`Failed`,args:{datetime:`2026-10-30T03:00:00Z`,label:`Last refreshed`,note:`Last refresh failed`,state:`failed`,time:`3:00 a.m. UTC, October 30, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-freshness-timestamp`}}},M=[`Sample1`,`Sample2`,`Sample3`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}}})))()}var st=t({Sample1:()=>F,Sample2:()=>I,Sample3:()=>L,__namedExportsOrder:()=>ct,default:()=>P}),P,F,I,L,ct;function lt(){return(lt=e((()=>{n(),P={render:r,title:`Components/Status/Incident communication`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`What users should do now. Shown only when set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},affected:{control:`object`,name:`affected`,description:`The services affected, each with a name and a status.`,table:{category:`Settings`,type:{summary:`AffectedService[]`,detail:`export interface AffectedService {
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
- [\`freshness-banner\`](?path=/docs/components-status-freshness-banner--docs): data is late because of the incident.`,components:{"cf-incident-communication":{attributes:{action:`action`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,nextUpdate:`next-update`,nextUpdateDatetime:`next-update-datetime`,stage:`stage`},defaults:{action:``,affected:[],eyebrow:``,heading:``,headingLevel:2,nextUpdate:``,nextUpdateDatetime:``,stage:``,updates:[]}}},events:[]}}},F={name:`Identified, with updates and services`,args:{action:`You can still file. Wait for the confirmation before you pay again.`,affected:[{name:`Payment confirmations`,status:`Degraded`},{name:`Online filing`,status:`Operational`}],eyebrow:`Incident on October 30, 2026`,heading:`Payment confirmations are slow`,headingLevel:2,nextUpdate:`11:00 a.m. UTC`,nextUpdateDatetime:`2026-10-30T11:00:00Z`,stage:`Identified`,updates:[{stage:`Identified`,at:`10:20 a.m. UTC`,datetime:`2026-10-30T10:20:00Z`,text:`A full disk on the payment queue is the cause. Engineers are adding capacity.`},{stage:`Investigating`,at:`9:45 a.m. UTC`,datetime:`2026-10-30T09:45:00Z`,text:`Payment confirmations are slow. Engineers are looking for the cause.`}],innerHTML:`Payment confirmations take up to 90 seconds. Filings are not affected.`},parameters:{confection:{tag:`cf-incident-communication`}}},I={name:`Investigating, the first notice`,args:{action:``,affected:[{name:`Booking phone line`,status:`Outage`}],eyebrow:``,heading:`The booking phone line is down`,headingLevel:3,nextUpdate:``,nextUpdateDatetime:``,stage:`Investigating`,updates:[],innerHTML:`Callers cannot reach the booking line. The on-call team is looking for the
cause.`},parameters:{confection:{tag:`cf-incident-communication`}}},L={name:`Resolved`,args:{action:``,affected:[],eyebrow:`Incident on October 30, 2026`,heading:`Payment confirmations are back to normal`,headingLevel:2,nextUpdate:``,nextUpdateDatetime:``,stage:`Resolved`,updates:[{stage:`Resolved`,at:`11:40 a.m. UTC`,datetime:`2026-10-30T11:40:00Z`,text:`Capacity was added and confirmations take under 2 seconds again.`}],innerHTML:`The incident lasted 1 hour and 55 minutes.`},parameters:{confection:{tag:`cf-incident-communication`}}},ct=[`Sample1`,`Sample2`,`Sample3`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}}})))()}var ut=t({Sample1:()=>R,Sample2:()=>z,Sample3:()=>B,__namedExportsOrder:()=>en,default:()=>dt}),dt,R,z,B,en;function tn(){return(tn=e((()=>{n(),dt={render:r,title:`Components/Status/Phase tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A phase tag is a short label that states a service is in alpha, beta, or pilot, so users know it is not yet finished.

\`.cf-phase-tag\``}},confection:{guidance:`## When to use

- Mark a service that is being built and tested with real users: alpha, beta, or pilot.
- Mark a page in a portal that is under change, beside a request for feedback.

## When not to use

- A live service: show no tag. A finished service needs no label.
- The health of a running system: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- A category such as an account or a service: use [\`tag\`](?path=/docs/components-status-tag--docs).
- A count or a short state: use [\`badge\`](?path=/docs/components-status-badge--docs).
- A notice about a planned change or an outage: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. The word is "Alpha", "Beta", or "Pilot". The style displays it in uppercase, so the source text keeps its normal capitalization.
2. The sentence beside the tag says what the phase means for the user: "This is a new service. Your feedback will help us improve it."
3. The feedback link names its destination: "Send feedback about this service".
4. Remove the tag when the service goes live.

## Accessibility

- 1.4.1 Use of color: the word names the phase. The color is not the only cue.
- 1.4.3 Contrast (minimum): each text and surface pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: the tag is text in the page order, before the sentence it introduces.
- ARIA pattern: none. The tag is not focusable.

## Related items

- [\`tag\`](?path=/docs/components-status-tag--docs): a category label.
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): the health of a running system.
- [\`badge\`](?path=/docs/components-status-badge--docs): a count or a short state.
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): lays out a phase banner.`,components:{},events:[]}}},R={name:`Alpha`,args:{innerHTML:`<div class="cf-cluster">
  <span class="cf-phase-tag cf-phase-tag--alpha">Alpha</span>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z={name:`Beta`,args:{innerHTML:`<div class="cf-cluster">
  <span class="cf-phase-tag cf-phase-tag--beta">Beta</span>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`Pilot in a banner`,args:{innerHTML:`<cf-card variant="subtle">
  <p class="cf-body-text">
    <span class="cf-phase-tag cf-phase-tag--pilot">Pilot</span> This is a new
    service. Your feedback will help us improve it.
    <cf-link href="#feedback">Send feedback about the request form</cf-link>
  </p>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},en=[`Sample1`,`Sample2`,`Sample3`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Alpha",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <span class=\\"cf-phase-tag cf-phase-tag--alpha\\">Alpha</span>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Beta",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <span class=\\"cf-phase-tag cf-phase-tag--beta\\">Beta</span>\\n</div>"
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
  "name": "Pilot in a banner",
  "args": {
    "innerHTML": "<cf-card variant=\\"subtle\\">\\n  <p class=\\"cf-body-text\\">\\n    <span class=\\"cf-phase-tag cf-phase-tag--pilot\\">Pilot</span> This is a new\\n    service. Your feedback will help us improve it.\\n    <cf-link href=\\"#feedback\\">Send feedback about the request form</cf-link>\\n  </p>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...B.parameters?.docs?.source}}}})))()}var nn=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>an,default:()=>rn}),rn,V,H,U,an;function on(){return(on=e((()=>{n(),rn={render:r,title:`Components/Status/Severity swatch`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A severity swatch places a shape and a color before the word that states a severity level.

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
- [\`count-pill\`](?path=/docs/components-status-count-pill--docs): a number beside a heading.`,components:{},events:[]}}},V={name:`Critical`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--critical">Critical</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`High and medium`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--high">High</span>
<span class="cf-severity-swatch cf-severity-swatch--medium">Medium</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Low`,args:{innerHTML:`<span class="cf-severity-swatch cf-severity-swatch--low">Low</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},an=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}}})))()}var sn=t({Sample1:()=>W,Sample2:()=>G,Sample3:()=>K,__namedExportsOrder:()=>ln,default:()=>cn}),cn,W,G,K,ln;function un(){return(un=e((()=>{n(),cn={render:r,title:`Components/Status/Status dot`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The cause or the time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The state word.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},tone:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`tone`,description:`The color of the dot: neutral, success, warning, error, or info.`,table:{category:`Settings`,type:{summary:`'neutral' | 'success' | 'warning' | 'error' | 'info'`},defaultValue:{summary:`"neutral"`}}}},parameters:{docs:{description:{component:"A status dot places a small colored circle before a word that states a state. The state word and the detail are attributes. The `tone` attribute sets the dot color: `neutral`, `success`, `warning`, `error`, or `info`.\n\n`<cf-status-dot>`"}},confection:{guidance:`## When to use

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
- [\`badge\`](?path=/docs/components-status-badge--docs): a count or short label.`,components:{"cf-status-dot":{attributes:{detail:`detail`,label:`label`,tone:`tone`},defaults:{detail:``,label:``,tone:`neutral`}}},events:[]}}},W={name:`Healthy`,args:{detail:`No incidents in 30 days`,label:`Healthy`,tone:`success`,innerHTML:``},parameters:{confection:{tag:`cf-status-dot`}}},G={name:`Degraded`,args:{detail:`Elevated latency since 9:40 a.m. UTC`,label:`Degraded`,tone:`warning`,innerHTML:``},parameters:{confection:{tag:`cf-status-dot`}}},K={name:`Outage, with no detail`,args:{detail:``,label:`Outage`,tone:`error`,innerHTML:``},parameters:{confection:{tag:`cf-status-dot`}}},ln=[`Sample1`,`Sample2`,`Sample3`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}}})))()}var dn=t({Sample1:()=>q,Sample2:()=>J,Sample3:()=>Y,__namedExportsOrder:()=>X,default:()=>er}),er,q,J,Y,X;function tr(){return(tr=e((()=>{n(),er={render:r,title:`Components/Status/Status pill`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A status pill states the health of a system in one word, with a leading shape that gives the same meaning without color.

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
- [\`table\`](?path=/docs/components-data-display-table--docs): the usual place for a column of pills.`,components:{},events:[]}}},q={name:`Neutral and success`,args:{innerHTML:`<span class="cf-status-pill">Unknown</span>
<span class="cf-status-pill cf-status-pill--success">Healthy</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},J={name:`Warning and error`,args:{innerHTML:`<span class="cf-status-pill cf-status-pill--warning">Degraded</span>
<span class="cf-status-pill cf-status-pill--error">Outage</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Info`,args:{innerHTML:`<span class="cf-status-pill cf-status-pill--info">Maintenance</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X=[`Sample1`,`Sample2`,`Sample3`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Neutral and success",
  "args": {
    "innerHTML": "<span class=\\"cf-status-pill\\">Unknown</span>\\n<span class=\\"cf-status-pill cf-status-pill--success\\">Healthy</span>"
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
  "name": "Warning and error",
  "args": {
    "innerHTML": "<span class=\\"cf-status-pill cf-status-pill--warning\\">Degraded</span>\\n<span class=\\"cf-status-pill cf-status-pill--error\\">Outage</span>"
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
}`,...Y.parameters?.docs?.source}}}})))()}var nr=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ir,default:()=>rr}),rr,Z,Q,$,ir;function ar(){return(ar=e((()=>{n(),rr={render:r,title:`Components/Status/Tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},clickable:{control:`boolean`,name:`clickable`,description:`Makes the label a button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`text`,name:`color`,description:`The name of a palette color, such as purple-20.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},href:{control:`text`,name:`href`,description:`Makes the label a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon before the label.`,table:{category:`Settings`,type:{summary:`IconName | ''`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "language" | "calendar" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The category name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},removable:{control:`boolean`,name:`removable`,description:`Shows a button at the end that asks the page to remove the tag.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`neutral`,`brand`],name:`variant`,description:`The look of the tag: neutral or brand.`,table:{category:`Settings`,type:{summary:`'neutral' | 'brand'`},defaultValue:{summary:`"neutral"`}}},"cf-tag event cf-remove":{name:`cf-remove`,description:"When the user presses the remove button. `detail.label` is the label of the tag.",control:!1,table:{category:`Events`,type:{summary:`{ label: string; }`}}}},parameters:{docs:{description:{component:"A tag names the category of an item, such as a service or an owner. The label, the variant, the palette color, and the icon are attributes. A tag has no content between the tags. `clickable` makes the label a button, and `href` makes it a link. `removable` adds a button that asks the page to remove the tag: the page takes the tag away and moves the focus to the next tag.\n\n`<cf-tag>`"}},confection:{guidance:`## When to use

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
- A choice that stays on or off: use [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`, or a checkbox.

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
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): the layout for a group of tags.`,components:{"cf-tag":{attributes:{clickable:`clickable`,color:`color`,href:`href`,iconName:`icon-name`,label:`label`,removable:`removable`,variant:`variant`},defaults:{clickable:!1,color:``,iconName:``,label:``,removable:!1,variant:`neutral`}}},events:[`cf-remove`]}}},Z={name:`Neutral`,args:{clickable:!1,color:``,iconName:``,label:`Data pipeline`,removable:!1,variant:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},Q={name:`Brand, with an icon and a remove button`,args:{clickable:!1,color:``,iconName:`shield`,label:`Records team`,removable:!0,variant:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},$={name:`Neutral, with an icon and a click`,args:{clickable:!0,color:``,iconName:`calendar`,label:`Due in March`,removable:!1,variant:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},ir=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}export{ee as badge_stories_exports,ne as confidence_indicator_stories_exports,oe as confidential_label_stories_exports,ce as count_pill_stories_exports,de as draft_marker_stories_exports,rt as freshness_banner_stories_exports,ot as freshness_timestamp_stories_exports,st as incident_communication_stories_exports,c as init_badge_stories,ae as init_confidence_indicator_stories,g as init_confidential_label_stories,ue as init_count_pill_stories,nt as init_draft_marker_stories,D as init_freshness_banner_stories,N as init_freshness_timestamp_stories,lt as init_incident_communication_stories,tn as init_phase_tag_stories,on as init_severity_swatch_stories,un as init_status_dot_stories,tr as init_status_pill_stories,ar as init_tag_stories,ut as phase_tag_stories_exports,nn as severity_swatch_stories_exports,sn as status_dot_stories_exports,dn as status_pill_stories_exports,nr as tag_stories_exports};