import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>a,Sample2:()=>o,Sample3:()=>s,__namedExportsOrder:()=>c,default:()=>i}),i,a,o,s,c;function l(){return(l=e((()=>{n(),i={render:r,title:`Components/Callouts/Callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`info`,`success`,`neutral`,`brand`],name:`variant`,description:`The kind of message: info, success, neutral, or brand.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'neutral' | 'brand'`},defaultValue:{summary:`"info"`}}},"cf-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-callout slot actions":{name:`actions`,description:`1 or 2 links for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A callout sets one message apart from the text around it. The title is an attribute. The message is the content between the tags.

\`<cf-callout>\``}},confection:{guidance:'## When to use\n\n- Give the reader a note that belongs with the nearby text, such as a prerequisite or a clarification.\n- Confirm that a step finished, or state a plain fact the reader should not miss.\n- Highlight a point of orientation, such as a change in the billing year.\n\n## When not to use\n\n- The message warns of a risk or a required action: use [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs).\n- The message reports a problem that blocks progress: use [`error-callout`](?path=/docs/components-callouts-error-callout--docs).\n- The message applies to the whole page or site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The message is a key finding of a report: use [`key-insight-box`](?path=/docs/components-callouts-key-insight-box--docs).\n- The message is a long explanation: write it as body text under a heading.\n\n## Content rules\n\n1. The title states the message in sentence case with no final period: "Your billing year has changed".\n2. The body gives the most important fact first and runs no longer than 60 words.\n3. Do not stack more than 2 callouts in a row. Move extra messages into the page text.\n4. Actions use verbs: "Review the new deadline".\n5. Do not use a callout for decoration. Each callout carries a message the reader needs.\n\n## Accessibility\n\n- 1.4.1 Use of color: the icon and the title text give the meaning. The color adds to them.\n- 1.4.3 Contrast (minimum): the title, the body, and links meet 4.5:1 on the callout surface in both modes.\n- 1.4.11 Non-text contrast: the icon meets 3:1 on the callout surface.\n- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`) because the title or the body states the meaning.\n- 4.1.3 Status messages: a callout that is part of the page when it loads has `role="note"`. Do not use `role="alert"` or `aria-live` for a callout that is on the page at load. A callout that appears after a user action uses [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs) or [`error-callout`](?path=/docs/components-callouts-error-callout--docs), or follows the [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs) rules.\n- ARIA pattern: `role="note"` on the block. Give the block `aria-labelledby` that points at the title when it has one.\n\n## Related items\n\n- [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs), [`error-callout`](?path=/docs/components-callouts-error-callout--docs): callouts for risks and blocking problems.\n- [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.\n- [`key-insight-box`](?path=/docs/components-callouts-key-insight-box--docs): a key finding in a report.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): the list of errors at the top of a form.\n- [`icon`](?path=/docs/components-media-icon--docs): sizes the callout icon.',components:{"cf-callout":{attributes:{heading:`heading`,variant:`variant`},defaults:{heading:``,variant:`info`}}},events:[]}}},a={name:`Info with a title`,args:{heading:`The renewal year has changed`,variant:`info`,innerHTML:`Reports are due April 15, 2027. Drafts saved before October 1 move to the new
year without any action from you.`},parameters:{confection:{tag:`cf-callout`}}},o={name:`Success with actions`,args:{heading:`Migration complete`,variant:`success`,innerHTML:`All 14 production workloads now run in the new
organization.<a slot="actions" href="#report">Open the
report</a><a slot="actions" href="#guide">Read the guide</a>`},parameters:{confection:{tag:`cf-callout`}}},s={name:`Neutral without a title`,args:{heading:``,variant:`neutral`,innerHTML:`Project viewers can see the cost report but cannot change budgets. Ask a project
owner for edit access.`},parameters:{confection:{tag:`cf-callout`}}},c=[`Sample1`,`Sample2`,`Sample3`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}}})))()}var te=t({Sample1:()=>d,Sample2:()=>f,Sample3:()=>p,__namedExportsOrder:()=>m,default:()=>u}),u,d,f,p,m;function h(){return(h=e((()=>{n(),u={render:r,title:`Components/Callouts/Error callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},errors:{control:`object`,name:`errors`,description:"The problems to show, as a list. Each entry is `{ href, text }`.",table:{category:`Settings`,type:{summary:`ErrorCalloutEntry[]`,detail:`export interface ErrorCalloutEntry {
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
- [\`icon\`](?path=/docs/components-media-icon--docs): sizes the error icon.`,components:{"cf-error-callout":{attributes:{heading:`heading`,live:`live`},defaults:{errors:[],heading:``,live:!1}}},events:[]}}},d={name:`Single problem with a link`,args:{errors:[],heading:`Payment was declined`,live:!0,innerHTML:`Your bank did not approve the payment of $184.00. Check the card number and the
expiration date, or use a different card.<a slot="actions" href="#card">Try a
different card</a>`},parameters:{confection:{tag:`cf-error-callout`}}},f={name:`Form errors list`,args:{errors:[{href:`#id-number`,text:`Enter your 9-digit ID number`},{href:`#record-date`,text:`Enter the date in the form MM/DD/YYYY`},{href:`#amount`,text:`Enter an amount of $0.00 or more`}],heading:`There is a problem`,live:!0,innerHTML:`The form was not submitted. Fix these 3 errors and submit it again.`},parameters:{confection:{tag:`cf-error-callout`}}},p={name:`Shown on page load`,args:{errors:[],heading:`Your session expired`,live:!1,innerHTML:`You were signed out after 20 minutes of no activity. Sign in again to continue
your application.<a slot="actions" href="#sign-in">Sign in</a>`},parameters:{confection:{tag:`cf-error-callout`}}},m=[`Sample1`,`Sample2`,`Sample3`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}})))()}var g=t({Sample1:()=>v,Sample2:()=>y,Sample3:()=>b,__namedExportsOrder:()=>x,default:()=>_}),_,v,y,b,x;function S(){return(S=e((()=>{n(),_={render:r,title:`Components/Callouts/Key insight box`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},figure:{control:`text`,name:`figure`,description:`The large figure.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The finding, drawn as a heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},label:{control:`text`,name:`label`,description:`The short label above the finding.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},source:{control:`text`,name:`source`,description:`The source of the finding.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},strong:{control:`boolean`,name:`strong`,description:`Gives the box the stronger look.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-key-insight-box slot ":{name:`default`,description:`The supporting text: 1 to 2 sentences.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A key insight box states the main finding of a report or section as a large figure or a single sentence. The label, figure, finding, and source are attributes. The supporting text is the content between the tags.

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
- [\`heading\`](?path=/docs/components-content-heading--docs): the type source for the title.`,components:{"cf-key-insight-box":{attributes:{figure:`figure`,heading:`heading`,headingLevel:`heading-level`,label:`label`,source:`source`,strong:`strong`},defaults:{figure:``,heading:``,headingLevel:3,label:``,source:``,strong:!1}}},events:[]}}},v={name:`Figure with source`,args:{figure:`40%`,heading:`Batch processing finishes 40 percent faster on the new pipeline than on the old cluster.`,headingLevel:3,label:`Key finding`,source:`Source: Monitoring report, October 2026`,strong:!1,innerHTML:`The storefront-prod batch ran in under 4 hours in October, down from more than 6
hours in September.`},parameters:{confection:{tag:`cf-key-insight-box`}}},y={name:`Strong on the brand surface`,args:{figure:`19 of 19`,heading:`Every onboarded team met the logging baseline in October.`,headingLevel:3,label:`Key finding`,source:`Source: Security review, October 31, 2026`,strong:!0,innerHTML:`The March audit found 6 teams below the baseline. The remaining gaps closed in
September.`},parameters:{confection:{tag:`cf-key-insight-box`}}},b={name:`Sentence only`,args:{figure:``,heading:`All 19 onboarded teams now use the same logging and access baseline.`,headingLevel:3,label:``,source:``,strong:!1,innerHTML:``},parameters:{confection:{tag:`cf-key-insight-box`}}},x=[`Sample1`,`Sample2`,`Sample3`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>w,Sample2:()=>T,Sample3:()=>E,__namedExportsOrder:()=>D,default:()=>C}),C,w,T,E,D;function O(){return(O=e((()=>{n(),C={render:r,title:`Components/Callouts/Recommendation block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A recommendation block states one action, who does it, by when, and why.

\`.cf-recommendation-block\``}},confection:{guidance:`## When to use

- The next step at the end of a [\`section\`](?path=/docs/components-content-section--docs) of a report, such as "Delete 14 unattached disks in the sandbox projects".
- The fix for a finding in a security findings report.
- A list of numbered recommendations at the end of a report.

## When not to use

- A choice between options that needs an approval: use [\`decision-request\`](?path=/docs/examples-decision-request--docs).
- A fact the reader needs to know: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- A step in a procedure the reader follows once: use an ordered list.
- A task that already has a ticket and needs tracking: link to the ticket in the block. Do not copy its status.

## Content rules

1. The action starts with a verb in the imperative: "Delete", "Rotate", "Approve", "Move". It does not start with "Consider" or "Evaluate".
2. The action names the exact object: the project, the bucket, the role, or the ticket.
3. The action is one sentence of at most 25 words.
4. The reason states a number: a count, a cost, an age, or a deadline.
5. The owner is a team or a role, such as "application team" or "Example Company support team". It is not a person's name.
6. The due date is one date. A phrase such as "as soon as possible" is never a due date.
7. The effect is a figure: "saves $4,100 per month", "closes 3 High findings".
8. The words "should", "might", and "could" do not appear in \`action\`.
9. A report with more than 5 recommendations has a summary table, and the recommendations are in the list variant.

## Accessibility

- 1.3.1 Info and relationships: facts are a description list or a table with labels. The block is not a layout table.
- 1.4.1 Use of color: priority is a word. The brand color only decorates.
- 1.4.3 Contrast (minimum): the action and the facts meet 4.5:1 on the brand tint surface.
- 2.4.4 Link purpose: a \`reference\` link reads "Finding SEC-2026-1042" or "Section 3, Cost by account".
- 4.1.3 Status messages: not applicable, because the block is static content. In email it has no live region.
- ARIA pattern: \`role="note"\` on the single variant in HTML. The block is labelled by its \`action\`.

## Related items

- [\`section\`](?path=/docs/components-content-section--docs): holds the block as its next step.
- [\`executive-summary\`](?path=/docs/examples-executive-summary--docs): holds the summary table of all recommendations.
- [\`decision-request\`](?path=/docs/examples-decision-request--docs): used when the action needs an approval.
- [\`findings-summary\`](?path=/docs/examples-findings-summary--docs): the findings the actions close.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): the brand variant is the surface of the single variant.`,components:{},events:[]}}},w={name:`One recommendation`,args:{innerHTML:`<div class="cf-container">
  <article class="cf-recommendation-block cf-recommendation-block--single">
    <p class="cf-recommendation-block__eyebrow">Recommendation 1, do first</p>
    <p class="cf-recommendation-block__action">
      Remove public access from the object storage bucket parks-portal-exports.
    </p>
    <p class="cf-recommendation-block__reason">
      The bucket holds 2,300 files and any internet user can read them. The
      finding is 21 days old, which is 14 days past the 7-day target for
      Critical findings.
    </p>
    <dl class="cf-recommendation-block__facts">
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Owner</dt>
        <dd class="cf-recommendation-block__value">
          Parks department application team
        </dd>
      </div>
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Due</dt>
        <dd class="cf-recommendation-block__value">November 6, 2026</dd>
      </div>
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Effect</dt>
        <dd class="cf-recommendation-block__value">
          Closes 1 of 3 Critical findings
        </dd>
      </div>
    </dl>
    <p class="cf-recommendation-block__reference">
      Finding SEC-2026-1042, Section 4
    </p>
  </article>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},T={name:`List of recommendations`,args:{innerHTML:`<div class="cf-container">
  <ol class="cf-recommendation-block__list">
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">
          Recommendation 2, do first
        </p>
        <p class="cf-recommendation-block__action">
          Restrict remote desktop access on the firewall rules of the project
          water-billing-prod to the office network ranges.
        </p>
        <p class="cf-recommendation-block__reason">
          Any internet address can open a remote desktop session to 3 virtual
          machines. The finding is 5 days old and the 7-day target ends on
          November 2, 2026.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Water utility application team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">November 2, 2026</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 1 of 3 Critical findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-1088, Section 4
        </p>
      </article>
    </li>
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">
          Recommendation 3, do next
        </p>
        <p class="cf-recommendation-block__action">
          Rotate the 6 service account keys older than 90 days in the project
          transit-trip-planner-prod.
        </p>
        <p class="cf-recommendation-block__reason">
          The oldest key is 214 days old. Keys older than 90 days cause 6 of the
          14 High findings.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Transit agency application team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">December 4, 2026</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 6 High findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-0931, Section 4
        </p>
      </article>
    </li>
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">Recommendation 4, plan</p>
        <p class="cf-recommendation-block__action">
          Enable data access audit logs in the 12 projects that do not export
          them to the organization log sink.
        </p>
        <p class="cf-recommendation-block__reason">
          Without these logs the security operations team cannot reconstruct who
          read data in 12 of 212 projects.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Records office platform team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">January 15, 2027</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 4 High findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-0987, Section 4
        </p>
      </article>
    </li>
  </ol>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},E={name:`Recommendations in a table`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-table__wrapper">
    <table class="cf-table cf-table--compact">
      <caption class="cf-table__caption">Recommendations, by priority</caption>
      <thead class="cf-table__head">
        <tr class="cf-table__row">
          <th scope="col" class="cf-table__header-cell cf-numeric-cell">
            Number
          </th>
          <th scope="col" class="cf-table__header-cell">Action</th>
          <th scope="col" class="cf-table__header-cell">Owner</th>
          <th scope="col" class="cf-table__header-cell">Due</th>
        </tr>
      </thead>
      <tbody class="cf-table__body">
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            1
          </th>
          <td class="cf-table__cell">
            Remove public access from the object storage bucket
            parks-portal-exports
          </td>
          <td class="cf-table__cell">Parks department application team</td>
          <td class="cf-table__cell">November 6, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            2
          </th>
          <td class="cf-table__cell">
            Restrict remote desktop access on the firewall rules of the project
            water-billing-prod to the office network ranges
          </td>
          <td class="cf-table__cell">Water utility application team</td>
          <td class="cf-table__cell">November 2, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            3
          </th>
          <td class="cf-table__cell">
            Rotate the 6 service account keys older than 90 days in the project
            transit-trip-planner-prod
          </td>
          <td class="cf-table__cell">Transit agency application team</td>
          <td class="cf-table__cell">December 4, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            4
          </th>
          <td class="cf-table__cell">
            Enable data access audit logs in the 12 projects that do not export
            them to the organization log sink
          </td>
          <td class="cf-table__cell">Records office platform team</td>
          <td class="cf-table__cell">January 15, 2027</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},D=[`Sample1`,`Sample2`,`Sample3`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "One recommendation",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <article class=\\"cf-recommendation-block cf-recommendation-block--single\\">\\n    <p class=\\"cf-recommendation-block__eyebrow\\">Recommendation 1, do first</p>\\n    <p class=\\"cf-recommendation-block__action\\">\\n      Remove public access from the object storage bucket parks-portal-exports.\\n    </p>\\n    <p class=\\"cf-recommendation-block__reason\\">\\n      The bucket holds 2,300 files and any internet user can read them. The\\n      finding is 21 days old, which is 14 days past the 7-day target for\\n      Critical findings.\\n    </p>\\n    <dl class=\\"cf-recommendation-block__facts\\">\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">\\n          Parks department application team\\n        </dd>\\n      </div>\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">November 6, 2026</dd>\\n      </div>\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">\\n          Closes 1 of 3 Critical findings\\n        </dd>\\n      </div>\\n    </dl>\\n    <p class=\\"cf-recommendation-block__reference\\">\\n      Finding SEC-2026-1042, Section 4\\n    </p>\\n  </article>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "List of recommendations",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <ol class=\\"cf-recommendation-block__list\\">\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">\\n          Recommendation 2, do first\\n        </p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Restrict remote desktop access on the firewall rules of the project\\n          water-billing-prod to the office network ranges.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          Any internet address can open a remote desktop session to 3 virtual\\n          machines. The finding is 5 days old and the 7-day target ends on\\n          November 2, 2026.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Water utility application team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">November 2, 2026</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 1 of 3 Critical findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-1088, Section 4\\n        </p>\\n      </article>\\n    </li>\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">\\n          Recommendation 3, do next\\n        </p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Rotate the 6 service account keys older than 90 days in the project\\n          transit-trip-planner-prod.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          The oldest key is 214 days old. Keys older than 90 days cause 6 of the\\n          14 High findings.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Transit agency application team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">December 4, 2026</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 6 High findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-0931, Section 4\\n        </p>\\n      </article>\\n    </li>\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">Recommendation 4, plan</p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Enable data access audit logs in the 12 projects that do not export\\n          them to the organization log sink.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          Without these logs the security operations team cannot reconstruct who\\n          read data in 12 of 212 projects.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Records office platform team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">January 15, 2027</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 4 High findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-0987, Section 4\\n        </p>\\n      </article>\\n    </li>\\n  </ol>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Recommendations in a table",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-table__wrapper\\">\\n    <table class=\\"cf-table cf-table--compact\\">\\n      <caption class=\\"cf-table__caption\\">Recommendations, by priority</caption>\\n      <thead class=\\"cf-table__head\\">\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n            Number\\n          </th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Action</th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Owner</th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Due</th>\\n        </tr>\\n      </thead>\\n      <tbody class=\\"cf-table__body\\">\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            1\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Remove public access from the object storage bucket\\n            parks-portal-exports\\n          </td>\\n          <td class=\\"cf-table__cell\\">Parks department application team</td>\\n          <td class=\\"cf-table__cell\\">November 6, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            2\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Restrict remote desktop access on the firewall rules of the project\\n            water-billing-prod to the office network ranges\\n          </td>\\n          <td class=\\"cf-table__cell\\">Water utility application team</td>\\n          <td class=\\"cf-table__cell\\">November 2, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            3\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Rotate the 6 service account keys older than 90 days in the project\\n            transit-trip-planner-prod\\n          </td>\\n          <td class=\\"cf-table__cell\\">Transit agency application team</td>\\n          <td class=\\"cf-table__cell\\">December 4, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            4\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Enable data access audit logs in the 12 projects that do not export\\n            them to the organization log sink\\n          </td>\\n          <td class=\\"cf-table__cell\\">Records office platform team</td>\\n          <td class=\\"cf-table__cell\\">January 15, 2027</td>\\n        </tr>\\n      </tbody>\\n    </table>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}}})))()}var k=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>P,default:()=>A}),A,j,M,N,P;function F(){return(F=e((()=>{n(),A={render:r,title:`Components/Callouts/Restricted access notice`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},contact:{control:`text`,name:`contact`,description:`Who answers questions about access.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The short name of the restriction.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},request:{control:`boolean`,name:`request`,description:`Adds the line that says how to ask for access.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sourceHref:{control:`text`,name:`sourceHref`,description:`The address of the policy or training link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sourceText:{control:`text`,name:`sourceText`,description:`The text of the link to the policy or training. Without it no source line is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statement:{control:`text`,name:`statement`,description:`Who may use the content and what they must not do.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`page`,`section`,`export`,`document`,`marker`],name:`variant`,description:`The form of the notice: page, section, export, document, or marker.`,table:{category:`Settings`,type:{summary:`'page' | 'section' | 'export' | 'document' | 'marker'`},defaultValue:{summary:`"page"`}}},"cf-restricted-access-notice slot ":{name:`default`,description:`Extra content below the notice, such as the acknowledgment form of an export.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A restricted access notice tells users that content has legal limits on who may see or use it, and what the user must do. The `variant` attribute sets the form: `page`, `section`, `export`, `document`, or `marker`. The short texts are attributes. The content between the tags is an extra region below the notice, such as the acknowledgment form of an export.\n\n`<cf-restricted-access-notice>`"}},confection:{guidance:`## When to use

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
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs): the export acknowledgment.`,components:{"cf-restricted-access-notice":{attributes:{contact:`contact`,label:`label`,request:`request`,sourceHref:`source-href`,sourceText:`source-text`,statement:`statement`,variant:`variant`},defaults:{contact:``,label:``,request:!1,sourceHref:``,sourceText:``,statement:``,variant:`page`}}},events:[]}}},j={name:`Page notice with access request`,args:{contact:`Records team security officer`,label:`Records`,request:!0,sourceHref:`#policy`,sourceText:`Read the records policy`,statement:`Only people with a current training record may use this data. Do not copy it to a personal device or send it by email.`,variant:`page`,innerHTML:``},parameters:{confection:{tag:`cf-restricted-access-notice`}}},M={name:`Section notice without a request line`,args:{contact:``,label:`Safeguarded`,request:!1,sourceHref:`#safeguards`,sourceText:`Read the safeguards policy`,statement:`Only staff with a current safeguards training record may use this section. Do not copy it outside approved systems.`,variant:`section`,innerHTML:``},parameters:{confection:{tag:`cf-restricted-access-notice`}}},N={name:`Export notice with extra content`,args:{contact:`Records team security officer`,label:`Records`,request:!1,sourceHref:`#policy`,sourceText:`Read the records policy`,statement:`Only people who need this data for their work may use it. Do not send the file by email.`,variant:`export`,innerHTML:`<p>
  Confirm you will handle this file as restricted data before you download it.
</p>`},parameters:{confection:{tag:`cf-restricted-access-notice`}}},P=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}var re=t({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>B,default:()=>I}),I,L,R,z,B;function V(){return(V=e((()=>{n(),I={render:r,title:`Components/Callouts/Source reference line`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},href:{control:`text`,name:`href`,description:`The address the reference links to. Without it the reference is plain text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},icon:{control:`boolean`,name:`icon`,description:`Shows the document icon before the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The word that says what the reference is, such as "Source".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},reference:{control:`text`,name:`reference`,description:`The source or the rule that is named.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},ruled:{control:`boolean`,name:`ruled`,description:`Draws a rule above the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}}},parameters:{docs:{description:{component:"A source reference line names, on one line, the source or the rule behind the statement above it. The label and the reference are attributes. The reference is a link when `href` is set.\n\n`<cf-source-reference-line>`"}},confection:{guidance:`## When to use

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
- [\`link\`](?path=/docs/components-actions-link--docs): the link inside the line.`,components:{"cf-source-reference-line":{attributes:{href:`href`,icon:`icon`,label:`label`,reference:`reference`,ruled:`ruled`},defaults:{href:``,icon:!1,label:``,reference:``,ruled:!1}}},events:[]}}},L={name:`Linked reference with icon`,args:{href:`#policy`,icon:!0,label:`Source:`,reference:`POL-001, requirement 4.2, Logging and monitoring`,ruled:!1,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},R={name:`Ruled above`,args:{href:`#policy`,icon:!0,label:`Rule:`,reference:`POL-001, requirement 4.2, Logging and monitoring`,ruled:!0,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},z={name:`Plain text`,args:{href:``,icon:!1,label:`Source:`,reference:`Monitoring report, October 2026`,ruled:!1,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},B=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>K,default:()=>H}),H,U,W,G,K;function q(){return(q=e((()=>{n(),H={render:r,title:`Components/Callouts/Success callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-success-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-success-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A success callout confirms that an action has completed. The title is an attribute. The message is the content between the tags.

\`<cf-success-callout>\``}},confection:{guidance:'## When to use\n\n- Confirm that a request, order, or change was received, such as a project request.\n- Tell the reader that a long task finished and give the next step.\n\n## When not to use\n\n- The message is a short pop-up that disappears: use [`toast`](?path=/docs/components-feedback-toast--docs).\n- The message is a note with no completed action: use [`callout`](?path=/docs/components-callouts-callout--docs).\n- The page is a full confirmation page: use [`confirmation-page`](?path=/docs/components-page-confirmation-page--docs).\n- The message applies to the whole site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n\n## Content rules\n\n1. The title states the completed action in the past tense: "Order placed", "Request received".\n2. The body states the date or time and the next step: "A confirmation was sent to your email address."\n3. Write dates in full: "October 30, 2026".\n4. Use one success callout in a view.\n5. Remove it when the reader starts a new task.\n\n## Accessibility\n\n- 1.4.1 Use of color: the success icon shape and the title give the meaning. The green color adds to them.\n- 1.4.3 Contrast (minimum): title and body meet 4.5:1 on [`color.status.success.background`](?path=/story/tokens-colors--all) in both modes.\n- 1.4.11 Non-text contrast: the icon meets 3:1.\n- 4.1.3 Status messages: the callout has `role="status"` when it appears after an action. Use `role="note"` when it is on the page at load.\n- ARIA pattern: `role="status"` or `role="note"`, with `aria-labelledby` pointing at the title.\n\n## Related items\n\n- [`callout`](?path=/docs/components-callouts-callout--docs): the base structure. Its `cf-callout--success` variant sets the same tone; this item is the sibling form of [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs) and [`error-callout`](?path=/docs/components-callouts-error-callout--docs).\n- [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs), [`error-callout`](?path=/docs/components-callouts-error-callout--docs): the other status callouts.\n- [`toast`](?path=/docs/components-feedback-toast--docs): a temporary confirmation.\n- [`icon`](?path=/docs/components-media-icon--docs): sizes the success icon.',components:{"cf-success-callout":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[]}}},U={name:`Confirmation`,args:{heading:`Request received`,innerHTML:`The records team received your request on October 30, 2026. A confirmation was
sent to your email address.`},parameters:{confection:{tag:`cf-success-callout`}}},W={name:`With an action`,args:{heading:`Project created`,innerHTML:`Project storefront-prod is ready. The read-only group has
access.<a slot="actions" href="#project">Open project</a>`},parameters:{confection:{tag:`cf-success-callout`}}},G={name:`Without a title`,args:{heading:``,innerHTML:`Your changes were saved.`},parameters:{confection:{tag:`cf-success-callout`}}},K=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>Y,Sample2:()=>X,Sample3:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),J,Y,X,Z,Q;function $(){return($=e((()=>{n(),J={render:r,title:`Components/Callouts/Warning callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the callout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-warning-callout slot ":{name:`default`,description:`The message.`,control:!1,table:{category:`Slots`}},"cf-warning-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A warning callout tells the reader about a risk or a required action. The title is an attribute. The message is the content between the tags.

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
- [\`icon\`](?path=/docs/components-media-icon--docs): sizes the warning icon.`,components:{"cf-warning-callout":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[]}}},Y={name:`Deadline`,args:{heading:`Submit by November 30, 2026`,innerHTML:`Requests received after this date are charged a late fee. Submit yours in the
portal before 11:59 p.m. UTC.`},parameters:{confection:{tag:`cf-warning-callout`}}},X={name:`Expiring certificate with action`,args:{heading:`Certificate expires in 14 days`,innerHTML:`The certificate for the storefront expires on November 13, 2026. Renew it before
then to avoid an outage.<a slot="actions" href="#renew">Renew certificate</a>`},parameters:{confection:{tag:`cf-warning-callout`}}},Z={name:`Without a title`,args:{heading:``,innerHTML:`Deleting a project cannot be undone after 30 days.`},parameters:{confection:{tag:`cf-warning-callout`}}},Q=[`Sample1`,`Sample2`,`Sample3`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{ee as callout_stories_exports,te as error_callout_stories_exports,l as init_callout_stories,h as init_error_callout_stories,S as init_key_insight_box_stories,O as init_recommendation_block_stories,F as init_restricted_access_notice_stories,V as init_source_reference_line_stories,q as init_success_callout_stories,$ as init_warning_callout_stories,g as key_insight_box_stories_exports,ne as recommendation_block_stories_exports,k as restricted_access_notice_stories_exports,re as source_reference_line_stories_exports,ie as success_callout_stories_exports,ae as warning_callout_stories_exports};