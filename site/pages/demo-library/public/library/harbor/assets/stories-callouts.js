import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Callouts/Callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`info`,`success`,`neutral`,`brand`],name:`variant`,description:`The kind of message: info, success, neutral, or brand.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'neutral' | 'brand'`},defaultValue:{summary:`"info"`}}},"cf-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-callout slot actions":{name:`actions`,description:`1 or 2 links for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A callout sets one message apart from the text around it. The title is an attribute. The message is the content between the tags.

\`<cf-callout>\``}},confection:{guidance:'## When to use\n\n- Give the reader a note that belongs with the nearby text, such as a prerequisite or a clarification.\n- Confirm that a step finished, or state a plain fact the reader should not miss.\n- Highlight a point of orientation, such as a change in the billing year.\n\n## When not to use\n\n- The message warns of a risk or a required action: use [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs).\n- The message reports a problem that blocks progress: use [`error-callout`](?path=/docs/components-callouts-error-callout--docs).\n- The message applies to the whole page or site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The message is a key finding of a report: use [`key-insight-box`](?path=/docs/components-callouts-key-insight-box--docs).\n- The message is a long explanation: write it as body text under a heading.\n\n## Content rules\n\n1. The title states the message in sentence case with no final period: "Your billing year has changed".\n2. The body gives the most important fact first and runs no longer than 60 words.\n3. Do not stack more than 2 callouts in a row. Move extra messages into the page text.\n4. Actions use verbs: "Review the new deadline".\n5. Do not use a callout for decoration. Each callout carries a message the reader needs.\n\n## Accessibility\n\n- 1.4.1 Use of color: the icon and the title text give the meaning. The color adds to them.\n- 1.4.3 Contrast (minimum): the title, the body, and links meet 4.5:1 on the callout surface in both modes.\n- 1.4.11 Non-text contrast: the icon meets 3:1 on the callout surface.\n- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`) because the title or the body states the meaning.\n- 4.1.3 Status messages: a callout that is part of the page when it loads has `role="note"`. Do not use `role="alert"` or `aria-live` for a callout that is on the page at load. A callout that appears after a user action uses [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs) or [`error-callout`](?path=/docs/components-callouts-error-callout--docs), or follows the [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs) rules.\n- ARIA pattern: `role="note"` on the block. Give the block `aria-labelledby` that points at the title when it has one.\n\n## Related items\n\n- [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs), [`error-callout`](?path=/docs/components-callouts-error-callout--docs): callouts for risks and blocking problems.\n- [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.\n- [`key-insight-box`](?path=/docs/components-callouts-key-insight-box--docs): a key finding in a report.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): the list of errors at the top of a form.\n- [`icon`](?path=/docs/components-media-icon--docs): sizes the callout icon.',components:{"cf-callout":{attributes:{heading:`heading`,variant:`variant`},defaults:{heading:``,variant:`info`}}},events:[]}}},o={name:`Info with a title`,args:{heading:`The renewal year has changed`,variant:`info`,innerHTML:`Reports are due April 15, 2027. Drafts saved before October 1 move to the new
year without any action from you.`},parameters:{confection:{tag:`cf-callout`}}},s={name:`Success with actions`,args:{heading:`Migration complete`,variant:`success`,innerHTML:`All 14 production workloads now run in the new
organization.<a slot="actions" href="#report">Open the
report</a><a slot="actions" href="#guide">Read the guide</a>`},parameters:{confection:{tag:`cf-callout`}}},c={name:`Neutral without a title`,args:{heading:``,variant:`neutral`,innerHTML:`Project viewers can see the cost report but cannot change budgets. Ask a project
owner for edit access.`},parameters:{confection:{tag:`cf-callout`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Info with a title",
  "args": {
    "heading": "The renewal year has changed",
    "variant": "info",
    "innerHTML": "Reports are due April 15, 2027. Drafts saved before October 1 move to the new\\nyear without any action from you."
  },
  "parameters": {
    "confection": {
      "tag": "cf-callout"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Success with actions",
  "args": {
    "heading": "Migration complete",
    "variant": "success",
    "innerHTML": "All 14 production workloads now run in the new\\norganization.<a slot=\\"actions\\" href=\\"#report\\">Open the\\nreport</a><a slot=\\"actions\\" href=\\"#guide\\">Read the guide</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-callout"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Neutral without a title",
  "args": {
    "heading": "",
    "variant": "neutral",
    "innerHTML": "Project viewers can see the cost report but cannot change budgets. Ask a project\\nowner for edit access."
  },
  "parameters": {
    "confection": {
      "tag": "cf-callout"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Callouts/Error callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},errors:{control:`object`,name:`errors`,description:"The problems to show, as a list. Each entry is `{ href, text }`.",table:{category:`Settings`,type:{summary:`ErrorCalloutEntry[]`,detail:`export interface ErrorCalloutEntry {
  href: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},live:{control:`boolean`,name:`live`,description:`Makes a screen reader announce the callout. Set it when the callout appears after a user action.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-error-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-error-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"An error callout reports a problem that blocks progress. The title is an attribute. The message is the content between the tags. The `errors` property lists the fields to correct, each as a link. Set `live` when the callout appears after a user action, so a screen reader announces it.\n\n`<cf-error-callout>`"}},confection:{guidance:`## When to use

- Report that a form was not submitted because fields need correction, and link to each field.
- Report that a step failed, such as a payment that was declined or a file that did not upload.
- Report that the reader cannot continue until something changes, such as an expired session.

## When not to use

- The problem may happen later: use [\`warning-callout\`](?path=/docs/components-callouts-warning-callout--docs).
- The message is a note: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- A single field has an error: use the error message of [\`form-field\`](?path=/docs/components-inputs-form-field--docs).
- The message applies to the whole site, such as an outage: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. The title is required. For a form it reads "There is a problem". For other failures it names the failure: "Payment was declined".
2. Each list item names the field and the fix, matching the message at the field: "Enter your 9-digit order number".
3. List the errors in the same order as the fields on the page.
4. The body states what to do next. Do not blame the reader and do not use "invalid" alone.

## Accessibility

- 1.4.1 Use of color: the error icon shape and the title text give the meaning. The red color adds to them.
- 1.4.3 Contrast (minimum): the title, body, and links meet 4.5:1 on [\`color.status.error.background\`](?path=/story/tokens-colors--all) in both modes.
- 3.3.1 Error identification: the list names each field with an error and describes the error in text.
- 3.3.3 Error suggestion: each item states how to fix the error.
- 2.4.3 Focus order: the error callout comes before the form in the source order, and focus moves to it after submit.
- 4.1.3 Status messages: use \`role="alert"\` only when the error callout appears after a user action, such as a failed submit. An error callout on the page at load has \`role="note"\`.
- ARIA pattern: \`role="alert"\` after a user action, otherwise \`role="note"\`. Use \`aria-labelledby\` that points at the title. The \`live\` attribute sets the alert role.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): the base structure.
- [\`warning-callout\`](?path=/docs/components-callouts-warning-callout--docs): a callout for a risk.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): the page-level summary of form errors, which this callout can implement.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the field and its message.
- [\`icon\`](?path=/docs/components-media-icon--docs): sizes the error icon.`,components:{"cf-error-callout":{attributes:{heading:`heading`,live:`live`},defaults:{errors:[],heading:``,live:!1}}},events:[]}}},p={name:`Single problem with a link`,args:{errors:[],heading:`Payment was declined`,live:!0,innerHTML:`Your bank did not approve the payment of $184.00. Check the card number and the
expiration date, or use a different card.<a slot="actions" href="#card">Try a
different card</a>`},parameters:{confection:{tag:`cf-error-callout`}}},m={name:`Form errors list`,args:{errors:[{href:`#id-number`,text:`Enter your 9-digit ID number`},{href:`#record-date`,text:`Enter the date in the form MM/DD/YYYY`},{href:`#amount`,text:`Enter an amount of $0.00 or more`}],heading:`There is a problem`,live:!0,innerHTML:`The form was not submitted. Fix these 3 errors and submit it again.`},parameters:{confection:{tag:`cf-error-callout`}}},h={name:`Shown on page load`,args:{errors:[],heading:`Your session expired`,live:!1,innerHTML:`You were signed out after 20 minutes of no activity. Sign in again to continue
your application.<a slot="actions" href="#sign-in">Sign in</a>`},parameters:{confection:{tag:`cf-error-callout`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Single problem with a link",
  "args": {
    "errors": [],
    "heading": "Payment was declined",
    "live": true,
    "innerHTML": "Your bank did not approve the payment of $184.00. Check the card number and the\\nexpiration date, or use a different card.<a slot=\\"actions\\" href=\\"#card\\">Try a\\ndifferent card</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-callout"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Form errors list",
  "args": {
    "errors": [
      {
        "href": "#id-number",
        "text": "Enter your 9-digit ID number"
      },
      {
        "href": "#record-date",
        "text": "Enter the date in the form MM/DD/YYYY"
      },
      {
        "href": "#amount",
        "text": "Enter an amount of $0.00 or more"
      }
    ],
    "heading": "There is a problem",
    "live": true,
    "innerHTML": "The form was not submitted. Fix these 3 errors and submit it again."
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-callout"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Shown on page load",
  "args": {
    "errors": [],
    "heading": "Your session expired",
    "live": false,
    "innerHTML": "You were signed out after 20 minutes of no activity. Sign in again to continue\\nyour application.<a slot=\\"actions\\" href=\\"#sign-in\\">Sign in</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-callout"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Callouts/Key insight box`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},figure:{control:`text`,name:`figure`,description:`The large figure.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The finding, drawn as a heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},label:{control:`text`,name:`label`,description:`The short label above the finding.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},source:{control:`text`,name:`source`,description:`The source of the finding.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},strong:{control:`boolean`,name:`strong`,description:`Gives the box the stronger look.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-key-insight-box slot ":{name:`default`,description:`The supporting text: 1 to 2 sentences.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A key insight box states the main finding of a report or section as a large figure or a single sentence. The label, figure, finding, and source are attributes. The supporting text is the content between the tags.

\`<cf-key-insight-box>\``}},confection:{guidance:`## When to use

- Lead a report page or a section with its one conclusion.
- State a finding that a leader reads in 5 seconds, such as a percentage change with its meaning.

## When not to use

- The message is a risk or a status: use a status callout.
- The content is a figure only, with no conclusion: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs) or [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).
- The excerpt repeats page text: use [\`pull-quote\`](?path=/docs/components-content-pull-quote--docs).
- More than one finding must be shown: use [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs).

## Content rules

1. The title is one sentence that states a result and its direction: "Batch processing finishes 40 percent faster."
2. The figure is the number in the title, with its unit. Do not add a second figure.
3. The body gives the period and the comparison in 2 sentences or fewer.
4. The source names the system and the month: "Source: Cloud Monitoring, October 2026".
5. Use no more than 1 key insight box on a page, and 1 strong box in a report.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading at the level that fits the page outline, and the box is an \`aside\` labelled by it. The \`heading-level\` attribute sets the level, from 1 to 6. The default is 3.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on the box surface in both modes. In the strong variant, text uses [\`color.text.on-brand\`](?path=/story/tokens-colors--all).
- 1.4.1 Use of color: the finding is written in words, and the surface only emphasizes it.
- 1.4.4 Resize text: the layout reflows at 200 percent text size.
- ARIA pattern: landmark \`complementary\` through \`aside\`, with \`aria-labelledby\`.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): a message to the reader.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a figure with a label.
- [\`pull-quote\`](?path=/docs/components-content-pull-quote--docs): an excerpt set large.
- [\`heading\`](?path=/docs/components-content-heading--docs): the type source for the title.`,components:{"cf-key-insight-box":{attributes:{figure:`figure`,heading:`heading`,headingLevel:`heading-level`,label:`label`,source:`source`,strong:`strong`},defaults:{figure:``,heading:``,headingLevel:3,label:``,source:``,strong:!1}}},events:[]}}},b={name:`Figure with source`,args:{figure:`40%`,heading:`Batch processing finishes 40 percent faster on the new pipeline than on the old cluster.`,headingLevel:3,label:`Key finding`,source:`Source: Monitoring report, October 2026`,strong:!1,innerHTML:`The storefront-prod batch ran in under 4 hours in October, down from more than 6
hours in September.`},parameters:{confection:{tag:`cf-key-insight-box`}}},x={name:`Strong on the brand surface`,args:{figure:`19 of 19`,heading:`Every onboarded team met the logging baseline in October.`,headingLevel:3,label:`Key finding`,source:`Source: Security review, October 31, 2026`,strong:!0,innerHTML:`The March audit found 6 teams below the baseline. The remaining gaps closed in
September.`},parameters:{confection:{tag:`cf-key-insight-box`}}},S={name:`Sentence only`,args:{figure:``,heading:`All 19 onboarded teams now use the same logging and access baseline.`,headingLevel:3,label:``,source:``,strong:!1,innerHTML:``},parameters:{confection:{tag:`cf-key-insight-box`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Figure with source",
  "args": {
    "figure": "40%",
    "heading": "Batch processing finishes 40 percent faster on the new pipeline than on the old cluster.",
    "headingLevel": 3,
    "label": "Key finding",
    "source": "Source: Monitoring report, October 2026",
    "strong": false,
    "innerHTML": "The storefront-prod batch ran in under 4 hours in October, down from more than 6\\nhours in September."
  },
  "parameters": {
    "confection": {
      "tag": "cf-key-insight-box"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Strong on the brand surface",
  "args": {
    "figure": "19 of 19",
    "heading": "Every onboarded team met the logging baseline in October.",
    "headingLevel": 3,
    "label": "Key finding",
    "source": "Source: Security review, October 31, 2026",
    "strong": true,
    "innerHTML": "The March audit found 6 teams below the baseline. The remaining gaps closed in\\nSeptember."
  },
  "parameters": {
    "confection": {
      "tag": "cf-key-insight-box"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Sentence only",
  "args": {
    "figure": "",
    "heading": "All 19 onboarded teams now use the same logging and access baseline.",
    "headingLevel": 3,
    "label": "",
    "source": "",
    "strong": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-key-insight-box"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Callouts/Restricted access notice`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},contact:{control:`text`,name:`contact`,description:`Who answers questions about access.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The short name of the restriction.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},request:{control:`boolean`,name:`request`,description:`Adds the line that says how to ask for access.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sourceHref:{control:`text`,name:`sourceHref`,description:`The address of the policy or training link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sourceText:{control:`text`,name:`sourceText`,description:`The text of the link to the policy or training. Without it no source line is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statement:{control:`text`,name:`statement`,description:`Who may use the content and what they must not do.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`page`,`section`,`export`,`document`,`marker`],name:`variant`,description:`The form of the notice: page, section, export, document, or marker.`,table:{category:`Settings`,type:{summary:`'page' | 'section' | 'export' | 'document' | 'marker'`},defaultValue:{summary:`"page"`}}},"cf-restricted-access-notice slot ":{name:`default`,description:`Extra content below the notice, such as the acknowledgment form of an export.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A restricted access notice tells users that content has legal limits on who may see or use it, and what the user must do. The `variant` attribute sets the form: `page`, `section`, `export`, `document`, or `marker`. The short texts are attributes. The content between the tags is an extra region below the notice, such as the acknowledgment form of an export.\n\n`<cf-restricted-access-notice>`"}},confection:{guidance:`## When to use

- A page, report, or export holds Payment Card Industry (PCI) data, Personally Identifiable Information (PII), or Protected Health Information (HIPAA).
- Law, a contract, or an account policy, limits who may view, copy, or share the content.
- A user who may see the content needs a reminder of the handling rules at the point of use.
- A page lists resources that the user can see exist but may not open, and the user needs to know why and how to ask for access.

## When not to use

- The page explains who can get access: use [\`access-explainer-page\`](?path=/docs/components-page-access-explainer-page--docs).
- The content is sensitive but has no legal limit: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The notice is a warning about an outage or a deadline: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

What to say:

1. Name the restriction by its common label and spell it out the first time: "Payment Card Industry (PCI) data".
2. State who may use the content: "Only people with a PCI security awareness training record may use this data."
3. State what the user must do or not do: "Do not copy this data to personal devices. Do not email it."
4. Link to the policy: "Read the PCI security policy". When the user can ask for access, link to the page that explains how: "To ask for access, read who can get access."
5. Use the same wording on every page of the same restriction. The account security officer approves the wording.

Where to put it:

6. At the top of the page, before the content, or above the restricted section.
7. In the header and footer of every document that holds the content.
8. In the dialog that starts an export.

What never to say:

9. Never include a sample of the restricted data in the notice, such as a record count by person, a name, or an identifier.
10. Never say that a specific person, case, or record exists or does not exist. A notice may name a resource that the user can already see in a list, such as a dataset.
11. Never describe penalties as a threat. State the rule and link to the policy.
12. Never say the content is "safe", "secure", or "compliant". The notice states handling rules, not assurances.
13. Never use fear language, humor, or exclamation marks.

## Accessibility

- 1.4.1 Use of color: the lock icon and the label identify the notice. Color is not the only cue.
- 1.3.1 Info and relationships: the notice is a [\`section\`](?path=/docs/components-content-section--docs) labelled by its label, and appears before the content in reading order.
- 3.3.2 Labels or instructions: the acknowledgment checkbox has a visible label.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 in both modes.
- ARIA pattern: None.

## Related items

- [\`access-explainer-page\`](?path=/docs/components-page-access-explainer-page--docs): explains who can get access and how.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): the element that carries the notice on a page.
- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): carries the label in a document.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the export acknowledgment.`,components:{"cf-restricted-access-notice":{attributes:{contact:`contact`,label:`label`,request:`request`,sourceHref:`source-href`,sourceText:`source-text`,statement:`statement`,variant:`variant`},defaults:{contact:``,label:``,request:!1,sourceHref:``,sourceText:``,statement:``,variant:`page`}}},events:[]}}},D={name:`Page notice with access request`,args:{contact:`Records team security officer`,label:`Records`,request:!0,sourceHref:`#policy`,sourceText:`Read the records policy`,statement:`Only people with a current training record may use this data. Do not copy it to a personal device or send it by email.`,variant:`page`,innerHTML:``},parameters:{confection:{tag:`cf-restricted-access-notice`}}},O={name:`Section notice without a request line`,args:{contact:``,label:`Safeguarded`,request:!1,sourceHref:`#safeguards`,sourceText:`Read the safeguards policy`,statement:`Only staff with a current safeguards training record may use this section. Do not copy it outside approved systems.`,variant:`section`,innerHTML:``},parameters:{confection:{tag:`cf-restricted-access-notice`}}},k={name:`Export notice with extra content`,args:{contact:`Records team security officer`,label:`Records`,request:!1,sourceHref:`#policy`,sourceText:`Read the records policy`,statement:`Only people who need this data for their work may use it. Do not send the file by email.`,variant:`export`,innerHTML:`<p>
  Confirm you will handle this file as restricted data before you download it.
</p>`},parameters:{confection:{tag:`cf-restricted-access-notice`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Page notice with access request",
  "args": {
    "contact": "Records team security officer",
    "label": "Records",
    "request": true,
    "sourceHref": "#policy",
    "sourceText": "Read the records policy",
    "statement": "Only people with a current training record may use this data. Do not copy it to a personal device or send it by email.",
    "variant": "page",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-restricted-access-notice"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Section notice without a request line",
  "args": {
    "contact": "",
    "label": "Safeguarded",
    "request": false,
    "sourceHref": "#safeguards",
    "sourceText": "Read the safeguards policy",
    "statement": "Only staff with a current safeguards training record may use this section. Do not copy it outside approved systems.",
    "variant": "section",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-restricted-access-notice"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Export notice with extra content",
  "args": {
    "contact": "Records team security officer",
    "label": "Records",
    "request": false,
    "sourceHref": "#policy",
    "sourceText": "Read the records policy",
    "statement": "Only people who need this data for their work may use it. Do not send the file by email.",
    "variant": "export",
    "innerHTML": "<p>\\n  Confirm you will handle this file as restricted data before you download it.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-restricted-access-notice"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,title:`Components/Callouts/Source reference line`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},href:{control:`text`,name:`href`,description:`The address the reference links to. Without it the reference is plain text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},icon:{control:`boolean`,name:`icon`,description:`Shows the document icon before the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The word that says what the reference is, such as "Source".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},reference:{control:`text`,name:`reference`,description:`The source or the rule that is named.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},ruled:{control:`boolean`,name:`ruled`,description:`Draws a rule above the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}}},parameters:{docs:{description:{component:"A source reference line names, on one line, the source or the rule behind the statement above it. The label and the reference are attributes. The reference is a link when `href` is set.\n\n`<cf-source-reference-line>`"}},confection:{guidance:`## When to use

- Name the data source and month under a chart, a table, or a figure.
- Name the policy or requirement that a statement follows, such as a TS-CISO-002 requirement.

## When not to use

- The note explains a term or a method: use [\`footnote\`](?path=/docs/components-content-footnote--docs).
- The reference is the caption of a figure: use [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs).
- The source needs more than one line: use [\`footnote\`](?path=/docs/components-content-footnote--docs).

## Content rules

1. The label is one word and a colon: "Source:", "Rule:", "Policy:".
2. The reference names the document and the part: "TS-CISO-002, requirement 4.2, Logging and monitoring".
3. For data, name the system and the month: "Cloud Monitoring, October 2026".
4. Link the reference when the document is available to the reader.
5. Do not end the line with a period when it is a reference only.

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on the page surface in both modes.
- 1.4.1 Use of color: links in the line keep their underline.
- 2.4.4 Link purpose: the link text names the source.
- ARIA pattern: none.

## Related items

- [\`footnote\`](?path=/docs/components-content-footnote--docs): a numbered note.
- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): a figure with a caption.
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the text style of the line.
- [\`link\`](?path=/docs/components-actions-link--docs): the link inside the line.`,components:{"cf-source-reference-line":{attributes:{href:`href`,icon:`icon`,label:`label`,reference:`reference`,ruled:`ruled`},defaults:{href:``,icon:!1,label:``,reference:``,ruled:!1}}},events:[]}}},P={name:`Linked reference with icon`,args:{href:`#policy`,icon:!0,label:`Source:`,reference:`POL-001, requirement 4.2, Logging and monitoring`,ruled:!1,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},F={name:`Ruled above`,args:{href:`#policy`,icon:!0,label:`Rule:`,reference:`POL-001, requirement 4.2, Logging and monitoring`,ruled:!0,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},I={name:`Plain text`,args:{href:``,icon:!1,label:`Source:`,reference:`Monitoring report, October 2026`,ruled:!1,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Linked reference with icon",
  "args": {
    "href": "#policy",
    "icon": true,
    "label": "Source:",
    "reference": "POL-001, requirement 4.2, Logging and monitoring",
    "ruled": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-source-reference-line"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Ruled above",
  "args": {
    "href": "#policy",
    "icon": true,
    "label": "Rule:",
    "reference": "POL-001, requirement 4.2, Logging and monitoring",
    "ruled": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-source-reference-line"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Plain text",
  "args": {
    "href": "",
    "icon": false,
    "label": "Source:",
    "reference": "Monitoring report, October 2026",
    "ruled": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-source-reference-line"
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,title:`Components/Callouts/Success callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-success-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-success-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A success callout confirms that an action has completed. The title is an attribute. The message is the content between the tags.

\`<cf-success-callout>\``}},confection:{guidance:'## When to use\n\n- Confirm that a request, order, or change was received, such as a project request.\n- Tell the reader that a long task finished and give the next step.\n\n## When not to use\n\n- The message is a short pop-up that disappears: use [`toast`](?path=/docs/components-feedback-toast--docs).\n- The message is a note with no completed action: use [`callout`](?path=/docs/components-callouts-callout--docs).\n- The page is a full confirmation page: use [`confirmation-page`](?path=/docs/components-page-confirmation-page--docs).\n- The message applies to the whole site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n\n## Content rules\n\n1. The title states the completed action in the past tense: "Order placed", "Request received".\n2. The body states the date or time and the next step: "A confirmation was sent to your email address."\n3. Write dates in full: "October 30, 2026".\n4. Use one success callout in a view.\n5. Remove it when the reader starts a new task.\n\n## Accessibility\n\n- 1.4.1 Use of color: the success icon shape and the title give the meaning. The green color adds to them.\n- 1.4.3 Contrast (minimum): title and body meet 4.5:1 on [`color.status.success.background`](?path=/story/tokens-colors--all) in both modes.\n- 1.4.11 Non-text contrast: the icon meets 3:1.\n- 4.1.3 Status messages: the callout has `role="status"` when it appears after an action. Use `role="note"` when it is on the page at load.\n- ARIA pattern: `role="status"` or `role="note"`, with `aria-labelledby` pointing at the title.\n\n## Related items\n\n- [`callout`](?path=/docs/components-callouts-callout--docs): the base structure. Its `cf-callout--success` variant sets the same tone; this item is the sibling form of [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs) and [`error-callout`](?path=/docs/components-callouts-error-callout--docs).\n- [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs), [`error-callout`](?path=/docs/components-callouts-error-callout--docs): the other status callouts.\n- [`toast`](?path=/docs/components-feedback-toast--docs): a temporary confirmation.\n- [`icon`](?path=/docs/components-media-icon--docs): sizes the success icon.',components:{"cf-success-callout":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[]}}},V={name:`Confirmation`,args:{heading:`Request received`,innerHTML:`The records team received your request on October 30, 2026. A confirmation was
sent to your email address.`},parameters:{confection:{tag:`cf-success-callout`}}},H={name:`With an action`,args:{heading:`Project created`,innerHTML:`Project storefront-prod is ready. The read-only group has
access.<a slot="actions" href="#project">Open project</a>`},parameters:{confection:{tag:`cf-success-callout`}}},U={name:`Without a title`,args:{heading:``,innerHTML:`Your changes were saved.`},parameters:{confection:{tag:`cf-success-callout`}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Confirmation",
  "args": {
    "heading": "Request received",
    "innerHTML": "The records team received your request on October 30, 2026. A confirmation was\\nsent to your email address."
  },
  "parameters": {
    "confection": {
      "tag": "cf-success-callout"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "With an action",
  "args": {
    "heading": "Project created",
    "innerHTML": "Project storefront-prod is ready. The read-only group has\\naccess.<a slot=\\"actions\\" href=\\"#project\\">Open project</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-success-callout"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Without a title",
  "args": {
    "heading": "",
    "innerHTML": "Your changes were saved."
  },
  "parameters": {
    "confection": {
      "tag": "cf-success-callout"
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,title:`Components/Callouts/Warning callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-warning-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-warning-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A warning callout tells the reader about a risk or a required action. The title is an attribute. The message is the content between the tags.

\`<cf-warning-callout>\``}},confection:{guidance:`## When to use

- Tell the reader about a deadline, such as an order that must be placed by a date.
- Tell the reader that an action is hard to undo, such as deleting a project.
- Tell the reader about a condition that will cause a problem later, such as a certificate that expires in 14 days.

## When not to use

- The problem has already happened and blocks progress: use [\`error-callout\`](?path=/docs/components-callouts-error-callout--docs).
- The message is a note with no risk: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The message applies to the whole site: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- The message asks the reader to confirm before an action: use a dialog.

## Content rules

1. The title is required. It names the risk or the action: "Submit by November 30, 2026".
2. The body states the consequence and the date, then the step: "Orders placed after this date are charged a late fee. Place your order in the portal."
3. Write dates in full: "November 30, 2026".
4. Use no more than 1 warning callout in a view. When there are 2 or more risks, list them in one callout.
5. The action link names the step: "Place order".

## Accessibility

- 1.4.1 Use of color: the warning icon shape and the required title give the meaning. The yellow color adds to them.
- 1.4.3 Contrast (minimum): the title and body meet 4.5:1 on [\`color.status.warning.background\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.11 Non-text contrast: the icon meets 3:1 on the callout surface.
- 4.1.3 Status messages: a warning callout on the page at load has \`role="note"\`. A warning callout that appears after a user action has \`role="status"\`. Use \`role="alert"\` only for a warning the reader must hear at once.
- ARIA pattern: \`role="note"\` or \`role="status"\`, with \`aria-labelledby\` pointing at the title.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): the base structure and the info, success, neutral, and brand variants.
- [\`error-callout\`](?path=/docs/components-callouts-error-callout--docs): a callout for a problem that blocks progress.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.
- [\`icon\`](?path=/docs/components-media-icon--docs): sizes the warning icon.`,components:{"cf-warning-callout":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[]}}},J={name:`Deadline`,args:{heading:`Submit by November 30, 2026`,innerHTML:`Requests received after this date are charged a late fee. Submit yours in the
portal before 11:59 p.m. UTC.`},parameters:{confection:{tag:`cf-warning-callout`}}},Y={name:`Expiring certificate with action`,args:{heading:`Certificate expires in 14 days`,innerHTML:`The certificate for the storefront expires on November 13, 2026. Renew it before
then to avoid an outage.<a slot="actions" href="#renew">Renew certificate</a>`},parameters:{confection:{tag:`cf-warning-callout`}}},X={name:`Without a title`,args:{heading:``,innerHTML:`Deleting a project cannot be undone after 30 days.`},parameters:{confection:{tag:`cf-warning-callout`}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Deadline",
  "args": {
    "heading": "Submit by November 30, 2026",
    "innerHTML": "Requests received after this date are charged a late fee. Submit yours in the\\nportal before 11:59 p.m. UTC."
  },
  "parameters": {
    "confection": {
      "tag": "cf-warning-callout"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Expiring certificate with action",
  "args": {
    "heading": "Certificate expires in 14 days",
    "innerHTML": "The certificate for the storefront expires on November 13, 2026. Renew it before\\nthen to avoid an outage.<a slot=\\"actions\\" href=\\"#renew\\">Renew certificate</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-warning-callout"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Without a title",
  "args": {
    "heading": "",
    "innerHTML": "Deleting a project cannot be undone after 30 days."
  },
  "parameters": {
    "confection": {
      "tag": "cf-warning-callout"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as callout_stories_exports,d as error_callout_stories_exports,u as init_callout_stories,_ as init_error_callout_stories,w as init_key_insight_box_stories,j as init_restricted_access_notice_stories,R as init_source_reference_line_stories,G as init_success_callout_stories,Q as init_warning_callout_stories,v as key_insight_box_stories_exports,T as restricted_access_notice_stories_exports,M as source_reference_line_stories_exports,z as success_callout_stories_exports,K as warning_callout_stories_exports};