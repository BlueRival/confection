import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_U3SVJJFR as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Brand identity/Brand band`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A brand band is a strip of the brand colors along an edge of a surface that marks the surface as official.

\`.cf-brand-band\``}},confection:{guidance:`## When to use

- Mark the top edge of a web page header, a document cover, a slide, or an email header.
- Mark the top edge of a one-pager.

## When not to use

- A divider between sections: use a rule.
- A progress bar, a status indicator, or a chart element: the band colors have no status meaning.
- A second band on a surface that already has one.
- Placing the band next to the company logo so that the two read as one mark.

## Content rules

1. The band always has the brand colors, in their set order. It is never reordered, shortened, or recolored.
2. The band always spans the full width of its container and has square corners.
3. The band is a line at the edge of a surface. It is never a border around a box.
4. The band is never placed behind text.
5. A surface has one band, at its top edge.

## Accessibility

- 1.1.1 Non-text content: the band is decoration, so it carries \`aria-hidden="true"\` and has no text alternative.
- 1.4.1 Use of color: the band conveys no information. No surface depends on it.
- 1.4.11 Non-text contrast: not applicable, because the band is decorative.
- ARIA pattern: none.

## Related items

- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs), [\`document-title-block\`](?path=/docs/components-document-document-title-block--docs), [\`slide-title\`](?path=/docs/components-slides-slide-title--docs): each places a band at its top edge.
- [\`site-identifier\`](?path=/docs/components-brand-identity-site-identifier--docs): names the account and does not use the band.`,components:{},events:[]}}},o={name:`Thin band`,args:{innerHTML:`<div class="cf-brand-band cf-brand-band--thin" aria-hidden="true"></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`Thick band`,args:{innerHTML:`<div class="cf-brand-band cf-brand-band--thick" aria-hidden="true"></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Thin and thick bands on cards`,args:{innerHTML:`<div class="cf-stack cf-stack--loose"><cf-card heading="Web page header and email: thin"><div slot="media" class="cf-brand-band cf-brand-band--thin" aria-hidden="true"></div><p>The thin band is 4 pixels tall. It sits at the top edge of the header and spans its full width.</p></cf-card><cf-card heading="Document cover and slide: thick"><div slot="media" class="cf-brand-band cf-brand-band--thick" aria-hidden="true"></div><p>The thick band is 8 pixels tall. It sits at the top edge of the cover page or the slide.</p></cf-card></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Thin band",
  "args": {
    "innerHTML": "<div class=\\"cf-brand-band cf-brand-band--thin\\" aria-hidden=\\"true\\"></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Thick band",
  "args": {
    "innerHTML": "<div class=\\"cf-brand-band cf-brand-band--thick\\" aria-hidden=\\"true\\"></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Thin and thick bands on cards",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\"><cf-card heading=\\"Web page header and email: thin\\"><div slot=\\"media\\" class=\\"cf-brand-band cf-brand-band--thin\\" aria-hidden=\\"true\\"></div><p>The thin band is 4 pixels tall. It sits at the top edge of the header and spans its full width.</p></cf-card><cf-card heading=\\"Document cover and slide: thick\\"><div slot=\\"media\\" class=\\"cf-brand-band cf-brand-band--thick\\" aria-hidden=\\"true\\"></div><p>The thick band is 8 pixels tall. It sits at the top edge of the cover page or the slide.</p></cf-card></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Brand identity/Confidential label`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},block:{control:`boolean`,name:`block`,description:`Spans the width of the page or the section.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},level:{control:`select`,options:[`confidential`,`restricted`],name:`level`,description:`The handling level: confidential or restricted.`,table:{category:`Settings`,type:{summary:`'confidential' | 'restricted'`},defaultValue:{summary:`"confidential"`}}},note:{control:`text`,name:`note`,description:`The handling instruction.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A confidential label states the handling level of a page, a report, or an export, in words and with a lock icon. The `level` attribute is `confidential` or `restricted`, and the element writes the word. The handling instruction is the `note` attribute. The `block` attribute spans the width of the page or the section.\n\n`<cf-confidential-label>`"}},confection:{guidance:`## When to use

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
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a warning about an event.`,components:{"cf-confidential-label":{attributes:{block:`block`,level:`level`,note:`note`},defaults:{block:!1,level:`confidential`,note:``}}},events:[]}}},p={name:`Confidential with a note`,args:{block:!1,level:`confidential`,note:`Share only with Records team staff.`,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},m={name:`Restricted with a note`,args:{block:!1,level:`restricted`,note:`Do not copy or forward. Open only on a managed device.`,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},h={name:`Confidential across the page`,args:{block:!0,level:`confidential`,note:``,innerHTML:``},parameters:{confection:{tag:`cf-confidential-label`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Brand identity/Exit this page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},hint:{control:`text`,name:`hint`,description:'The hint under the label. Without it, the text `exitPageHint` of the language of the page: "Press Shift 3 times" in English.',table:{category:`Settings`,type:{summary:`string`}}},href:{control:`text`,name:`href`,description:`The address of the neutral site that replaces the page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"https://www.google.com"`}}},label:{control:`text`,name:`label`,description:'The text of the control. Without it, the text `exitPage` of the language of the page: "Exit this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-exit-this-page event cf-exit":{name:`cf-exit`,description:"Before the page is replaced. Cancelable. `detail.reason` is `click`, `keyboard`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-exit-this-page method exit":{name:`exit`,description:`Fires the cancelable cf-exit event, then replaces the page. Returns false when a listener canceled the exit.`,control:!1,table:{category:`Methods`,type:{summary:`exit(reason?: string) => Promise<boolean>`}}}},parameters:{docs:{description:{component:`A control fixed to the top of the viewport that leaves the site at once. A click, Enter, or 3 presses of Shift within 1 second replace the page with the neutral site, so Back does not return to it. It does not clear the browser history. See the spec for what else a service must do.

\`<cf-exit-this-page>\``}},confection:{guidance:`## When to use

Use it on every page of a service where a visitor could be harmed if someone saw the page on their screen:

- Domestic violence and abuse services.
- Child welfare and child abuse reporting.
- Victim services and victim compensation.
- Sexual assault resources.
- Any service where a visitor tells a person who controls their device or home what they browse.

The service owner decides. When there is doubt, include it. The component is required on these services, on every page of the service, including the confirmation and error pages.

## When not to use

- A page whose content would not harm the visitor if seen, such as a price list or a plan renewal form.
- As a replacement for a Cancel or Back link. Exit this page leaves the site. It does not go back one step.
- On a page that has unsaved input that matters more than the risk, unless the service owner has decided that safety comes first. The control does not ask for confirmation.

## Content rules

1. The label is "Exit this page". Do not rename it.
2. The hint is "Press Shift 3 times". Do not rename it.
3. Set \`href\` to a neutral page that a visitor can explain, with no link to the service.
4. Put the component on every page of the service, in the same place.
5. Write the history note in plain language, with numbered steps for each browser.

## Accessibility

- 2.1.1 Keyboard: the link works with Tab and Enter, and the Shift shortcut works from anywhere on the page.
- 2.1.4 Character key shortcuts: the shortcut uses a modifier key pressed 3 times, and any other key resets it. The hint names the shortcut on screen.
- 4.1.3 Status messages: "Shift", "Shift, Shift", and "Exiting" are announced through a polite status region.
- 2.4.7 Focus visible: the focus ring is inside the bar edge so it is not clipped at the top of the viewport.
- 1.4.3 Contrast (minimum): the label and hint meet 4.5:1 on the primary action surface in both modes.
- 2.5.8 Target size (minimum): the link is at least 44 px tall.
- 2.4.1 Bypass blocks: place the component right after the skip link, so the skip link stays the first Tab stop.

## Related items

- [\`skip-link\`](?path=/docs/components-actions-skip-link--docs): the first link for keyboard users.
- [\`print-this-page\`](?path=/docs/components-brand-identity-print-this-page--docs): another control for content pages.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.
- [\`link\`](?path=/docs/components-actions-link--docs): a plain link.`,components:{"cf-exit-this-page":{attributes:{hint:`hint`,href:`href`,label:`label`},defaults:{href:`https://www.google.com`}}},events:[`cf-exit`]}}},b={name:`Default bar`,args:{href:`#safe-page`,innerHTML:``},parameters:{confection:{tag:`cf-exit-this-page`}}},x={name:`Custom label and hint`,args:{href:`#safe-page`,label:`Leave now`,hint:`Press Shift 3 times to leave`,innerHTML:``},parameters:{confection:{tag:`cf-exit-this-page`}}},S={name:`Bar above page content`,args:{innerHTML:`<cf-exit-this-page href="#safe-page"></cf-exit-this-page><div class="cf-container cf-stack"><p class="cf-eyebrow-label">Support team</p><h1 class="cf-page-title">Get help in private</h1></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Default bar",
  "args": {
    "href": "#safe-page",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-exit-this-page"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Custom label and hint",
  "args": {
    "href": "#safe-page",
    "label": "Leave now",
    "hint": "Press Shift 3 times to leave",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-exit-this-page"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Bar above page content",
  "args": {
    "innerHTML": "<cf-exit-this-page href=\\"#safe-page\\"></cf-exit-this-page><div class=\\"cf-container cf-stack\\"><p class=\\"cf-eyebrow-label\\">Support team</p><h1 class=\\"cf-page-title\\">Get help in private</h1></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Brand identity/Phase tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A phase tag is a short label that states a service is in alpha, beta, or pilot, so users know it is not yet finished.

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
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): lays out a phase banner.`,components:{},events:[]}}},D={name:`Alpha`,args:{innerHTML:`<div class="cf-cluster"><span class="cf-phase-tag cf-phase-tag--alpha">Alpha</span></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Beta`,args:{innerHTML:`<div class="cf-cluster"><span class="cf-phase-tag cf-phase-tag--beta">Beta</span></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`Pilot in a banner`,args:{innerHTML:`<cf-card variant="subtle"><p class="cf-body-text"><span class="cf-phase-tag cf-phase-tag--pilot">Pilot</span> This is a new service. Your feedback will help us improve it. <cf-link href="#feedback">Send feedback about the request form</cf-link></p></cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Alpha",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\"><span class=\\"cf-phase-tag cf-phase-tag--alpha\\">Alpha</span></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Beta",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\"><span class=\\"cf-phase-tag cf-phase-tag--beta\\">Beta</span></div>"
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
  "name": "Pilot in a banner",
  "args": {
    "innerHTML": "<cf-card variant=\\"subtle\\"><p class=\\"cf-body-text\\"><span class=\\"cf-phase-tag cf-phase-tag--pilot\\">Pilot</span> This is a new service. Your feedback will help us improve it. <cf-link href=\\"#feedback\\">Send feedback about the request form</cf-link></p></cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,title:`Components/Brand identity/Print this page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The text of the button. Without it, the text `printPage` of the language of the page: "Print this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-print-this-page event cf-print":{name:`cf-print`,description:`When the button is pressed, before the print dialog opens. Cancelable.`,control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{docs:{description:{component:`A button that opens the browser print dialog. It does not print itself. The page needs a print stylesheet.

\`<cf-print-this-page>\``}},confection:{guidance:`## When to use

- A content page that people print to keep or to bring to a meeting, such as a policy, a guide, a notice, or an availability summary.
- A receipt or confirmation page, such as a plan renewal confirmation with a reference number.
- A page with a form result that a visitor must show to someone else.

## When not to use

- Every page. Most pages do not need it, and the browser already prints with Ctrl+P or Cmd+P.
- Dashboards, tables that need scrolling, or interactive tools. They print poorly. Offer a PDF or a CSV download.
- A page with no print theme. The button makes a bad printout. Build the print theme first.
- A page that is sensitive and could be left in a shared printer queue, unless the service owner has decided it is allowed.

## Content rules

1. The label is "Print this page". Do not rename it.
2. Place it near the end of the content it prints, or in the page header actions of a receipt.
3. Do not add a second print button on the same page.
4. A receipt page states what prints: the reference number, the date, and the account name.

## Accessibility

- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 4.1.2 Name, role, value: it is a native button with the visible label as its name.
- 2.5.8 Target size (minimum): the button is at least [\`size.control.md\`](?path=/story/tokens-sizes--all) tall.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 in both modes.
- 1.1.1 Non-text content: the icon is decoration and is hidden from assistive technology.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): the base button. Print this page follows its secondary look.
- [\`exit-this-page\`](?path=/docs/components-brand-identity-exit-this-page--docs): another page-level control for content pages.
- [\`link\`](?path=/docs/components-actions-link--docs): a plain link.`,components:{"cf-print-this-page":{attributes:{label:`label`},defaults:{}}},events:[`cf-print`]}}},P={name:`Default label`,args:{innerHTML:``},parameters:{confection:{tag:`cf-print-this-page`}}},F={name:`Custom label`,args:{label:`Print your confirmation`,innerHTML:``},parameters:{confection:{tag:`cf-print-this-page`}}},I={name:`Inside a confirmation card`,args:{innerHTML:`<cf-card><div class="cf-stack"><p class="cf-eyebrow-label">Records team</p><h2 class="cf-section-heading">Your renewal is confirmed</h2><cf-key-value-list><cf-key-value-list-row label="Reference number">REC-2026-048213</cf-key-value-list-row><cf-key-value-list-row label="Renewed on">October 31, 2026</cf-key-value-list-row><cf-key-value-list-row label="Valid through">October 31, 2027</cf-key-value-list-row></cf-key-value-list><p class="cf-paragraph cf-body-text">Print this page and keep it with your records.</p><div class="cf-cluster"><cf-print-this-page></cf-print-this-page></div></div></cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Default label",
  "args": {
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-print-this-page"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Custom label",
  "args": {
    "label": "Print your confirmation",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-print-this-page"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Inside a confirmation card",
  "args": {
    "innerHTML": "<cf-card><div class=\\"cf-stack\\"><p class=\\"cf-eyebrow-label\\">Records team</p><h2 class=\\"cf-section-heading\\">Your renewal is confirmed</h2><cf-key-value-list><cf-key-value-list-row label=\\"Reference number\\">REC-2026-048213</cf-key-value-list-row><cf-key-value-list-row label=\\"Renewed on\\">October 31, 2026</cf-key-value-list-row><cf-key-value-list-row label=\\"Valid through\\">October 31, 2027</cf-key-value-list-row></cf-key-value-list><p class=\\"cf-paragraph cf-body-text\\">Print this page and keep it with your records.</p><div class=\\"cf-cluster\\"><cf-print-this-page></cf-print-this-page></div></div></cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,title:`Components/Brand identity/Site identifier`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},account:{control:`text`,name:`account`,description:`The name of the account.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},links:{control:`object`,name:`links`,description:`The links to show, as a list.`,table:{category:`Settings`,type:{summary:`IdentifierLink[]`,detail:`export interface IdentifierLink {
  label: string;
  href: string;
}`},defaultValue:{summary:`[]`}}},product:{control:`text`,name:`product`,description:`The name of the parent or product.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statement:{control:`text`,name:`statement`,description:`The statement that the site is official.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-site-identifier slot logo":{name:`logo`,description:"An `img` with the logo, supplied by the consumer and used as supplied.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"The site identifier closes a public page with the name of the account, the standard links, and the statement that the site is official. The account name, the product name, and the statement are attributes. The links are the `links` property, an array of `{ label, href }`. The logo is an `img` that the consumer puts in the `logo` slot and uses as supplied.\n\n`<cf-site-identifier>`"}},confection:{guidance:`## When to use

- Close every public Example Company web page with the owner name, the product name when there is one, the standard links, and the official-site statement.
- Place it above the legal line in a [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).

## When not to use

- Links to site sections and help topics: use the link columns of [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).
- The top of a page: use [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs).
- Showing a logo alone: the logo is a part the consumer supplies. This item does not draw a logo.

## Content rules

1. The account is "Example Company". The product, when there is one, is the product name, such as "Example Company Services".
2. The 6 links, in this order: About Example Company, Privacy policy, Refund policy, Terms and conditions, Contact us, Accessibility statement. Each link text is its destination name with no verb.
3. The logo alt text is "Example Company".

## Accessibility

- 1.3.1 Info and relationships: the block is a \`section\` with an accessible name, and the links are a list.
- 1.4.3 Contrast (minimum): [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 24 CSS pixels tall, and 44 at narrow.
- ARIA pattern: none.

## Related items

- [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs): contains this item above its legal line.
- [\`brand-band\`](?path=/docs/components-brand-identity-brand-band--docs): marks the top of a page. The identifier does not use it.
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs): the top of the page.`,components:{"cf-site-identifier":{attributes:{account:`account`,product:`product`,statement:`statement`},defaults:{account:``,links:[],product:``,statement:``}}},events:[]}}},V={name:`Account, product, and logo`,args:{account:`Example service`,links:[{label:`Privacy`,href:`#privacy`},{label:`Refund policy`,href:`#refunds`},{label:`Terms and conditions`,href:`#terms`},{label:`Contact us`,href:`#contact`},{label:`Accessibility statement`,href:`#accessibility`}],product:`Example hosting`,statement:``,innerHTML:`<svg slot="logo" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Example service logo"><circle cx="32" cy="32" r="28" style="fill: var(--cf-color-text-on-brand)"/><circle cx="32" cy="32" r="13" style="fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6"/><circle cx="32" cy="32" r="4" style="fill: var(--cf-color-background-brand)"/></svg>`},parameters:{confection:{tag:`cf-site-identifier`}}},H={name:`No product`,args:{account:`Example service`,links:[{label:`Privacy`,href:`#privacy`},{label:`Refund policy`,href:`#refunds`},{label:`Terms and conditions`,href:`#terms`}],product:``,statement:``,innerHTML:`<svg slot="logo" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Example service logo"><rect x="8" y="8" width="48" height="48" rx="6" style="fill: var(--cf-color-text-on-brand)"/><circle cx="32" cy="32" r="13" style="fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6"/><circle cx="32" cy="32" r="4" style="fill: var(--cf-color-background-brand)"/></svg>`},parameters:{confection:{tag:`cf-site-identifier`}}},U={name:`With a statement and no logo`,args:{account:`Example service`,links:[{label:`Privacy`,href:`#privacy`},{label:`Refund policy`,href:`#refunds`},{label:`Terms and conditions`,href:`#terms`},{label:`Contact us`,href:`#contact`},{label:`Accessibility statement`,href:`#accessibility`}],product:`Example hosting`,statement:`An official example website`,innerHTML:``},parameters:{confection:{tag:`cf-site-identifier`}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Account, product, and logo",
  "args": {
    "account": "Example service",
    "links": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Refund policy",
        "href": "#refunds"
      },
      {
        "label": "Terms and conditions",
        "href": "#terms"
      },
      {
        "label": "Contact us",
        "href": "#contact"
      },
      {
        "label": "Accessibility statement",
        "href": "#accessibility"
      }
    ],
    "product": "Example hosting",
    "statement": "",
    "innerHTML": "<svg slot=\\"logo\\" width=\\"64\\" height=\\"64\\" viewBox=\\"0 0 64 64\\" role=\\"img\\" aria-label=\\"Example service logo\\"><circle cx=\\"32\\" cy=\\"32\\" r=\\"28\\" style=\\"fill: var(--cf-color-text-on-brand)\\"/><circle cx=\\"32\\" cy=\\"32\\" r=\\"13\\" style=\\"fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6\\"/><circle cx=\\"32\\" cy=\\"32\\" r=\\"4\\" style=\\"fill: var(--cf-color-background-brand)\\"/></svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-site-identifier"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "No product",
  "args": {
    "account": "Example service",
    "links": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Refund policy",
        "href": "#refunds"
      },
      {
        "label": "Terms and conditions",
        "href": "#terms"
      }
    ],
    "product": "",
    "statement": "",
    "innerHTML": "<svg slot=\\"logo\\" width=\\"64\\" height=\\"64\\" viewBox=\\"0 0 64 64\\" role=\\"img\\" aria-label=\\"Example service logo\\"><rect x=\\"8\\" y=\\"8\\" width=\\"48\\" height=\\"48\\" rx=\\"6\\" style=\\"fill: var(--cf-color-text-on-brand)\\"/><circle cx=\\"32\\" cy=\\"32\\" r=\\"13\\" style=\\"fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6\\"/><circle cx=\\"32\\" cy=\\"32\\" r=\\"4\\" style=\\"fill: var(--cf-color-background-brand)\\"/></svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-site-identifier"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "With a statement and no logo",
  "args": {
    "account": "Example service",
    "links": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Refund policy",
        "href": "#refunds"
      },
      {
        "label": "Terms and conditions",
        "href": "#terms"
      },
      {
        "label": "Contact us",
        "href": "#contact"
      },
      {
        "label": "Accessibility statement",
        "href": "#accessibility"
      }
    ],
    "product": "Example hosting",
    "statement": "An official example website",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-site-identifier"
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}export{i as brand_band_stories_exports,d as confidential_label_stories_exports,v as exit_this_page_stories_exports,u as init_brand_band_stories,_ as init_confidential_label_stories,w as init_exit_this_page_stories,j as init_phase_tag_stories,R as init_print_this_page_stories,G as init_site_identifier_stories,T as phase_tag_stories_exports,M as print_this_page_stories_exports,z as site_identifier_stories_exports};