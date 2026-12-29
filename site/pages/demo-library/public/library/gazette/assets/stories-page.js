import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>ne,default:()=>te}),te,i,a,o,ne;function re(){return(re=e((()=>{n(),te={render:r,id:`components-page-access-explainer-page`,title:`Components/Page/Access explainer page: cf-access-explainer-page cf-access-explainer-section`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},reviewed:{control:`text`,name:`reviewed`,description:`The date the rules were last reviewed, as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},showContents:{control:`boolean`,name:`showContents`,description:`Shows the list of links to the sections of the page.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One or two sentences under the title that say who can get access.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-access-explainer-page slot ":{name:`default`,description:"The sections, as `cf-access-explainer-section` tags.",control:!1,table:{category:`Slots`}},"cf-access-explainer-page slot actions":{name:`actions`,description:`The Request access button.`,control:!1,table:{category:`Slots`}},"cf-access-explainer-page slot breadcrumb":{name:`breadcrumb`,description:"The trail to the page, a [`cf-breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs).",control:!1,table:{category:`Slots`}},"cf-access-explainer-section heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-access-explainer-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-access-explainer-section wide":{control:!1,name:`wide`,description:`Lets the section take the full width of the column, for a table.`,table:{category:`Settings of cf-access-explainer-section`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-access-explainer-section slot ":{name:`default`,description:`The body of the section.`,control:!1,table:{category:`Slots of cf-access-explainer-section`}}},parameters:{layout:`fullscreen`,docs:{description:{component:'An access explainer page tells a reader who can use a system, what each level allows, and how to ask for access. The eyebrow, the title, the summary, and the date the rules were last reviewed are attributes. The sections are `cf-access-explainer-section` tags between the tags: the page draws each one with its heading, and builds the "On this page" list from their headings when `show-contents` is set. The breadcrumb and the Request access button have their own slots. The title is the `h1` of the page unless `heading-level` says otherwise, and the section headings are one level below it. The page does not draw the frame of the portal. Put it in a [`cf-app-shell`](?path=/docs/components-screen-app-shell--docs).\n\n`<cf-access-explainer-page>` `<cf-access-explainer-section>`'},story:{inline:!1,height:`640px`}},confection:{title:`Access explainer page`,guidance:`## When to use

- A system limits access by role, account, training, or law, and users ask who may use it.
- A [\`callout\`](?path=/docs/components-callouts-callout--docs) of the type \`restricted\` needs a page that states the policy.

## When not to use

- The page describes a single notice about a legal limit: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`restricted\`.
- The page explains how to use the system after the user has access: use a how-to guide.

## Content rules

1. The title names the system: "Who can use the Example Company Services portal".
2. The summary names the groups in plain terms: "company employees and contractors with an approved account request can use the portal."
3. Each level has a name that says what it allows: "Viewer", "Contributor", "Owner".
4. The "what it allows" column states actions, not permissions codes: "See spending and findings. Cannot change anything."
5. The steps start with a verb: "Complete the PCI security awareness training."
6. State how long approval takes with a figure: "The project owner approves within 2 business days."
7. State what happens when access ends: "Access ends after 90 days unless the owner renews it."
8. Do not use internal group names unless the user needs them. When they are needed, define them.
9. Do not use legal citations without a plain statement of the rule.

## Accessibility

- 1.3.1 Info and relationships: one \`h1\`, \`h2\` per section, a table with a caption and header cells, a real ordered list for the steps.
- 2.4.6 Headings and labels: each heading names its content.
- 1.3.1 Info and relationships: the title is a real heading. The \`heading-level\` setting (1 to 6, default 1) gives it the level that fits the page outline, and each section heading is one level below it.
- 3.1.5 Reading level: the text is at lower secondary reading level.
- 1.4.10 Reflow: no horizontal scrolling at 320 CSS pixels.
- 2.4.5 Multiple ways: the page links from the denied page, the help menu, and the footer.
- ARIA pattern: None.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): its type \`restricted\` states the legal limits shown in \`limits\`.
- [\`table\`](?path=/docs/components-data-display-table--docs), [\`process-list\`](?path=/docs/components-content-process-list--docs), [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs), [\`callout\`](?path=/docs/components-callouts-callout--docs): the elements.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs), [\`app-footer\`](?path=/docs/components-navigation-app-footer--docs): the portal frame.`,components:{"cf-access-explainer-page":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,reviewed:`reviewed`,showContents:`show-contents`,summary:`summary`},defaults:{eyebrow:``,heading:``,headingLevel:1,reviewed:``,showContents:!1,summary:``}},"cf-access-explainer-section":{attributes:{heading:`heading`,wide:`wide`},defaults:{heading:``,wide:!1}}},events:[]}}},i={name:`With contents, breadcrumb, and action`,args:{eyebrow:`Cloud platform`,heading:`Who can use the storefront project`,headingLevel:1,reviewed:`October 20, 2026`,showContents:!0,summary:`Employees and contractors can get access to a project through its access group. Access always goes to a group and never to an individual account.`,innerHTML:`<cf-breadcrumb slot="breadcrumb">
  <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
  <cf-breadcrumb-item href="#guides">Guides</cf-breadcrumb-item>
  <cf-breadcrumb-item>Who can use the storefront project</cf-breadcrumb-item>
</cf-breadcrumb>
<cf-button slot="actions" icon-start="lock" href="#request">Request access</cf-button>
<cf-access-explainer-section heading="Before you ask">
  <cf-unordered-list>
    <li>A company sign-in. Contractors need a sponsor.</li>
    <li>Your manager agrees that you need the access.</li>
    <li>The annual security awareness training is complete.</li>
  </cf-unordered-list>
</cf-access-explainer-section>
<cf-access-explainer-section heading="How to request access">
  <cf-process-list>
    <cf-process-list-step heading="Find the access group for the project.">
      The Access tab of the project names the viewer, contributor, and owner
      groups.
    </cf-process-list-step>
    <cf-process-list-step heading="Select Request access.">
      Choose the group for the level you need.
    </cf-process-list-step>
    <cf-process-list-step heading="Wait for approval.">
      Members of the project owner group approve or return the request.
    </cf-process-list-step>
  </cf-process-list>
</cf-access-explainer-section>
<cf-access-explainer-section heading="Get help">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Contact">The platform support team</cf-key-value-list-row>
    <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
    <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
  </cf-key-value-list>
</cf-access-explainer-section>`},parameters:{confection:{tag:`cf-access-explainer-page`}}},a={name:`Without contents, level 2 heading`,args:{eyebrow:``,heading:`Who can use the budget alerts`,headingLevel:2,reviewed:`November 3, 2026`,showContents:!1,summary:`Project owner groups and budget analysts receive the alerts.`,innerHTML:`<cf-access-explainer-section heading="Before you ask">
  <cf-unordered-list>
    <li>A company sign-in. Contractors need a sponsor.</li>
    <li>Your manager agrees that you need the access.</li>
    <li>The annual security awareness training is complete.</li>
  </cf-unordered-list>
</cf-access-explainer-section>
<cf-access-explainer-section heading="Get help">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Contact">The platform support team</cf-key-value-list-row>
    <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
    <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
  </cf-key-value-list>
</cf-access-explainer-section>`},parameters:{confection:{tag:`cf-access-explainer-page`}}},o={name:`Wide section and callout`,args:{eyebrow:`Cloud platform`,heading:`Who can use the records workspace`,headingLevel:1,reviewed:`September 14, 2026`,showContents:!0,summary:`Each level has its own approvers.`,innerHTML:`<cf-button slot="actions" href="#request">Request access</cf-button>
<cf-access-explainer-section heading="Access levels" wide>
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Viewer">See spending and logs. Cannot change anything.</cf-key-value-list-row>
    <cf-key-value-list-row label="Contributor">Deploy and change the application.</cf-key-value-list-row>
    <cf-key-value-list-row label="Owner">Approve access requests and renew access every 90 days.</cf-key-value-list-row>
  </cf-key-value-list>
</cf-access-explainer-section>
<cf-access-explainer-section heading="How to request access">
  <cf-process-list>
    <cf-process-list-step heading="Find the access group for the project.">
      The Access tab of the project names the viewer, contributor, and owner
      groups.
    </cf-process-list-step>
    <cf-process-list-step heading="Select Request access.">
      Choose the group for the level you need.
    </cf-process-list-step>
    <cf-process-list-step heading="Wait for approval.">
      Members of the project owner group approve or return the request.
    </cf-process-list-step>
  </cf-process-list>
  <cf-callout variant="brand" heading="How long it takes">
    <p>
      Most requests finish within 3 business days. Access ends after 90 days
      unless the owner renews it.
    </p>
  </cf-callout>
</cf-access-explainer-section>`},parameters:{confection:{tag:`cf-access-explainer-page`}}},ne=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "With contents, breadcrumb, and action",
  "args": {
    "eyebrow": "Cloud platform",
    "heading": "Who can use the storefront project",
    "headingLevel": 1,
    "reviewed": "October 20, 2026",
    "showContents": true,
    "summary": "Employees and contractors can get access to a project through its access group. Access always goes to a group and never to an individual account.",
    "innerHTML": "<cf-breadcrumb slot=\\"breadcrumb\\">\\n  <cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n  <cf-breadcrumb-item href=\\"#guides\\">Guides</cf-breadcrumb-item>\\n  <cf-breadcrumb-item>Who can use the storefront project</cf-breadcrumb-item>\\n</cf-breadcrumb>\\n<cf-button slot=\\"actions\\" icon-start=\\"lock\\" href=\\"#request\\">Request access</cf-button>\\n<cf-access-explainer-section heading=\\"Before you ask\\">\\n  <cf-unordered-list>\\n    <li>A company sign-in. Contractors need a sponsor.</li>\\n    <li>Your manager agrees that you need the access.</li>\\n    <li>The annual security awareness training is complete.</li>\\n  </cf-unordered-list>\\n</cf-access-explainer-section>\\n<cf-access-explainer-section heading=\\"How to request access\\">\\n  <cf-process-list>\\n    <cf-process-list-step heading=\\"Find the access group for the project.\\">\\n      The Access tab of the project names the viewer, contributor, and owner\\n      groups.\\n    </cf-process-list-step>\\n    <cf-process-list-step heading=\\"Select Request access.\\">\\n      Choose the group for the level you need.\\n    </cf-process-list-step>\\n    <cf-process-list-step heading=\\"Wait for approval.\\">\\n      Members of the project owner group approve or return the request.\\n    </cf-process-list-step>\\n  </cf-process-list>\\n</cf-access-explainer-section>\\n<cf-access-explainer-section heading=\\"Get help\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Contact\\">The platform support team</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Office hours\\">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Response time\\">Within 1 business day</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-access-explainer-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-access-explainer-page"
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Without contents, level 2 heading",
  "args": {
    "eyebrow": "",
    "heading": "Who can use the budget alerts",
    "headingLevel": 2,
    "reviewed": "November 3, 2026",
    "showContents": false,
    "summary": "Project owner groups and budget analysts receive the alerts.",
    "innerHTML": "<cf-access-explainer-section heading=\\"Before you ask\\">\\n  <cf-unordered-list>\\n    <li>A company sign-in. Contractors need a sponsor.</li>\\n    <li>Your manager agrees that you need the access.</li>\\n    <li>The annual security awareness training is complete.</li>\\n  </cf-unordered-list>\\n</cf-access-explainer-section>\\n<cf-access-explainer-section heading=\\"Get help\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Contact\\">The platform support team</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Office hours\\">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Response time\\">Within 1 business day</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-access-explainer-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-access-explainer-page"
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Wide section and callout",
  "args": {
    "eyebrow": "Cloud platform",
    "heading": "Who can use the records workspace",
    "headingLevel": 1,
    "reviewed": "September 14, 2026",
    "showContents": true,
    "summary": "Each level has its own approvers.",
    "innerHTML": "<cf-button slot=\\"actions\\" href=\\"#request\\">Request access</cf-button>\\n<cf-access-explainer-section heading=\\"Access levels\\" wide>\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Viewer\\">See spending and logs. Cannot change anything.</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Contributor\\">Deploy and change the application.</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Owner\\">Approve access requests and renew access every 90 days.</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-access-explainer-section>\\n<cf-access-explainer-section heading=\\"How to request access\\">\\n  <cf-process-list>\\n    <cf-process-list-step heading=\\"Find the access group for the project.\\">\\n      The Access tab of the project names the viewer, contributor, and owner\\n      groups.\\n    </cf-process-list-step>\\n    <cf-process-list-step heading=\\"Select Request access.\\">\\n      Choose the group for the level you need.\\n    </cf-process-list-step>\\n    <cf-process-list-step heading=\\"Wait for approval.\\">\\n      Members of the project owner group approve or return the request.\\n    </cf-process-list-step>\\n  </cf-process-list>\\n  <cf-callout variant=\\"brand\\" heading=\\"How long it takes\\">\\n    <p>\\n      Most requests finish within 3 business days. Access ends after 90 days\\n      unless the owner renews it.\\n    </p>\\n  </cf-callout>\\n</cf-access-explainer-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-access-explainer-page"
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>s,Sample2:()=>c,Sample3:()=>l,__namedExportsOrder:()=>oe,default:()=>ae}),ae,s,c,l,oe;function se(){return(se=e((()=>{n(),ae={render:r,id:`components-page-activity-item`,title:`Components/Page/Activity item: cf-activity-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},time:{control:`text`,name:`time`,description:`When the entry happened, as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-activity-item slot ":{name:`default`,description:`What happened, in 1 sentence.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"One entry in the history of a [`cf-detail-panel`](?path=/docs/components-page-detail-panel--docs). It draws nothing itself: the panel draws it as a list item. The `time` is when it happened, and the content between the tags says what happened. List the newest entry first.\n\n`<cf-activity-item>`"},story:{inline:!1,height:`640px`}},confection:{title:`Activity item`,guidance:`## When to use

- One entry in the history of a record, inside a [\`detail-panel\`](?path=/docs/components-page-detail-panel--docs): who did what, and when.
- A change, a decision, or an event that the reader may need to trace later.

## When not to use

- A notice the reader must act on now: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- A step of a process that has not happened yet: use the steps of [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs) or [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- A list of records: use [\`list-page\`](?path=/docs/components-page-list-page--docs) or a [\`table\`](?path=/docs/components-data-display-table--docs).

## Content rules

1. The text says who did what in 1 sentence: "Elena Ruiz changed the monthly budget from $55,000 to $60,000."
2. The \`time\` is the date and the time with its time zone: "October 28, 2026, 3:15 PM UTC".
3. The newest entry comes first.
4. The entry names the people and the values. It never says only "Updated".

## Accessibility

- 1.3.1 Info and relationships: the [\`detail-panel\`](?path=/docs/components-page-detail-panel--docs) draws the entries as the items of an ordered list, and the time of each entry in a \`time\` element.
- 1.3.2 Meaningful sequence: the reading order is the time, then the text, entry by entry from newest to oldest.
- 1.4.1 Use of color: the text states the change in words. Color never carries it alone.

## Related items

- [\`detail-panel\`](?path=/docs/components-page-detail-panel--docs): the panel that holds and draws the entries.
- [\`detail-page\`](?path=/docs/components-page-detail-page--docs): the page of the record.
- [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs): the history of a request that is approved in steps.`,components:{"cf-activity-item":{attributes:{time:`time`},defaults:{time:``}}},events:[]}}},s={name:`One entry with a date`,args:{innerHTML:`<cf-detail-panel heading="Activity history">
  <cf-activity-item time="October 30, 2026">Dana Ortiz submitted the request.</cf-activity-item>
</cf-detail-panel>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Entries with a time of day, newest first`,args:{innerHTML:`<cf-detail-panel heading="Activity history">
  <cf-activity-item time="9:42 a.m.">The records team assigned a reviewer.</cf-activity-item>
  <cf-activity-item time="9:15 a.m.">Dana Ortiz submitted the request.</cf-activity-item>
</cf-detail-panel>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l={name:`Entry with a link`,args:{innerHTML:`<cf-detail-panel heading="Activity history">
  <cf-activity-item time="Yesterday">
    A reviewer returned the request. <a href="#request">Open the request</a>
  </cf-activity-item>
</cf-detail-panel>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oe=[`Sample1`,`Sample2`,`Sample3`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "One entry with a date",
  "args": {
    "innerHTML": "<cf-detail-panel heading=\\"Activity history\\">\\n  <cf-activity-item time=\\"October 30, 2026\\">Dana Ortiz submitted the request.</cf-activity-item>\\n</cf-detail-panel>"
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
  "name": "Entries with a time of day, newest first",
  "args": {
    "innerHTML": "<cf-detail-panel heading=\\"Activity history\\">\\n  <cf-activity-item time=\\"9:42 a.m.\\">The records team assigned a reviewer.</cf-activity-item>\\n  <cf-activity-item time=\\"9:15 a.m.\\">Dana Ortiz submitted the request.</cf-activity-item>\\n</cf-detail-panel>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Entry with a link",
  "args": {
    "innerHTML": "<cf-detail-panel heading=\\"Activity history\\">\\n  <cf-activity-item time=\\"Yesterday\\">\\n    A reviewer returned the request. <a href=\\"#request\\">Open the request</a>\\n  </cf-activity-item>\\n</cf-detail-panel>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=e((()=>{n(),le={render:r,id:`components-page-approval-flow`,title:`Components/Page/Approval flow: cf-approval-flow cf-approval-stage`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},activityHeading:{control:`text`,name:`activityHeading`,description:'The heading above the list of events. Without it, the text `activity` of the language of the page: "Activity" in English.',table:{category:`Settings`,type:{summary:`string`}}},events:{control:`object`,name:`events`,description:`The events of the request, newest first, each with a date and a text.`,table:{category:`Settings`,type:{summary:`ApprovalEvent[]`,detail:`export interface ApprovalEvent {
  date: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},nextWhen:{control:`text`,name:`nextWhen`,description:`When the next step happens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nextWho:{control:`text`,name:`nextWho`,description:`Who acts next.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},number:{control:`text`,name:`number`,description:`The number of the request.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`Draft`,`Submitted`,`In review`,`Approved`,`Returned`,`Rejected`],name:`state`,description:`The status of the request: Draft, Submitted, In review, Approved, Returned, or Rejected.`,table:{category:`Settings`,type:{summary:`ApprovalState`,detail:`export type ApprovalState = 'Draft' | 'Submitted' | 'In review' | 'Approved' | 'Returned' | 'Rejected';`},defaultValue:{summary:`"Draft"`}}},"cf-approval-flow slot ":{name:`default`,description:"The summary beside the flow, such as a card with the request details. Add the stages as `cf-approval-stage` tags.",control:!1,table:{category:`Slots`}},"cf-approval-flow event cf-action":{name:`cf-action`,description:"The requester selected an action. `detail.action` is `submit`, `delete`, `withdraw`, `resubmit`, or `restart`.",control:!1,table:{category:`Events`,type:{summary:`{ action: string; }`}}},"cf-approval-flow event cf-state-change":{name:`cf-state-change`,description:"The element changed its own state after an action. `detail` is `{ state, previous, action }`.",control:!1,table:{category:`Events`,type:{summary:`{ state: ApprovalState; previous: ApprovalState; action: string; }`}}},"cf-approval-stage detail":{control:!1,name:`detail`,description:`A line of detail under the name of the stage.`,table:{category:`Settings of cf-approval-stage`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-approval-stage name":{control:!1,name:`name`,description:`The name of the stage.`,table:{category:`Settings of cf-approval-stage`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An approval flow shows a request moving from submission through review to a decision, with its status, who acts next, and by when. The element owns the state of the request: `state` sets the status pill, the marker of each stage, the next-step panel, and the actions of the requester. The stages are `cf-approval-stage` tags between the tags, with the stage name and the detail line as attributes. The request number, the next step, and the activity heading are attributes, and the activity list is the `events` property: \\[{ date, text }]. The content between the tags is a summary beside the flow, such as the request details. The element changes its own state when the requester acts, asks for confirmation before it withdraws a request, announces the new state in a polite status region, and tells the page what happened with events.\n\n`<cf-approval-flow>` `<cf-approval-stage>`"},story:{inline:!1,height:`640px`}},confection:{title:`Approval flow`,guidance:`## When to use

- A person submits a request that someone else must approve, such as a service project request that the Example Company support team approves.
- The requester needs to see where the request stands without asking anyone.
- A reviewer needs to see how long a request has waited and what happens after a decision.

## When not to use

- The user is completing their own multi-step form: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- The user completes a list of independent tasks before one submission: use [\`task-list\`](?path=/docs/components-data-display-task-list--docs).
- A reviewer records a decision: use [\`review-decision\`](?path=/docs/components-inputs-review-decision--docs) for the decision panel. The approval flow shows the result.
- A system process runs without a person deciding: show a [\`status\`](?path=/docs/components-status-status--docs) and a timestamp, not a flow.

## Content rules

1. The status pill uses the state name exactly: Draft, Submitted, In review, Approved, Returned, Rejected. No synonyms.
2. \`next\` names a person or a team, never "the system" or "someone": "Marcus Bell, Example Company support team, reviews this request."
3. \`next\` states a date as "By Tuesday, November 3, 2026". A Rejected request states "No further action" instead of a date.
4. The date is the service commitment for that step. State the commitment in the page text: "The Example Company support team decides within 2 business days."
5. Each stage detail is a fact with a date or a name: "Submitted October 30, 2026", "Waiting for a reviewer". Never "Pending".
6. The reason for a Returned or Rejected decision appears in the activity list, in the reviewer's words, with the reviewer's name.
7. Action labels name the action: "Submit for approval", "Edit and resubmit", "Withdraw request".
8. Dates have the month spelled out and the year: "November 2, 2026".

## Accessibility

- 1.3.1 Info and relationships: the tracker is an ordered list. The current stage has \`aria-current="step"\`. Each marker is followed by visually hidden text that gives the stage state ("Completed", "Current", "Not started", "Returned", "Rejected").
- 1.4.1 Use of color: every state has a word in the status pill, a different marker shape, and a stage detail line.
- 1.4.11 Non-text contrast: markers and connector lines have a 3:1 contrast ratio against the surface.
- 4.1.3 Status messages: a state change is announced through a polite status region. A toast alone is not enough.
- 2.4.6 Headings and labels: the request title is a heading, and \`activity\` has its own heading.
- 1.3.1 Info and relationships: the activity heading is a real heading. The \`heading-level\` setting (1 to 6, default 2) gives it the level that fits the page outline.
- ARIA pattern: None.

## Related items

- [\`review-decision\`](?path=/docs/components-inputs-review-decision--docs): the reviewer's panel that produces the decision.
- [\`task-list\`](?path=/docs/components-data-display-task-list--docs): the component for work the user completes before submitting.
- [\`status\`](?path=/docs/components-status-status--docs): the state label in the header.
- [\`toast\`](?path=/docs/components-feedback-toast--docs), [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): submit feedback and withdraw confirmation.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): request page navigation and request details.`,components:{"cf-approval-flow":{attributes:{activityHeading:`activity-heading`,headingLevel:`heading-level`,nextWhen:`next-when`,nextWho:`next-who`,number:`number`,state:`state`},defaults:{events:[],headingLevel:2,nextWhen:``,nextWho:``,number:``,state:`Draft`}},"cf-approval-stage":{attributes:{detail:`detail`,name:`name`},defaults:{detail:``,name:``}}},events:[`cf-action`,`cf-state-change`]}}},u={name:`In review, with activity`,args:{events:[{date:`October 30, 2026`,text:`The platform support team assigned Marcus Bell as reviewer.`},{date:`October 30, 2026`,text:`Dana Ortiz submitted the request.`},{date:`October 29, 2026`,text:`Dana Ortiz saved a draft.`}],headingLevel:2,nextWhen:`By Tuesday, November 3, 2026`,nextWho:`Marcus Bell, platform support team, reviews this request.`,number:`REQ-2026-0412`,state:`In review`,activityHeading:`Activity`,innerHTML:`<cf-approval-stage name="Request" detail="Submitted October 30, 2026"></cf-approval-stage>
<cf-approval-stage name="Review" detail="Marcus Bell is reviewing"></cf-approval-stage>
<cf-approval-stage name="Decision" detail="Due November 3, 2026"></cf-approval-stage>
<cf-approval-stage
  name="Notification"
  detail="Email to dana.ortiz.records@example.test"
></cf-approval-stage>`},parameters:{confection:{tag:`cf-approval-flow`}}},d={name:`Draft`,args:{events:[],headingLevel:2,nextWhen:`No due date for a draft`,nextWho:`You submit the request. The platform support team starts the review the same business day.`,number:`REQ-2026-0412`,state:`Draft`,activityHeading:`Activity`,innerHTML:`<cf-approval-stage name="Request" detail="Draft saved October 29, 2026"></cf-approval-stage>
<cf-approval-stage name="Review" detail="Starts when you submit"></cf-approval-stage>
<cf-approval-stage
  name="Decision"
  detail="Within 2 business days of submission"
></cf-approval-stage>
<cf-approval-stage
  name="Notification"
  detail="Email to dana.ortiz.records@example.test"
></cf-approval-stage>`},parameters:{confection:{tag:`cf-approval-flow`}}},f={name:`Returned, with a summary`,args:{events:[],headingLevel:3,nextWhen:`By Monday, November 16, 2026`,nextWho:`Dana Ortiz edits the request and submits it again.`,number:`REQ-2026-0412`,state:`Returned`,activityHeading:`Activity`,innerHTML:`<cf-approval-stage name="Request" detail="Submitted October 30, 2026"></cf-approval-stage>
<cf-approval-stage name="Review" detail="Reviewed by Marcus Bell"></cf-approval-stage>
<cf-approval-stage name="Decision" detail="Returned November 2, 2026"></cf-approval-stage>
<cf-approval-stage name="Notification" detail="Emailed November 2, 2026"></cf-approval-stage>
<cf-card variant="subtle" heading="Request details" heading-level="2">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Workload">Storefront platform</cf-key-value-list-row>
    <cf-key-value-list-row label="Environment">Test</cf-key-value-list-row>
    <cf-key-value-list-row label="Monthly budget">$12,000</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>`},parameters:{confection:{tag:`cf-approval-flow`}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "In review, with activity",
  "args": {
    "events": [
      {
        "date": "October 30, 2026",
        "text": "The platform support team assigned Marcus Bell as reviewer."
      },
      {
        "date": "October 30, 2026",
        "text": "Dana Ortiz submitted the request."
      },
      {
        "date": "October 29, 2026",
        "text": "Dana Ortiz saved a draft."
      }
    ],
    "headingLevel": 2,
    "nextWhen": "By Tuesday, November 3, 2026",
    "nextWho": "Marcus Bell, platform support team, reviews this request.",
    "number": "REQ-2026-0412",
    "state": "In review",
    "activityHeading": "Activity",
    "innerHTML": "<cf-approval-stage name=\\"Request\\" detail=\\"Submitted October 30, 2026\\"></cf-approval-stage>\\n<cf-approval-stage name=\\"Review\\" detail=\\"Marcus Bell is reviewing\\"></cf-approval-stage>\\n<cf-approval-stage name=\\"Decision\\" detail=\\"Due November 3, 2026\\"></cf-approval-stage>\\n<cf-approval-stage\\n  name=\\"Notification\\"\\n  detail=\\"Email to dana.ortiz.records@example.test\\"\\n></cf-approval-stage>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-approval-flow"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "Draft",
  "args": {
    "events": [],
    "headingLevel": 2,
    "nextWhen": "No due date for a draft",
    "nextWho": "You submit the request. The platform support team starts the review the same business day.",
    "number": "REQ-2026-0412",
    "state": "Draft",
    "activityHeading": "Activity",
    "innerHTML": "<cf-approval-stage name=\\"Request\\" detail=\\"Draft saved October 29, 2026\\"></cf-approval-stage>\\n<cf-approval-stage name=\\"Review\\" detail=\\"Starts when you submit\\"></cf-approval-stage>\\n<cf-approval-stage\\n  name=\\"Decision\\"\\n  detail=\\"Within 2 business days of submission\\"\\n></cf-approval-stage>\\n<cf-approval-stage\\n  name=\\"Notification\\"\\n  detail=\\"Email to dana.ortiz.records@example.test\\"\\n></cf-approval-stage>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-approval-flow"
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Returned, with a summary",
  "args": {
    "events": [],
    "headingLevel": 3,
    "nextWhen": "By Monday, November 16, 2026",
    "nextWho": "Dana Ortiz edits the request and submits it again.",
    "number": "REQ-2026-0412",
    "state": "Returned",
    "activityHeading": "Activity",
    "innerHTML": "<cf-approval-stage name=\\"Request\\" detail=\\"Submitted October 30, 2026\\"></cf-approval-stage>\\n<cf-approval-stage name=\\"Review\\" detail=\\"Reviewed by Marcus Bell\\"></cf-approval-stage>\\n<cf-approval-stage name=\\"Decision\\" detail=\\"Returned November 2, 2026\\"></cf-approval-stage>\\n<cf-approval-stage name=\\"Notification\\" detail=\\"Emailed November 2, 2026\\"></cf-approval-stage>\\n<cf-card variant=\\"subtle\\" heading=\\"Request details\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Workload\\">Storefront platform</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Environment\\">Test</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Monthly budget\\">$12,000</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-approval-flow"
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,id:`components-page-chart-page`,title:`Components/Page/Chart page: cf-chart-page cf-chart-page-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filterLabel:{control:`text`,name:`filterLabel`,description:'The label of the filter. Without it, the text `filters` of the language of the page: "Filters" in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},lead:{control:`text`,name:`lead`,description:`The opening sentence under the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statement:{control:`text`,name:`statement`,description:`The heading under the title that states the period and the scope of the charts.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-chart-page slot ":{name:`default`,description:"The charts, as `cf-chart-page-item` tags.",control:!1,table:{category:`Slots`}},"cf-chart-page slot filters":{name:`filters`,description:`The filter controls. They apply to every chart on the page.`,control:!1,table:{category:`Slots`}},"cf-chart-page-item wide":{control:!1,name:`wide`,description:`Lets the chart span every column of the page from the wide range up.`,table:{category:`Settings of cf-chart-page-item`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-chart-page-item slot ":{name:`default`,description:`The card with the chart.`,control:!1,table:{category:`Slots of cf-chart-page-item`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A chart page shows several charts of one subject under shared filters. The eyebrow, the title, and the lead text are attributes. The filters are the content of the `filters` slot, normally two or three [`cf-select`](?path=/docs/components-inputs-select--docs) tags. The `statement` says which period and scope the charts show, and the page announces it when it changes. The charts are `cf-chart-page-item` tags between the tags, each holding a [`cf-card`](?path=/docs/components-cards-card--docs) with one [`cf-chart-layout`](?path=/docs/components-data-visualization-chart-layout--docs).\n\n`<cf-chart-page>` `<cf-chart-page-item>`"},story:{inline:!1,height:`640px`}},confection:{title:`Chart page`,guidance:'## When to use\n\n- A page where the reader compares 3 to 8 charts of the same subject, such as service spend and findings for the accounts the reader can see.\n- A page where one set of filters, a period and an account, applies to every chart.\n\n## When not to use\n\n- A page that leads with key figures and a few tables: use [`dashboard`](?path=/docs/components-screen-dashboard--docs).\n- A page for one chart that the reader explores in depth: use a single [`chart-layout`](?path=/docs/components-data-visualization-chart-layout--docs) in a [`card`](?path=/docs/components-cards-card--docs) on a detail page.\n- A page with a different filter for each chart. If a chart needs its own range, put it on its own page.\n- A long list that the reader scans and filters: use [`list-page`](?path=/docs/components-page-list-page--docs).\n\n## Content rules\n\n1. The `h1` names the subject: "Service spend and findings". The period is in the statement, not the `h1`.\n2. The statement uses full month names and 4-digit years, and names the scope: "October 1 to October 30, 2026, all accounts".\n3. Each card has 1 takeaway that states a conclusion with a figure. It does not repeat the title.\n4. Every card has a freshness line with the date, the time, the time zone, and the source.\n5. A page has at most 8 cards. The first row holds the most important cards.\n6. Use the same series color for the same account in every chart on the page.\n7. Dates are in the form "October 30, 2026". Currency shows whole dollars.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the filters are in a [`form`](?path=/docs/components-inputs-form--docs) labelled "Filters". Each chart is a group that is labelled by its heading. The heading order is `h1`, then `h2` for the statement, then `h3` for each card.\n- 1.3.1 Info and relationships: the title is `heading-level` of `cf-chart-page` and the statement is one level below it. The default is `h1` and `h2`.\n- 1.4.1 Use of color: every chart names its series in a legend, a label, or the table.\n- 1.4.10 Reflow: cards stack in 1 column at 320 CSS pixels. Tables scroll inside their own region.\n- 2.1.1 Keyboard: every filter, menu, and chart value works with the keyboard alone.\n- 2.4.6 Headings and labels: the statement and each title name what follows.\n- 4.1.3 Status messages: a filter change is announced in the polite status region and not on first load.\n- ARIA pattern: None for the page. Menu Button for each actions menu.\n\n## Related items\n\n- [`card`](?path=/docs/components-cards-card--docs): the frame of each chart in the grid.\n- [`chart-layout`](?path=/docs/components-data-visualization-chart-layout--docs): the title, takeaway, and freshness line of each chart.\n- [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs), [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`pie-chart`](?path=/docs/components-data-visualization-pie-chart--docs): the charts.\n- [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs): the period filter.\n- [`filter-bar`](?path=/docs/components-inputs-filter-bar--docs): the rules for other filters.\n- [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for every chart.\n- [`dashboard`](?path=/docs/components-screen-dashboard--docs): a page that leads with key figures.\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame around the page.',components:{"cf-chart-page":{attributes:{eyebrow:`eyebrow`,filterLabel:`filter-label`,heading:`heading`,headingLevel:`heading-level`,lead:`lead`,statement:`statement`},defaults:{eyebrow:``,heading:``,headingLevel:1,lead:``,statement:``}},"cf-chart-page-item":{attributes:{wide:`wide`},defaults:{wide:!1}}},events:[]}}},p={name:`Filters and five charts`,args:{eyebrow:`Budgets and security`,heading:`Platform spend and findings`,headingLevel:1,lead:`Spend and open security findings for the teams on the platform. The filters apply to every chart on this page.`,statement:`October 1, 2026 to October 30, 2026, all teams`,innerHTML:`<cf-select
  slot="filters"
  data-inner="period"
  label="Period"
  hint="The last day is October 30, 2026."
></cf-select>
<cf-select slot="filters" data-inner="team" label="Team"></cf-select>
<cf-chart-page-item wide>
  <cf-card>
    <cf-chart-layout
      eyebrow="Last 30 days"
      heading="Daily spend compared with the budget"
      level="3"
      takeaway="Daily spend stayed under the daily budget."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="a-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Daily spend compared with the budget"
      ></cf-dropdown-menu>
      <cf-line-chart
        data-inner="daily"
        label="Daily spend, October 2026"
        format="currency"
        summary="Spend rose slowly through October and stayed under the daily budget."
      ></cf-line-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>
<cf-chart-page-item>
  <cf-card>
    <cf-chart-layout
      eyebrow="Last 30 days"
      heading="Spend by service"
      level="3"
      takeaway="Compute is the largest service."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="b-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Spend by service"
      ></cf-dropdown-menu>
      <cf-bar-chart
        orientation="horizontal"
        sort="value"
        data-inner="service"
        label="Spend by service"
        format="currency"
        category-label="Service"
        value-label="Spend, last 30 days"
        summary="Compute is the largest service."
      ></cf-bar-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>
<cf-chart-page-item>
  <cf-card>
    <cf-chart-layout
      eyebrow="Last 30 days"
      heading="Spend by environment"
      level="3"
      takeaway="Production is 61 percent of spend."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="c-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Spend by environment"
      ></cf-dropdown-menu>
      <cf-pie-chart
        donut
        data-inner="environment"
        label="Spend by environment"
        center-label="Spend"
        format="currency"
        category-label="Environment"
        value-label="Spend"
        summary="Production is the largest environment of 3."
      ></cf-pie-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>
<cf-chart-page-item>
  <cf-card>
    <cf-chart-layout
      eyebrow="As of October 30, 2026"
      heading="Open findings by severity"
      level="3"
      takeaway="3 critical findings need a fix by November 6, 2026."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="d-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Open findings by severity"
      ></cf-dropdown-menu>
      <cf-bar-chart
        data-inner="findings"
        label="Open findings by severity"
        category-label="Severity"
        value-label="Open findings"
        summary="Low severity findings are the most common."
      ></cf-bar-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>
<cf-chart-page-item>
  <cf-card>
    <cf-chart-layout
      eyebrow="Last 30 days"
      heading="Spend by team and service"
      level="3"
      takeaway="Records team spent the most, mostly on compute."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="e-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Spend by team and service"
      ></cf-dropdown-menu>
      <cf-bar-chart
        orientation="horizontal"
        stacked
        sort="value"
        data-inner="team-service"
        label="Spend by team and service"
        format="currency"
        category-label="Team"
        summary="Compute and analytics are the two largest services for every team."
      ></cf-bar-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>`,innerSettings:{period:{options:[{value:`7`,label:`Last 7 days`},{value:`30`,label:`Last 30 days`},{value:`60`,label:`Last 60 days`}],value:`30`},team:{options:[{value:`all`,label:`All teams`},{value:`storefront`,label:`Storefront`},{value:`booking`,label:`Booking`},{value:`records`,label:`Records team`}],value:`all`},daily:{series:[{key:`storefront`,label:`Storefront`},{key:`booking`,label:`Booking`},{key:`records`,label:`Records team`}],data:[{date:`2026-10-01`,values:{storefront:2230,booking:1736,records:1558}},{date:`2026-10-02`,values:{storefront:2312,booking:1892,records:1663}},{date:`2026-10-03`,values:{storefront:2198,booking:1822,records:1726}},{date:`2026-10-04`,values:{storefront:2370,booking:1946,records:1609}},{date:`2026-10-05`,values:{storefront:2282,booking:1784,records:1668}},{date:`2026-10-06`,values:{storefront:2166,booking:1884,records:1665}},{date:`2026-10-07`,values:{storefront:2324,booking:1942,records:1750}},{date:`2026-10-08`,values:{storefront:2256,booking:1820,records:1639}},{date:`2026-10-09`,values:{storefront:2382,booking:1874,records:1814}},{date:`2026-10-10`,values:{storefront:2222,booking:1866,records:1729}},{date:`2026-10-11`,values:{storefront:2324,booking:1946,records:1616}},{date:`2026-10-12`,values:{storefront:2384,booking:1830,records:1777}},{date:`2026-10-13`,values:{storefront:2264,booking:2e3,records:1712}},{date:`2026-10-14`,values:{storefront:2320,booking:1910,records:1841}},{date:`2026-10-15`,values:{storefront:2314,booking:1792,records:1684}},{date:`2026-10-16`,values:{storefront:2396,booking:1948,records:1789}},{date:`2026-10-17`,values:{storefront:2282,booking:1878,records:1852}},{date:`2026-10-18`,values:{storefront:2454,booking:2002,records:1735}},{date:`2026-10-19`,values:{storefront:2366,booking:1840,records:1794}},{date:`2026-10-20`,values:{storefront:2250,booking:1940,records:1791}},{date:`2026-10-21`,values:{storefront:2408,booking:1998,records:1876}},{date:`2026-10-22`,values:{storefront:2340,booking:1876,records:1765}},{date:`2026-10-23`,values:{storefront:2466,booking:1930,records:1940}},{date:`2026-10-24`,values:{storefront:2306,booking:1922,records:1855}},{date:`2026-10-25`,values:{storefront:2408,booking:2002,records:1742}},{date:`2026-10-26`,values:{storefront:2468,booking:1886,records:1903}},{date:`2026-10-27`,values:{storefront:2348,booking:2056,records:1838}},{date:`2026-10-28`,values:{storefront:2404,booking:1966,records:1967}},{date:`2026-10-29`,values:{storefront:2398,booking:1848,records:1810}},{date:`2026-10-30`,values:{storefront:2480,booking:2004,records:1915}}],reference:{value:2600,label:`Daily budget`}},service:{data:[{label:`Compute`,value:142300},{label:`Analytics`,value:96800},{label:`Storage`,value:41200},{label:`Networking`,value:18700},{label:`Other`,value:12400}]},environment:{data:[{label:`Production`,value:189e3},{label:`Test`,value:64e3},{label:`Development`,value:58e3}]},findings:{data:[{label:`Critical`,value:3},{label:`High`,value:14},{label:`Medium`,value:41},{label:`Low`,value:67}]},"team-service":{series:[{key:`compute`,label:`Compute`},{key:`storage`,label:`Storage`},{key:`networking`,label:`Networking`},{key:`analytics`,label:`Analytics`},{key:`other`,label:`Other`}],data:[{label:`Storefront`,values:{compute:22400,storage:8100,networking:3900,analytics:19800,other:4080}},{label:`Booking`,values:{compute:17300,storage:6400,networking:2800,analytics:14100,other:2890}},{label:`Records team`,values:{compute:31200,storage:9800,networking:4100,analytics:24600,other:4210}}]},"a-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},"b-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},"c-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},"d-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},"e-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]}}},parameters:{confection:{tag:`cf-chart-page`}}},m={name:`No filters, two charts`,args:{eyebrow:``,heading:`Spend by environment`,headingLevel:2,lead:``,statement:`September 2026, production and test`,innerHTML:`<cf-chart-page-item>
  <cf-card>
    <cf-chart-layout
      eyebrow="October 2026"
      heading="Storefront spend"
      level="3"
      takeaway="Storefront spend grew 6 percent."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="f-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Storefront spend"
      ></cf-dropdown-menu>
      <cf-area-chart
        data-inner="single"
        label="Daily spend, October 2026"
        format="currency"
        summary="Spend rose slowly through October and stayed under the daily budget."
      ></cf-area-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>
<cf-chart-page-item>
  <cf-card>
    <cf-chart-layout
      eyebrow="September 2026"
      heading="Spend by environment"
      level="3"
      takeaway="Test is a fifth of spend."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="g-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Spend by environment"
      ></cf-dropdown-menu>
      <cf-pie-chart
        donut
        data-inner="split"
        label="Spend by environment"
        center-label="Spend"
        format="currency"
        category-label="Environment"
        value-label="Spend"
        summary="Production is the largest environment of 3."
      ></cf-pie-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>`,innerSettings:{single:{series:[{key:`storefront`,label:`Storefront`}],data:[{date:`2026-10-01`,values:{storefront:2230}},{date:`2026-10-02`,values:{storefront:2312}},{date:`2026-10-03`,values:{storefront:2198}},{date:`2026-10-04`,values:{storefront:2370}},{date:`2026-10-05`,values:{storefront:2282}},{date:`2026-10-06`,values:{storefront:2166}},{date:`2026-10-07`,values:{storefront:2324}},{date:`2026-10-08`,values:{storefront:2256}},{date:`2026-10-09`,values:{storefront:2382}},{date:`2026-10-10`,values:{storefront:2222}},{date:`2026-10-11`,values:{storefront:2324}},{date:`2026-10-12`,values:{storefront:2384}},{date:`2026-10-13`,values:{storefront:2264}},{date:`2026-10-14`,values:{storefront:2320}},{date:`2026-10-15`,values:{storefront:2314}},{date:`2026-10-16`,values:{storefront:2396}},{date:`2026-10-17`,values:{storefront:2282}},{date:`2026-10-18`,values:{storefront:2454}},{date:`2026-10-19`,values:{storefront:2366}},{date:`2026-10-20`,values:{storefront:2250}},{date:`2026-10-21`,values:{storefront:2408}},{date:`2026-10-22`,values:{storefront:2340}},{date:`2026-10-23`,values:{storefront:2466}},{date:`2026-10-24`,values:{storefront:2306}},{date:`2026-10-25`,values:{storefront:2408}},{date:`2026-10-26`,values:{storefront:2468}},{date:`2026-10-27`,values:{storefront:2348}},{date:`2026-10-28`,values:{storefront:2404}},{date:`2026-10-29`,values:{storefront:2398}},{date:`2026-10-30`,values:{storefront:2480}}]},split:{data:[{label:`Production`,value:189e3},{label:`Test`,value:64e3},{label:`Development`,value:58e3}]},"f-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},"g-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]}}},parameters:{confection:{tag:`cf-chart-page`}}},h={name:`Custom filters label`,args:{eyebrow:`Security`,heading:`Open findings`,headingLevel:1,lead:`Findings that are open in the storefront projects.`,statement:`As of October 30, 2026`,filterLabel:`Choose what to show`,innerHTML:`<cf-select slot="filters" data-inner="severity" label="Severity"></cf-select>
<cf-chart-page-item wide>
  <cf-card>
    <cf-chart-layout
      eyebrow="As of October 30, 2026"
      heading="Findings by severity"
      level="3"
      takeaway="125 findings are open."
      as-of="October 30, 2026, 6:00 a.m. UTC"
      source="Billing export"
    >
      <cf-dropdown-menu
        slot="actions"
        data-inner="h-menu"
        show="icon"
        variant="tertiary"
        size="sm"
        align="end"
        label="Actions for Findings by severity"
      ></cf-dropdown-menu>
      <cf-bar-chart
        data-inner="open"
        label="Open findings by severity"
        category-label="Severity"
        value-label="Open findings"
        summary="Low severity findings are the most common."
      ></cf-bar-chart>
    </cf-chart-layout>
  </cf-card>
</cf-chart-page-item>`,innerSettings:{severity:{options:[{value:`all`,label:`All severities`},{value:`critical`,label:`Critical`},{value:`high`,label:`High`}],value:`all`},open:{data:[{label:`Critical`,value:3},{label:`High`,value:14},{label:`Medium`,value:41},{label:`Low`,value:67}]},"h-menu":{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]}}},parameters:{confection:{tag:`cf-chart-page`}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Filters and five charts",
  "args": {
    "eyebrow": "Budgets and security",
    "heading": "Platform spend and findings",
    "headingLevel": 1,
    "lead": "Spend and open security findings for the teams on the platform. The filters apply to every chart on this page.",
    "statement": "October 1, 2026 to October 30, 2026, all teams",
    "innerHTML": "<cf-select\\n  slot=\\"filters\\"\\n  data-inner=\\"period\\"\\n  label=\\"Period\\"\\n  hint=\\"The last day is October 30, 2026.\\"\\n></cf-select>\\n<cf-select slot=\\"filters\\" data-inner=\\"team\\" label=\\"Team\\"></cf-select>\\n<cf-chart-page-item wide>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"Last 30 days\\"\\n      heading=\\"Daily spend compared with the budget\\"\\n      level=\\"3\\"\\n      takeaway=\\"Daily spend stayed under the daily budget.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"a-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Daily spend compared with the budget\\"\\n      ></cf-dropdown-menu>\\n      <cf-line-chart\\n        data-inner=\\"daily\\"\\n        label=\\"Daily spend, October 2026\\"\\n        format=\\"currency\\"\\n        summary=\\"Spend rose slowly through October and stayed under the daily budget.\\"\\n      ></cf-line-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>\\n<cf-chart-page-item>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"Last 30 days\\"\\n      heading=\\"Spend by service\\"\\n      level=\\"3\\"\\n      takeaway=\\"Compute is the largest service.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"b-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Spend by service\\"\\n      ></cf-dropdown-menu>\\n      <cf-bar-chart\\n        orientation=\\"horizontal\\"\\n        sort=\\"value\\"\\n        data-inner=\\"service\\"\\n        label=\\"Spend by service\\"\\n        format=\\"currency\\"\\n        category-label=\\"Service\\"\\n        value-label=\\"Spend, last 30 days\\"\\n        summary=\\"Compute is the largest service.\\"\\n      ></cf-bar-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>\\n<cf-chart-page-item>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"Last 30 days\\"\\n      heading=\\"Spend by environment\\"\\n      level=\\"3\\"\\n      takeaway=\\"Production is 61 percent of spend.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"c-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Spend by environment\\"\\n      ></cf-dropdown-menu>\\n      <cf-pie-chart\\n        donut\\n        data-inner=\\"environment\\"\\n        label=\\"Spend by environment\\"\\n        center-label=\\"Spend\\"\\n        format=\\"currency\\"\\n        category-label=\\"Environment\\"\\n        value-label=\\"Spend\\"\\n        summary=\\"Production is the largest environment of 3.\\"\\n      ></cf-pie-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>\\n<cf-chart-page-item>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"As of October 30, 2026\\"\\n      heading=\\"Open findings by severity\\"\\n      level=\\"3\\"\\n      takeaway=\\"3 critical findings need a fix by November 6, 2026.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"d-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Open findings by severity\\"\\n      ></cf-dropdown-menu>\\n      <cf-bar-chart\\n        data-inner=\\"findings\\"\\n        label=\\"Open findings by severity\\"\\n        category-label=\\"Severity\\"\\n        value-label=\\"Open findings\\"\\n        summary=\\"Low severity findings are the most common.\\"\\n      ></cf-bar-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>\\n<cf-chart-page-item>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"Last 30 days\\"\\n      heading=\\"Spend by team and service\\"\\n      level=\\"3\\"\\n      takeaway=\\"Records team spent the most, mostly on compute.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"e-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Spend by team and service\\"\\n      ></cf-dropdown-menu>\\n      <cf-bar-chart\\n        orientation=\\"horizontal\\"\\n        stacked\\n        sort=\\"value\\"\\n        data-inner=\\"team-service\\"\\n        label=\\"Spend by team and service\\"\\n        format=\\"currency\\"\\n        category-label=\\"Team\\"\\n        summary=\\"Compute and analytics are the two largest services for every team.\\"\\n      ></cf-bar-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>",
    "innerSettings": {
      "period": {
        "options": [
          {
            "value": "7",
            "label": "Last 7 days"
          },
          {
            "value": "30",
            "label": "Last 30 days"
          },
          {
            "value": "60",
            "label": "Last 60 days"
          }
        ],
        "value": "30"
      },
      "team": {
        "options": [
          {
            "value": "all",
            "label": "All teams"
          },
          {
            "value": "storefront",
            "label": "Storefront"
          },
          {
            "value": "booking",
            "label": "Booking"
          },
          {
            "value": "records",
            "label": "Records team"
          }
        ],
        "value": "all"
      },
      "daily": {
        "series": [
          {
            "key": "storefront",
            "label": "Storefront"
          },
          {
            "key": "booking",
            "label": "Booking"
          },
          {
            "key": "records",
            "label": "Records team"
          }
        ],
        "data": [
          {
            "date": "2026-10-01",
            "values": {
              "storefront": 2230,
              "booking": 1736,
              "records": 1558
            }
          },
          {
            "date": "2026-10-02",
            "values": {
              "storefront": 2312,
              "booking": 1892,
              "records": 1663
            }
          },
          {
            "date": "2026-10-03",
            "values": {
              "storefront": 2198,
              "booking": 1822,
              "records": 1726
            }
          },
          {
            "date": "2026-10-04",
            "values": {
              "storefront": 2370,
              "booking": 1946,
              "records": 1609
            }
          },
          {
            "date": "2026-10-05",
            "values": {
              "storefront": 2282,
              "booking": 1784,
              "records": 1668
            }
          },
          {
            "date": "2026-10-06",
            "values": {
              "storefront": 2166,
              "booking": 1884,
              "records": 1665
            }
          },
          {
            "date": "2026-10-07",
            "values": {
              "storefront": 2324,
              "booking": 1942,
              "records": 1750
            }
          },
          {
            "date": "2026-10-08",
            "values": {
              "storefront": 2256,
              "booking": 1820,
              "records": 1639
            }
          },
          {
            "date": "2026-10-09",
            "values": {
              "storefront": 2382,
              "booking": 1874,
              "records": 1814
            }
          },
          {
            "date": "2026-10-10",
            "values": {
              "storefront": 2222,
              "booking": 1866,
              "records": 1729
            }
          },
          {
            "date": "2026-10-11",
            "values": {
              "storefront": 2324,
              "booking": 1946,
              "records": 1616
            }
          },
          {
            "date": "2026-10-12",
            "values": {
              "storefront": 2384,
              "booking": 1830,
              "records": 1777
            }
          },
          {
            "date": "2026-10-13",
            "values": {
              "storefront": 2264,
              "booking": 2000,
              "records": 1712
            }
          },
          {
            "date": "2026-10-14",
            "values": {
              "storefront": 2320,
              "booking": 1910,
              "records": 1841
            }
          },
          {
            "date": "2026-10-15",
            "values": {
              "storefront": 2314,
              "booking": 1792,
              "records": 1684
            }
          },
          {
            "date": "2026-10-16",
            "values": {
              "storefront": 2396,
              "booking": 1948,
              "records": 1789
            }
          },
          {
            "date": "2026-10-17",
            "values": {
              "storefront": 2282,
              "booking": 1878,
              "records": 1852
            }
          },
          {
            "date": "2026-10-18",
            "values": {
              "storefront": 2454,
              "booking": 2002,
              "records": 1735
            }
          },
          {
            "date": "2026-10-19",
            "values": {
              "storefront": 2366,
              "booking": 1840,
              "records": 1794
            }
          },
          {
            "date": "2026-10-20",
            "values": {
              "storefront": 2250,
              "booking": 1940,
              "records": 1791
            }
          },
          {
            "date": "2026-10-21",
            "values": {
              "storefront": 2408,
              "booking": 1998,
              "records": 1876
            }
          },
          {
            "date": "2026-10-22",
            "values": {
              "storefront": 2340,
              "booking": 1876,
              "records": 1765
            }
          },
          {
            "date": "2026-10-23",
            "values": {
              "storefront": 2466,
              "booking": 1930,
              "records": 1940
            }
          },
          {
            "date": "2026-10-24",
            "values": {
              "storefront": 2306,
              "booking": 1922,
              "records": 1855
            }
          },
          {
            "date": "2026-10-25",
            "values": {
              "storefront": 2408,
              "booking": 2002,
              "records": 1742
            }
          },
          {
            "date": "2026-10-26",
            "values": {
              "storefront": 2468,
              "booking": 1886,
              "records": 1903
            }
          },
          {
            "date": "2026-10-27",
            "values": {
              "storefront": 2348,
              "booking": 2056,
              "records": 1838
            }
          },
          {
            "date": "2026-10-28",
            "values": {
              "storefront": 2404,
              "booking": 1966,
              "records": 1967
            }
          },
          {
            "date": "2026-10-29",
            "values": {
              "storefront": 2398,
              "booking": 1848,
              "records": 1810
            }
          },
          {
            "date": "2026-10-30",
            "values": {
              "storefront": 2480,
              "booking": 2004,
              "records": 1915
            }
          }
        ],
        "reference": {
          "value": 2600,
          "label": "Daily budget"
        }
      },
      "service": {
        "data": [
          {
            "label": "Compute",
            "value": 142300
          },
          {
            "label": "Analytics",
            "value": 96800
          },
          {
            "label": "Storage",
            "value": 41200
          },
          {
            "label": "Networking",
            "value": 18700
          },
          {
            "label": "Other",
            "value": 12400
          }
        ]
      },
      "environment": {
        "data": [
          {
            "label": "Production",
            "value": 189000
          },
          {
            "label": "Test",
            "value": 64000
          },
          {
            "label": "Development",
            "value": 58000
          }
        ]
      },
      "findings": {
        "data": [
          {
            "label": "Critical",
            "value": 3
          },
          {
            "label": "High",
            "value": 14
          },
          {
            "label": "Medium",
            "value": 41
          },
          {
            "label": "Low",
            "value": 67
          }
        ]
      },
      "team-service": {
        "series": [
          {
            "key": "compute",
            "label": "Compute"
          },
          {
            "key": "storage",
            "label": "Storage"
          },
          {
            "key": "networking",
            "label": "Networking"
          },
          {
            "key": "analytics",
            "label": "Analytics"
          },
          {
            "key": "other",
            "label": "Other"
          }
        ],
        "data": [
          {
            "label": "Storefront",
            "values": {
              "compute": 22400,
              "storage": 8100,
              "networking": 3900,
              "analytics": 19800,
              "other": 4080
            }
          },
          {
            "label": "Booking",
            "values": {
              "compute": 17300,
              "storage": 6400,
              "networking": 2800,
              "analytics": 14100,
              "other": 2890
            }
          },
          {
            "label": "Records team",
            "values": {
              "compute": 31200,
              "storage": 9800,
              "networking": 4100,
              "analytics": 24600,
              "other": 4210
            }
          }
        ]
      },
      "a-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "b-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "c-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "d-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "e-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-page"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "No filters, two charts",
  "args": {
    "eyebrow": "",
    "heading": "Spend by environment",
    "headingLevel": 2,
    "lead": "",
    "statement": "September 2026, production and test",
    "innerHTML": "<cf-chart-page-item>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"October 2026\\"\\n      heading=\\"Storefront spend\\"\\n      level=\\"3\\"\\n      takeaway=\\"Storefront spend grew 6 percent.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"f-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Storefront spend\\"\\n      ></cf-dropdown-menu>\\n      <cf-area-chart\\n        data-inner=\\"single\\"\\n        label=\\"Daily spend, October 2026\\"\\n        format=\\"currency\\"\\n        summary=\\"Spend rose slowly through October and stayed under the daily budget.\\"\\n      ></cf-area-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>\\n<cf-chart-page-item>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"September 2026\\"\\n      heading=\\"Spend by environment\\"\\n      level=\\"3\\"\\n      takeaway=\\"Test is a fifth of spend.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"g-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Spend by environment\\"\\n      ></cf-dropdown-menu>\\n      <cf-pie-chart\\n        donut\\n        data-inner=\\"split\\"\\n        label=\\"Spend by environment\\"\\n        center-label=\\"Spend\\"\\n        format=\\"currency\\"\\n        category-label=\\"Environment\\"\\n        value-label=\\"Spend\\"\\n        summary=\\"Production is the largest environment of 3.\\"\\n      ></cf-pie-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>",
    "innerSettings": {
      "single": {
        "series": [
          {
            "key": "storefront",
            "label": "Storefront"
          }
        ],
        "data": [
          {
            "date": "2026-10-01",
            "values": {
              "storefront": 2230
            }
          },
          {
            "date": "2026-10-02",
            "values": {
              "storefront": 2312
            }
          },
          {
            "date": "2026-10-03",
            "values": {
              "storefront": 2198
            }
          },
          {
            "date": "2026-10-04",
            "values": {
              "storefront": 2370
            }
          },
          {
            "date": "2026-10-05",
            "values": {
              "storefront": 2282
            }
          },
          {
            "date": "2026-10-06",
            "values": {
              "storefront": 2166
            }
          },
          {
            "date": "2026-10-07",
            "values": {
              "storefront": 2324
            }
          },
          {
            "date": "2026-10-08",
            "values": {
              "storefront": 2256
            }
          },
          {
            "date": "2026-10-09",
            "values": {
              "storefront": 2382
            }
          },
          {
            "date": "2026-10-10",
            "values": {
              "storefront": 2222
            }
          },
          {
            "date": "2026-10-11",
            "values": {
              "storefront": 2324
            }
          },
          {
            "date": "2026-10-12",
            "values": {
              "storefront": 2384
            }
          },
          {
            "date": "2026-10-13",
            "values": {
              "storefront": 2264
            }
          },
          {
            "date": "2026-10-14",
            "values": {
              "storefront": 2320
            }
          },
          {
            "date": "2026-10-15",
            "values": {
              "storefront": 2314
            }
          },
          {
            "date": "2026-10-16",
            "values": {
              "storefront": 2396
            }
          },
          {
            "date": "2026-10-17",
            "values": {
              "storefront": 2282
            }
          },
          {
            "date": "2026-10-18",
            "values": {
              "storefront": 2454
            }
          },
          {
            "date": "2026-10-19",
            "values": {
              "storefront": 2366
            }
          },
          {
            "date": "2026-10-20",
            "values": {
              "storefront": 2250
            }
          },
          {
            "date": "2026-10-21",
            "values": {
              "storefront": 2408
            }
          },
          {
            "date": "2026-10-22",
            "values": {
              "storefront": 2340
            }
          },
          {
            "date": "2026-10-23",
            "values": {
              "storefront": 2466
            }
          },
          {
            "date": "2026-10-24",
            "values": {
              "storefront": 2306
            }
          },
          {
            "date": "2026-10-25",
            "values": {
              "storefront": 2408
            }
          },
          {
            "date": "2026-10-26",
            "values": {
              "storefront": 2468
            }
          },
          {
            "date": "2026-10-27",
            "values": {
              "storefront": 2348
            }
          },
          {
            "date": "2026-10-28",
            "values": {
              "storefront": 2404
            }
          },
          {
            "date": "2026-10-29",
            "values": {
              "storefront": 2398
            }
          },
          {
            "date": "2026-10-30",
            "values": {
              "storefront": 2480
            }
          }
        ]
      },
      "split": {
        "data": [
          {
            "label": "Production",
            "value": 189000
          },
          {
            "label": "Test",
            "value": 64000
          },
          {
            "label": "Development",
            "value": 58000
          }
        ]
      },
      "f-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "g-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-page"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Custom filters label",
  "args": {
    "eyebrow": "Security",
    "heading": "Open findings",
    "headingLevel": 1,
    "lead": "Findings that are open in the storefront projects.",
    "statement": "As of October 30, 2026",
    "filterLabel": "Choose what to show",
    "innerHTML": "<cf-select slot=\\"filters\\" data-inner=\\"severity\\" label=\\"Severity\\"></cf-select>\\n<cf-chart-page-item wide>\\n  <cf-card>\\n    <cf-chart-layout\\n      eyebrow=\\"As of October 30, 2026\\"\\n      heading=\\"Findings by severity\\"\\n      level=\\"3\\"\\n      takeaway=\\"125 findings are open.\\"\\n      as-of=\\"October 30, 2026, 6:00 a.m. UTC\\"\\n      source=\\"Billing export\\"\\n    >\\n      <cf-dropdown-menu\\n        slot=\\"actions\\"\\n        data-inner=\\"h-menu\\"\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        align=\\"end\\"\\n        label=\\"Actions for Findings by severity\\"\\n      ></cf-dropdown-menu>\\n      <cf-bar-chart\\n        data-inner=\\"open\\"\\n        label=\\"Open findings by severity\\"\\n        category-label=\\"Severity\\"\\n        value-label=\\"Open findings\\"\\n        summary=\\"Low severity findings are the most common.\\"\\n      ></cf-bar-chart>\\n    </cf-chart-layout>\\n  </cf-card>\\n</cf-chart-page-item>",
    "innerSettings": {
      "severity": {
        "options": [
          {
            "value": "all",
            "label": "All severities"
          },
          {
            "value": "critical",
            "label": "Critical"
          },
          {
            "value": "high",
            "label": "High"
          }
        ],
        "value": "all"
      },
      "open": {
        "data": [
          {
            "label": "Critical",
            "value": 3
          },
          {
            "label": "High",
            "value": 14
          },
          {
            "label": "Medium",
            "value": 41
          },
          {
            "label": "Low",
            "value": 67
          }
        ]
      },
      "h-menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-page"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=e((()=>{n(),at={render:r,id:`components-page-check-your-answers`,title:`Components/Page/Check your answers: cf-check-your-answers cf-check-your-answers-row cf-check-your-answers-section`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:`The text of the link that goes back.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},busy:{control:`boolean`,name:`busy`,description:`Shows that an action is running and blocks a second one.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},declarationError:{control:`text`,name:`declarationError`,description:'The error shown when the request is submitted without the declaration. Without it, the text `confirmRequestError` of the language of the page: "Select the box to confirm your request" in English.',table:{category:`Settings`,type:{summary:`string`}}},declarationLabel:{control:`text`,name:`declarationLabel`,description:`The label of the declaration checkbox. Without it no declaration is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},declared:{control:`boolean`,name:`declared`,description:`Whether the declaration is checked.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},progress:{control:`number`,name:`progress`,description:`How much of the request is complete, as a percent from 0 to 100. A progress bar shows when it is above 0.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},progressLabel:{control:`text`,name:`progressLabel`,description:'The accessible name of the progress indicator. Without it, the text `progress` of the language of the page: "Progress" in English.',table:{category:`Settings`,type:{summary:`string`}}},showError:{control:`boolean`,name:`showError`,description:`Shows the error of the declaration.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},submitLabel:{control:`text`,name:`submitLabel`,description:'The text of the button that submits the request. Without it, the text `submitRequest` of the language of the page: "Submit request" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-check-your-answers slot ":{name:`default`,description:"The sections, as `cf-check-your-answers-section` tags.",control:!1,table:{category:`Slots`}},"cf-check-your-answers slot status":{name:`status`,description:`A message about the last action, such as a note on the answer the reader chose to change.`,control:!1,table:{category:`Slots`}},"cf-check-your-answers event cf-back":{name:`cf-back`,description:`The reader chose Back.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-check-your-answers event cf-submit":{name:`cf-submit`,description:"The reader chose Submit with the declaration selected, and the tag is not `busy`.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-check-your-answers method focusHeading":{name:`focusHeading`,description:`Moves focus to the heading, for a page that shows this one after another page.`,control:!1,table:{category:`Methods`,type:{summary:`focusHeading() => Promise<void>`}}},"cf-check-your-answers-row addLabel":{control:!1,name:`addLabel`,description:`The text of the link shown when the answer is empty.`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-row changeHref":{control:!1,name:`changeHref`,description:`The address the link of the row opens.`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-row changeLabel":{control:!1,name:`changeLabel`,description:`The text of the link that changes the answer.`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-row emptyText":{control:!1,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-row label":{control:!1,name:`label`,description:`The question, in 1 to 4 words.`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-row name":{control:!1,name:`name`,description:`The name of the field that holds the answer.`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-row value":{control:!1,name:`value`,description:`The answer, in the reader's words. An empty answer shows "Not provided".`,table:{category:`Settings of cf-check-your-answers-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-section heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-check-your-answers-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-check-your-answers-section headingLevel":{control:!1,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings of cf-check-your-answers-section`,type:{summary:`number`},defaultValue:{summary:`2`}}},"cf-check-your-answers-section slot ":{name:`default`,description:"The rows, as `cf-check-your-answers-row` tags.",control:!1,table:{category:`Slots of cf-check-your-answers-section`}},"cf-check-your-answers-section event cf-change":{name:`cf-change`,description:"The reader chose a Change or Add link. The detail holds `name` and `href` of the row.",control:!1,table:{category:`Events of cf-check-your-answers-section`,type:{summary:`{ name: string; href: string; }`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Check your answers shows every answer the reader gave, grouped in sections, with a way to change each one before the reader submits. The sections are `cf-check-your-answers-section` tags between the tags, and each section holds `cf-check-your-answers-row` tags. The tag draws the heading, the Back button, the declaration with its error, and the Submit button. It owns the declaration: Submit without the box selected shows the error and fires nothing, and `cf-submit` fires only when the reader may submit.\n\n`<cf-check-your-answers>` `<cf-check-your-answers-row>` `<cf-check-your-answers-section>`"},story:{inline:!1,height:`640px`}},confection:{title:`Check your answers`,guidance:`## When to use

- The last page of a [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- Any form whose submission the user cannot undo, such as a project request, a storefront, or an order.
- Any form with a legal declaration, such as a statement that the information is true.

## When not to use

- A form with 1 or 2 fields: validate on submit and show the result.
- A read-only record the user is only viewing: use a [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs) on the record page.
- A page shown after submit: use [\`confirmation-page\`](?path=/docs/components-page-confirmation-page--docs).
- A comparison of many records: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. The key repeats the question in 1 to 4 words: "Workload name", "Monthly budget".
2. The value shows the answer in the words the user chose: "Production" for the Production option, "$12,000.00" for 12000.
3. The Change link text is "Change". Its visually hidden text names the question: "Change workload name".
4. A skipped optional question shows "Not provided" and the link text "Add" with the visually hidden question name.
5. A long answer wraps. It is never cut.
6. The declaration states what the user agrees to in one sentence: "I confirm that the information in this request is correct and that my account has approved it."
7. The submit button names the action: "Submit request".

## Accessibility

- 1.3.1 Info and relationships: each section is a heading followed by a description list. Keys and values are \`dt\` and \`dd\` elements.
- 2.4.4 Link purpose (in context): every Change link has visually hidden text that names the question.
- 2.4.6 Headings and labels: each section has a heading, and the page has 1 \`h1\`. The page heading is at the level of \`heading-level\` of \`cf-check-your-answers\` (1 to 6, default 1), and a section heading is at the level of \`heading-level\` of its \`cf-check-your-answers-section\` (default 2).
- 3.3.4 Error prevention (legal, financial, data): the user can review, change, and confirm before submit.
- 2.5.8 Target size: the Change link has a hit area of at least 24 by 24 CSS pixels, and 44 px on \`narrow\`.
- ARIA pattern: None.

## Related items

- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): the rows.
- [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs): the steps that the Change links open.
- [\`confirmation-page\`](?path=/docs/components-page-confirmation-page--docs): the page after Submit.
- [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs), [\`button\`](?path=/docs/components-actions-button--docs), [\`section-heading\`](?path=/docs/components-text-styles-section-heading--docs): the parts.`,components:{"cf-check-your-answers":{attributes:{backLabel:`back-label`,busy:`busy`,declarationError:`declaration-error`,declarationLabel:`declaration-label`,declared:`declared`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,progress:`progress`,progressLabel:`progress-label`,showError:`show-error`,submitLabel:`submit-label`},defaults:{backLabel:``,busy:!1,declarationLabel:``,declared:!1,eyebrow:``,heading:``,headingLevel:1,progress:0,showError:!1}},"cf-check-your-answers-row":{attributes:{addLabel:`add-label`,changeHref:`change-href`,changeLabel:`change-label`,emptyText:`empty-text`,label:`label`,name:`name`,value:`value`},defaults:{addLabel:``,changeHref:``,changeLabel:``,emptyText:``,label:``,name:``,value:``}},"cf-check-your-answers-section":{attributes:{heading:`heading`,headingLevel:`heading-level`},defaults:{heading:``,headingLevel:2}}},events:[`cf-back`,`cf-submit`,`cf-change`]}}},g={name:`Answers with Change links`,args:{backLabel:`Back`,busy:!1,declarationLabel:`I confirm that the details are correct and the budget is approved.`,declared:!1,eyebrow:`Project request`,heading:`Check your answers before you submit`,headingLevel:1,progress:100,showError:!1,progressLabel:`Request progress`,innerHTML:`<cf-check-your-answers-section heading="Project">
  <cf-check-your-answers-row
    name="name"
    label="Project name"
    value="records-storefront-prod"
    change-href="#step-name"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="environment"
    label="Environment"
    value="Production"
    change-href="#step-environment"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="budget"
    label="Monthly budget"
    value="$12,000"
    change-href="#step-budget"
  ></cf-check-your-answers-row>
</cf-check-your-answers-section>
<cf-check-your-answers-section heading="Contact">
  <cf-check-your-answers-row
    name="contact"
    label="Technical contact"
    value="Dana Ortiz"
    change-href="#step-contact"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="email"
    label="Email address"
    value="dana.ortiz@example.test"
    change-href="#step-email"
  ></cf-check-your-answers-row>
</cf-check-your-answers-section>`},parameters:{confection:{tag:`cf-check-your-answers`}}},_={name:`Declaration error`,args:{backLabel:`Back`,busy:!1,declarationLabel:`I confirm that the details are correct.`,declared:!1,eyebrow:``,heading:`Check your answers`,headingLevel:1,progress:100,showError:!0,submitLabel:`Send request`,innerHTML:`<cf-check-your-answers-section heading="Project">
  <cf-check-your-answers-row
    name="name"
    label="Project name"
    value="records-storefront-prod"
    change-href="#step-name"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="environment"
    label="Environment"
    value="Production"
    change-href="#step-environment"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="budget"
    label="Monthly budget"
    value="$12,000"
    change-href="#step-budget"
  ></cf-check-your-answers-row>
</cf-check-your-answers-section>
<cf-check-your-answers-section heading="Contact">
  <cf-check-your-answers-row
    name="contact"
    label="Technical contact"
    value="Dana Ortiz"
    change-href="#step-contact"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="email"
    label="Email address"
    value="dana.ortiz@example.test"
    change-href="#step-email"
  ></cf-check-your-answers-row>
</cf-check-your-answers-section>`},parameters:{confection:{tag:`cf-check-your-answers`}}},v={name:`Optional answer not provided`,args:{backLabel:``,busy:!1,declarationLabel:`I confirm that the contact agrees to receive approval notices.`,declared:!0,eyebrow:`Contact update`,heading:`Check the new contact`,headingLevel:2,progress:80,showError:!1,innerHTML:`<cf-check-your-answers-section heading="Contact">
  <cf-check-your-answers-row
    name="contact"
    label="Technical contact"
    value="Dana Ortiz"
    change-href="#step-contact"
  ></cf-check-your-answers-row>
  <cf-check-your-answers-row
    name="phone"
    label="Phone number"
    value=""
    change-href="#step-phone"
    add-label="Add a phone number"
    empty-text="Not provided"
  ></cf-check-your-answers-row>
</cf-check-your-answers-section>`},parameters:{confection:{tag:`cf-check-your-answers`}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Answers with Change links",
  "args": {
    "backLabel": "Back",
    "busy": false,
    "declarationLabel": "I confirm that the details are correct and the budget is approved.",
    "declared": false,
    "eyebrow": "Project request",
    "heading": "Check your answers before you submit",
    "headingLevel": 1,
    "progress": 100,
    "showError": false,
    "progressLabel": "Request progress",
    "innerHTML": "<cf-check-your-answers-section heading=\\"Project\\">\\n  <cf-check-your-answers-row\\n    name=\\"name\\"\\n    label=\\"Project name\\"\\n    value=\\"records-storefront-prod\\"\\n    change-href=\\"#step-name\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"environment\\"\\n    label=\\"Environment\\"\\n    value=\\"Production\\"\\n    change-href=\\"#step-environment\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"budget\\"\\n    label=\\"Monthly budget\\"\\n    value=\\"$12,000\\"\\n    change-href=\\"#step-budget\\"\\n  ></cf-check-your-answers-row>\\n</cf-check-your-answers-section>\\n<cf-check-your-answers-section heading=\\"Contact\\">\\n  <cf-check-your-answers-row\\n    name=\\"contact\\"\\n    label=\\"Technical contact\\"\\n    value=\\"Dana Ortiz\\"\\n    change-href=\\"#step-contact\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"email\\"\\n    label=\\"Email address\\"\\n    value=\\"dana.ortiz@example.test\\"\\n    change-href=\\"#step-email\\"\\n  ></cf-check-your-answers-row>\\n</cf-check-your-answers-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-check-your-answers"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Declaration error",
  "args": {
    "backLabel": "Back",
    "busy": false,
    "declarationLabel": "I confirm that the details are correct.",
    "declared": false,
    "eyebrow": "",
    "heading": "Check your answers",
    "headingLevel": 1,
    "progress": 100,
    "showError": true,
    "submitLabel": "Send request",
    "innerHTML": "<cf-check-your-answers-section heading=\\"Project\\">\\n  <cf-check-your-answers-row\\n    name=\\"name\\"\\n    label=\\"Project name\\"\\n    value=\\"records-storefront-prod\\"\\n    change-href=\\"#step-name\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"environment\\"\\n    label=\\"Environment\\"\\n    value=\\"Production\\"\\n    change-href=\\"#step-environment\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"budget\\"\\n    label=\\"Monthly budget\\"\\n    value=\\"$12,000\\"\\n    change-href=\\"#step-budget\\"\\n  ></cf-check-your-answers-row>\\n</cf-check-your-answers-section>\\n<cf-check-your-answers-section heading=\\"Contact\\">\\n  <cf-check-your-answers-row\\n    name=\\"contact\\"\\n    label=\\"Technical contact\\"\\n    value=\\"Dana Ortiz\\"\\n    change-href=\\"#step-contact\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"email\\"\\n    label=\\"Email address\\"\\n    value=\\"dana.ortiz@example.test\\"\\n    change-href=\\"#step-email\\"\\n  ></cf-check-your-answers-row>\\n</cf-check-your-answers-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-check-your-answers"
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Optional answer not provided",
  "args": {
    "backLabel": "",
    "busy": false,
    "declarationLabel": "I confirm that the contact agrees to receive approval notices.",
    "declared": true,
    "eyebrow": "Contact update",
    "heading": "Check the new contact",
    "headingLevel": 2,
    "progress": 80,
    "showError": false,
    "innerHTML": "<cf-check-your-answers-section heading=\\"Contact\\">\\n  <cf-check-your-answers-row\\n    name=\\"contact\\"\\n    label=\\"Technical contact\\"\\n    value=\\"Dana Ortiz\\"\\n    change-href=\\"#step-contact\\"\\n  ></cf-check-your-answers-row>\\n  <cf-check-your-answers-row\\n    name=\\"phone\\"\\n    label=\\"Phone number\\"\\n    value=\\"\\"\\n    change-href=\\"#step-phone\\"\\n    add-label=\\"Add a phone number\\"\\n    empty-text=\\"Not provided\\"\\n  ></cf-check-your-answers-row>\\n</cf-check-your-answers-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-check-your-answers"
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=e((()=>{n(),lt={render:r,id:`components-page-confirmation-page`,title:`Components/Page/Confirmation page: cf-confirmation-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},email:{control:`text`,name:`email`,description:`The address the confirmation was sent to. Without it the line is left out.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},links:{control:`object`,name:`links`,description:`The links onward: \\[{ label, href }].`,table:{category:`Settings`,type:{summary:`ConfirmationLink[]`,detail:`export interface ConfirmationLink {
  label: string;
  href: string;
}`},defaultValue:{summary:`[]`}}},nextHeading:{control:`text`,name:`nextHeading`,description:'The heading above the next steps. Without it, the text `whatHappensNext` of the language of the page: "What happens next" in English.',table:{category:`Settings`,type:{summary:`string`}}},reference:{control:`text`,name:`reference`,description:`A reference the reader can quote, such as a request number.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},referenceLabel:{control:`text`,name:`referenceLabel`,description:'The word before the reference number. Without it, the text `request` of the language of the page: "Request" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-confirmation-page slot ":{name:`default`,description:`What happens next: an ordered list of 2 to 5 steps.`,control:!1,table:{category:`Slots`}},"cf-confirmation-page slot banner":{name:`banner`,description:`A banner along the top edge.`,control:!1,table:{category:`Slots`}},"cf-confirmation-page slot footer":{name:`footer`,description:"The app footer, a [`cf-app-footer`](?path=/docs/components-navigation-app-footer--docs).",control:!1,table:{category:`Slots`}},"cf-confirmation-page slot header":{name:`header`,description:"The app header, a [`cf-app-header`](?path=/docs/components-navigation-app-header--docs).",control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A confirmation page tells the user that a task is done, gives the reference number, and says what happens next. The title, the reference, and the email address are attributes. The steps that follow are the content between the tags, normally a [`cf-ordered-list`](?path=/docs/components-content-ordered-list--docs). The links onward are the `links` property: \\[{ label, href }]. The title is the `h1` of the page unless `heading-level` says otherwise. The page is a whole page: it draws its own `main` landmark and a skip link, and the frame is the content of the `banner`, `header`, and `footer` slots. A region with no content is not drawn.\n\n`<cf-confirmation-page>`"},story:{inline:!1,height:`640px`}},confection:{title:`Confirmation page`,guidance:`## When to use

- The page after a user submits a request, an application, or a payment.
- The page after a user completes a task that other people will act on, such as an approval request.

## When not to use

- A result that needs no explanation, such as a saved setting: use a [\`toast\`](?path=/docs/components-feedback-toast--docs).
- A failed task: use [\`error-page\`](?path=/docs/components-page-error-page--docs).
- A long report of results: use a table page.
- The signed-out page: use [\`sign-in-page\`](?path=/docs/components-page-sign-in-page--docs).

## Content rules

1. The title states what was done: "Request submitted", "Application received".
2. The reference line is the label and number: "Request REQ-2026-04817".
3. Each step says who acts and when: "The Example Company support team reviews your request within 2 business days."
4. The steps are in the order they happen.
5. The email line states the address: "We sent a confirmation to dana.ortiz@example.com."
6. Links onward name their destinations: "View your requests", "Request another project".
7. The page does not thank the user and does not use exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: the panel title is the \`h1\`, the steps are an \`ol\`, and the page has a \`main\` landmark.
- 1.3.1 Info and relationships: the title is a real heading. The \`heading-level\` setting (1 to 6, default 1) gives it the level that fits the page outline, and the heading of the next steps is one level below it.
- 1.4.1 Use of color: the title and the success icon state the result in addition to the color.
- 1.4.3 Contrast (minimum): the panel text on the success surface meets 4.5:1 in both themes.
- 2.4.2 Page titled: the title states the result.
- 4.1.3 Status messages: the page is a new page, so the title and the \`h1\` announce the result.
- ARIA pattern: None.

## Related items

- [\`check-your-answers\`](?path=/docs/components-page-check-your-answers--docs): the page before submit.
- [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs): the form that leads here.
- [\`form-page\`](?path=/docs/components-page-form-page--docs): the layout of the form pages.
- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs), [\`callout\`](?path=/docs/components-callouts-callout--docs), [\`link\`](?path=/docs/components-actions-link--docs): the parts.
- [\`sign-in-page\`](?path=/docs/components-page-sign-in-page--docs): the signed-out page.`,components:{"cf-confirmation-page":{attributes:{email:`email`,heading:`heading`,headingLevel:`heading-level`,nextHeading:`next-heading`,reference:`reference`,referenceLabel:`reference-label`},defaults:{email:``,heading:``,headingLevel:1,links:[],reference:``}}},events:[]}}},y={name:`Reference number and email`,args:{email:`dana.ortiz@example.test`,heading:`Request submitted`,headingLevel:1,links:[{label:`View your requests`,href:`#requests`},{label:`Request another project`,href:`#new`},{label:`Read the landing zone guide`,href:`#guide`}],reference:`REQ-2026-04817`,innerHTML:`<cf-ordered-list variant="spaced">
  <li>
    The platform support team reviews your request within 2 business days. A
    reviewer may email you with questions.
  </li>
  <li>The security officer approves the production environment.</li>
  <li>
    The team creates the project and adds your group. This takes up to 3
    business days after approval.
  </li>
  <li>You receive an email with the project ID.</li>
</cf-ordered-list>`},parameters:{confection:{tag:`cf-confirmation-page`}}},b={name:`No reference number`,args:{email:``,heading:`Contact details updated`,headingLevel:1,links:[{label:`Back to the project`,href:`#project`}],reference:``,nextHeading:`What changes now`,innerHTML:`<cf-ordered-list variant="spaced">
  <li>
    The new technical contact receives approval notices from October 31, 2026.
  </li>
  <li>The previous contact receives one last email that lists the change.</li>
</cf-ordered-list>`},parameters:{confection:{tag:`cf-confirmation-page`}}},x={name:`Custom reference label, heading level 2`,args:{email:`dana.ortiz@example.test`,heading:`Request received`,headingLevel:2,links:[{label:`View your requests`,href:`#requests`},{label:`Request another project`,href:`#new`}],reference:`REQ-2026-04818`,referenceLabel:`Access request`,innerHTML:`<cf-ordered-list variant="spaced">
  <li>
    A person on the support team reviews your request within 2 business days.
  </li>
  <li>The team emails you the decision.</li>
</cf-ordered-list>`},parameters:{confection:{tag:`cf-confirmation-page`}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Reference number and email",
  "args": {
    "email": "dana.ortiz@example.test",
    "heading": "Request submitted",
    "headingLevel": 1,
    "links": [
      {
        "label": "View your requests",
        "href": "#requests"
      },
      {
        "label": "Request another project",
        "href": "#new"
      },
      {
        "label": "Read the landing zone guide",
        "href": "#guide"
      }
    ],
    "reference": "REQ-2026-04817",
    "innerHTML": "<cf-ordered-list variant=\\"spaced\\">\\n  <li>\\n    The platform support team reviews your request within 2 business days. A\\n    reviewer may email you with questions.\\n  </li>\\n  <li>The security officer approves the production environment.</li>\\n  <li>\\n    The team creates the project and adds your group. This takes up to 3\\n    business days after approval.\\n  </li>\\n  <li>You receive an email with the project ID.</li>\\n</cf-ordered-list>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-confirmation-page"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "No reference number",
  "args": {
    "email": "",
    "heading": "Contact details updated",
    "headingLevel": 1,
    "links": [
      {
        "label": "Back to the project",
        "href": "#project"
      }
    ],
    "reference": "",
    "nextHeading": "What changes now",
    "innerHTML": "<cf-ordered-list variant=\\"spaced\\">\\n  <li>\\n    The new technical contact receives approval notices from October 31, 2026.\\n  </li>\\n  <li>The previous contact receives one last email that lists the change.</li>\\n</cf-ordered-list>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-confirmation-page"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Custom reference label, heading level 2",
  "args": {
    "email": "dana.ortiz@example.test",
    "heading": "Request received",
    "headingLevel": 2,
    "links": [
      {
        "label": "View your requests",
        "href": "#requests"
      },
      {
        "label": "Request another project",
        "href": "#new"
      }
    ],
    "reference": "REQ-2026-04818",
    "referenceLabel": "Access request",
    "innerHTML": "<cf-ordered-list variant=\\"spaced\\">\\n  <li>\\n    A person on the support team reviews your request within 2 business days.\\n  </li>\\n  <li>The team emails you the decision.</li>\\n</cf-ordered-list>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-confirmation-page"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=e((()=>{n(),tn={render:r,id:`components-page-create-resource-flow`,title:`Components/Page/Create resource flow: cf-create-resource-flow`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},busy:{control:`boolean`,name:`busy`,description:`Shows the create button of the form in its loading state while the page sends the data.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},cancelLabel:{control:`text`,name:`cancelLabel`,description:'The text of the button that cancels the form. Without it, the text `cancel` of the language of the page: "Cancel" in English.',table:{category:`Settings`,type:{summary:`string`}}},countText:{control:`text`,name:`countText`,description:`The text that states how many results there are.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},createLabel:{control:`text`,name:`createLabel`,description:'The text of the button that creates the item, and the title of the form. Without it, the text `create` of the language of the page: "Create" in English.',table:{category:`Settings`,type:{summary:`string`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},form:{control:`select`,options:[`modal`,`page`],name:`form`,description:`Where the form opens: modal or page.`,table:{category:`Settings`,type:{summary:`'modal' | 'page'`},defaultValue:{summary:`"modal"`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},lead:{control:`text`,name:`lead`,description:`The opening sentence under the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},listLabel:{control:`text`,name:`listLabel`,description:`The name of the list in the breadcrumb of the form page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},status:{control:`text`,name:`status`,description:`A message announced to screen readers politely, such as "Budget alert created. The list has 4 budget alerts."`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},trail:{control:`object`,name:`trail`,description:`The levels of the breadcrumb before the list, each with a text and an address. The list and the form follow.`,table:{category:`Settings`,type:{summary:`BreadcrumbLevel[]`,detail:`export interface BreadcrumbLevel {
  readonly text: string;
  readonly href?: string;
}`},defaultValue:{summary:`[]`}}},view:{control:`select`,options:[`list`,`form`],name:`view`,description:`The view that is shown: list or form.`,table:{category:`Settings`,type:{summary:`'list' | 'form'`},defaultValue:{summary:`"list"`}}},"cf-create-resource-flow slot ":{name:`default`,description:"The list of existing items, normally a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs). It shows in the `list` view.",control:!1,table:{category:`Slots`}},"cf-create-resource-flow slot errors":{name:`errors`,description:"The failure [`cf-alert-banner`](?path=/docs/components-feedback-alert-banner--docs), shown above the fields. A [`cf-form`](?path=/docs/components-inputs-form--docs) around the fields lists their problems itself.",control:!1,table:{category:`Slots`}},"cf-create-resource-flow slot fields":{name:`fields`,description:"The fields of the form: [`cf-text-input`](?path=/docs/components-inputs-text-input--docs), [`cf-select`](?path=/docs/components-inputs-select--docs), [`cf-textarea`](?path=/docs/components-inputs-textarea--docs), or [`cf-radio-group`](?path=/docs/components-inputs-radio-group--docs) tags.",control:!1,table:{category:`Slots`}},"cf-create-resource-flow event cf-cancel":{name:`cf-cancel`,description:'The reader pressed Cancel, the close button of the modal, Escape, or the list level of the breadcrumb. Cancelable. Cancel it to keep the form open, for example to ask "Discard this service account?", and call `close()` when the reader agrees.',control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-create-resource-flow event cf-close":{name:`cf-close`,description:"The form closed, because the reader cancelled or the page called `close()`.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-create-resource-flow event cf-open":{name:`cf-open`,description:"The form opened, because the reader pressed the create button or the page called `open()`.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-create-resource-flow event cf-submit":{name:`cf-submit`,description:`The reader pressed the create button or pressed Enter in a field. The page reads its fields.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-create-resource-flow method close":{name:`close`,description:`Closes the form, shows the list, and returns focus to the create button. It resolves when focus has moved.`,control:!1,table:{category:`Methods`,type:{summary:`close() => Promise<void>`}}},"cf-create-resource-flow method open":{name:`open`,description:`Opens the form. A modal opens as a dialog, and a page form replaces the list and takes focus on its heading.`,control:!1,table:{category:`Methods`,type:{summary:`open() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'A create resource flow takes the reader from the primary button of a list, through a form, to the new item in the list. The list is the content between the tags, normally a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs). The tag draws the page header with the create button, the count line, and the form. The form opens in a modal dialog (`form="modal"`, for 3 fields or fewer) or in its own page that replaces the list (`form="page"`). The element owns which of the two views shows, opens and closes the form, moves focus to the form and back to the create button, and tells the page what the reader did. The fields are the content of the `fields` slot. The page checks the answers when `cf-submit` fires, sets the errors on its fields and in the `errors` slot, and on success updates the list and calls `close()`.\n\n`<cf-create-resource-flow>`'},story:{inline:!1,height:`640px`}},confection:{title:`Create resource flow`,guidance:`## When to use

- Creating one record that belongs in a list, such as a budget alert, a service account, or a service project.
- Any list page with a primary "Create" or "Request" button.

## When not to use

- Creating a record that needs approval before it exists: use [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs), which ends in a request and not in a list item.
- A long process with dependent steps: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- Adding a row to a table by editing in the table: use [\`inline-edit\`](?path=/docs/components-inputs-inline-edit--docs).

## Content rules

1. The primary button names the thing to create, with a verb: "Create budget alert", "Request a project".
2. The modal heading or page title repeats the button: "Create budget alert".
3. The submit button repeats the verb and object. Never "Submit" or "OK".
4. Field labels are nouns. Hints state the format with an example: "Use lowercase letters, numbers, and hyphens. For example, storefront-prod."
5. The success message states the object and the result in the past tense: "Budget alert for storefront-prod created".
6. An error message states the problem and the fix: "Enter a threshold from 1 to 100 percent".
7. The "New" badge reads "New" and has the visually hidden text "created just now".
8. Do not use exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: every field has a visible label above it, and required state is in the label text.
- 2.1.1 Keyboard: the whole flow works with the keyboard.
- 2.4.3 Focus order: focus moves to the first field when the form opens, to the error summary on a failed submit, and to the new row after success. Focus returns to the primary button when the user cancels.
- 3.3.1 Error identification: each failed field is named in text.
- 3.3.2 Labels or instructions: hints appear before the user types.
- 1.4.1 Use of color: the new row shows a "New" badge and a leading bar, in addition to the highlight.
- 4.1.3 Status messages: the toast and the status message for the new count are polite status messages. The failure banner is an alert.
- 1.3.1 Info and relationships: the title of the list and the title of the page form are headings at the level of \`heading-level\` (1 to 6, default 1). The count line is one level below it.
- ARIA pattern: Dialog (modal) for the modal variant.

## Related items

- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs), [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`form\`](?path=/docs/components-inputs-form--docs): the form.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the list.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): the success message.
- [\`badge\`](?path=/docs/components-status-badge--docs): the "New" mark.
- [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs): creation that needs a decision first.
- [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs): creation that needs several steps.
- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs): the list before the first item.`,components:{"cf-create-resource-flow":{attributes:{busy:`busy`,cancelLabel:`cancel-label`,countText:`count-text`,createLabel:`create-label`,eyebrow:`eyebrow`,form:`form`,heading:`heading`,headingLevel:`heading-level`,lead:`lead`,listLabel:`list-label`,status:`status`,view:`view`},defaults:{busy:!1,countText:``,eyebrow:``,form:`modal`,heading:``,headingLevel:1,lead:``,listLabel:``,status:``,trail:[],view:`list`}}},events:[`cf-cancel`,`cf-close`,`cf-open`,`cf-submit`]}}},S={name:`List with a create button`,args:{busy:!1,countText:`3 budget alerts`,eyebrow:`records-storefront-prod`,form:`modal`,heading:`Budget alerts`,headingLevel:1,lead:`Budget alerts email a group when spend reaches a share of the monthly budget.`,listLabel:`Budget alerts`,status:``,trail:[{text:`Projects`,href:`#projects`}],view:`list`,createLabel:`Create budget alert`,innerHTML:`<cf-data-table data-inner="alerts" caption="Budget alerts" hide-caption></cf-data-table>
<cf-text-input
  slot="fields"
  name="name"
  label="Alert name"
  required
  hint="Use lowercase letters, numbers, and hyphens."
></cf-text-input>
<cf-text-input
  slot="fields"
  name="threshold"
  label="Threshold"
  required
  suffix-text="percent"
  width="xs"
  inputmode="numeric"
  hint="Enter a number from 1 to 100."
></cf-text-input>
<cf-select
  slot="fields"
  data-inner="notify"
  name="notify"
  label="Who gets the email?"
  required
  placeholder="Select a group"
></cf-select>`,innerSettings:{alerts:{columns:[{key:`name`,label:`Alert name`},{key:`threshold`,label:`Threshold`,numeric:!0},{key:`notify`,label:`Notifies`},{key:`created`,label:`Created`}],rows:[{id:`spend-50`,name:`spend-50`,threshold:`50 percent`,notify:`owners@example.test`,created:`Sep 8, 2026`},{id:`spend-90`,name:`spend-90`,threshold:`90 percent`,notify:`finance@example.test`,created:`Sep 8, 2026`},{id:`spend-100`,name:`spend-100`,threshold:`100 percent`,notify:`support@example.test`,created:`Oct 2, 2026`}]},notify:{options:[{value:`owners`,label:`owners@example.test`},{value:`finance`,label:`finance@example.test`},{value:`support`,label:`support@example.test`}]}}},parameters:{confection:{tag:`cf-create-resource-flow`}}},C={name:`Form open in a dialog`,args:{busy:!1,countText:`3 budget alerts`,eyebrow:`records-storefront-prod`,form:`modal`,heading:`Budget alerts`,headingLevel:1,lead:`Budget alerts email a group when spend reaches a share of the monthly budget.`,listLabel:``,status:``,trail:[{text:`Projects`,href:`#projects`}],view:`form`,createLabel:`Create budget alert`,cancelLabel:`Cancel`,innerHTML:`<cf-data-table data-inner="alerts" caption="Budget alerts" hide-caption></cf-data-table>
<cf-text-input
  slot="fields"
  name="name"
  label="Alert name"
  required
  hint="Use lowercase letters, numbers, and hyphens."
></cf-text-input>
<cf-text-input
  slot="fields"
  name="threshold"
  label="Threshold"
  required
  suffix-text="percent"
  width="xs"
  inputmode="numeric"
  hint="Enter a number from 1 to 100."
></cf-text-input>
<cf-select
  slot="fields"
  data-inner="notify"
  name="notify"
  label="Who gets the email?"
  required
  placeholder="Select a group"
></cf-select>`,innerSettings:{alerts:{columns:[{key:`name`,label:`Alert name`},{key:`threshold`,label:`Threshold`,numeric:!0},{key:`notify`,label:`Notifies`},{key:`created`,label:`Created`}],rows:[{id:`spend-50`,name:`spend-50`,threshold:`50 percent`,notify:`owners@example.test`,created:`Sep 8, 2026`},{id:`spend-90`,name:`spend-90`,threshold:`90 percent`,notify:`finance@example.test`,created:`Sep 8, 2026`},{id:`spend-100`,name:`spend-100`,threshold:`100 percent`,notify:`support@example.test`,created:`Oct 2, 2026`}]},notify:{options:[{value:`owners`,label:`owners@example.test`},{value:`finance`,label:`finance@example.test`},{value:`support`,label:`support@example.test`}]}}},parameters:{confection:{tag:`cf-create-resource-flow`}}},w={name:`Form open as a page, creating`,args:{busy:!0,countText:`2 service accounts`,eyebrow:`Records team`,form:`page`,heading:`Service accounts`,headingLevel:2,lead:``,listLabel:`Service accounts`,status:``,trail:[{text:`Projects`,href:`#projects`}],view:`form`,createLabel:`Create service account`,innerHTML:`<cf-data-table data-inner="accounts" caption="Service accounts" hide-caption></cf-data-table>
<cf-text-input
  slot="fields"
  name="name"
  label="Service account name"
  required
  hint="Use lowercase letters, numbers, and hyphens."
></cf-text-input>
<cf-select
  slot="fields"
  data-inner="project"
  name="project"
  label="Project"
  required
  placeholder="Select a project"
></cf-select>
<cf-textarea
  slot="fields"
  name="description"
  label="What does it do?"
  required
  rows="3"
  hint="State the workload and the permissions it needs."
></cf-textarea>
<cf-radio-group
  slot="fields"
  data-inner="rotation"
  name="rotation"
  label="How often do the keys rotate?"
  required
  inline
></cf-radio-group>
<cf-select
  slot="fields"
  data-inner="owner"
  name="owner"
  label="Owner group"
  required
  placeholder="Select a group"
></cf-select>`,innerSettings:{accounts:{columns:[{key:`name`,label:`Service account`},{key:`rotation`,label:`Key rotation`},{key:`owner`,label:`Owner group`},{key:`created`,label:`Created`}],rows:[{id:`ivr-runner`,name:`ivr-runner`,rotation:`Every 30 days`,owner:`phone-ops`,created:`Aug 14, 2026`},{id:`queue-reader`,name:`queue-reader`,rotation:`Every 90 days`,owner:`booking-dev`,created:`Sep 21, 2026`}]},project:{options:[{value:`records-phone-prod`,label:`records-phone-prod`},{value:`records-phone-test`,label:`records-phone-test`}]},rotation:{options:[{value:`30`,label:`30 days`},{value:`90`,label:`90 days`}]},owner:{options:[{value:`phone-ops`,label:`phone-ops@example.test`},{value:`booking-dev`,label:`booking-dev@example.test`}]}}},parameters:{confection:{tag:`cf-create-resource-flow`}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "List with a create button",
  "args": {
    "busy": false,
    "countText": "3 budget alerts",
    "eyebrow": "records-storefront-prod",
    "form": "modal",
    "heading": "Budget alerts",
    "headingLevel": 1,
    "lead": "Budget alerts email a group when spend reaches a share of the monthly budget.",
    "listLabel": "Budget alerts",
    "status": "",
    "trail": [
      {
        "text": "Projects",
        "href": "#projects"
      }
    ],
    "view": "list",
    "createLabel": "Create budget alert",
    "innerHTML": "<cf-data-table data-inner=\\"alerts\\" caption=\\"Budget alerts\\" hide-caption></cf-data-table>\\n<cf-text-input\\n  slot=\\"fields\\"\\n  name=\\"name\\"\\n  label=\\"Alert name\\"\\n  required\\n  hint=\\"Use lowercase letters, numbers, and hyphens.\\"\\n></cf-text-input>\\n<cf-text-input\\n  slot=\\"fields\\"\\n  name=\\"threshold\\"\\n  label=\\"Threshold\\"\\n  required\\n  suffix-text=\\"percent\\"\\n  width=\\"xs\\"\\n  inputmode=\\"numeric\\"\\n  hint=\\"Enter a number from 1 to 100.\\"\\n></cf-text-input>\\n<cf-select\\n  slot=\\"fields\\"\\n  data-inner=\\"notify\\"\\n  name=\\"notify\\"\\n  label=\\"Who gets the email?\\"\\n  required\\n  placeholder=\\"Select a group\\"\\n></cf-select>",
    "innerSettings": {
      "alerts": {
        "columns": [
          {
            "key": "name",
            "label": "Alert name"
          },
          {
            "key": "threshold",
            "label": "Threshold",
            "numeric": true
          },
          {
            "key": "notify",
            "label": "Notifies"
          },
          {
            "key": "created",
            "label": "Created"
          }
        ],
        "rows": [
          {
            "id": "spend-50",
            "name": "spend-50",
            "threshold": "50 percent",
            "notify": "owners@example.test",
            "created": "Sep 8, 2026"
          },
          {
            "id": "spend-90",
            "name": "spend-90",
            "threshold": "90 percent",
            "notify": "finance@example.test",
            "created": "Sep 8, 2026"
          },
          {
            "id": "spend-100",
            "name": "spend-100",
            "threshold": "100 percent",
            "notify": "support@example.test",
            "created": "Oct 2, 2026"
          }
        ]
      },
      "notify": {
        "options": [
          {
            "value": "owners",
            "label": "owners@example.test"
          },
          {
            "value": "finance",
            "label": "finance@example.test"
          },
          {
            "value": "support",
            "label": "support@example.test"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-create-resource-flow"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Form open in a dialog",
  "args": {
    "busy": false,
    "countText": "3 budget alerts",
    "eyebrow": "records-storefront-prod",
    "form": "modal",
    "heading": "Budget alerts",
    "headingLevel": 1,
    "lead": "Budget alerts email a group when spend reaches a share of the monthly budget.",
    "listLabel": "",
    "status": "",
    "trail": [
      {
        "text": "Projects",
        "href": "#projects"
      }
    ],
    "view": "form",
    "createLabel": "Create budget alert",
    "cancelLabel": "Cancel",
    "innerHTML": "<cf-data-table data-inner=\\"alerts\\" caption=\\"Budget alerts\\" hide-caption></cf-data-table>\\n<cf-text-input\\n  slot=\\"fields\\"\\n  name=\\"name\\"\\n  label=\\"Alert name\\"\\n  required\\n  hint=\\"Use lowercase letters, numbers, and hyphens.\\"\\n></cf-text-input>\\n<cf-text-input\\n  slot=\\"fields\\"\\n  name=\\"threshold\\"\\n  label=\\"Threshold\\"\\n  required\\n  suffix-text=\\"percent\\"\\n  width=\\"xs\\"\\n  inputmode=\\"numeric\\"\\n  hint=\\"Enter a number from 1 to 100.\\"\\n></cf-text-input>\\n<cf-select\\n  slot=\\"fields\\"\\n  data-inner=\\"notify\\"\\n  name=\\"notify\\"\\n  label=\\"Who gets the email?\\"\\n  required\\n  placeholder=\\"Select a group\\"\\n></cf-select>",
    "innerSettings": {
      "alerts": {
        "columns": [
          {
            "key": "name",
            "label": "Alert name"
          },
          {
            "key": "threshold",
            "label": "Threshold",
            "numeric": true
          },
          {
            "key": "notify",
            "label": "Notifies"
          },
          {
            "key": "created",
            "label": "Created"
          }
        ],
        "rows": [
          {
            "id": "spend-50",
            "name": "spend-50",
            "threshold": "50 percent",
            "notify": "owners@example.test",
            "created": "Sep 8, 2026"
          },
          {
            "id": "spend-90",
            "name": "spend-90",
            "threshold": "90 percent",
            "notify": "finance@example.test",
            "created": "Sep 8, 2026"
          },
          {
            "id": "spend-100",
            "name": "spend-100",
            "threshold": "100 percent",
            "notify": "support@example.test",
            "created": "Oct 2, 2026"
          }
        ]
      },
      "notify": {
        "options": [
          {
            "value": "owners",
            "label": "owners@example.test"
          },
          {
            "value": "finance",
            "label": "finance@example.test"
          },
          {
            "value": "support",
            "label": "support@example.test"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-create-resource-flow"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Form open as a page, creating",
  "args": {
    "busy": true,
    "countText": "2 service accounts",
    "eyebrow": "Records team",
    "form": "page",
    "heading": "Service accounts",
    "headingLevel": 2,
    "lead": "",
    "listLabel": "Service accounts",
    "status": "",
    "trail": [
      {
        "text": "Projects",
        "href": "#projects"
      }
    ],
    "view": "form",
    "createLabel": "Create service account",
    "innerHTML": "<cf-data-table data-inner=\\"accounts\\" caption=\\"Service accounts\\" hide-caption></cf-data-table>\\n<cf-text-input\\n  slot=\\"fields\\"\\n  name=\\"name\\"\\n  label=\\"Service account name\\"\\n  required\\n  hint=\\"Use lowercase letters, numbers, and hyphens.\\"\\n></cf-text-input>\\n<cf-select\\n  slot=\\"fields\\"\\n  data-inner=\\"project\\"\\n  name=\\"project\\"\\n  label=\\"Project\\"\\n  required\\n  placeholder=\\"Select a project\\"\\n></cf-select>\\n<cf-textarea\\n  slot=\\"fields\\"\\n  name=\\"description\\"\\n  label=\\"What does it do?\\"\\n  required\\n  rows=\\"3\\"\\n  hint=\\"State the workload and the permissions it needs.\\"\\n></cf-textarea>\\n<cf-radio-group\\n  slot=\\"fields\\"\\n  data-inner=\\"rotation\\"\\n  name=\\"rotation\\"\\n  label=\\"How often do the keys rotate?\\"\\n  required\\n  inline\\n></cf-radio-group>\\n<cf-select\\n  slot=\\"fields\\"\\n  data-inner=\\"owner\\"\\n  name=\\"owner\\"\\n  label=\\"Owner group\\"\\n  required\\n  placeholder=\\"Select a group\\"\\n></cf-select>",
    "innerSettings": {
      "accounts": {
        "columns": [
          {
            "key": "name",
            "label": "Service account"
          },
          {
            "key": "rotation",
            "label": "Key rotation"
          },
          {
            "key": "owner",
            "label": "Owner group"
          },
          {
            "key": "created",
            "label": "Created"
          }
        ],
        "rows": [
          {
            "id": "ivr-runner",
            "name": "ivr-runner",
            "rotation": "Every 30 days",
            "owner": "phone-ops",
            "created": "Aug 14, 2026"
          },
          {
            "id": "queue-reader",
            "name": "queue-reader",
            "rotation": "Every 90 days",
            "owner": "booking-dev",
            "created": "Sep 21, 2026"
          }
        ]
      },
      "project": {
        "options": [
          {
            "value": "records-phone-prod",
            "label": "records-phone-prod"
          },
          {
            "value": "records-phone-test",
            "label": "records-phone-test"
          }
        ]
      },
      "rotation": {
        "options": [
          {
            "value": "30",
            "label": "30 days"
          },
          {
            "value": "90",
            "label": "90 days"
          }
        ]
      },
      "owner": {
        "options": [
          {
            "value": "phone-ops",
            "label": "phone-ops@example.test"
          },
          {
            "value": "booking-dev",
            "label": "booking-dev@example.test"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-create-resource-flow"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var an=t({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=e((()=>{n(),on={render:r,id:`components-page-detail-page`,title:`Components/Page/Detail page: cf-detail-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},status:{control:`text`,name:`status`,description:`The words of the status beside the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statusVariant:{control:`select`,options:[`success`,`warning`,`error`,`info`,`neutral`],name:`statusVariant`,description:`The tone of the status: success, warning, error, info, or neutral.`,table:{category:`Settings`,type:{summary:`'success' | 'warning' | 'error' | 'info' | 'neutral'`},defaultValue:{summary:`"neutral"`}}},tab:{control:`number`,name:`tab`,description:`The number of the selected tab, counted from 0.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},"cf-detail-page slot ":{name:`default`,description:"The sections of the record: a [`cf-tabs`](?path=/docs/components-navigation-tabs--docs) with 1 [`cf-tabs-panel`](?path=/docs/components-navigation-tabs--docs) for each tab. Each panel holds [`cf-detail-panel`](?path=/docs/components-page-detail-panel--docs) tags.",control:!1,table:{category:`Slots`}},"cf-detail-page slot actions":{name:`actions`,description:"The actions on the record: 1 primary action, then a [`cf-dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) for the rest.",control:!1,table:{category:`Slots`}},"cf-detail-page slot breadcrumb":{name:`breadcrumb`,description:"The path to the record, a [`cf-breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs).",control:!1,table:{category:`Slots`}},"cf-detail-page slot message":{name:`message`,description:"The result of an action, a [`cf-alert-banner`](?path=/docs/components-feedback-alert-banner--docs) that says it in 1 sentence.",control:!1,table:{category:`Slots`}},"cf-detail-page slot summary":{name:`summary`,description:'The key facts under the header, a [`cf-key-value-list`](?path=/docs/components-content-key-value-list--docs) with `variant="inline"`.',control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A detail page shows 1 record in full: a breadcrumb, a header with the name of the record, its status, and its actions, a line of key facts, and the sections of the record in tabs. The eyebrow, the title, and the status are attributes. The breadcrumb, the actions, the key facts, and the message about an action are the content of the slots. The sections are a [`cf-tabs`](?path=/docs/components-navigation-tabs--docs) between the tags, with a [`cf-tabs-panel`](?path=/docs/components-navigation-tabs--docs) for each tab. The page keeps `tab` equal to the selected tab, so a link on the page can open another tab by setting `tab`. A region with nothing in it is not drawn.\n\n`<cf-detail-page>`"},story:{inline:!1,height:`640px`}},confection:{title:`Detail page`,guidance:'## When to use\n\n- A page that opens from a row in a [`list-page`](?path=/docs/components-page-list-page--docs), such as 1 service project, 1 request, or 1 budget.\n- A record with more than 1 kind of information: its facts, its related records, and its history.\n- A page where the reader changes the record or acts on it.\n\n## When not to use\n\n- A queue the reader works through, comparing records: use [`list-and-detail`](?path=/docs/components-screen-list-and-detail--docs).\n- A page that creates or edits the record in steps: use [`multi-step-form`](?path=/docs/components-page-multi-step-form--docs) or [`form-page`](?path=/docs/components-page-form-page--docs).\n- A page for a person\'s own settings: use [`settings-screen`](?path=/docs/components-screen-settings-screen--docs).\n- A record with 4 or fewer facts and no related items: show it in a panel on the page that links to it.\n\n## Content rules\n\n1. The `h1` is the name of the record as people know it: "storefront-prod".\n2. The status pill says the state in words: "Healthy", "Archived". It never uses color alone.\n3. The primary action names the change: "Edit budget". The menu is named "More actions".\n4. Tab names are nouns: "Overview", "Budget", "Security findings", "Activity". A count appears as the tab badge.\n5. Field labels are nouns in sentence case. Values are the literal value: "October 28, 2026", "$48,200".\n6. Activity entries state who did what in 1 sentence, with the date and time zone: "Elena Ruiz changed the monthly budget from $55,000 to $60,000."\n7. A related table has a heading that names the relation: "Projects in this workload".\n\n## Accessibility\n\n- 2.4.8 Location: the breadcrumb shows where the record is, and its last item has `aria-current="page"`.\n- 1.3.1 Info and relationships: the `h1` names the record. Each panel is a [`section`](?path=/docs/components-content-section--docs) labelled by its `h2`. Fields are a description list. Activity is an ordered list.\n- 1.3.1 Info and relationships: the title is a heading at the level of `heading-level` of `cf-detail-page` (1 to 6, default 1), and the title of a panel is a heading at the level of `heading-level` of [`cf-detail-panel`](?path=/docs/components-page-detail-panel--docs) (default 2).\n- 4.1.2 Name, role, value: tabs follow the Tabs pattern, and the menu follows the Menu Button pattern.\n- 1.4.1 Use of color: status and severity have words.\n- 3.3.4 Error prevention: delete and archive use a confirmation dialog.\n- 4.1.3 Status messages: the [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs) that confirms an action has `role="status"`.\n- 1.4.10 Reflow: 1 column at 320 CSS pixels. Tables scroll inside a focusable region.\n- ARIA pattern: Tabs, Menu Button.\n\n## Related items\n\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame.\n- [`breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs), [`tabs`](?path=/docs/components-navigation-tabs--docs), [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs), [`status`](?path=/docs/components-status-status--docs), [`key-value-list`](?path=/docs/components-content-key-value-list--docs), [`data-table`](?path=/docs/components-data-display-data-table--docs), [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs): the parts.\n- [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs): destructive actions.\n- [`list-page`](?path=/docs/components-page-list-page--docs): the page that links here.',components:{"cf-detail-page":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,status:`status`,statusVariant:`status-variant`,tab:`tab`},defaults:{eyebrow:``,heading:``,headingLevel:1,status:``,statusVariant:`neutral`,tab:0}}},events:[]}}},T={name:`Tabs, actions, and summary`,args:{eyebrow:`Records team`,heading:`records-storefront-prod`,headingLevel:1,status:`Healthy`,statusVariant:`success`,tab:0,innerHTML:`<cf-breadcrumb slot="breadcrumb">
  <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
  <cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item>
  <cf-breadcrumb-item>records-storefront-prod</cf-breadcrumb-item>
</cf-breadcrumb>
<cf-button slot="actions" icon-start="edit">Edit budget</cf-button>
<cf-key-value-list slot="summary" variant="inline">
  <cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
  <cf-key-value-list-row label="Created">September 30, 2026</cf-key-value-list-row>
  <cf-key-value-list-row label="Project number">483517844487</cf-key-value-list-row>
</cf-key-value-list>
<cf-tabs label="Project sections">
  <cf-tabs-panel label="Overview">
    <cf-detail-panel heading="Project details">
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Project ID">records-storefront-prod</cf-key-value-list-row>
        <cf-key-value-list-row label="Team">Records team</cf-key-value-list-row>
        <cf-key-value-list-row label="Region">central-1</cf-key-value-list-row>
      </cf-key-value-list>
    </cf-detail-panel>
    <cf-detail-panel heading="Budget for October 2026">
      <cf-progress-bar
        label="Spend this month"
        value="48200"
        max="60000"
        value-text="$48,200 of $60,000"
      ></cf-progress-bar>
    </cf-detail-panel>
  </cf-tabs-panel>
  <cf-tabs-panel label="Budget">
    <cf-detail-panel heading="Budget for October 2026">
      <cf-progress-bar
        label="Spend this month"
        value="48200"
        max="60000"
        value-text="$48,200 of $60,000"
      ></cf-progress-bar>
    </cf-detail-panel>
  </cf-tabs-panel>
  <cf-tabs-panel label="Activity">
    <cf-detail-panel heading="Activity history">
      <cf-activity-item time="October 28, 2026">Elena Ruiz changed the monthly budget.</cf-activity-item>
      <cf-activity-item time="October 22, 2026">Marcus Webb deployed a new revision.</cf-activity-item>
    </cf-detail-panel>
  </cf-tabs-panel>
</cf-tabs>`},parameters:{confection:{tag:`cf-detail-page`}}},E={name:`Opens on the Activity tab, with a message`,args:{eyebrow:`Records team`,heading:`records-storefront-test`,headingLevel:1,status:`Warning`,statusVariant:`warning`,tab:1,innerHTML:`<cf-alert-banner slot="message" variant="success" live>The export of project details is ready.</cf-alert-banner>
<cf-tabs label="Project sections">
  <cf-tabs-panel label="Overview">
    <cf-detail-panel heading="Project details">
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Project ID">records-storefront-prod</cf-key-value-list-row>
        <cf-key-value-list-row label="Team">Records team</cf-key-value-list-row>
        <cf-key-value-list-row label="Region">central-1</cf-key-value-list-row>
      </cf-key-value-list>
    </cf-detail-panel>
  </cf-tabs-panel>
  <cf-tabs-panel label="Activity">
    <cf-detail-panel heading="Activity history">
      <cf-activity-item time="October 28, 2026">Elena Ruiz changed the monthly budget.</cf-activity-item>
      <cf-activity-item time="October 22, 2026">Marcus Webb deployed a new revision.</cf-activity-item>
    </cf-detail-panel>
  </cf-tabs-panel>
</cf-tabs>`},parameters:{confection:{tag:`cf-detail-page`}}},D={name:`No tabs, level 2 heading`,args:{eyebrow:``,heading:`billing-orders-api-dev`,headingLevel:2,status:`Archived`,statusVariant:`neutral`,tab:0,innerHTML:`<cf-key-value-list slot="summary" variant="inline">
  <cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
  <cf-key-value-list-row label="Created">September 30, 2026</cf-key-value-list-row>
  <cf-key-value-list-row label="Project number">483517844487</cf-key-value-list-row>
</cf-key-value-list>
<cf-detail-panel heading="Project details">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Project ID">records-storefront-prod</cf-key-value-list-row>
    <cf-key-value-list-row label="Team">Records team</cf-key-value-list-row>
    <cf-key-value-list-row label="Region">central-1</cf-key-value-list-row>
  </cf-key-value-list>
</cf-detail-panel>
<cf-detail-panel heading="Budget for October 2026">
  <cf-progress-bar
    label="Spend this month"
    value="48200"
    max="60000"
    value-text="$48,200 of $60,000"
  ></cf-progress-bar>
</cf-detail-panel>`},parameters:{confection:{tag:`cf-detail-page`}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Tabs, actions, and summary",
  "args": {
    "eyebrow": "Records team",
    "heading": "records-storefront-prod",
    "headingLevel": 1,
    "status": "Healthy",
    "statusVariant": "success",
    "tab": 0,
    "innerHTML": "<cf-breadcrumb slot=\\"breadcrumb\\">\\n  <cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n  <cf-breadcrumb-item href=\\"#projects\\">Projects</cf-breadcrumb-item>\\n  <cf-breadcrumb-item>records-storefront-prod</cf-breadcrumb-item>\\n</cf-breadcrumb>\\n<cf-button slot=\\"actions\\" icon-start=\\"edit\\">Edit budget</cf-button>\\n<cf-key-value-list slot=\\"summary\\" variant=\\"inline\\">\\n  <cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Created\\">September 30, 2026</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Project number\\">483517844487</cf-key-value-list-row>\\n</cf-key-value-list>\\n<cf-tabs label=\\"Project sections\\">\\n  <cf-tabs-panel label=\\"Overview\\">\\n    <cf-detail-panel heading=\\"Project details\\">\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Project ID\\">records-storefront-prod</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Team\\">Records team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Region\\">central-1</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </cf-detail-panel>\\n    <cf-detail-panel heading=\\"Budget for October 2026\\">\\n      <cf-progress-bar\\n        label=\\"Spend this month\\"\\n        value=\\"48200\\"\\n        max=\\"60000\\"\\n        value-text=\\"$48,200 of $60,000\\"\\n      ></cf-progress-bar>\\n    </cf-detail-panel>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Budget\\">\\n    <cf-detail-panel heading=\\"Budget for October 2026\\">\\n      <cf-progress-bar\\n        label=\\"Spend this month\\"\\n        value=\\"48200\\"\\n        max=\\"60000\\"\\n        value-text=\\"$48,200 of $60,000\\"\\n      ></cf-progress-bar>\\n    </cf-detail-panel>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Activity\\">\\n    <cf-detail-panel heading=\\"Activity history\\">\\n      <cf-activity-item time=\\"October 28, 2026\\">Elena Ruiz changed the monthly budget.</cf-activity-item>\\n      <cf-activity-item time=\\"October 22, 2026\\">Marcus Webb deployed a new revision.</cf-activity-item>\\n    </cf-detail-panel>\\n  </cf-tabs-panel>\\n</cf-tabs>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-detail-page"
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Opens on the Activity tab, with a message",
  "args": {
    "eyebrow": "Records team",
    "heading": "records-storefront-test",
    "headingLevel": 1,
    "status": "Warning",
    "statusVariant": "warning",
    "tab": 1,
    "innerHTML": "<cf-alert-banner slot=\\"message\\" variant=\\"success\\" live>The export of project details is ready.</cf-alert-banner>\\n<cf-tabs label=\\"Project sections\\">\\n  <cf-tabs-panel label=\\"Overview\\">\\n    <cf-detail-panel heading=\\"Project details\\">\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Project ID\\">records-storefront-prod</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Team\\">Records team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Region\\">central-1</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </cf-detail-panel>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Activity\\">\\n    <cf-detail-panel heading=\\"Activity history\\">\\n      <cf-activity-item time=\\"October 28, 2026\\">Elena Ruiz changed the monthly budget.</cf-activity-item>\\n      <cf-activity-item time=\\"October 22, 2026\\">Marcus Webb deployed a new revision.</cf-activity-item>\\n    </cf-detail-panel>\\n  </cf-tabs-panel>\\n</cf-tabs>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-detail-page"
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "No tabs, level 2 heading",
  "args": {
    "eyebrow": "",
    "heading": "billing-orders-api-dev",
    "headingLevel": 2,
    "status": "Archived",
    "statusVariant": "neutral",
    "tab": 0,
    "innerHTML": "<cf-key-value-list slot=\\"summary\\" variant=\\"inline\\">\\n  <cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Created\\">September 30, 2026</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Project number\\">483517844487</cf-key-value-list-row>\\n</cf-key-value-list>\\n<cf-detail-panel heading=\\"Project details\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Project ID\\">records-storefront-prod</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Team\\">Records team</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Region\\">central-1</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-detail-panel>\\n<cf-detail-panel heading=\\"Budget for October 2026\\">\\n  <cf-progress-bar\\n    label=\\"Spend this month\\"\\n    value=\\"48200\\"\\n    max=\\"60000\\"\\n    value-text=\\"$48,200 of $60,000\\"\\n  ></cf-progress-bar>\\n</cf-detail-panel>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-detail-page"
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var ln=t({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=e((()=>{n(),un={render:r,id:`components-page-detail-panel`,title:`Components/Page/Detail panel: cf-detail-panel`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},"cf-detail-panel slot ":{name:`default`,description:"The content of the section: a [`cf-key-value-list`](?path=/docs/components-content-key-value-list--docs), a [`cf-progress-bar`](?path=/docs/components-feedback-progress-bar--docs), a table, or text.",control:!1,table:{category:`Slots`}},"cf-detail-panel slot link":{name:`link`,description:`A link beside the title.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:'One section of a record: a bordered panel with a title, the content between the tags, and, when [`cf-activity-item`](?path=/docs/components-page-activity-item--docs) tags are inside, the history of the record as a list. A link to a longer view, such as "View all activity", goes in the `link` slot beside the title. Put the panels in a [`cf-tabs-panel`](?path=/docs/components-navigation-tabs--docs) of a [`cf-detail-page`](?path=/docs/components-page-detail-page--docs).\n\n`<cf-detail-panel>`'},story:{inline:!1,height:`640px`}},confection:{title:`Detail panel`,guidance:`## When to use

- One section of a record on a [\`detail-page\`](?path=/docs/components-page-detail-page--docs): its facts, its progress, a related table, or its history.
- A group of facts that the reader takes in together, under one title.

## When not to use

- A summary that links to its own page: use a card.
- The whole record: use [\`detail-page\`](?path=/docs/components-page-detail-page--docs), which holds the panels.
- A side region next to a list: use [\`list-and-detail\`](?path=/docs/components-screen-list-and-detail--docs) or [\`split-panel-screen\`](?path=/docs/components-screen-split-panel-screen--docs).

## Content rules

1. The title is a noun in sentence case that names the section: "Budget", "Recent activity".
2. A link beside the title goes to the full view and names it: "View all activity".
3. Facts go in a [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs). History goes in [\`activity-item\`](?path=/docs/components-page-activity-item--docs) entries, newest first.
4. A panel holds 1 kind of information. Split mixed content into 2 panels.

## Accessibility

- 1.3.1 Info and relationships: the panel is a [\`section\`](?path=/docs/components-content-section--docs) labelled by its title. The title is a heading at the level of \`heading-level\` (1 to 6, default 2).
- 1.3.1 Info and relationships: the history is an ordered list, and each time is a \`time\` element.
- 2.4.6 Headings and labels: the title names what the panel holds, and the link text names where it goes.
- 1.4.10 Reflow: the panel fits a width of 320 CSS pixels with no sideways scrolling.

## Related items

- [\`detail-page\`](?path=/docs/components-page-detail-page--docs): the page that holds the panels.
- [\`activity-item\`](?path=/docs/components-page-activity-item--docs): one entry of the history.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs), [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs), [\`table\`](?path=/docs/components-data-display-table--docs): the content of a panel.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): the tabs that group the panels.`,components:{"cf-detail-panel":{attributes:{heading:`heading`,headingLevel:`heading-level`},defaults:{heading:``,headingLevel:2}}},events:[]}}},O={name:`Details as a list`,args:{heading:`Project details`,headingLevel:2,innerHTML:`<cf-key-value-list variant="bordered">
  <cf-key-value-list-row label="Project ID">records-storefront-prod</cf-key-value-list-row>
  <cf-key-value-list-row label="Team">Records team</cf-key-value-list-row>
  <cf-key-value-list-row label="Folder">Records / Storefront</cf-key-value-list-row>
  <cf-key-value-list-row label="Region">central-1</cf-key-value-list-row>
</cf-key-value-list>`},parameters:{confection:{tag:`cf-detail-panel`}}},k={name:`Budget with a link and progress`,args:{heading:`Budget for October 2026`,headingLevel:2,innerHTML:`<cf-link slot="link" href="#budget">View budget details</cf-link>
<cf-progress-bar
  label="Spend this month"
  value="48200"
  max="60000"
  value-text="$48,200 of $60,000"
></cf-progress-bar>
<cf-key-value-list variant="bordered">
  <cf-key-value-list-row label="Forecast for the month">$57,900</cf-key-value-list-row>
  <cf-key-value-list-row label="Alert threshold">90 percent, $54,000</cf-key-value-list-row>
</cf-key-value-list>`},parameters:{confection:{tag:`cf-detail-panel`}}},A={name:`Recent activity`,args:{heading:`Recent activity`,headingLevel:3,innerHTML:`<cf-link slot="link" href="#activity">View all activity</cf-link>
<cf-activity-item time="October 28, 2026, 2:15 p.m. UTC">
  Elena Ruiz changed the monthly budget from $55,000 to $60,000.
</cf-activity-item>
<cf-activity-item time="October 24, 2026, 6:12 a.m. UTC">A new high finding was found on vm-batch-01.</cf-activity-item>
<cf-activity-item time="October 22, 2026, 4:40 p.m. UTC">Marcus Webb deployed a new revision.</cf-activity-item>`},parameters:{confection:{tag:`cf-detail-panel`}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Details as a list",
  "args": {
    "heading": "Project details",
    "headingLevel": 2,
    "innerHTML": "<cf-key-value-list variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Project ID\\">records-storefront-prod</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Team\\">Records team</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Folder\\">Records / Storefront</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Region\\">central-1</cf-key-value-list-row>\\n</cf-key-value-list>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-detail-panel"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Budget with a link and progress",
  "args": {
    "heading": "Budget for October 2026",
    "headingLevel": 2,
    "innerHTML": "<cf-link slot=\\"link\\" href=\\"#budget\\">View budget details</cf-link>\\n<cf-progress-bar\\n  label=\\"Spend this month\\"\\n  value=\\"48200\\"\\n  max=\\"60000\\"\\n  value-text=\\"$48,200 of $60,000\\"\\n></cf-progress-bar>\\n<cf-key-value-list variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Forecast for the month\\">$57,900</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Alert threshold\\">90 percent, $54,000</cf-key-value-list-row>\\n</cf-key-value-list>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-detail-panel"
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Recent activity",
  "args": {
    "heading": "Recent activity",
    "headingLevel": 3,
    "innerHTML": "<cf-link slot=\\"link\\" href=\\"#activity\\">View all activity</cf-link>\\n<cf-activity-item time=\\"October 28, 2026, 2:15 p.m. UTC\\">\\n  Elena Ruiz changed the monthly budget from $55,000 to $60,000.\\n</cf-activity-item>\\n<cf-activity-item time=\\"October 24, 2026, 6:12 a.m. UTC\\">A new high finding was found on vm-batch-01.</cf-activity-item>\\n<cf-activity-item time=\\"October 22, 2026, 4:40 p.m. UTC\\">Marcus Webb deployed a new revision.</cf-activity-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-detail-panel"
    }
  }
}`,...A.parameters?.docs?.source}}}})))()}var tr=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>rr,__namedExportsOrder:()=>ir,default:()=>nr}),nr,j,M,rr,ir;function ar(){return(ar=e((()=>{n(),nr={render:r,id:`components-page-error-page`,title:`Components/Page/Error page: cf-error-page cf-error-page-help-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},code:{control:`text`,name:`code`,description:`A short line above the title, such as "Error 404".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},helpHeading:{control:`text`,name:`helpHeading`,description:'The heading of the help section. Without it, the text `getHelp` of the language of the page: "Get help" in English.',table:{category:`Settings`,type:{summary:`string`}}},helpText:{control:`text`,name:`helpText`,description:`The paragraph under the heading of the help section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},reference:{control:`text`,name:`reference`,description:`A reference the reader can quote, such as a request number.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},time:{control:`text`,name:`time`,description:`The time of the failure, as the text to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-error-page slot ":{name:`default`,description:"The explanation: what happened and what the user can do, in 1 to 3 sentences. Add the ways to get help as `cf-error-page-help-item` tags.",control:!1,table:{category:`Slots`}},"cf-error-page slot actions":{name:`actions`,description:`The primary button and the tertiary link.`,control:!1,table:{category:`Slots`}},"cf-error-page-help-item iconName":{control:!1,name:`iconName`,description:`The icon before the content of the item.`,table:{category:`Settings of cf-error-page-help-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-error-page-help-item slot ":{name:`default`,description:`The way to get help: an address, a phone number, or the hours.`,control:!1,table:{category:`Slots of cf-error-page-help-item`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An error page tells the user what went wrong at the level of a whole page and where to go next. The code, the title, the reference code, and the time are attributes. The explanation is the content between the tags. The button and the link that lead on are the content of the `actions` slot. The help block is drawn from `help-heading`, `help-text`, and the `cf-error-page-help-item` tags between the tags. The title is the `h1` of the page unless `heading-level` says otherwise. The page does not draw the frame of the portal. Put it in a [`cf-app-shell`](?path=/docs/components-screen-app-shell--docs).\n\n`<cf-error-page>` `<cf-error-page-help-item>`"},story:{inline:!1,height:`640px`}},confection:{title:`Error page`,guidance:`## When to use

- 404: the page address does not exist or no longer exists.
- 500: the server failed while it built the page.
- 503: the service is unavailable for the whole portal, for planned or unplanned reasons.

## When not to use

- A region of a page failed: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs) with \`kind="error"\`.
- The user lacks access: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`restricted\`.
- A form field is wrong: use [\`form\`](?path=/docs/components-inputs-form--docs), which shows a message at each field.
- A page loads and shows nothing for a search: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs) with \`kind="no-results"\`.

## Content rules

1. The heading states what happened in plain words: "Page not found", "We could not show this page", "The service is unavailable". Never "Oops", "Whoops", or "Something went wrong".
2. 404 text: "The address may be wrong, or the page may have moved. Check the address, or go to the home page."
3. 500 text: "This is a problem on our side. Your data is safe and nothing was changed. Try again in a few minutes." Include the safe-data sentence only when it is true.
4. 503 text: "Example Company Services is not available right now. Check the service status page for updates. The next update time is on that page."
5. The help block names the contact and a way to reach it: "Contact the Example Company support team at support@example.com or 303-555-0142, weekdays 7:00 a.m. to 5:00 p.m. UTC." Use a real number from the team in production.
6. The reference code reads "Reference code 7F3K-92QD at 14:32 UTC".
7. Do not use humor, illustrations of people, or exclamation marks.
8. Do not blame the user. Do not say "You have reached a page that does not exist".

## Accessibility

- 2.4.2 Page titled: the document title states the error.
- 1.3.1 Info and relationships: one \`h1\`, a \`main\` landmark, and the frame landmarks.
- 1.3.1 Info and relationships: the title is a real heading. The \`heading-level\` setting (1 to 6, default 1) gives it the level that fits the page outline, and the help heading is one level below it.
- 2.4.1 Bypass blocks: the skip link works on every error page.
- 3.3.3 Error suggestion: the text and the actions tell the user what to do.
- 1.4.4 Resize text: the page works at 200 percent text size.
- 1.4.10 Reflow: no horizontal scrolling at 320 CSS pixels.
- 4.1.3 Status messages: not used. The page replaces the previous page and the title announces it.
- ARIA pattern: None.

## Related items

- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs): with \`kind="error"\`, the version for a region.
- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the status entry that a 503 links to.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs), [\`app-footer\`](?path=/docs/components-navigation-app-footer--docs): the portal frame.
- [\`button\`](?path=/docs/components-actions-button--docs), [\`link\`](?path=/docs/components-actions-link--docs): the actions.`,components:{"cf-error-page":{attributes:{code:`code`,heading:`heading`,headingLevel:`heading-level`,helpHeading:`help-heading`,helpText:`help-text`,reference:`reference`,time:`time`},defaults:{code:``,heading:``,headingLevel:1,helpText:``,reference:``,time:``}},"cf-error-page-help-item":{attributes:{iconName:`icon-name`},defaults:{iconName:``}}},events:[]}}},j={name:`Page not found`,args:{code:`Error 404`,heading:`Page not found`,headingLevel:1,helpText:`The platform support team answers questions about the service.`,reference:``,time:``,innerHTML:`The address may be wrong, or the page may have moved. Check the address, or go
to the home page.<cf-button slot="actions" href="#home">Go to the home
page</cf-button>
<cf-link slot="actions" href="#projects">Browse all projects</cf-link>
<cf-error-page-help-item icon-name="mail">
  <cf-link href="#email">support@example.test</cf-link>
</cf-error-page-help-item>
<cf-error-page-help-item icon-name="phone">303-555-0142</cf-error-page-help-item>
<cf-error-page-help-item icon-name="clock">Weekdays, 7:00 a.m. to 5:00 p.m. UTC</cf-error-page-help-item>`},parameters:{confection:{tag:`cf-error-page`}}},M={name:`Server error with a reference`,args:{code:`Error 500`,heading:`We could not show this page`,headingLevel:1,helpText:`The platform support team answers questions about the service.`,reference:`7F3K-92QD`,time:`14:32 UTC`,helpHeading:`Need help?`,innerHTML:`This is a problem on our side. Your data is safe and nothing was changed. Try
again in a few minutes.<cf-button slot="actions">Try again</cf-button>
<cf-link slot="actions" href="#status">Check service status</cf-link>
<cf-error-page-help-item icon-name="mail">
  <cf-link href="#email">support@example.test</cf-link>
</cf-error-page-help-item>
<cf-error-page-help-item icon-name="phone">303-555-0142</cf-error-page-help-item>
<cf-error-page-help-item icon-name="clock">Weekdays, 7:00 a.m. to 5:00 p.m. UTC</cf-error-page-help-item>`},parameters:{confection:{tag:`cf-error-page`}}},rr={name:`Service unavailable, level 2`,args:{code:`Error 503`,heading:`The service is unavailable`,headingLevel:2,helpText:``,reference:``,time:``,innerHTML:`The service is not available right now. The status page shows what is
affected.<cf-button slot="actions" href="#status">Check service
status</cf-button>`},parameters:{confection:{tag:`cf-error-page`}}},ir=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Page not found",
  "args": {
    "code": "Error 404",
    "heading": "Page not found",
    "headingLevel": 1,
    "helpText": "The platform support team answers questions about the service.",
    "reference": "",
    "time": "",
    "innerHTML": "The address may be wrong, or the page may have moved. Check the address, or go\\nto the home page.<cf-button slot=\\"actions\\" href=\\"#home\\">Go to the home\\npage</cf-button>\\n<cf-link slot=\\"actions\\" href=\\"#projects\\">Browse all projects</cf-link>\\n<cf-error-page-help-item icon-name=\\"mail\\">\\n  <cf-link href=\\"#email\\">support@example.test</cf-link>\\n</cf-error-page-help-item>\\n<cf-error-page-help-item icon-name=\\"phone\\">303-555-0142</cf-error-page-help-item>\\n<cf-error-page-help-item icon-name=\\"clock\\">Weekdays, 7:00 a.m. to 5:00 p.m. UTC</cf-error-page-help-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-page"
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Server error with a reference",
  "args": {
    "code": "Error 500",
    "heading": "We could not show this page",
    "headingLevel": 1,
    "helpText": "The platform support team answers questions about the service.",
    "reference": "7F3K-92QD",
    "time": "14:32 UTC",
    "helpHeading": "Need help?",
    "innerHTML": "This is a problem on our side. Your data is safe and nothing was changed. Try\\nagain in a few minutes.<cf-button slot=\\"actions\\">Try again</cf-button>\\n<cf-link slot=\\"actions\\" href=\\"#status\\">Check service status</cf-link>\\n<cf-error-page-help-item icon-name=\\"mail\\">\\n  <cf-link href=\\"#email\\">support@example.test</cf-link>\\n</cf-error-page-help-item>\\n<cf-error-page-help-item icon-name=\\"phone\\">303-555-0142</cf-error-page-help-item>\\n<cf-error-page-help-item icon-name=\\"clock\\">Weekdays, 7:00 a.m. to 5:00 p.m. UTC</cf-error-page-help-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-page"
    }
  }
}`,...M.parameters?.docs?.source}}},rr.parameters={...rr.parameters,docs:{...rr.parameters?.docs,source:{originalSource:`{
  "name": "Service unavailable, level 2",
  "args": {
    "code": "Error 503",
    "heading": "The service is unavailable",
    "headingLevel": 2,
    "helpText": "",
    "reference": "",
    "time": "",
    "innerHTML": "The service is not available right now. The status page shows what is\\naffected.<cf-button slot=\\"actions\\" href=\\"#status\\">Check service\\nstatus</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-page"
    }
  }
}`,...rr.parameters?.docs?.source}}}})))()}var or=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>cr,default:()=>sr}),sr,N,P,F,cr;function lr(){return(lr=e((()=>{n(),sr={render:r,id:`components-page-form-page`,title:`Components/Page/Form page: cf-form-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},asideHeading:{control:`text`,name:`asideHeading`,description:'The heading of the side section. Without it, the text `getHelp` of the language of the page: "Get help" in English.',table:{category:`Settings`,type:{summary:`string`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},lead:{control:`text`,name:`lead`,description:`The opening sentence under the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-form-page slot ":{name:`default`,description:"The fields: [`cf-text-input`](?path=/docs/components-inputs-text-input--docs), [`cf-select`](?path=/docs/components-inputs-select--docs), [`cf-radio-group`](?path=/docs/components-inputs-radio-group--docs), and the like.",control:!1,table:{category:`Slots`}},"cf-form-page slot actions":{name:`actions`,description:'The buttons of the form. The first is the submit button, with `type="submit"`.',control:!1,table:{category:`Slots`}},"cf-form-page slot aside":{name:`aside`,description:`Help beside the form from the wide range, and under it below that: links and contact details.`,control:!1,table:{category:`Slots`}},"cf-form-page slot errors":{name:`errors`,description:"A message above the heading, such as a [`cf-alert-banner`](?path=/docs/components-feedback-alert-banner--docs) about a form that could not be saved.",control:!1,table:{category:`Slots`}},"cf-form-page slot nav":{name:`nav`,description:"The line above the page: a [`cf-breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs), or a Back button on a step of a longer form.",control:!1,table:{category:`Slots`}},"cf-form-page slot progress":{name:`progress`,description:"A [`cf-progress-bar`](?path=/docs/components-feedback-progress-bar--docs) between the eyebrow and the heading, for a step of a longer form.",control:!1,table:{category:`Slots`}},"cf-form-page slot status":{name:`status`,description:"A message about the last submit, such as a [`cf-callout`](?path=/docs/components-callouts-callout--docs) that says the form was saved.",control:!1,table:{category:`Slots`}},"cf-form-page method focusHeading":{name:`focusHeading`,description:`Moves focus to the heading. A page that shows a new step calls this, so a screen reader starts at the new heading.`,control:!1,table:{category:`Methods`,type:{summary:`focusHeading() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A form page is the layout of a page that holds one form or one step of a form: a navigation line, a message, the heading group (eyebrow, progress, heading, and lead), the fields, the actions, and an optional aside. The eyebrow, heading, and lead are attributes. The fields are the content between the tags. The `form` element is the page's own: put the tag inside `<form novalidate>`, and the fields and the submit button between the tags join that form, so the browser submits it and the page validates on its `submit` event. Put the form in the main region of the page, for example inside a [`cf-app-shell`](?path=/docs/components-screen-app-shell--docs).\n\n`<cf-form-page>`"},story:{inline:!1,height:`640px`}},confection:{title:`Form page`,guidance:'## When to use\n\n- A page where the user answers questions, such as a step of a [`multi-step-form`](?path=/docs/components-page-multi-step-form--docs).\n- A single form, such as a contact form or a budget alert form.\n- The [`check-your-answers`](?path=/docs/components-page-check-your-answers--docs) page.\n\n## When not to use\n\n- A sign-in page: use [`sign-in-page`](?path=/docs/components-page-sign-in-page--docs).\n- A page that shows the result of a submission: use [`confirmation-page`](?path=/docs/components-page-confirmation-page--docs).\n- A page where the user compares or filters many records: use a table page.\n- A settings page with several independent groups: use tabs, each tab holding a form page region.\n\n## Content rules\n\n1. The heading is a question or a plain noun phrase: "Request a service project", "Which environment do you need?".\n2. The lead is one paragraph of at most 2 sentences.\n3. The submit button names the result: "Continue", "Submit request", "Save budget".\n4. The aside has a heading "Get help" and at most 3 links.\n5. Required fields have no marker. Optional fields say "(optional)" in the label.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: one `main` landmark, one `h1`, and fields inside a [`form`](?path=/docs/components-inputs-form--docs). The heading is a real heading at the level of `heading-level` (1 to 6, default 1).\n- 2.4.1 Bypass blocks: the skip link reaches the `main` landmark.\n- 1.4.10 Reflow: the column works at 320 CSS pixels with no horizontal scroll.\n- 1.4.4 Resize text: the 62ch measure grows with the text size.\n- 2.4.2 Page titled: the title states the page and the error state.\n- 3.3.1, 3.3.3: with a [`form`](?path=/docs/components-inputs-form--docs) around the fields, each error shows at its field and in a list at the top.\n- ARIA pattern: None.\n\n## Related items\n\n- [`form-layout`](?path=/docs/components-layout-primitives-form-layout--docs): fields in columns, for short fields that belong together.\n- [`multi-step-form`](?path=/docs/components-page-multi-step-form--docs), [`check-your-answers`](?path=/docs/components-page-check-your-answers--docs), [`address-entry`](?path=/docs/components-inputs-address-entry--docs): the layouts and components this layout holds.\n- [`breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs), [`button`](?path=/docs/components-actions-button--docs), [`form`](?path=/docs/components-inputs-form--docs), [`form-field`](?path=/docs/components-inputs-form-field--docs), [`app-header`](?path=/docs/components-navigation-app-header--docs), [`app-footer`](?path=/docs/components-navigation-app-footer--docs): the parts.\n- [`confirmation-page`](?path=/docs/components-page-confirmation-page--docs): the page after submit.\n- [`sign-in-page`](?path=/docs/components-page-sign-in-page--docs): the layout for sign-in.',components:{"cf-form-page":{attributes:{asideHeading:`aside-heading`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,lead:`lead`},defaults:{eyebrow:``,heading:``,headingLevel:1,lead:``}}},events:[]}}},N={name:`Fields and actions`,args:{eyebrow:`records-storefront-prod`,heading:`Add a budget alert`,headingLevel:1,lead:`The alert emails the recipients when spending reaches the threshold you choose.`,innerHTML:`<cf-breadcrumb slot="nav">
  <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
  <cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item>
  <cf-breadcrumb-item>Add a budget alert</cf-breadcrumb-item>
</cf-breadcrumb>
<cf-text-input
  name="alert"
  label="Alert name"
  hint="A name that tells the project owners what the alert is for."
></cf-text-input>
<cf-text-input
  name="threshold"
  label="Threshold"
  suffix-text="percent"
  width="5"
  hint="The share of the monthly budget that triggers the alert, from 1 to 100."
></cf-text-input>
<cf-text-input
  name="recipients"
  label="Send the alert to"
  type="email"
  hint="A group address."
></cf-text-input>
<cf-button slot="actions" type="submit">Save budget alert</cf-button>
<cf-button slot="actions" variant="tertiary">Cancel</cf-button>`},parameters:{confection:{tag:`cf-form-page`}}},P={name:`With help beside the form`,args:{eyebrow:``,heading:`Add a budget alert`,headingLevel:1,lead:``,asideHeading:`Need help?`,innerHTML:`<cf-breadcrumb slot="nav">
  <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
  <cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item>
  <cf-breadcrumb-item>Add a budget alert</cf-breadcrumb-item>
</cf-breadcrumb>
<cf-text-input
  name="alert"
  label="Alert name"
  hint="A name that tells the project owners what the alert is for."
></cf-text-input>
<cf-text-input
  name="threshold"
  label="Threshold"
  suffix-text="percent"
  width="5"
  hint="The share of the monthly budget that triggers the alert, from 1 to 100."
></cf-text-input>
<cf-text-input
  name="recipients"
  label="Send the alert to"
  type="email"
  hint="A group address."
></cf-text-input>
<cf-button slot="actions" type="submit">Save budget alert</cf-button>
<cf-button slot="actions" variant="tertiary">Cancel</cf-button>
<cf-unordered-list slot="aside" variant="plain">
  <li>
    <cf-link href="#alerts-guide">How budget alerts work</cf-link>
  </li>
  <li>
    <cf-link href="#groups">Request a group address</cf-link>
  </li>
</cf-unordered-list>`},parameters:{confection:{tag:`cf-form-page`}}},F={name:`A step with progress and saved notice`,args:{eyebrow:`Step 3 of 4`,heading:`Add a budget alert`,headingLevel:2,lead:``,innerHTML:`<cf-button slot="nav" variant="tertiary" icon-start="arrow-left">Back</cf-button>
<cf-progress-bar
  slot="progress"
  size="sm"
  label="Request progress"
  value="50"
  value-text="2 of 4 steps complete"
></cf-progress-bar>
<div slot="status" role="status">
  <cf-callout variant="success" heading="Budget alert saved">
    The project owners receive an email at 90 percent of the monthly budget.
  </cf-callout>
</div>
<cf-text-input
  name="alert"
  label="Alert name"
  hint="A name that tells the project owners what the alert is for."
></cf-text-input>
<cf-text-input
  name="threshold"
  label="Threshold"
  suffix-text="percent"
  width="5"
  hint="The share of the monthly budget that triggers the alert, from 1 to 100."
></cf-text-input>
<cf-text-input
  name="recipients"
  label="Send the alert to"
  type="email"
  hint="A group address."
></cf-text-input>
<cf-button slot="actions" type="submit">Save budget alert</cf-button>
<cf-button slot="actions" variant="tertiary">Cancel</cf-button>`},parameters:{confection:{tag:`cf-form-page`}}},cr=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Fields and actions",
  "args": {
    "eyebrow": "records-storefront-prod",
    "heading": "Add a budget alert",
    "headingLevel": 1,
    "lead": "The alert emails the recipients when spending reaches the threshold you choose.",
    "innerHTML": "<cf-breadcrumb slot=\\"nav\\">\\n  <cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n  <cf-breadcrumb-item href=\\"#projects\\">Projects</cf-breadcrumb-item>\\n  <cf-breadcrumb-item>Add a budget alert</cf-breadcrumb-item>\\n</cf-breadcrumb>\\n<cf-text-input\\n  name=\\"alert\\"\\n  label=\\"Alert name\\"\\n  hint=\\"A name that tells the project owners what the alert is for.\\"\\n></cf-text-input>\\n<cf-text-input\\n  name=\\"threshold\\"\\n  label=\\"Threshold\\"\\n  suffix-text=\\"percent\\"\\n  width=\\"5\\"\\n  hint=\\"The share of the monthly budget that triggers the alert, from 1 to 100.\\"\\n></cf-text-input>\\n<cf-text-input\\n  name=\\"recipients\\"\\n  label=\\"Send the alert to\\"\\n  type=\\"email\\"\\n  hint=\\"A group address.\\"\\n></cf-text-input>\\n<cf-button slot=\\"actions\\" type=\\"submit\\">Save budget alert</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"tertiary\\">Cancel</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-page"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "With help beside the form",
  "args": {
    "eyebrow": "",
    "heading": "Add a budget alert",
    "headingLevel": 1,
    "lead": "",
    "asideHeading": "Need help?",
    "innerHTML": "<cf-breadcrumb slot=\\"nav\\">\\n  <cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n  <cf-breadcrumb-item href=\\"#projects\\">Projects</cf-breadcrumb-item>\\n  <cf-breadcrumb-item>Add a budget alert</cf-breadcrumb-item>\\n</cf-breadcrumb>\\n<cf-text-input\\n  name=\\"alert\\"\\n  label=\\"Alert name\\"\\n  hint=\\"A name that tells the project owners what the alert is for.\\"\\n></cf-text-input>\\n<cf-text-input\\n  name=\\"threshold\\"\\n  label=\\"Threshold\\"\\n  suffix-text=\\"percent\\"\\n  width=\\"5\\"\\n  hint=\\"The share of the monthly budget that triggers the alert, from 1 to 100.\\"\\n></cf-text-input>\\n<cf-text-input\\n  name=\\"recipients\\"\\n  label=\\"Send the alert to\\"\\n  type=\\"email\\"\\n  hint=\\"A group address.\\"\\n></cf-text-input>\\n<cf-button slot=\\"actions\\" type=\\"submit\\">Save budget alert</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"tertiary\\">Cancel</cf-button>\\n<cf-unordered-list slot=\\"aside\\" variant=\\"plain\\">\\n  <li>\\n    <cf-link href=\\"#alerts-guide\\">How budget alerts work</cf-link>\\n  </li>\\n  <li>\\n    <cf-link href=\\"#groups\\">Request a group address</cf-link>\\n  </li>\\n</cf-unordered-list>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-page"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "A step with progress and saved notice",
  "args": {
    "eyebrow": "Step 3 of 4",
    "heading": "Add a budget alert",
    "headingLevel": 2,
    "lead": "",
    "innerHTML": "<cf-button slot=\\"nav\\" variant=\\"tertiary\\" icon-start=\\"arrow-left\\">Back</cf-button>\\n<cf-progress-bar\\n  slot=\\"progress\\"\\n  size=\\"sm\\"\\n  label=\\"Request progress\\"\\n  value=\\"50\\"\\n  value-text=\\"2 of 4 steps complete\\"\\n></cf-progress-bar>\\n<div slot=\\"status\\" role=\\"status\\">\\n  <cf-callout variant=\\"success\\" heading=\\"Budget alert saved\\">\\n    The project owners receive an email at 90 percent of the monthly budget.\\n  </cf-callout>\\n</div>\\n<cf-text-input\\n  name=\\"alert\\"\\n  label=\\"Alert name\\"\\n  hint=\\"A name that tells the project owners what the alert is for.\\"\\n></cf-text-input>\\n<cf-text-input\\n  name=\\"threshold\\"\\n  label=\\"Threshold\\"\\n  suffix-text=\\"percent\\"\\n  width=\\"5\\"\\n  hint=\\"The share of the monthly budget that triggers the alert, from 1 to 100.\\"\\n></cf-text-input>\\n<cf-text-input\\n  name=\\"recipients\\"\\n  label=\\"Send the alert to\\"\\n  type=\\"email\\"\\n  hint=\\"A group address.\\"\\n></cf-text-input>\\n<cf-button slot=\\"actions\\" type=\\"submit\\">Save budget alert</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"tertiary\\">Cancel</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-page"
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}var ur=t({Sample1:()=>I,Sample2:()=>L,Sample3:()=>R,__namedExportsOrder:()=>ei,default:()=>dr}),dr,I,L,R,ei;function ti(){return(ti=e((()=>{n(),dr={render:r,id:`components-page-home-page`,title:`Components/Page/Home page: cf-home-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},asideHeading:{control:`text`,name:`asideHeading`,description:`The heading of the side section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},asideLinkHref:{control:`text`,name:`asideLinkHref`,description:`The address of the link of the side section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},asideLinkLabel:{control:`text`,name:`asideLinkLabel`,description:`The text of the link of the side section. Without it no link is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},helpHeading:{control:`text`,name:`helpHeading`,description:'The heading of the help section. Without it, the text `getHelp` of the language of the page: "Get help" in English.',table:{category:`Settings`,type:{summary:`string`}}},lead:{control:`text`,name:`lead`,description:`The opening sentence under the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},news:{control:`object`,name:`news`,description:`The news items, each with a date, an address, a heading, and a text. An empty list shows no section.`,table:{category:`Settings`,type:{summary:`HomeNewsItem[]`,detail:`export interface HomeNewsItem {
  heading: string;
  text?: string;
  date?: string;
  href: string;
}`},defaultValue:{summary:`[]`}}},newsHeading:{control:`text`,name:`newsHeading`,description:'The heading above the news. Without it, the text `updates` of the language of the page: "Updates" in English.',table:{category:`Settings`,type:{summary:`string`}}},newsLinkHref:{control:`text`,name:`newsLinkHref`,description:`The address of the link to all news.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#all-news"`}}},newsLinkLabel:{control:`text`,name:`newsLinkLabel`,description:'The text of the link to all news. Without it, the text `allUpdates` of the language of the page: "All updates" in English.',table:{category:`Settings`,type:{summary:`string`}}},tasks:{control:`object`,name:`tasks`,description:`The tasks to show, as a list.`,table:{category:`Settings`,type:{summary:`HomeTask[]`,detail:`export interface HomeTask {
  heading: string;
  text: string;
  href: string;
  icon: IconName;
}`},defaultValue:{summary:`[]`}}},tasksHeading:{control:`text`,name:`tasksHeading`,description:'The heading above the top tasks. Without it, the text `whatToDo` of the language of the page: "What do you want to do?" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-home-page slot ":{name:`default`,description:"The main task: a [`cf-button`](?path=/docs/components-actions-button--docs), and a [`cf-link`](?path=/docs/components-actions-link--docs) for the second way in. They sit in the hero.",control:!1,table:{category:`Slots`}},"cf-home-page slot alerts":{name:`alerts`,description:"Up to 2 [`cf-alert-banner`](?path=/docs/components-feedback-alert-banner--docs) tags above the hero.",control:!1,table:{category:`Slots`}},"cf-home-page slot figures":{name:`figures`,description:"The figures of the status panel, as [`cf-stat-block`](?path=/docs/components-data-display-stat-block--docs) tags. Each is a list item.",control:!1,table:{category:`Slots`}},"cf-home-page slot help":{name:`help`,description:`The help: the contact facts, the actions, and a note. The page draws the panel around them.`,control:!1,table:{category:`Slots`}},"cf-home-page slot hero-aside":{name:`hero-aside`,description:`The status of the service beside the heading of the status panel, normally a status pill.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A home page is the front door of a service: it names the service, offers the main task, and links to the tasks, the news, and the help that people come for. The eyebrow, the service name, and the lead are attributes. The content between the tags is the main task: a [`cf-button`](?path=/docs/components-actions-button--docs) and an optional [`cf-link`](?path=/docs/components-actions-link--docs). The alerts, the service status, the figures, and the help are named slots. The tasks and the news are array properties. A region with no content is not drawn. The service name is the `h1` of the page, the sections are `h2`, and the tasks and the news are `h3`, counted from `heading-level`. `tasks` is `[{ heading, text, href, icon }]`, and each is one card that is one link. `news` is `[{ heading, text, date, href }]`.\n\n`<cf-home-page>`"},story:{inline:!1,height:`640px`}},confection:{title:`Home page`,guidance:'## When to use\n\n- The first page of a company digital service that people open from a link, a search, or the company home page, such as Example Company Services.\n- A service with 1 main task and up to 6 other common tasks.\n- A service that needs a place for outage notices, news, and contact details.\n\n## When not to use\n\n- A page that introduces 1 section of a larger service: use [`section-landing-page`](?path=/docs/components-page-section-landing-page--docs).\n- A page for signed-in users that shows their data: use [`dashboard`](?path=/docs/components-screen-dashboard--docs).\n- A page for 1 task only: start the task and use [`form-page`](?path=/docs/components-page-form-page--docs) or [`multi-step-form`](?path=/docs/components-page-multi-step-form--docs).\n- A campaign or event page: use the company website templates.\n\n## Content rules\n\n1. The `h1` is the name of the service as people know it: "Example Company Services". It does not include a slogan.\n2. The lead says what the service does and for whom, in plain language: "Request, secure, and manage Google Cloud projects for your account."\n3. The main task is a verb and a noun: "Request a project". There is 1 main task.\n4. Task card titles name the task as a verb phrase: "Check a budget". Each card text is 1 sentence with a figure when there is one: "Most requests are approved within 2 business days."\n5. Task cards are in descending order of how many people use them. The most used task is first.\n6. Update titles state what changed. The date is in the form "October 28, 2026".\n7. The help section gives an address, the hours, and the time to expect an answer. It never says "contact us" alone.\n\n## Accessibility\n\n- 2.4.1 Bypass blocks: the skip link of the shell moves focus to the `main` region.\n- 1.3.1 Info and relationships: the hero is a [`section`](?path=/docs/components-content-section--docs) named by the `h1`. Each other section is named by its `h2`. Task cards, updates, and help items use `h3` for their titles.\n- 1.3.1 Info and relationships: the heading of the page is `heading-level` (1 to 6, default 1). The sections are 1 level below it, and the task cards and the updates are 2 levels below it.\n- 2.4.4 Link purpose: each card link names its task, and the whole card is the target.\n- 1.4.1 Use of color: the status is shown in words in the [`status`](?path=/docs/components-status-status--docs).\n- 4.1.3 Status messages: an alert that appears after load has `role="alert"` for error and `role="status"` for the others, as [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs) provides.\n- 1.4.10 Reflow: 1 column at 320 CSS pixels.\n- 2.5.8 Target size: card links and buttons are at least 44 px on narrow and default screens.\n- ARIA pattern: None.\n\n## Related items\n\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame, with no side navigation.\n- [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs), [`button`](?path=/docs/components-actions-button--docs), [`card`](?path=/docs/components-cards-card--docs), [`status`](?path=/docs/components-status-status--docs), [`key-value-list`](?path=/docs/components-content-key-value-list--docs): the parts.\n- [`section-landing-page`](?path=/docs/components-page-section-landing-page--docs): the home of 1 section.\n- [`search-results-page`](?path=/docs/components-page-search-results-page--docs): where the header search leads.',components:{"cf-home-page":{attributes:{asideHeading:`aside-heading`,asideLinkHref:`aside-link-href`,asideLinkLabel:`aside-link-label`,eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,helpHeading:`help-heading`,lead:`lead`,newsHeading:`news-heading`,newsLinkHref:`news-link-href`,newsLinkLabel:`news-link-label`,tasksHeading:`tasks-heading`},defaults:{asideHeading:``,asideLinkHref:`#`,asideLinkLabel:``,eyebrow:``,heading:``,headingLevel:1,lead:``,news:[],newsLinkHref:`#all-news`,tasks:[]}}},events:[]}}},I={name:`Tasks, updates, figures, and help`,args:{asideHeading:`Service status`,asideLinkHref:`#status`,asideLinkLabel:`View the status history`,eyebrow:`Platform team`,heading:`Cloud platform`,headingLevel:1,lead:`Request, secure, and manage cloud projects for your team. The platform support team sets up each project to standard.`,news:[{date:`October 28, 2026`,heading:`Budget alerts now go to project owner groups`,text:`Alerts for every production project go to the owner group instead of one person.`,href:`#news-1`},{date:`October 14, 2026`,heading:`The storefront platform moved to production`,text:`The first workload built entirely on the new landing zone is live.`,href:`#news-2`},{date:`September 30, 2026`,heading:`New naming standard for projects takes effect`,text:`Project names use the team code, the workload, and the environment.`,href:`#news-3`}],newsLinkHref:`#all-news`,tasks:[{icon:`cloud`,heading:`Request a project`,text:`Get a cloud project for a new workload. Most requests are approved within 2 business days.`,href:`#request`},{icon:`chart`,heading:`Check a budget`,text:`See what each project has spent this month and change the alert threshold.`,href:`#budgets`},{icon:`shield`,heading:`Review security findings`,text:`See open findings for your projects and who owns the fix.`,href:`#findings`},{icon:`lock`,heading:`Request access`,text:`Ask a project owner for a role on a project you work on.`,href:`#access`},{icon:`document`,heading:`Read the landing zone guide`,text:`Learn how projects are named, networked, and secured.`,href:`#guide`},{icon:`help`,heading:`Get support`,text:`Ask the platform support team a question or report a problem.`,href:`#support`}],innerHTML:`<cf-button size="lg" icon-start="plus">Request a project</cf-button>
<cf-link href="#signin">Sign in to see your projects</cf-link>
<cf-status
  slot="hero-aside"
  form="pill"
  tone="success"
  label="All services operating"
></cf-status>
<cf-stat-block slot="figures" label="Projects" value="1,284"></cf-stat-block>
<cf-stat-block slot="figures" label="Teams" value="19"></cf-stat-block>
<cf-stat-block slot="figures" label="Approved in October" value="63"></cf-stat-block>
<cf-key-value-list slot="help">
  <cf-key-value-list-row label="Email">support@example.test</cf-key-value-list-row>
  <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
  <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
</cf-key-value-list>
<div slot="help" class="cf-cluster">
  <cf-button variant="secondary" icon-start="mail">Submit a ticket</cf-button>
</div>`},parameters:{confection:{tag:`cf-home-page`}}},L={name:`With an alert, no updates`,args:{asideHeading:``,asideLinkHref:`#`,asideLinkLabel:``,eyebrow:``,heading:`Cloud platform`,headingLevel:2,lead:`Request and manage cloud projects.`,news:[],newsLinkHref:`#all-news`,tasks:[{icon:`cloud`,heading:`Request a project`,text:`Get a cloud project for a new workload. Most requests are approved within 2 business days.`,href:`#request`},{icon:`chart`,heading:`Check a budget`,text:`See what each project has spent this month and change the alert threshold.`,href:`#budgets`},{icon:`shield`,heading:`Review security findings`,text:`See open findings for your projects and who owns the fix.`,href:`#findings`}],tasksHeading:`Start here`,innerHTML:`<cf-alert-banner
  slot="alerts"
  variant="warning"
  heading="Planned maintenance on Saturday, November 7, 2026"
>
  The request form is unavailable from 10 p.m. to 2 a.m. UTC. Running projects
  are not affected.
</cf-alert-banner>
<cf-button icon-start="plus">Request a project</cf-button>`},parameters:{confection:{tag:`cf-home-page`}}},R={name:`Custom headings, two updates`,args:{asideHeading:``,asideLinkHref:`#`,asideLinkLabel:``,eyebrow:`Records team`,heading:`Records portal`,headingLevel:1,lead:`Find, request, and review records.`,news:[{date:`October 28, 2026`,heading:`Budget alerts now go to project owner groups`,text:`Alerts for every production project go to the owner group instead of one person.`,href:`#news-1`},{date:`October 14, 2026`,heading:`The storefront platform moved to production`,text:`The first workload built entirely on the new landing zone is live.`,href:`#news-2`}],newsLinkHref:`#all-news`,tasks:[{icon:`lock`,heading:`Request access`,text:`Ask a project owner for a role on a project you work on.`,href:`#access`},{icon:`document`,heading:`Read the landing zone guide`,text:`Learn how projects are named, networked, and secured.`,href:`#guide`},{icon:`help`,heading:`Get support`,text:`Ask the platform support team a question or report a problem.`,href:`#support`}],tasksHeading:`Common requests`,newsHeading:`Latest news`,newsLinkLabel:`All news`,helpHeading:`Contact us`,innerHTML:`<cf-button icon-start="search">Search records</cf-button>
<cf-key-value-list slot="help">
  <cf-key-value-list-row label="Email">support@example.test</cf-key-value-list-row>
  <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
  <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
</cf-key-value-list>
<div slot="help" class="cf-cluster">
  <cf-button variant="secondary" icon-start="mail">Submit a ticket</cf-button>
</div>`},parameters:{confection:{tag:`cf-home-page`}}},ei=[`Sample1`,`Sample2`,`Sample3`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Tasks, updates, figures, and help",
  "args": {
    "asideHeading": "Service status",
    "asideLinkHref": "#status",
    "asideLinkLabel": "View the status history",
    "eyebrow": "Platform team",
    "heading": "Cloud platform",
    "headingLevel": 1,
    "lead": "Request, secure, and manage cloud projects for your team. The platform support team sets up each project to standard.",
    "news": [
      {
        "date": "October 28, 2026",
        "heading": "Budget alerts now go to project owner groups",
        "text": "Alerts for every production project go to the owner group instead of one person.",
        "href": "#news-1"
      },
      {
        "date": "October 14, 2026",
        "heading": "The storefront platform moved to production",
        "text": "The first workload built entirely on the new landing zone is live.",
        "href": "#news-2"
      },
      {
        "date": "September 30, 2026",
        "heading": "New naming standard for projects takes effect",
        "text": "Project names use the team code, the workload, and the environment.",
        "href": "#news-3"
      }
    ],
    "newsLinkHref": "#all-news",
    "tasks": [
      {
        "icon": "cloud",
        "heading": "Request a project",
        "text": "Get a cloud project for a new workload. Most requests are approved within 2 business days.",
        "href": "#request"
      },
      {
        "icon": "chart",
        "heading": "Check a budget",
        "text": "See what each project has spent this month and change the alert threshold.",
        "href": "#budgets"
      },
      {
        "icon": "shield",
        "heading": "Review security findings",
        "text": "See open findings for your projects and who owns the fix.",
        "href": "#findings"
      },
      {
        "icon": "lock",
        "heading": "Request access",
        "text": "Ask a project owner for a role on a project you work on.",
        "href": "#access"
      },
      {
        "icon": "document",
        "heading": "Read the landing zone guide",
        "text": "Learn how projects are named, networked, and secured.",
        "href": "#guide"
      },
      {
        "icon": "help",
        "heading": "Get support",
        "text": "Ask the platform support team a question or report a problem.",
        "href": "#support"
      }
    ],
    "innerHTML": "<cf-button size=\\"lg\\" icon-start=\\"plus\\">Request a project</cf-button>\\n<cf-link href=\\"#signin\\">Sign in to see your projects</cf-link>\\n<cf-status\\n  slot=\\"hero-aside\\"\\n  form=\\"pill\\"\\n  tone=\\"success\\"\\n  label=\\"All services operating\\"\\n></cf-status>\\n<cf-stat-block slot=\\"figures\\" label=\\"Projects\\" value=\\"1,284\\"></cf-stat-block>\\n<cf-stat-block slot=\\"figures\\" label=\\"Teams\\" value=\\"19\\"></cf-stat-block>\\n<cf-stat-block slot=\\"figures\\" label=\\"Approved in October\\" value=\\"63\\"></cf-stat-block>\\n<cf-key-value-list slot=\\"help\\">\\n  <cf-key-value-list-row label=\\"Email\\">support@example.test</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Office hours\\">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Response time\\">Within 1 business day</cf-key-value-list-row>\\n</cf-key-value-list>\\n<div slot=\\"help\\" class=\\"cf-cluster\\">\\n  <cf-button variant=\\"secondary\\" icon-start=\\"mail\\">Submit a ticket</cf-button>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-home-page"
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "With an alert, no updates",
  "args": {
    "asideHeading": "",
    "asideLinkHref": "#",
    "asideLinkLabel": "",
    "eyebrow": "",
    "heading": "Cloud platform",
    "headingLevel": 2,
    "lead": "Request and manage cloud projects.",
    "news": [],
    "newsLinkHref": "#all-news",
    "tasks": [
      {
        "icon": "cloud",
        "heading": "Request a project",
        "text": "Get a cloud project for a new workload. Most requests are approved within 2 business days.",
        "href": "#request"
      },
      {
        "icon": "chart",
        "heading": "Check a budget",
        "text": "See what each project has spent this month and change the alert threshold.",
        "href": "#budgets"
      },
      {
        "icon": "shield",
        "heading": "Review security findings",
        "text": "See open findings for your projects and who owns the fix.",
        "href": "#findings"
      }
    ],
    "tasksHeading": "Start here",
    "innerHTML": "<cf-alert-banner\\n  slot=\\"alerts\\"\\n  variant=\\"warning\\"\\n  heading=\\"Planned maintenance on Saturday, November 7, 2026\\"\\n>\\n  The request form is unavailable from 10 p.m. to 2 a.m. UTC. Running projects\\n  are not affected.\\n</cf-alert-banner>\\n<cf-button icon-start=\\"plus\\">Request a project</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-home-page"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Custom headings, two updates",
  "args": {
    "asideHeading": "",
    "asideLinkHref": "#",
    "asideLinkLabel": "",
    "eyebrow": "Records team",
    "heading": "Records portal",
    "headingLevel": 1,
    "lead": "Find, request, and review records.",
    "news": [
      {
        "date": "October 28, 2026",
        "heading": "Budget alerts now go to project owner groups",
        "text": "Alerts for every production project go to the owner group instead of one person.",
        "href": "#news-1"
      },
      {
        "date": "October 14, 2026",
        "heading": "The storefront platform moved to production",
        "text": "The first workload built entirely on the new landing zone is live.",
        "href": "#news-2"
      }
    ],
    "newsLinkHref": "#all-news",
    "tasks": [
      {
        "icon": "lock",
        "heading": "Request access",
        "text": "Ask a project owner for a role on a project you work on.",
        "href": "#access"
      },
      {
        "icon": "document",
        "heading": "Read the landing zone guide",
        "text": "Learn how projects are named, networked, and secured.",
        "href": "#guide"
      },
      {
        "icon": "help",
        "heading": "Get support",
        "text": "Ask the platform support team a question or report a problem.",
        "href": "#support"
      }
    ],
    "tasksHeading": "Common requests",
    "newsHeading": "Latest news",
    "newsLinkLabel": "All news",
    "helpHeading": "Contact us",
    "innerHTML": "<cf-button icon-start=\\"search\\">Search records</cf-button>\\n<cf-key-value-list slot=\\"help\\">\\n  <cf-key-value-list-row label=\\"Email\\">support@example.test</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Office hours\\">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Response time\\">Within 1 business day</cf-key-value-list-row>\\n</cf-key-value-list>\\n<div slot=\\"help\\" class=\\"cf-cluster\\">\\n  <cf-button variant=\\"secondary\\" icon-start=\\"mail\\">Submit a ticket</cf-button>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-home-page"
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var ni=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>ii,default:()=>ri}),ri,z,B,V,ii;function ai(){return(ai=e((()=>{n(),ri={render:r,id:`components-page-list-page`,title:`Components/Page/List page: cf-list-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},countText:{control:`text`,name:`countText`,description:`The text that states how many results there are.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filtersLabel:{control:`text`,name:`filtersLabel`,description:'The accessible name of the region that holds the filters. Without it, the text `filters` of the language of the page: "Filters" in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},total:{control:`number`,name:`total`,description:`The number of records in all. It shows in brackets after the title. Leave it out to show no count.`,table:{category:`Settings`,type:{summary:`number | null`}}},"cf-list-page slot ":{name:`default`,description:"The results: normally a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs) with a [`cf-pagination`](?path=/docs/components-navigation-pagination--docs) in its footer.",control:!1,table:{category:`Slots`}},"cf-list-page slot actions":{name:`actions`,description:`The actions of the page: a primary action, then secondary ones.`,control:!1,table:{category:`Slots`}},"cf-list-page slot empty":{name:`empty`,description:`The empty state. It takes the place of the results when it has content.`,control:!1,table:{category:`Slots`}},"cf-list-page slot filters":{name:`filters`,description:'The filter controls: [`cf-text-input`](?path=/docs/components-inputs-text-input--docs), [`cf-select`](?path=/docs/components-inputs-select--docs), and a [`cf-button`](?path=/docs/components-actions-button--docs) to clear them. A control with `type="search"` grows wider.',control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A list page shows a set of records the reader can filter, sort, and page through: a page header with the title and the count, the actions of the page, a row of filters, a live count line, and the results. The eyebrow, the title, and the total are attributes. The actions, the filters, and the results are the content of the slots. The page changes the content of the slots when the reader filters: the results are a [`cf-data-table`](?path=/docs/components-data-display-data-table--docs), and the `empty` slot takes the place of the results when there is nothing to show. A region with nothing in it is not drawn.\n\n`<cf-list-page>`"},story:{inline:!1,height:`640px`}},confection:{title:`List page`,guidance:'## When to use\n\n- A page that lists the records of 1 kind that the reader manages, such as service projects, requests, or budgets.\n- 10 to many thousands of records, where the reader filters, sorts, and opens 1 record.\n- A page that has 1 primary action that creates a record.\n\n## When not to use\n\n- Fewer than 10 records that rarely change: show them in a table on the page they belong to.\n- A text search across many kinds of content: use [`search-results-page`](?path=/docs/components-page-search-results-page--docs).\n- A queue where the reader acts on 1 record at a time: use [`list-and-detail`](?path=/docs/components-screen-list-and-detail--docs).\n- A summary of measures: use [`dashboard`](?path=/docs/components-screen-dashboard--docs).\n\n## Content rules\n\n1. The `h1` names the records in plural: "All projects". The count is a digit in parentheses.\n2. The primary action names the thing to create: "Request a project". There is 1 primary action.\n3. Filter labels are nouns: "Project name", "Account". The first option of a select is "All accounts".\n4. The summary uses digits: "Showing 1 to 6 of 18 projects."\n5. The empty text says why the list is empty and what to do, with a literal action: "Clear filters".\n6. A table caption names the table: "Service projects". It is visually hidden when the `h1` names the table.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the filters are a `search` landmark named "Filter projects". The table has a caption and header cells with `scope`.\n- 4.1.3 Status messages: the summary uses `role="status"`.\n- 1.3.1 Info and relationships: the title is a heading at the level of `heading-level` (1 to 6, default 1).\n- 2.1.1 Keyboard: sorting and paging work with Enter and Space.\n- 1.4.1 Use of color: environment and findings have text, and the findings badge states its meaning for assistive technology.\n- 1.4.10 Reflow: the table scrolls inside a focusable region. The page does not scroll sideways at 320 CSS pixels.\n- 2.5.8 Target size: controls are at least 44 px on narrow and default screens.\n- ARIA pattern: None of its own. For the rows, see [`table`](?path=/docs/components-data-display-table--docs).\n\n## Related items\n\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs), [`pagination`](?path=/docs/components-navigation-pagination--docs), [`text-input`](?path=/docs/components-inputs-text-input--docs), [`select`](?path=/docs/components-inputs-select--docs), [`button`](?path=/docs/components-actions-button--docs), [`status`](?path=/docs/components-status-status--docs), [`badge`](?path=/docs/components-status-badge--docs): the parts.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): the empty list.\n- [`detail-page`](?path=/docs/components-page-detail-page--docs): the page each row opens.\n- [`search-results-page`](?path=/docs/components-page-search-results-page--docs): text search across content.',components:{"cf-list-page":{attributes:{countText:`count-text`,eyebrow:`eyebrow`,filtersLabel:`filters-label`,heading:`heading`,headingLevel:`heading-level`,total:`total`},defaults:{countText:``,eyebrow:``,heading:``,headingLevel:1}}},events:[]}}},z={name:`Actions, filters, and a table`,args:{countText:``,eyebrow:`Cloud platform`,heading:`All projects`,headingLevel:1,total:18,filtersLabel:`Filter projects`,innerHTML:`<cf-button slot="actions" icon-start="plus">Request a project</cf-button>
<cf-button slot="actions" variant="secondary" icon-start="download">Export CSV</cf-button>
<cf-text-input
  slot="filters"
  label="Project name"
  type="search"
  placeholder="Search by project name"
></cf-text-input>
<cf-select slot="filters" data-inner="environment" label="Environment"></cf-select>
<cf-button slot="filters" variant="tertiary">Clear filters</cf-button>
<cf-data-table
  data-inner="projects"
  caption="Projects"
  hide-caption
  sort-key="project"
  sort-direction="ascending"
></cf-data-table>`,innerSettings:{projects:{columns:[{key:`project`,label:`Project`,sortable:!0},{key:`team`,label:`Team`,sortable:!0},{key:`environment`,label:`Environment`,sortable:!0},{key:`cost`,label:`Monthly cost`,sortable:!0,numeric:!0}],rows:[{id:`p1`,project:`records-storefront-prod`,team:`Records team`,environment:`Production`,cost:`$48,200`},{id:`p2`,project:`records-storefront-test`,team:`Records team`,environment:`Test`,cost:`$6,120`},{id:`p3`,project:`records-refund-status-dev`,team:`Records team`,environment:`Development`,cost:`$3,260`},{id:`p4`,project:`billing-orders-api-prod`,team:`Billing team`,environment:`Production`,cost:`$27,980`},{id:`p5`,project:`billing-orders-api-dev`,team:`Billing team`,environment:`Development`,cost:`$1,910`},{id:`p6`,project:`shared-log-pipeline-prod`,team:`Platform team`,environment:`Production`,cost:`$14,370`}]},environment:{options:[{value:``,label:`All environments`},{value:`Production`,label:`Production`},{value:`Test`,label:`Test`},{value:`Development`,label:`Development`}],value:``}}},parameters:{confection:{tag:`cf-list-page`}}},B={name:`Filters match nothing`,args:{countText:`0 of 18 projects`,eyebrow:``,heading:`All projects`,headingLevel:1,filtersLabel:`Filter projects`,innerHTML:`<cf-text-input
  slot="filters"
  label="Project name"
  type="search"
  placeholder="Search by project name"
></cf-text-input>
<cf-select slot="filters" data-inner="environment" label="Environment"></cf-select>
<cf-button slot="filters" variant="tertiary">Clear filters</cf-button>
<cf-empty-state
  slot="empty"
  bordered
  icon-name="search"
  heading="No projects match these filters"
>
  Check the spelling of the project name, or choose All
  environments.<cf-button slot="actions" variant="secondary">Clear
  filters</cf-button>
</cf-empty-state>`,innerSettings:{environment:{options:[{value:``,label:`All environments`},{value:`Production`,label:`Production`},{value:`Test`,label:`Test`},{value:`Development`,label:`Development`}],value:`Test`}}},parameters:{confection:{tag:`cf-list-page`}}},V={name:`No projects yet`,args:{countText:``,eyebrow:`Cloud platform`,heading:`All projects`,headingLevel:2,total:0,innerHTML:`<cf-button slot="actions" icon-start="plus">Request a project</cf-button>
<cf-empty-state
  slot="empty"
  bordered
  icon-name="cloud"
  heading="You have no projects yet"
>
  A project holds the cloud resources for one workload in one environment.
  Request your first project.<cf-button slot="actions" icon-start="plus">Request
  a project</cf-button>
</cf-empty-state>`},parameters:{confection:{tag:`cf-list-page`}}},ii=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Actions, filters, and a table",
  "args": {
    "countText": "",
    "eyebrow": "Cloud platform",
    "heading": "All projects",
    "headingLevel": 1,
    "total": 18,
    "filtersLabel": "Filter projects",
    "innerHTML": "<cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request a project</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"secondary\\" icon-start=\\"download\\">Export CSV</cf-button>\\n<cf-text-input\\n  slot=\\"filters\\"\\n  label=\\"Project name\\"\\n  type=\\"search\\"\\n  placeholder=\\"Search by project name\\"\\n></cf-text-input>\\n<cf-select slot=\\"filters\\" data-inner=\\"environment\\" label=\\"Environment\\"></cf-select>\\n<cf-button slot=\\"filters\\" variant=\\"tertiary\\">Clear filters</cf-button>\\n<cf-data-table\\n  data-inner=\\"projects\\"\\n  caption=\\"Projects\\"\\n  hide-caption\\n  sort-key=\\"project\\"\\n  sort-direction=\\"ascending\\"\\n></cf-data-table>",
    "innerSettings": {
      "projects": {
        "columns": [
          {
            "key": "project",
            "label": "Project",
            "sortable": true
          },
          {
            "key": "team",
            "label": "Team",
            "sortable": true
          },
          {
            "key": "environment",
            "label": "Environment",
            "sortable": true
          },
          {
            "key": "cost",
            "label": "Monthly cost",
            "sortable": true,
            "numeric": true
          }
        ],
        "rows": [
          {
            "id": "p1",
            "project": "records-storefront-prod",
            "team": "Records team",
            "environment": "Production",
            "cost": "$48,200"
          },
          {
            "id": "p2",
            "project": "records-storefront-test",
            "team": "Records team",
            "environment": "Test",
            "cost": "$6,120"
          },
          {
            "id": "p3",
            "project": "records-refund-status-dev",
            "team": "Records team",
            "environment": "Development",
            "cost": "$3,260"
          },
          {
            "id": "p4",
            "project": "billing-orders-api-prod",
            "team": "Billing team",
            "environment": "Production",
            "cost": "$27,980"
          },
          {
            "id": "p5",
            "project": "billing-orders-api-dev",
            "team": "Billing team",
            "environment": "Development",
            "cost": "$1,910"
          },
          {
            "id": "p6",
            "project": "shared-log-pipeline-prod",
            "team": "Platform team",
            "environment": "Production",
            "cost": "$14,370"
          }
        ]
      },
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "Production",
            "label": "Production"
          },
          {
            "value": "Test",
            "label": "Test"
          },
          {
            "value": "Development",
            "label": "Development"
          }
        ],
        "value": ""
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-list-page"
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Filters match nothing",
  "args": {
    "countText": "0 of 18 projects",
    "eyebrow": "",
    "heading": "All projects",
    "headingLevel": 1,
    "filtersLabel": "Filter projects",
    "innerHTML": "<cf-text-input\\n  slot=\\"filters\\"\\n  label=\\"Project name\\"\\n  type=\\"search\\"\\n  placeholder=\\"Search by project name\\"\\n></cf-text-input>\\n<cf-select slot=\\"filters\\" data-inner=\\"environment\\" label=\\"Environment\\"></cf-select>\\n<cf-button slot=\\"filters\\" variant=\\"tertiary\\">Clear filters</cf-button>\\n<cf-empty-state\\n  slot=\\"empty\\"\\n  bordered\\n  icon-name=\\"search\\"\\n  heading=\\"No projects match these filters\\"\\n>\\n  Check the spelling of the project name, or choose All\\n  environments.<cf-button slot=\\"actions\\" variant=\\"secondary\\">Clear\\n  filters</cf-button>\\n</cf-empty-state>",
    "innerSettings": {
      "environment": {
        "options": [
          {
            "value": "",
            "label": "All environments"
          },
          {
            "value": "Production",
            "label": "Production"
          },
          {
            "value": "Test",
            "label": "Test"
          },
          {
            "value": "Development",
            "label": "Development"
          }
        ],
        "value": "Test"
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-list-page"
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "No projects yet",
  "args": {
    "countText": "",
    "eyebrow": "Cloud platform",
    "heading": "All projects",
    "headingLevel": 2,
    "total": 0,
    "innerHTML": "<cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request a project</cf-button>\\n<cf-empty-state\\n  slot=\\"empty\\"\\n  bordered\\n  icon-name=\\"cloud\\"\\n  heading=\\"You have no projects yet\\"\\n>\\n  A project holds the cloud resources for one workload in one environment.\\n  Request your first project.<cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request\\n  a project</cf-button>\\n</cf-empty-state>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-list-page"
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var oi=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ci,default:()=>si}),si,H,U,W,ci;function li(){return(li=e((()=>{n(),si={render:r,id:`components-page-multi-step-form`,title:`Components/Page/Multi-step form: cf-multi-step-form cf-form-step`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:'The text of the link that goes back. Without it, the text `back` of the language of the page: "Back" in English.',table:{category:`Settings`,type:{summary:`string`}}},continueLabel:{control:`text`,name:`continueLabel`,description:'The text of the button that goes to the next step. Without it, the text `continue` of the language of the page: "Continue" in English.',table:{category:`Settings`,type:{summary:`string`}}},errors:{control:`object`,name:`errors`,description:"The problems to show, as a list: `[{ href, message }]`, for the list of problems above the heading. The page sets them. A step with a [`cf-form`](?path=/docs/components-inputs-form--docs) in it needs none: that form checks the step.",table:{category:`Settings`,type:{summary:`StepError[]`,detail:`export interface StepError {
  href: string;
  message: string;
}`},defaultValue:{summary:`[]`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},progressLabel:{control:`text`,name:`progressLabel`,description:'The accessible name of the progress indicator. Without it, the text `progress` of the language of the page: "Progress" in English.',table:{category:`Settings`,type:{summary:`string`}}},resumeLabel:{control:`text`,name:`resumeLabel`,description:'The text of the button on the saved page that returns to the form. Without it, the text `continue` of the language of the page: "Continue" in English.',table:{category:`Settings`,type:{summary:`string`}}},returning:{control:`boolean`,name:`returning`,description:`Marks a reader who came to change one answer, so the next step is the review. The reader came from a Change link: Continue and Back return to the review page.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},saveLabel:{control:`text`,name:`saveLabel`,description:`The text of the button that saves for later. Without it no such button is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},savedHeading:{control:`text`,name:`savedHeading`,description:'The heading of the saved page. Without it, the text `requestSaved` of the language of the page: "Your request is saved" in English.',table:{category:`Settings`,type:{summary:`string`}}},step:{control:`number`,name:`step`,description:`The number of the current step, counted from 0.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},stepLabel:{control:`text`,name:`stepLabel`,description:'The word before the position of the step, as in "Step 2 of 5". Without it, the text `step` of the language of the page: "Step" in English.',table:{category:`Settings`,type:{summary:`string`}}},view:{control:`select`,options:[`step`,`review`,`saved`,`done`],name:`view`,description:`The page shown: step, review, saved, or done.`,table:{category:`Settings`,type:{summary:`FormView`,detail:`export type FormView = 'step' | 'review' | 'saved' | 'done';`},defaultValue:{summary:`"step"`}}},"cf-multi-step-form slot ":{name:`default`,description:"The steps, as `cf-form-step` tags. Only the current one shows, and the others keep their answers.",control:!1,table:{category:`Slots`}},"cf-multi-step-form slot done":{name:`done`,description:"The page shown after the reader submits, such as a confirmation, when `view` is `done`.",control:!1,table:{category:`Slots`}},"cf-multi-step-form slot review":{name:`review`,description:"The review page, a [`cf-check-your-answers`](?path=/docs/components-page-check-your-answers--docs), shown when `view` is `review`.",control:!1,table:{category:`Slots`}},"cf-multi-step-form slot saved":{name:`saved`,description:`The text of the saved page: where the request is saved and who can open it.`,control:!1,table:{category:`Slots`}},"cf-multi-step-form event cf-continue":{name:`cf-continue`,description:"The reader chose Continue. Cancelable: the page checks the answers of the step and cancels the event to stay. The detail holds `step`.",control:!1,table:{category:`Events`,type:{summary:`{ step: number; }`}}},"cf-multi-step-form event cf-save":{name:`cf-save`,description:"The reader chose the save button. Cancelable. The detail holds `step`.",control:!1,table:{category:`Events`,type:{summary:`{ step: number; }`}}},"cf-multi-step-form event cf-step-change":{name:`cf-step-change`,description:"The tag moved to another step or page. The detail holds `step`, `view`, and `returning`.",control:!1,table:{category:`Events`,type:{summary:`{ step: number; view: FormView; returning: boolean; }`}}},"cf-form-step heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-form-step`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-form-step slot ":{name:`default`,description:`The fields of the step.`,control:!1,table:{category:`Slots of cf-form-step`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A multi-step form splits a long request into short steps with a visible position, a way back, and a final review. The steps are `cf-form-step` tags between the tags, and each holds the fields of one step. The tag owns the position: it shows the current step with its Back button, the step indicator, the progress bar, and the Continue button, and it moves between the steps, the review page, and the saved page. The page keeps the answers and checks them: it listens for `cf-continue`, shows errors with the `errors` property, and cancels the event to stay on the step. The review page is a [`cf-check-your-answers`](?path=/docs/components-page-check-your-answers--docs) in the `review` slot. The `view` says which page shows: `step`, `review`, `saved`, or `done`.\n\n`<cf-multi-step-form>` `<cf-form-step>`"},story:{inline:!1,height:`640px`}},confection:{title:`Multi-step form`,guidance:`## When to use

- A request has more than 7 fields, such as a service project request or a plan upgrade.
- Later questions depend on earlier answers, so showing every field at once would confuse the user.
- Users need to stop and finish later, such as an application that needs a billing code from the finance team.

## When not to use

- A form with 7 fields or fewer that fit on one screen: use one [\`form-page\`](?path=/docs/components-page-form-page--docs).
- A task with one decision, such as approving a request: use a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- A settings area where the user changes any group at any time: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs) and save each group on its own.
- A first-run tour of a product: not covered by the design system.

## Content rules

1. The step indicator uses digits: "Step 2 of 4".
2. The heading is a question or a short noun phrase for the group: "Which environment do you need?", "Budget and billing".
3. The labels of Continue and Save and come back later are the same on every step.
4. The final step before the review also says "Continue". It does not say "Submit".
5. The saved confirmation says where the request is saved and who can open it.
6. A step does not repeat the indicator in its heading.

## Accessibility

- 2.4.2 Page titled: each step updates the page title to the step heading and the service name.
- 2.4.3 Focus order: after Continue or Back, focus moves to the new \`h1\`, which has \`tabindex="-1"\`.
- 1.3.1 Info and relationships: the progress bar has the progressbar role, a label, and a text value ("25 percent complete"). The eyebrow carries the step number as text. The heading is a real heading at the level of \`heading-level\` (1 to 6, default 1).
- 3.3.1, 3.3.3: with a [\`form\`](?path=/docs/components-inputs-form--docs) in a step, each error shows at its field and in a list at the top. Continue stays on the step until that form finds nothing wrong.
- 2.5.8 Target size: Back and the action buttons are at least 44 px high.
- 3.2.2 On input: changing a field never moves to another step.
- ARIA pattern: None.

## Related items

- [\`check-your-answers\`](?path=/docs/components-page-check-your-answers--docs): the page after the last step.
- [\`form-page\`](?path=/docs/components-page-form-page--docs): the layout of each step.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers of a step.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs), [\`button\`](?path=/docs/components-actions-button--docs), [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs): the parts.
- [\`confirmation-page\`](?path=/docs/components-page-confirmation-page--docs): the page after the user submits the review.`,components:{"cf-multi-step-form":{attributes:{backLabel:`back-label`,continueLabel:`continue-label`,heading:`heading`,headingLevel:`heading-level`,progressLabel:`progress-label`,resumeLabel:`resume-label`,returning:`returning`,saveLabel:`save-label`,savedHeading:`saved-heading`,step:`step`,stepLabel:`step-label`,view:`view`},defaults:{errors:[],heading:``,headingLevel:1,returning:!1,saveLabel:``,step:0,view:`step`}},"cf-form-step":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[`cf-continue`,`cf-save`,`cf-step-change`]}}},H={name:`First step`,args:{errors:[],heading:`Request a cloud project`,headingLevel:1,returning:!1,saveLabel:`Save and come back later`,step:0,view:`step`,innerHTML:`<cf-form-step heading="Tell us about the workload">
  <cf-text-input
    name="workload"
    label="Workload name"
    hint="The name your team uses for the application."
  ></cf-text-input>
  <cf-textarea
    name="description"
    label="What does the workload do?"
    hint="Describe it in 1 or 2 sentences."
    rows="4"
  ></cf-textarea>
</cf-form-step>
<cf-form-step heading="Budget and billing">
  <cf-text-input
    name="budget"
    label="Monthly budget"
    prefix-text="$"
    inputmode="numeric"
    width="10"
    hint="Whole dollars, for example 12000."
  ></cf-text-input>
  <cf-text-input
    name="billing"
    label="Billing code"
    width="10"
    hint="Use the 8 characters on your budget approval letter."
  ></cf-text-input>
</cf-form-step>
<cf-form-step heading="Who are the contacts?">
  <cf-text-input name="contactName" label="Technical contact name"></cf-text-input>
  <cf-text-input
    name="contactEmail"
    label="Technical contact email address"
    type="email"
  ></cf-text-input>
</cf-form-step>`},parameters:{confection:{tag:`cf-multi-step-form`}}},U={name:`Second step with errors`,args:{errors:[{href:`#f-budget`,message:`Enter a monthly budget`},{href:`#f-billing`,message:`Enter the 8-character billing code`}],heading:`Request a cloud project`,headingLevel:1,returning:!1,saveLabel:``,step:1,view:`step`,stepLabel:`Page`,progressLabel:`Request progress`,backLabel:`Go back`,continueLabel:`Save and continue`,innerHTML:`<cf-form-step heading="Tell us about the workload">
  <cf-text-input
    name="workload"
    label="Workload name"
    hint="The name your team uses for the application."
  ></cf-text-input>
  <cf-textarea
    name="description"
    label="What does the workload do?"
    hint="Describe it in 1 or 2 sentences."
    rows="4"
  ></cf-textarea>
</cf-form-step>
<cf-form-step heading="Budget and billing">
  <cf-text-input
    name="budget"
    label="Monthly budget"
    prefix-text="$"
    inputmode="numeric"
    width="10"
    hint="Whole dollars, for example 12000."
  ></cf-text-input>
  <cf-text-input
    name="billing"
    label="Billing code"
    width="10"
    hint="Use the 8 characters on your budget approval letter."
  ></cf-text-input>
</cf-form-step>
<cf-form-step heading="Who are the contacts?">
  <cf-text-input name="contactName" label="Technical contact name"></cf-text-input>
  <cf-text-input
    name="contactEmail"
    label="Technical contact email address"
    type="email"
  ></cf-text-input>
</cf-form-step>`},parameters:{confection:{tag:`cf-multi-step-form`}}},W={name:`Review page`,args:{errors:[],heading:`Request a cloud project`,headingLevel:2,returning:!1,saveLabel:``,step:2,view:`review`,innerHTML:`<cf-form-step heading="Tell us about the workload">
  <cf-text-input
    name="workload"
    label="Workload name"
    hint="The name your team uses for the application."
  ></cf-text-input>
  <cf-textarea
    name="description"
    label="What does the workload do?"
    hint="Describe it in 1 or 2 sentences."
    rows="4"
  ></cf-textarea>
</cf-form-step>
<cf-form-step heading="Budget and billing">
  <cf-text-input
    name="budget"
    label="Monthly budget"
    prefix-text="$"
    inputmode="numeric"
    width="10"
    hint="Whole dollars, for example 12000."
  ></cf-text-input>
  <cf-text-input
    name="billing"
    label="Billing code"
    width="10"
    hint="Use the 8 characters on your budget approval letter."
  ></cf-text-input>
</cf-form-step>
<cf-form-step heading="Who are the contacts?">
  <cf-text-input name="contactName" label="Technical contact name"></cf-text-input>
  <cf-text-input
    name="contactEmail"
    label="Technical contact email address"
    type="email"
  ></cf-text-input>
</cf-form-step>
<cf-check-your-answers
  slot="review"
  eyebrow="Request a cloud project"
  progress="100"
  progress-label="Request progress"
  heading="Check your answers before you submit"
  back-label="Back"
  declaration-label="I confirm that the information in this request is correct."
>
  <cf-check-your-answers-section heading="Workload">
    <cf-check-your-answers-row
      name="workload"
      label="Workload name"
      value="Storefront portal"
      change-href="#step-1"
    ></cf-check-your-answers-row>
  </cf-check-your-answers-section>
  <cf-check-your-answers-section heading="Budget and billing">
    <cf-check-your-answers-row
      name="budget"
      label="Monthly budget"
      value="$12,000.00"
      change-href="#step-2"
    ></cf-check-your-answers-row>
  </cf-check-your-answers-section>
</cf-check-your-answers>`},parameters:{confection:{tag:`cf-multi-step-form`}}},ci=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "First step",
  "args": {
    "errors": [],
    "heading": "Request a cloud project",
    "headingLevel": 1,
    "returning": false,
    "saveLabel": "Save and come back later",
    "step": 0,
    "view": "step",
    "innerHTML": "<cf-form-step heading=\\"Tell us about the workload\\">\\n  <cf-text-input\\n    name=\\"workload\\"\\n    label=\\"Workload name\\"\\n    hint=\\"The name your team uses for the application.\\"\\n  ></cf-text-input>\\n  <cf-textarea\\n    name=\\"description\\"\\n    label=\\"What does the workload do?\\"\\n    hint=\\"Describe it in 1 or 2 sentences.\\"\\n    rows=\\"4\\"\\n  ></cf-textarea>\\n</cf-form-step>\\n<cf-form-step heading=\\"Budget and billing\\">\\n  <cf-text-input\\n    name=\\"budget\\"\\n    label=\\"Monthly budget\\"\\n    prefix-text=\\"$\\"\\n    inputmode=\\"numeric\\"\\n    width=\\"10\\"\\n    hint=\\"Whole dollars, for example 12000.\\"\\n  ></cf-text-input>\\n  <cf-text-input\\n    name=\\"billing\\"\\n    label=\\"Billing code\\"\\n    width=\\"10\\"\\n    hint=\\"Use the 8 characters on your budget approval letter.\\"\\n  ></cf-text-input>\\n</cf-form-step>\\n<cf-form-step heading=\\"Who are the contacts?\\">\\n  <cf-text-input name=\\"contactName\\" label=\\"Technical contact name\\"></cf-text-input>\\n  <cf-text-input\\n    name=\\"contactEmail\\"\\n    label=\\"Technical contact email address\\"\\n    type=\\"email\\"\\n  ></cf-text-input>\\n</cf-form-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-multi-step-form"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Second step with errors",
  "args": {
    "errors": [
      {
        "href": "#f-budget",
        "message": "Enter a monthly budget"
      },
      {
        "href": "#f-billing",
        "message": "Enter the 8-character billing code"
      }
    ],
    "heading": "Request a cloud project",
    "headingLevel": 1,
    "returning": false,
    "saveLabel": "",
    "step": 1,
    "view": "step",
    "stepLabel": "Page",
    "progressLabel": "Request progress",
    "backLabel": "Go back",
    "continueLabel": "Save and continue",
    "innerHTML": "<cf-form-step heading=\\"Tell us about the workload\\">\\n  <cf-text-input\\n    name=\\"workload\\"\\n    label=\\"Workload name\\"\\n    hint=\\"The name your team uses for the application.\\"\\n  ></cf-text-input>\\n  <cf-textarea\\n    name=\\"description\\"\\n    label=\\"What does the workload do?\\"\\n    hint=\\"Describe it in 1 or 2 sentences.\\"\\n    rows=\\"4\\"\\n  ></cf-textarea>\\n</cf-form-step>\\n<cf-form-step heading=\\"Budget and billing\\">\\n  <cf-text-input\\n    name=\\"budget\\"\\n    label=\\"Monthly budget\\"\\n    prefix-text=\\"$\\"\\n    inputmode=\\"numeric\\"\\n    width=\\"10\\"\\n    hint=\\"Whole dollars, for example 12000.\\"\\n  ></cf-text-input>\\n  <cf-text-input\\n    name=\\"billing\\"\\n    label=\\"Billing code\\"\\n    width=\\"10\\"\\n    hint=\\"Use the 8 characters on your budget approval letter.\\"\\n  ></cf-text-input>\\n</cf-form-step>\\n<cf-form-step heading=\\"Who are the contacts?\\">\\n  <cf-text-input name=\\"contactName\\" label=\\"Technical contact name\\"></cf-text-input>\\n  <cf-text-input\\n    name=\\"contactEmail\\"\\n    label=\\"Technical contact email address\\"\\n    type=\\"email\\"\\n  ></cf-text-input>\\n</cf-form-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-multi-step-form"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Review page",
  "args": {
    "errors": [],
    "heading": "Request a cloud project",
    "headingLevel": 2,
    "returning": false,
    "saveLabel": "",
    "step": 2,
    "view": "review",
    "innerHTML": "<cf-form-step heading=\\"Tell us about the workload\\">\\n  <cf-text-input\\n    name=\\"workload\\"\\n    label=\\"Workload name\\"\\n    hint=\\"The name your team uses for the application.\\"\\n  ></cf-text-input>\\n  <cf-textarea\\n    name=\\"description\\"\\n    label=\\"What does the workload do?\\"\\n    hint=\\"Describe it in 1 or 2 sentences.\\"\\n    rows=\\"4\\"\\n  ></cf-textarea>\\n</cf-form-step>\\n<cf-form-step heading=\\"Budget and billing\\">\\n  <cf-text-input\\n    name=\\"budget\\"\\n    label=\\"Monthly budget\\"\\n    prefix-text=\\"$\\"\\n    inputmode=\\"numeric\\"\\n    width=\\"10\\"\\n    hint=\\"Whole dollars, for example 12000.\\"\\n  ></cf-text-input>\\n  <cf-text-input\\n    name=\\"billing\\"\\n    label=\\"Billing code\\"\\n    width=\\"10\\"\\n    hint=\\"Use the 8 characters on your budget approval letter.\\"\\n  ></cf-text-input>\\n</cf-form-step>\\n<cf-form-step heading=\\"Who are the contacts?\\">\\n  <cf-text-input name=\\"contactName\\" label=\\"Technical contact name\\"></cf-text-input>\\n  <cf-text-input\\n    name=\\"contactEmail\\"\\n    label=\\"Technical contact email address\\"\\n    type=\\"email\\"\\n  ></cf-text-input>\\n</cf-form-step>\\n<cf-check-your-answers\\n  slot=\\"review\\"\\n  eyebrow=\\"Request a cloud project\\"\\n  progress=\\"100\\"\\n  progress-label=\\"Request progress\\"\\n  heading=\\"Check your answers before you submit\\"\\n  back-label=\\"Back\\"\\n  declaration-label=\\"I confirm that the information in this request is correct.\\"\\n>\\n  <cf-check-your-answers-section heading=\\"Workload\\">\\n    <cf-check-your-answers-row\\n      name=\\"workload\\"\\n      label=\\"Workload name\\"\\n      value=\\"Storefront portal\\"\\n      change-href=\\"#step-1\\"\\n    ></cf-check-your-answers-row>\\n  </cf-check-your-answers-section>\\n  <cf-check-your-answers-section heading=\\"Budget and billing\\">\\n    <cf-check-your-answers-row\\n      name=\\"budget\\"\\n      label=\\"Monthly budget\\"\\n      value=\\"$12,000.00\\"\\n      change-href=\\"#step-2\\"\\n    ></cf-check-your-answers-row>\\n  </cf-check-your-answers-section>\\n</cf-check-your-answers>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-multi-step-form"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ui=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>ea,default:()=>di}),di,G,K,q,ea;function ta(){return(ta=e((()=>{n(),di={render:r,id:`components-page-page-footer-block`,title:`Components/Page/Page footer block: cf-page-footer-block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},account:{control:`text`,name:`account`,description:`The account name. It feeds the standard site identifier.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},groups:{control:`object`,name:`groups`,description:`The columns of links, each with a heading.`,table:{category:`Settings`,type:{summary:`FooterGroup[]`,detail:`export interface FooterGroup {
  heading: string;
  links?: FooterGroupLink[];
}`},defaultValue:{summary:`[]`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},legal:{control:`text`,name:`legal`,description:`The legal line, as text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},metaLinks:{control:`object`,name:`metaLinks`,description:`The links of the site identifier, in place of the standard ones.`,table:{category:`Settings`,type:{summary:`FooterMetaLink[]`,detail:`export interface FooterMetaLink {
  label: string;
  href: string;
}`}}},"cf-page-footer-block slot identifier":{name:`identifier`,description:`An identifier that replaces the standard one.`,control:!1,table:{category:`Slots`}},"cf-page-footer-block slot legal":{name:`legal`,description:`The legal line as rich content, such as a copyright with a link.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A page footer block ends a read-only page: columns of links on a subtle surface, the site identifier, and a legal line. The columns are the `groups` property, an array of `{ heading, links: [{ label, href }] }`, and each group is a navigation named by its heading. The account name feeds the standard site identifier. A consumer that needs a different identifier puts one in the `identifier` slot. The legal line is the `legal` attribute, or rich content in the `legal` slot. It is not drawn when both are empty.\n\n`<cf-page-footer-block>`"},story:{inline:!1,height:`640px`}},confection:{title:`Page footer block`,guidance:`## When to use

- End a read-only web page, such as a policy page, a report, or an account guide.
- Give readers links to related pages, help, and contacts at the end of a page.

## When not to use

- The identification of the account alone, with no link columns: use [\`site-identifier\`](?path=/docs/components-navigation-site-identifier--docs).
- The footer row of a printed page: use [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs).
- Page-to-page navigation inside content, such as next and previous: use a pagination component.

## Content rules

1. A group has a heading of 1 to 3 words and 3 to 6 links.
2. A page has 1 to 4 groups. More than 4 groups need a sitemap page.
3. Link text is the page name with no verb.
4. The legal line states the copyright holder and year, such as "Copyright 2026 Example Company".

## Accessibility

- 1.3.1 Info and relationships: the block is a \`footer\` element. Each group is a heading followed by a list. The \`heading-level\` setting (1 to 6, default 2) gives the group headings the level that fits the page outline.
- 1.4.3 Contrast (minimum): [\`color.text.link\`](?path=/story/tokens-colors--all) and [\`color.text.secondary\`](?path=/story/tokens-colors--all) meet 4.5:1 on [\`color.background.surface-subtle\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 24 CSS pixels tall, and 44 at narrow.
- ARIA pattern: landmarks. The \`footer\` of the page is the \`contentinfo\` landmark.

## Related items

- [\`site-identifier\`](?path=/docs/components-navigation-site-identifier--docs): the identification inside this item.
- [\`container\`](?path=/docs/components-layout-primitives-container--docs): the page margins.
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs): the top of the page.`,components:{"cf-page-footer-block":{attributes:{account:`account`,headingLevel:`heading-level`,legal:`legal`},defaults:{account:``,groups:[],headingLevel:2,legal:``}}},events:[]}}},G={name:`Four link groups with a legal line`,args:{account:`Records Department`,groups:[{heading:`Team services`,links:[{label:`Request a project`,href:`#request-a-project`},{label:`Cloud billing`,href:`#cloud-billing`},{label:`Security reviews`,href:`#security-reviews`},{label:`Training`,href:`#training`}]},{heading:`Standards`,links:[{label:`Landing zone policy`,href:`#landing-zone-policy`},{label:`Accessibility standard`,href:`#accessibility-standard`},{label:`Naming conventions`,href:`#naming-conventions`}]},{heading:`Support`,links:[{label:`Service desk`,href:`#service-desk`},{label:`Report an incident`,href:`#report-an-incident`},{label:`Office hours`,href:`#office-hours`},{label:`Status page`,href:`#status-page`}]},{heading:`About`,links:[{label:`Leadership`,href:`#leadership`},{label:`Careers`,href:`#careers`},{label:`News`,href:`#news`}]}],headingLevel:2,legal:`Copyright 2026 Example Organization. Page last updated October 28, 2026.`,innerHTML:``},parameters:{confection:{tag:`cf-page-footer-block`}}},K={name:`Two link groups`,args:{account:`Platform team`,groups:[{heading:`Team services`,links:[{label:`Request a project`,href:`#request-a-project`},{label:`Cloud billing`,href:`#cloud-billing`},{label:`Security reviews`,href:`#security-reviews`},{label:`Training`,href:`#training`}]},{heading:`Standards`,links:[{label:`Landing zone policy`,href:`#landing-zone-policy`},{label:`Accessibility standard`,href:`#accessibility-standard`},{label:`Naming conventions`,href:`#naming-conventions`}]}],headingLevel:3,legal:``,innerHTML:``},parameters:{confection:{tag:`cf-page-footer-block`}}},q={name:`Content in the slots`,args:{account:``,groups:[{heading:`Support`,links:[{label:`Service desk`,href:`#service-desk`},{label:`Report an incident`,href:`#report-an-incident`},{label:`Office hours`,href:`#office-hours`},{label:`Status page`,href:`#status-page`}]}],headingLevel:2,legal:``,innerHTML:`<strong slot="identifier">Storefront
Operations</strong><span slot="legal">Copyright 2026 Example Organization. All
rights reserved.</span>`},parameters:{confection:{tag:`cf-page-footer-block`}}},ea=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Four link groups with a legal line",
  "args": {
    "account": "Records Department",
    "groups": [
      {
        "heading": "Team services",
        "links": [
          {
            "label": "Request a project",
            "href": "#request-a-project"
          },
          {
            "label": "Cloud billing",
            "href": "#cloud-billing"
          },
          {
            "label": "Security reviews",
            "href": "#security-reviews"
          },
          {
            "label": "Training",
            "href": "#training"
          }
        ]
      },
      {
        "heading": "Standards",
        "links": [
          {
            "label": "Landing zone policy",
            "href": "#landing-zone-policy"
          },
          {
            "label": "Accessibility standard",
            "href": "#accessibility-standard"
          },
          {
            "label": "Naming conventions",
            "href": "#naming-conventions"
          }
        ]
      },
      {
        "heading": "Support",
        "links": [
          {
            "label": "Service desk",
            "href": "#service-desk"
          },
          {
            "label": "Report an incident",
            "href": "#report-an-incident"
          },
          {
            "label": "Office hours",
            "href": "#office-hours"
          },
          {
            "label": "Status page",
            "href": "#status-page"
          }
        ]
      },
      {
        "heading": "About",
        "links": [
          {
            "label": "Leadership",
            "href": "#leadership"
          },
          {
            "label": "Careers",
            "href": "#careers"
          },
          {
            "label": "News",
            "href": "#news"
          }
        ]
      }
    ],
    "headingLevel": 2,
    "legal": "Copyright 2026 Example Organization. Page last updated October 28, 2026.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-footer-block"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Two link groups",
  "args": {
    "account": "Platform team",
    "groups": [
      {
        "heading": "Team services",
        "links": [
          {
            "label": "Request a project",
            "href": "#request-a-project"
          },
          {
            "label": "Cloud billing",
            "href": "#cloud-billing"
          },
          {
            "label": "Security reviews",
            "href": "#security-reviews"
          },
          {
            "label": "Training",
            "href": "#training"
          }
        ]
      },
      {
        "heading": "Standards",
        "links": [
          {
            "label": "Landing zone policy",
            "href": "#landing-zone-policy"
          },
          {
            "label": "Accessibility standard",
            "href": "#accessibility-standard"
          },
          {
            "label": "Naming conventions",
            "href": "#naming-conventions"
          }
        ]
      }
    ],
    "headingLevel": 3,
    "legal": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-footer-block"
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Content in the slots",
  "args": {
    "account": "",
    "groups": [
      {
        "heading": "Support",
        "links": [
          {
            "label": "Service desk",
            "href": "#service-desk"
          },
          {
            "label": "Report an incident",
            "href": "#report-an-incident"
          },
          {
            "label": "Office hours",
            "href": "#office-hours"
          },
          {
            "label": "Status page",
            "href": "#status-page"
          }
        ]
      }
    ],
    "headingLevel": 2,
    "legal": "",
    "innerHTML": "<strong slot=\\"identifier\\">Storefront\\nOperations</strong><span slot=\\"legal\\">Copyright 2026 Example Organization. All\\nrights reserved.</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-footer-block"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var na=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>ra}),ra,J,Y,X,ia;function aa(){return(aa=e((()=>{n(),ra={render:r,id:`components-page-page-header-block`,title:`Components/Page/Page header block: cf-page-header-block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},account:{control:`text`,name:`account`,description:`The account name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},current:{control:`text`,name:`current`,description:`The label of the link for the current page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},links:{control:`object`,name:`links`,description:`The links to show, as a list.`,table:{category:`Settings`,type:{summary:`HeaderLink[]`,detail:`export interface HeaderLink {
  label: string;
  href: string;
}`},defaultValue:{summary:`[]`}}},site:{control:`text`,name:`site`,description:`The site name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-page-header-block slot ":{name:`default`,description:"Navigation links, as `a` elements, for a consumer that does not set `links`.",control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A page header block starts a read-only page: the thin brand band, then a bar with the site name, the account name, and optional navigation links. The names are attributes. The links are the `links` property, an array of `{ label, href }`, or the `a` elements between the tags. The `current` attribute names the link for the current page. The navigation is not drawn when there are no links.\n\n`<cf-page-header-block>`"},story:{inline:!1,height:`640px`}},confection:{title:`Page header block`,guidance:`## When to use

- Start a read-only web page, such as a policy page, a report, or an account guide.
- Start the first page of an HTML report.

## When not to use

- An application header with menus, search, or account actions: use a navigation component.
- The title of the page content: use a heading in the page body.
- A header for a printed document: use [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).

## Content rules

1. The site name is the name of the site or service, in title case as its owner writes it, with no tagline.
2. The account name is the full legal name of the account that runs the site.
3. The links are 2 to 6 top-level pages. Link text is the page name, 1 to 3 words.
4. Exactly one link has \`aria-current="page"\` when the current page is in the list.

## Accessibility

- 1.4.1 Use of color: the current page is shown by bold text and a heavy underline bar, not by color alone.
- 1.4.3 Contrast (minimum): [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all) in both modes.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 44 CSS pixels tall.
- 1.1.1 Non-text content: the brand band is decoration and carries \`aria-hidden="true"\`.
- ARIA pattern: landmarks. The block is a \`header\` element and the links sit in a \`nav\` with \`aria-label\`.

## Related items

- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the band at the top edge.
- [\`container\`](?path=/docs/components-layout-primitives-container--docs): the page margins.
- [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs): the bottom of the page.
- [\`site-identifier\`](?path=/docs/components-navigation-site-identifier--docs): the identification at the foot of the page.`,components:{"cf-page-header-block":{attributes:{account:`account`,current:`current`,site:`site`},defaults:{account:``,current:``,links:[],site:``}}},events:[]}}},J={name:`Navigation with a current page`,args:{account:`Records Department`,current:`Guides`,links:[{label:`Guides`,href:`#guides`},{label:`Standards`,href:`#standards`},{label:`Services`,href:`#services`},{label:`Support`,href:`#support`}],site:`Hosting portal`,innerHTML:``},parameters:{confection:{tag:`cf-page-header-block`}}},Y={name:`Without navigation`,args:{account:``,current:``,links:[],site:`Storefront Operations`,innerHTML:``},parameters:{confection:{tag:`cf-page-header-block`}}},X={name:`Another current page`,args:{account:`Billing Department`,current:`Standards`,links:[{label:`Guides`,href:`#guides`},{label:`Standards`,href:`#standards`},{label:`Services`,href:`#services`},{label:`Support`,href:`#support`}],site:`Hosting portal`,innerHTML:``},parameters:{confection:{tag:`cf-page-header-block`}}},ia=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Navigation with a current page",
  "args": {
    "account": "Records Department",
    "current": "Guides",
    "links": [
      {
        "label": "Guides",
        "href": "#guides"
      },
      {
        "label": "Standards",
        "href": "#standards"
      },
      {
        "label": "Services",
        "href": "#services"
      },
      {
        "label": "Support",
        "href": "#support"
      }
    ],
    "site": "Hosting portal",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-header-block"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Without navigation",
  "args": {
    "account": "",
    "current": "",
    "links": [],
    "site": "Storefront Operations",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-header-block"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Another current page",
  "args": {
    "account": "Billing Department",
    "current": "Standards",
    "links": [
      {
        "label": "Guides",
        "href": "#guides"
      },
      {
        "label": "Standards",
        "href": "#standards"
      },
      {
        "label": "Services",
        "href": "#services"
      },
      {
        "label": "Support",
        "href": "#support"
      }
    ],
    "site": "Hosting portal",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-header-block"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=e((()=>{n(),sa={render:r,id:`components-page-search-results-page`,title:`Components/Page/Search results page: cf-search-results-page cf-search-result`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},countText:{control:`text`,name:`countText`,description:`The text that states how many results there are.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},filterLabel:{control:`text`,name:`filterLabel`,description:'The label of the filter. Without it, the text `filterByType` of the language of the page: "Filter by type" in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},noResultsHeading:{control:`text`,name:`noResultsHeading`,description:`The heading shown when nothing matches.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noResultsText:{control:`text`,name:`noResultsText`,description:`The text shown when a search finds nothing.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},query:{control:`text`,name:`query`,description:`The search, shown in the field and marked in the results.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},searchLabel:{control:`text`,name:`searchLabel`,description:'The label of the search field. Without it, the text `search` of the language of the page: "Search" in English.',table:{category:`Settings`,type:{summary:`string`}}},selectLabel:{control:`text`,name:`selectLabel`,description:'The label of the type field on a narrow page. Without it, the text `show` of the language of the page: "Show" in English.',table:{category:`Settings`,type:{summary:`string`}}},start:{control:`number`,name:`start`,description:`The number of the first result in the list.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},type:{control:`text`,name:`type`,description:`The chosen type filter. The default is all.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"all"`}}},types:{control:`object`,name:`types`,description:`The choices of the type filter, each with a value and a label. Include the option for all types.`,table:{category:`Settings`,type:{summary:`SearchType[]`,detail:`export interface SearchType {
  value: string;
  label: string;
}`},defaultValue:{summary:`[]`}}},"cf-search-results-page slot ":{name:`default`,description:"The results, as `cf-search-result` tags.",control:!1,table:{category:`Slots`}},"cf-search-results-page slot empty":{name:`empty`,description:`The guidance for a search that found nothing. When it has content, the page draws the empty state around it and does not draw the filter, the list, or the pagination.`,control:!1,table:{category:`Slots`}},"cf-search-results-page slot pagination":{name:`pagination`,description:`The pagination for the results. It is not drawn when the page has no results.`,control:!1,table:{category:`Slots`}},"cf-search-results-page event cf-filter":{name:`cf-filter`,description:"The reader chose a type. `detail.type` is its value.",control:!1,table:{category:`Events`,type:{summary:`{ type: string; }`}}},"cf-search-results-page event cf-search":{name:`cf-search`,description:"The reader submitted the search field, with the button or with Enter. `detail.query` is the text.",control:!1,table:{category:`Events`,type:{summary:`{ query: string; }`}}},"cf-search-result heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-search-result`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-search-result href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-search-result`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-search-result path":{control:!1,name:`path`,description:`The path of the result, shown under the title.`,table:{category:`Settings of cf-search-result`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-search-result snippet":{control:!1,name:`snippet`,description:`An excerpt of the result, with the words of the search marked.`,table:{category:`Settings of cf-search-result`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-search-result type":{control:!1,name:`type`,description:`The type of the result, shown before the title.`,table:{category:`Settings of cf-search-result`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"The search results page shows the content that matches a query as a list of titled links with snippets, and lets the reader narrow the list by type. The eyebrow, the title, the label of the search field, the count line, and the selected type are attributes. The results are `cf-search-result` tags between the tags. The page owns the text in the search field and the type filter, and tells the page that holds it what the reader did with events. It marks the words of `query` in each title and snippet. The `types` property lists the filter options: \\[{ value, label }]. The filter is a select below the wide range and a radio group from it. The count is a polite status region. The title is the `h1` of the page unless `heading-level` says otherwise, and each result title is one level below it.\n\n`<cf-search-results-page>` `<cf-search-result>`"},story:{inline:!1,height:`640px`}},confection:{title:`Search results page`,guidance:'## When to use\n\n- Text search across the guides, services, standards, forms, and news of a service.\n- A result set of 0 to several hundred items of mixed types, ranked by relevance.\n- The page that opens when the reader submits the search field of the app header.\n\n## When not to use\n\n- A list of records that the reader manages, with sortable columns: use [`list-page`](?path=/docs/components-page-list-page--docs).\n- Search inside 1 table: use the filters of that table.\n- A short set of known links: use [`section-landing-page`](?path=/docs/components-page-section-landing-page--docs).\n\n## Content rules\n\n1. The `h1` is "Search results". The count line carries the query: `9 results for "firewall"`. Use "1 result" for 1.\n2. A result title is the title of the page, with the same words as the page `h1`.\n3. The path uses the names of the parent pages, separated by " / ".\n4. A snippet is 1 or 2 sentences taken from the page, around the first match. It is at most 200 characters.\n5. Type names are singular on the tag ("Guide") and plural in the filter ("Guides").\n6. The no-results guidance has these steps, in this order: check the spelling, use fewer or different words, search for the name of a service. It ends with a link to browse all guides and a link to ask the Example Company support team.\n7. The no-results text does not blame the reader and does not use "Oops" or an exclamation mark.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the search form is a `search` landmark. The results are an ordered list. Each result title is an `h2`.\n- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline, and each result title is one level below it.\n- 3.3.2 Labels or instructions: the search field has a visible label above it.\n- 1.4.1 Use of color: a match has bold text and a background. A type has a text tag.\n- 4.1.3 Status messages: the count uses `role="status"`, so the new count is announced after a search or a filter.\n- 2.4.4 Link purpose: a result link names the page it opens.\n- 1.4.10 Reflow: 1 column at 320 CSS pixels.\n- 2.5.8 Target size: controls are at least 44 px on narrow and default screens.\n- ARIA pattern: None.\n\n## Related items\n\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame. Its header holds the search field that opens this page.\n- [`text-input`](?path=/docs/components-inputs-text-input--docs), [`button`](?path=/docs/components-actions-button--docs), [`radio-group`](?path=/docs/components-inputs-radio-group--docs), [`select`](?path=/docs/components-inputs-select--docs), [`tag`](?path=/docs/components-status-tag--docs), [`pagination`](?path=/docs/components-navigation-pagination--docs), [`empty-state`](?path=/docs/components-feedback-empty-state--docs): the parts.\n- [`list-page`](?path=/docs/components-page-list-page--docs): for records that the reader manages.\n- [`home-page`](?path=/docs/components-page-home-page--docs), [`section-landing-page`](?path=/docs/components-page-section-landing-page--docs): where people browse instead of search.',components:{"cf-search-results-page":{attributes:{countText:`count-text`,eyebrow:`eyebrow`,filterLabel:`filter-label`,heading:`heading`,headingLevel:`heading-level`,noResultsHeading:`no-results-heading`,noResultsText:`no-results-text`,query:`query`,searchLabel:`search-label`,selectLabel:`select-label`,start:`start`,type:`type`},defaults:{countText:``,eyebrow:``,heading:``,headingLevel:1,noResultsHeading:``,noResultsText:``,query:``,start:1,type:`all`,types:[]}},"cf-search-result":{attributes:{heading:`heading`,href:`href`,path:`path`,snippet:`snippet`,type:`type`},defaults:{heading:``,href:``,path:``,snippet:``,type:``}}},events:[`cf-filter`,`cf-search`]}}},Z={name:`Results with a type filter and pages`,args:{countText:`12 results for "firewall"`,eyebrow:`Cloud platform`,heading:`Search results`,headingLevel:1,noResultsHeading:``,noResultsText:``,query:`firewall`,start:1,type:`all`,types:[{value:`all`,label:`All types (12)`},{value:`Guide`,label:`Guides (5)`},{value:`Standard`,label:`Standards (4)`},{value:`News`,label:`News (3)`}],searchLabel:`Search guides, services, and news`,innerHTML:`<cf-search-result
  type="Standard"
  heading="Firewall rule standard"
  href="#firewall-rule-standard"
  path="Guides / Security / Network"
  snippet="Every firewall rule has a named owner, a ticket number, and a review date."
></cf-search-result>
<cf-search-result
  type="Guide"
  heading="Request a firewall rule change"
  href="#request-a-firewall-rule-change"
  path="Guides / Network / Requests"
  snippet="Submit a request with the source, the destination, the port, and the reason."
></cf-search-result>
<cf-search-result
  type="Guide"
  heading="Troubleshoot a blocked connection"
  href="#troubleshoot-a-blocked-connection"
  path="Guides / Network / Troubleshooting"
  snippet="Use the connectivity test to find the firewall rule that blocks a connection."
></cf-search-result>
<cf-search-result
  type="Standard"
  heading="Network baseline"
  href="#network-baseline"
  path="Guides / Security / Baseline"
  snippet="The baseline requires private addresses and logging of every allowed connection."
></cf-search-result>
<cf-search-result
  type="News"
  heading="Default firewall logging turns on for all projects"
  href="#default-firewall-logging-turns-on-for-all-projects"
  path="News / October 7, 2026"
  snippet="The platform logs every allowed connection. Logs are kept for 400 days."
></cf-search-result>
<cf-pagination
  slot="pagination"
  label="Search results pages"
  noun="results"
  page="1"
  total-items="12"
  page-size="5"
></cf-pagination>`},parameters:{confection:{tag:`cf-search-results-page`}}},Q={name:`Filtered to guides`,args:{countText:`2 results for "firewall" in Guides`,eyebrow:``,heading:`Search results`,headingLevel:1,noResultsHeading:``,noResultsText:``,query:`firewall`,start:1,type:`Guide`,types:[{value:`all`,label:`All types (12)`},{value:`Guide`,label:`Guides (5)`},{value:`Standard`,label:`Standards (4)`},{value:`News`,label:`News (3)`}],selectLabel:`Show type`,filterLabel:`Filter results by type`,innerHTML:`<cf-search-result
  type="Guide"
  heading="Request a firewall rule change"
  href="#request-a-firewall-rule-change"
  path="Guides / Network / Requests"
  snippet="Submit a request with the source, the destination, the port, and the reason."
></cf-search-result>
<cf-search-result
  type="Guide"
  heading="Troubleshoot a blocked connection"
  href="#troubleshoot-a-blocked-connection"
  path="Guides / Network / Troubleshooting"
  snippet="Use the connectivity test to find the firewall rule that blocks a connection."
></cf-search-result>`},parameters:{confection:{tag:`cf-search-results-page`}}},$={name:`No results`,args:{countText:`No results for "payroll"`,eyebrow:``,heading:`Search results`,headingLevel:2,noResultsHeading:`We found nothing for "payroll"`,noResultsText:`Try these steps:`,query:`payroll`,start:1,type:`all`,types:[],innerHTML:`<cf-unordered-list slot="empty">
  <li>Check the spelling of each word.</li>
  <li>Use fewer words, or a different word with the same meaning.</li>
</cf-unordered-list>
<p slot="empty">You can also <a href="#guides">browse all guides</a>.</p>`},parameters:{confection:{tag:`cf-search-results-page`}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Results with a type filter and pages",
  "args": {
    "countText": "12 results for \\"firewall\\"",
    "eyebrow": "Cloud platform",
    "heading": "Search results",
    "headingLevel": 1,
    "noResultsHeading": "",
    "noResultsText": "",
    "query": "firewall",
    "start": 1,
    "type": "all",
    "types": [
      {
        "value": "all",
        "label": "All types (12)"
      },
      {
        "value": "Guide",
        "label": "Guides (5)"
      },
      {
        "value": "Standard",
        "label": "Standards (4)"
      },
      {
        "value": "News",
        "label": "News (3)"
      }
    ],
    "searchLabel": "Search guides, services, and news",
    "innerHTML": "<cf-search-result\\n  type=\\"Standard\\"\\n  heading=\\"Firewall rule standard\\"\\n  href=\\"#firewall-rule-standard\\"\\n  path=\\"Guides / Security / Network\\"\\n  snippet=\\"Every firewall rule has a named owner, a ticket number, and a review date.\\"\\n></cf-search-result>\\n<cf-search-result\\n  type=\\"Guide\\"\\n  heading=\\"Request a firewall rule change\\"\\n  href=\\"#request-a-firewall-rule-change\\"\\n  path=\\"Guides / Network / Requests\\"\\n  snippet=\\"Submit a request with the source, the destination, the port, and the reason.\\"\\n></cf-search-result>\\n<cf-search-result\\n  type=\\"Guide\\"\\n  heading=\\"Troubleshoot a blocked connection\\"\\n  href=\\"#troubleshoot-a-blocked-connection\\"\\n  path=\\"Guides / Network / Troubleshooting\\"\\n  snippet=\\"Use the connectivity test to find the firewall rule that blocks a connection.\\"\\n></cf-search-result>\\n<cf-search-result\\n  type=\\"Standard\\"\\n  heading=\\"Network baseline\\"\\n  href=\\"#network-baseline\\"\\n  path=\\"Guides / Security / Baseline\\"\\n  snippet=\\"The baseline requires private addresses and logging of every allowed connection.\\"\\n></cf-search-result>\\n<cf-search-result\\n  type=\\"News\\"\\n  heading=\\"Default firewall logging turns on for all projects\\"\\n  href=\\"#default-firewall-logging-turns-on-for-all-projects\\"\\n  path=\\"News / October 7, 2026\\"\\n  snippet=\\"The platform logs every allowed connection. Logs are kept for 400 days.\\"\\n></cf-search-result>\\n<cf-pagination\\n  slot=\\"pagination\\"\\n  label=\\"Search results pages\\"\\n  noun=\\"results\\"\\n  page=\\"1\\"\\n  total-items=\\"12\\"\\n  page-size=\\"5\\"\\n></cf-pagination>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-search-results-page"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Filtered to guides",
  "args": {
    "countText": "2 results for \\"firewall\\" in Guides",
    "eyebrow": "",
    "heading": "Search results",
    "headingLevel": 1,
    "noResultsHeading": "",
    "noResultsText": "",
    "query": "firewall",
    "start": 1,
    "type": "Guide",
    "types": [
      {
        "value": "all",
        "label": "All types (12)"
      },
      {
        "value": "Guide",
        "label": "Guides (5)"
      },
      {
        "value": "Standard",
        "label": "Standards (4)"
      },
      {
        "value": "News",
        "label": "News (3)"
      }
    ],
    "selectLabel": "Show type",
    "filterLabel": "Filter results by type",
    "innerHTML": "<cf-search-result\\n  type=\\"Guide\\"\\n  heading=\\"Request a firewall rule change\\"\\n  href=\\"#request-a-firewall-rule-change\\"\\n  path=\\"Guides / Network / Requests\\"\\n  snippet=\\"Submit a request with the source, the destination, the port, and the reason.\\"\\n></cf-search-result>\\n<cf-search-result\\n  type=\\"Guide\\"\\n  heading=\\"Troubleshoot a blocked connection\\"\\n  href=\\"#troubleshoot-a-blocked-connection\\"\\n  path=\\"Guides / Network / Troubleshooting\\"\\n  snippet=\\"Use the connectivity test to find the firewall rule that blocks a connection.\\"\\n></cf-search-result>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-search-results-page"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "No results",
  "args": {
    "countText": "No results for \\"payroll\\"",
    "eyebrow": "",
    "heading": "Search results",
    "headingLevel": 2,
    "noResultsHeading": "We found nothing for \\"payroll\\"",
    "noResultsText": "Try these steps:",
    "query": "payroll",
    "start": 1,
    "type": "all",
    "types": [],
    "innerHTML": "<cf-unordered-list slot=\\"empty\\">\\n  <li>Check the spelling of each word.</li>\\n  <li>Use fewer words, or a different word with the same meaning.</li>\\n</cf-unordered-list>\\n<p slot=\\"empty\\">You can also <a href=\\"#guides\\">browse all guides</a>.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-search-results-page"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var ua=t({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=e((()=>{n(),da={render:r,id:`components-page-section-landing-page`,title:`Components/Page/Section landing page: cf-section-landing-page cf-section-landing-card cf-section-landing-group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cards:{control:`object`,name:`cards`,description:`The cards to show, as a list.`,table:{category:`Settings`,type:{summary:`LandingCard[]`,detail:`export interface LandingCard {
  heading: string;
  href: string;
  meta: string;
  description: string;
}`},defaultValue:{summary:`[]`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},groups:{control:`object`,name:`groups`,description:`The sets of cards, each with a heading and its cards.`,table:{category:`Settings`,type:{summary:`LandingGroup[]`,detail:`export interface LandingGroup {
  heading: string;
  cards: LandingCard[];
}`},defaultValue:{summary:`[]`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},label:{control:`text`,name:`label`,description:'The accessible name of the list of cards. Without it, the text `pagesInSection` of the language of the page: "Pages in this section" in English.',table:{category:`Settings`,type:{summary:`string`}}},lead:{control:`text`,name:`lead`,description:`The opening sentence under the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-section-landing-page slot ":{name:`default`,description:"The cards, as `cf-section-landing-card` tags, or the groups, as `cf-section-landing-group` tags. The page draws them.",control:!1,table:{category:`Slots`}},"cf-section-landing-page slot breadcrumb":{name:`breadcrumb`,description:"The path to this page, a [`cf-breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs).",control:!1,table:{category:`Slots`}},"cf-section-landing-page slot footer":{name:`footer`,description:"One sentence that points to help or to a parent section. Put it in a `span`.",control:!1,table:{category:`Slots`}},"cf-section-landing-card description":{control:!1,name:`description`,description:`One sentence about the linked page.`,table:{category:`Settings of cf-section-landing-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-section-landing-card heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-section-landing-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-section-landing-card href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-section-landing-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-section-landing-card meta":{control:!1,name:`meta`,description:`A line at the end of the card, such as the number of pages inside.`,table:{category:`Settings of cf-section-landing-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-section-landing-group heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-section-landing-group`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-section-landing-group slot ":{name:`default`,description:"The cards, as `cf-section-landing-card` tags. The page draws them.",control:!1,table:{category:`Slots of cf-section-landing-group`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A section landing page introduces one section of a service and links to each of its pages from a grid of cards. The eyebrow, the section name, and the intro are attributes. The pages are `cf-section-landing-card` tags between the tags. For a section of 7 to 12 pages, put the cards inside `cf-section-landing-group` tags, one for each set. The cards and the groups can also be set with the `cards` property, `[{ heading, href, meta, description }]`, or the `groups` property, `[{ heading, cards }]`. The breadcrumb and the closing sentence are named slots. The `label` names the list of cards of a flat page for assistive technology. A region with no content is not drawn. The section name is the `h1` of the page, counted from `heading-level`. A group heading is the next level. A card title is the level after the group heading in a grouped page, and the next level after the page heading in a flat page.\n\n`<cf-section-landing-page>` `<cf-section-landing-card>` `<cf-section-landing-group>`"},story:{inline:!1,height:`640px`}},confection:{title:`Section landing page`,guidance:`## When to use

- The top page of a section of a service, such as "Security and compliance" inside the guides.
- A section with 3 to 12 child pages that people reach from this page.
- A page that people reach from the header navigation or from a breadcrumb.

## When not to use

- The front page of a whole service: use [\`home-page\`](?path=/docs/components-page-home-page--docs).
- A section with 1 or 2 child pages: link to them from the parent page.
- A long list that people search or filter: use [\`list-page\`](?path=/docs/components-page-list-page--docs).
- A page with live figures for signed-in users: use [\`dashboard\`](?path=/docs/components-screen-dashboard--docs).

## Content rules

1. The \`h1\` is the name of the section as it appears in the navigation: "Security and compliance".
2. The intro says what the section covers and who it is for, in plain language.
3. A card title is the name of the child page, with the same words as the page \`h1\`.
4. A card sentence says what the reader gets from the page, in 1 sentence with a figure when there is one.
5. The page count is a digit and the word "pages": "8 pages". A card with 1 page says "1 page".
6. The footer sentence names a next step with a literal link: "Read the landing zone guide".

## Accessibility

- 2.4.8 Location: the breadcrumb shows where the page is, and the current page has \`aria-current="page"\`.
- 1.3.1 Info and relationships: the heading order is \`h1\`, \`h2\` for groups, and \`h3\` for cards, with no level skipped.
- 1.3.1 Info and relationships: the level of the page heading is \`heading-level\` (1 to 6, default 1). A group heading is the next level, and a card title is the level after it in a grouped page, or the next level after the page heading in a flat page.
- 2.4.4 Link purpose: the card title names the page that the link opens.
- 2.4.7 Focus visible: the focus ring surrounds the whole card, which is the link target.
- 1.4.10 Reflow: 1 column at 320 CSS pixels.
- 2.5.8 Target size: the whole card is the target.
- ARIA pattern: None.

## Related items

- [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the frame.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`card\`](?path=/docs/components-cards-card--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): the parts.
- [\`home-page\`](?path=/docs/components-page-home-page--docs): the front page of the service.
- [\`list-page\`](?path=/docs/components-page-list-page--docs): for a long list of child pages.`,components:{"cf-section-landing-page":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,label:`label`,lead:`lead`},defaults:{cards:[],eyebrow:``,groups:[],heading:``,headingLevel:1,lead:``}},"cf-section-landing-card":{attributes:{description:`description`,heading:`heading`,href:`href`,meta:`meta`},defaults:{description:``,heading:``,href:``,meta:``}},"cf-section-landing-group":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[]}}},eo={name:`Cards as a setting, with breadcrumb`,args:{cards:[{heading:`Security findings`,href:`#security-findings`,meta:`5 pages`,description:`See open findings, how severity is rated, and who owns each fix.`},{heading:`Logging and monitoring`,href:`#logging-and-monitoring`,meta:`4 pages`,description:`See what is logged, where logs go, and how long they are kept.`},{heading:`Compliance reporting`,href:`#compliance-reporting`,meta:`3 pages`,description:`Find the monthly compliance reports.`},{heading:`Landing zone baseline`,href:`#landing-zone-baseline`,meta:`8 pages`,description:`Read the 24 controls every project must meet.`}],eyebrow:`Guides`,groups:[],heading:`Security and compliance`,headingLevel:1,lead:`Every project follows the same security rules. These pages explain the rules and what to do when a check fails.`,innerHTML:`<cf-breadcrumb slot="breadcrumb">
  <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
  <cf-breadcrumb-item href="#guides">Guides</cf-breadcrumb-item>
  <cf-breadcrumb-item>Security and compliance</cf-breadcrumb-item>
</cf-breadcrumb>
<span slot="footer">
  Not sure where to start? Read the <a href="#guide">landing zone guide</a>.
</span>`},parameters:{confection:{tag:`cf-section-landing-page`}}},to={name:`Cards in groups`,args:{cards:[],eyebrow:`Guides`,groups:[],heading:`Operate and build`,headingLevel:1,lead:`Pick a group to see its pages.`,label:`Pages in this guide`,innerHTML:`<cf-section-landing-group heading="Operate">
  <cf-section-landing-card
    heading="Security findings"
    href="#security-findings"
    meta="5 pages"
    description="See open findings and who owns each fix."
  ></cf-section-landing-card>
  <cf-section-landing-card
    heading="Logging and monitoring"
    href="#logging-and-monitoring"
    meta="4 pages"
    description="See what is logged and how long logs are kept."
  ></cf-section-landing-card>
</cf-section-landing-group>
<cf-section-landing-group heading="Build">
  <cf-section-landing-card
    heading="Access and identity"
    href="#access-and-identity"
    meta="6 pages"
    description="Learn how groups, roles, and service accounts work."
  ></cf-section-landing-card>
  <cf-section-landing-card
    heading="Data protection"
    href="#data-protection"
    meta="7 pages"
    description="Read the rules for encryption and backups."
  ></cf-section-landing-card>
</cf-section-landing-group>`},parameters:{confection:{tag:`cf-section-landing-page`}}},no={name:`Three cards as content, level 2`,args:{cards:[],eyebrow:``,groups:[],heading:`Services`,headingLevel:2,lead:``,innerHTML:`<cf-section-landing-card
  heading="Project requests"
  href="#project-requests"
  meta="1 page"
  description="Ask for a new project."
></cf-section-landing-card>
<cf-section-landing-card
  heading="Budgets"
  href="#budgets"
  meta="3 pages"
  description="Set budgets and alerts."
></cf-section-landing-card>
<cf-section-landing-card
  heading="Support"
  href="#support"
  meta="2 pages"
  description="Ask a question or report a problem."
></cf-section-landing-card>`},parameters:{confection:{tag:`cf-section-landing-page`}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "Cards as a setting, with breadcrumb",
  "args": {
    "cards": [
      {
        "heading": "Security findings",
        "href": "#security-findings",
        "meta": "5 pages",
        "description": "See open findings, how severity is rated, and who owns each fix."
      },
      {
        "heading": "Logging and monitoring",
        "href": "#logging-and-monitoring",
        "meta": "4 pages",
        "description": "See what is logged, where logs go, and how long they are kept."
      },
      {
        "heading": "Compliance reporting",
        "href": "#compliance-reporting",
        "meta": "3 pages",
        "description": "Find the monthly compliance reports."
      },
      {
        "heading": "Landing zone baseline",
        "href": "#landing-zone-baseline",
        "meta": "8 pages",
        "description": "Read the 24 controls every project must meet."
      }
    ],
    "eyebrow": "Guides",
    "groups": [],
    "heading": "Security and compliance",
    "headingLevel": 1,
    "lead": "Every project follows the same security rules. These pages explain the rules and what to do when a check fails.",
    "innerHTML": "<cf-breadcrumb slot=\\"breadcrumb\\">\\n  <cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n  <cf-breadcrumb-item href=\\"#guides\\">Guides</cf-breadcrumb-item>\\n  <cf-breadcrumb-item>Security and compliance</cf-breadcrumb-item>\\n</cf-breadcrumb>\\n<span slot=\\"footer\\">\\n  Not sure where to start? Read the <a href=\\"#guide\\">landing zone guide</a>.\\n</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-section-landing-page"
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "Cards in groups",
  "args": {
    "cards": [],
    "eyebrow": "Guides",
    "groups": [],
    "heading": "Operate and build",
    "headingLevel": 1,
    "lead": "Pick a group to see its pages.",
    "label": "Pages in this guide",
    "innerHTML": "<cf-section-landing-group heading=\\"Operate\\">\\n  <cf-section-landing-card\\n    heading=\\"Security findings\\"\\n    href=\\"#security-findings\\"\\n    meta=\\"5 pages\\"\\n    description=\\"See open findings and who owns each fix.\\"\\n  ></cf-section-landing-card>\\n  <cf-section-landing-card\\n    heading=\\"Logging and monitoring\\"\\n    href=\\"#logging-and-monitoring\\"\\n    meta=\\"4 pages\\"\\n    description=\\"See what is logged and how long logs are kept.\\"\\n  ></cf-section-landing-card>\\n</cf-section-landing-group>\\n<cf-section-landing-group heading=\\"Build\\">\\n  <cf-section-landing-card\\n    heading=\\"Access and identity\\"\\n    href=\\"#access-and-identity\\"\\n    meta=\\"6 pages\\"\\n    description=\\"Learn how groups, roles, and service accounts work.\\"\\n  ></cf-section-landing-card>\\n  <cf-section-landing-card\\n    heading=\\"Data protection\\"\\n    href=\\"#data-protection\\"\\n    meta=\\"7 pages\\"\\n    description=\\"Read the rules for encryption and backups.\\"\\n  ></cf-section-landing-card>\\n</cf-section-landing-group>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-section-landing-page"
    }
  }
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
  "name": "Three cards as content, level 2",
  "args": {
    "cards": [],
    "eyebrow": "",
    "groups": [],
    "heading": "Services",
    "headingLevel": 2,
    "lead": "",
    "innerHTML": "<cf-section-landing-card\\n  heading=\\"Project requests\\"\\n  href=\\"#project-requests\\"\\n  meta=\\"1 page\\"\\n  description=\\"Ask for a new project.\\"\\n></cf-section-landing-card>\\n<cf-section-landing-card\\n  heading=\\"Budgets\\"\\n  href=\\"#budgets\\"\\n  meta=\\"3 pages\\"\\n  description=\\"Set budgets and alerts.\\"\\n></cf-section-landing-card>\\n<cf-section-landing-card\\n  heading=\\"Support\\"\\n  href=\\"#support\\"\\n  meta=\\"2 pages\\"\\n  description=\\"Ask a question or report a problem.\\"\\n></cf-section-landing-card>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-section-landing-page"
    }
  }
}`,...no.parameters?.docs?.source}}}})))()}var ao=t({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=e((()=>{n(),oo={render:r,id:`components-page-sign-in-page`,title:`Components/Page/Sign-in page: cf-sign-in-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},buttonLabel:{control:`text`,name:`buttonLabel`,description:'The text of the button that signs in. Without it, the text `signIn` of the language of the page: "Sign in" in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},help:{control:`object`,name:`help`,description:`The help links under the button, each with a label and an address.`,table:{category:`Settings`,type:{summary:`SignInHelpLink[]`,detail:`export interface SignInHelpLink {
  label: string;
  href: string;
}`},defaultValue:{summary:`[]`}}},redirecting:{control:`boolean`,name:`redirecting`,description:`Shows that the reader is being sent to the sign-in service.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},redirectingText:{control:`text`,name:`redirectingText`,description:'The message for screen readers while the reader is being sent on. Without it, the text `goingToSignIn` of the language of the page: "Taking you to the sign-in service" in English.',table:{category:`Settings`,type:{summary:`string`}}},skipLabel:{control:`text`,name:`skipLabel`,description:'The text of the link that skips to the main content. Without it, the text `skipToContent` of the language of the page: "Skip to main content" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-sign-in-page slot ":{name:`default`,description:`The intro: who can sign in and why.`,control:!1,table:{category:`Slots`}},"cf-sign-in-page slot banner":{name:`banner`,description:`A banner along the top edge.`,control:!1,table:{category:`Slots`}},"cf-sign-in-page slot footer":{name:`footer`,description:"The app footer, a [`cf-app-footer`](?path=/docs/components-navigation-app-footer--docs).",control:!1,table:{category:`Slots`}},"cf-sign-in-page slot header":{name:`header`,description:"The app header, a [`cf-app-header`](?path=/docs/components-navigation-app-header--docs) with no navigation, search, or actions. The skip link is drawn when it has content.",control:!1,table:{category:`Slots`}},"cf-sign-in-page slot note":{name:`note`,description:`A short note under the intro, such as the advice for a shared computer.`,control:!1,table:{category:`Slots`}},"cf-sign-in-page slot notice":{name:`notice`,description:"A callout above the title: [`cf-callout`](?path=/docs/components-callouts-callout--docs), of the type `info` for a session that ended and `error` for an error.",control:!1,table:{category:`Slots`}},"cf-sign-in-page event cf-sign-in":{name:`cf-sign-in`,description:"The user selected the sign-in button. The page that holds this tag sets `redirecting` while the browser goes to the identity provider.",control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"The sign-in page sends the user to the identity provider. It is a whole page: the card with the sign-in button sits in the center of the brand canvas. The title, the label of the button, and the state of the button are attributes. The intro is the content between the tags. A note about shared computers goes in the `note` slot, and a callout that gives the reason the user is here (a session that ended, a failed sign-in) goes in the `notice` slot. The links below the button are the `help` property: \\[{ label, href }]. The page does not draw the frame itself. Put a banner, the app header, and the app footer in the `banner`, `header`, and `footer` slots. The title is the `h1` of the page unless `heading-level` says otherwise.\n\n`<cf-sign-in-page>`"},story:{inline:!1,height:`640px`}},confection:{title:`Sign-in page`,guidance:`## When to use

- The first page of a service that needs a signed-in user.
- The signed-out page that follows sign-out or the end of a session.
- The page a user sees after a request to a protected page.

## When not to use

- A page with a form that collects data after sign-in: use [\`form-page\`](?path=/docs/components-page-form-page--docs).
- A page that confirms a submission: use [\`confirmation-page\`](?path=/docs/components-page-confirmation-page--docs).
- A page for an error such as 403 or 404: use [\`error-page\`](?path=/docs/components-page-error-page--docs).
- A page with a username and password field: the company identity provider owns that page.

## Content rules

1. The heading is "Sign in to" followed by the service name.
2. The intro is 1 or 2 sentences that state who can sign in.
3. The help links are "Trouble signing in", "Contact the support team", and "Accessibility statement".
4. The signed-out heading is "You are signed out", and the page states what to do next.

## Accessibility

- 1.3.1 Info and relationships: the page has the banner, \`main\`, and \`contentinfo\` landmarks and 1 \`h1\`.
- 1.3.1 Info and relationships: the title is a real heading. The \`heading-level\` setting (1 to 6, default 1) gives it the level that fits the page outline.
- 2.4.1 Bypass blocks: the skip link is the first focusable element.
- 2.4.2 Page titled: the title names the page.
- 3.3.8 Accessible authentication (minimum): the page offers one sign-in button that goes to the identity provider. The user remembers or types nothing.
- 1.4.3 Contrast (minimum): the card text on the card surface meets 4.5:1 in both themes.
- ARIA pattern: None.

## Related items

- [\`app-header\`](?path=/docs/components-navigation-app-header--docs), [\`app-footer\`](?path=/docs/components-navigation-app-footer--docs), [\`card\`](?path=/docs/components-cards-card--docs), [\`button\`](?path=/docs/components-actions-button--docs): the parts.
- [\`form-page\`](?path=/docs/components-page-form-page--docs), [\`confirmation-page\`](?path=/docs/components-page-confirmation-page--docs): other pages of a service.
- [\`error-page\`](?path=/docs/components-page-error-page--docs): the page for a failure.`,components:{"cf-sign-in-page":{attributes:{buttonLabel:`button-label`,heading:`heading`,headingLevel:`heading-level`,redirecting:`redirecting`,redirectingText:`redirecting-text`,skipLabel:`skip-label`},defaults:{heading:``,headingLevel:1,help:[],redirecting:!1}}},events:[`cf-sign-in`]}}},so={name:`Sign in with help links`,args:{heading:`Sign in to the cloud platform`,headingLevel:1,help:[{label:`Trouble signing in`,href:`#help`},{label:`Contact the support team`,href:`#contact`},{label:`Accessibility statement`,href:`#accessibility`}],redirecting:!1,buttonLabel:`Sign in with your work account`,innerHTML:`Use your work email address to request and manage cloud projects for your team.`},parameters:{confection:{tag:`cf-sign-in-page`}}},co={name:`Session ended with a notice`,args:{heading:`You are signed out`,headingLevel:1,help:[{label:`Trouble signing in`,href:`#help`},{label:`Contact the support team`,href:`#contact`}],redirecting:!1,buttonLabel:`Sign in again`,innerHTML:`Sign in again to continue where you stopped.<span slot="note">If you are on a
shared computer, close the browser window to end your session.</span>
<cf-callout slot="notice" heading="Your session ended">
  <p>Your session ended because you were inactive for 20 minutes.</p>
</cf-callout>`},parameters:{confection:{tag:`cf-sign-in-page`}}},lo={name:`Redirecting after sign in`,args:{heading:`Sign in to the cloud platform`,headingLevel:2,help:[],redirecting:!0,redirectingText:`Taking you to the work sign-in service`,skipLabel:`Skip to the sign-in button`,innerHTML:`Use your work email address.`},parameters:{confection:{tag:`cf-sign-in-page`}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Sign in with help links",
  "args": {
    "heading": "Sign in to the cloud platform",
    "headingLevel": 1,
    "help": [
      {
        "label": "Trouble signing in",
        "href": "#help"
      },
      {
        "label": "Contact the support team",
        "href": "#contact"
      },
      {
        "label": "Accessibility statement",
        "href": "#accessibility"
      }
    ],
    "redirecting": false,
    "buttonLabel": "Sign in with your work account",
    "innerHTML": "Use your work email address to request and manage cloud projects for your team."
  },
  "parameters": {
    "confection": {
      "tag": "cf-sign-in-page"
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "Session ended with a notice",
  "args": {
    "heading": "You are signed out",
    "headingLevel": 1,
    "help": [
      {
        "label": "Trouble signing in",
        "href": "#help"
      },
      {
        "label": "Contact the support team",
        "href": "#contact"
      }
    ],
    "redirecting": false,
    "buttonLabel": "Sign in again",
    "innerHTML": "Sign in again to continue where you stopped.<span slot=\\"note\\">If you are on a\\nshared computer, close the browser window to end your session.</span>\\n<cf-callout slot=\\"notice\\" heading=\\"Your session ended\\">\\n  <p>Your session ended because you were inactive for 20 minutes.</p>\\n</cf-callout>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-sign-in-page"
    }
  }
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "Redirecting after sign in",
  "args": {
    "heading": "Sign in to the cloud platform",
    "headingLevel": 2,
    "help": [],
    "redirecting": true,
    "redirectingText": "Taking you to the work sign-in service",
    "skipLabel": "Skip to the sign-in button",
    "innerHTML": "Use your work email address."
  },
  "parameters": {
    "confection": {
      "tag": "cf-sign-in-page"
    }
  }
}`,...lo.parameters?.docs?.source}}}})))()}var ts=t({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=e((()=>{n(),ns={render:r,id:`components-page-status-page`,title:`Components/Page/Status page: cf-status-page cf-status-notice cf-status-service`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},summary:{control:`text`,name:`summary`,description:`A line under the overall status.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-page slot ":{name:`default`,description:"The services, as `cf-status-service` tags, and the notices, as `cf-status-notice` tags.",control:!1,table:{category:`Slots`}},"cf-status-page slot history":{name:`history`,description:"The table of the past 90 days, normally a [`cf-table`](?path=/docs/components-data-display-table--docs).",control:!1,table:{category:`Slots`}},"cf-status-page slot history-link":{name:`history-link`,description:`The link to the full history, below the table.`,control:!1,table:{category:`Slots`}},"cf-status-page slot lead":{name:`lead`,description:`The line under the title: when the status was checked, how often, and the link to subscribe.`,control:!1,table:{category:`Slots`}},"cf-status-notice datetime":{control:!1,name:`datetime`,description:`The date and time in a form a program can read.`,table:{category:`Settings of cf-status-notice`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-notice heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-status-notice`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-notice href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-status-notice`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-notice kind":{control:!1,options:[``,`incident`,`maintenance`],name:`kind`,description:`The kind of notice: incident or maintenance.`,table:{category:`Settings of cf-status-notice`,type:{summary:`'' | 'incident' | 'maintenance'`},defaultValue:{summary:`""`}}},"cf-status-notice stage":{control:!1,name:`stage`,description:`The word in the status of the notice, such as "Monitoring".`,table:{category:`Settings of cf-status-notice`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-notice when":{control:!1,name:`when`,description:`The start of an incident or the window of a maintenance, as the text to show.`,table:{category:`Settings of cf-status-notice`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-notice slot ":{name:`default`,description:`The text of the notice: what is affected and what to expect.`,control:!1,table:{category:`Slots of cf-status-notice`}},"cf-status-service description":{control:!1,name:`description`,description:`A short description of the service.`,table:{category:`Settings of cf-status-service`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-service name":{control:!1,name:`name`,description:`The name of the service.`,table:{category:`Settings of cf-status-service`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-service state":{control:!1,options:[``,`Operational`,`Degraded`,`Outage`,`Maintenance`],name:`state`,description:`The state of the service: Operational, Degraded, Outage, or Maintenance.`,table:{category:`Settings of cf-status-service`,type:{summary:`'' | 'Operational' | 'Degraded' | 'Outage' | 'Maintenance'`},defaultValue:{summary:`""`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A status page is a public page for a service. It shows the overall status, the active incidents, the planned maintenance, the status of each service, and a history of the past 90 days. The overall status is computed from the `cf-status-service` tags: the most severe state of any service wins. The services are `cf-status-service` tags between the tags, and the incidents and the maintenance are `cf-status-notice` tags. The page sorts the notices into the two sections. The title is the `h1` of the page unless `heading-level` says otherwise. The sections are one level below it, and the notices two levels below it. The page does not draw the frame of the portal. Put it in a [`cf-app-shell`](?path=/docs/components-screen-app-shell--docs).\n\n`<cf-status-page>` `<cf-status-notice>` `<cf-status-service>`"},story:{inline:!1,height:`640px`}},confection:{title:`Status page`,guidance:`## When to use

- A service has many users and parts, and users need 1 place to check whether it works.
- The service runs a status check on a schedule and publishes the result.
- Users need to find out about incidents and maintenance without signing in.

## When not to use

- A single notice about one incident: use [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs).
- A dashboard of figures for staff: use a dashboard layout.
- A message on one page: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. The overall statement is plain: "All systems are operational", "Some services are degraded", "Some services are down", "Planned maintenance is in progress".
2. Service names follow the names users know: "Project requests", "Cloud Run hosting", "Cloud VPN". Do not use internal names.
3. Each service has 1 sentence that says what it does for users: "Create and manage service projects."
4. The status words are Operational, Degraded, Outage, Maintenance.
5. Times use 24-hour time with the time zone: "14:30 UTC". The history uses ISO dates: "2026-10-29".
6. State the period of the history in the table caption: "Past 90 days, August 2, 2026 to October 30, 2026".
7. "No active incidents" and "No planned maintenance" state the fact in 1 sentence each.
8. Do not use marketing language such as "99.99% reliability promise". State the measured uptime.

## Accessibility

- 1.3.1 Info and relationships: the services are a list, the history is a table with a caption and header cells, and each section has a heading.
- 1.4.1 Use of color: each status has a word and a shape.
- 4.1.3 Status messages: updates while the page is open use the polite status region.
- 2.4.6 Headings and labels: the page has 1 \`h1\`, and each section an \`h2\`.
- 1.3.1 Info and relationships: the title is a real heading. The \`heading-level\` setting (1 to 6, default 1) gives it the level that fits the page outline. The overall statement and the sections are one level below it, and the notice titles are two levels below it.
- 1.4.10 Reflow: no horizontal scrolling at 320 CSS pixels. The table stacks on compact.
- 2.2.1 Timing adjustable: the automatic refresh does not move focus or interrupt reading.
- ARIA pattern: None.

## Related items

- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the entries that active incidents link to.
- [\`status\`](?path=/docs/components-status-status--docs), [\`table\`](?path=/docs/components-data-display-table--docs), [\`callout\`](?path=/docs/components-callouts-callout--docs): the elements.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs), [\`app-footer\`](?path=/docs/components-navigation-app-footer--docs): the portal frame.`,components:{"cf-status-page":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,summary:`summary`},defaults:{eyebrow:``,heading:``,headingLevel:1,summary:``}},"cf-status-notice":{attributes:{datetime:`datetime`,heading:`heading`,href:`href`,kind:`kind`,stage:`stage`,when:`when`},defaults:{datetime:``,heading:``,href:``,kind:``,stage:``,when:``}},"cf-status-service":{attributes:{description:`description`,name:`name`,state:`state`},defaults:{description:``,name:``,state:``}}},events:[]}}},rs={name:`All operational, maintenance planned`,args:{eyebrow:`Cloud platform`,heading:`Service status`,headingLevel:1,summary:`No incidents are open. Planned maintenance is listed below.`,innerHTML:`<span slot="lead">
  Checked at <time datetime="2026-10-30T14:30:00Z">14:30 UTC</time>. Checks run
  every 5 minutes.
</span>
<cf-status-notice
  kind="maintenance"
  heading="Portal database upgrade"
  stage="Scheduled"
  when="Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC"
  href="#notice"
>
  The portal and the request form are unavailable. Running workloads are not
  affected.
</cf-status-notice>
<cf-status-service
  name="Project requests"
  description="Create and manage projects."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Approvals"
  description="Review and approve requests."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Containers hosting"
  description="Run containers for applications."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Cloud VPN"
  description="Connect projects to on-premises networks."
  state="Operational"
></cf-status-service>
<cf-table
  slot="history"
  data-inner="history"
  stacked
  caption="Uptime and incidents by service, past 90 days"
  label="Past 90 days, scrollable"
></cf-table>
<a slot="history-link" href="#incident-history">
  View every incident from the past 90 days
</a>`,innerSettings:{history:{columns:[{label:`Service`},{label:`Uptime`,numeric:!0},{label:`Incidents`,numeric:!0}],rows:[[`Project requests`,`99.71%`,`3`],[`Approvals`,`99.93%`,`1`],[`Containers hosting`,`99.88%`,`2`],[`Cloud VPN`,`99.97%`,`1`]]}}},parameters:{confection:{tag:`cf-status-page`}}},is={name:`Outage with an incident`,args:{eyebrow:`Cloud platform`,heading:`Service status`,headingLevel:1,summary:`1 service is down and 1 service is degraded. Running workloads are not affected.`,innerHTML:`<cf-status-notice
  kind="incident"
  heading="Project requests are failing"
  stage="Identified"
  when="14:05 UTC"
  datetime="2026-10-30T14:05:00Z"
  href="#notice"
>
  You cannot create or change projects. Engineers are rolling back a database
  change. Next update by 15:15 UTC.
</cf-status-notice>
<cf-status-service
  name="Project requests"
  description="Create and manage projects."
  state="Outage"
></cf-status-service>
<cf-status-service
  name="Approvals"
  description="Review and approve requests."
  state="Degraded"
></cf-status-service>
<cf-status-service
  name="Containers hosting"
  description="Run containers for applications."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Cloud VPN"
  description="Connect projects to on-premises networks."
  state="Operational"
></cf-status-service>`},parameters:{confection:{tag:`cf-status-page`}}},as={name:`Maintenance in progress, level 2`,args:{eyebrow:``,heading:`Service status`,headingLevel:2,summary:`The work ends by 18:00 UTC. Services that are not listed as Maintenance work as usual.`,innerHTML:`<cf-status-notice
  kind="maintenance"
  heading="Cloud VPN gateway upgrade"
  stage="In progress"
  when="Today, 15:00 to 18:00 UTC"
  href="#notice"
>
  Connections to on-premises systems may drop once. They reconnect on their own.
</cf-status-notice>
<cf-status-service
  name="Project requests"
  description="Create and manage projects."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Approvals"
  description="Review and approve requests."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Containers hosting"
  description="Run containers for applications."
  state="Operational"
></cf-status-service>
<cf-status-service
  name="Cloud VPN"
  description="Connect projects to on-premises networks."
  state="Maintenance"
></cf-status-service>`},parameters:{confection:{tag:`cf-status-page`}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
  "name": "All operational, maintenance planned",
  "args": {
    "eyebrow": "Cloud platform",
    "heading": "Service status",
    "headingLevel": 1,
    "summary": "No incidents are open. Planned maintenance is listed below.",
    "innerHTML": "<span slot=\\"lead\\">\\n  Checked at <time datetime=\\"2026-10-30T14:30:00Z\\">14:30 UTC</time>. Checks run\\n  every 5 minutes.\\n</span>\\n<cf-status-notice\\n  kind=\\"maintenance\\"\\n  heading=\\"Portal database upgrade\\"\\n  stage=\\"Scheduled\\"\\n  when=\\"Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC\\"\\n  href=\\"#notice\\"\\n>\\n  The portal and the request form are unavailable. Running workloads are not\\n  affected.\\n</cf-status-notice>\\n<cf-status-service\\n  name=\\"Project requests\\"\\n  description=\\"Create and manage projects.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Approvals\\"\\n  description=\\"Review and approve requests.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Containers hosting\\"\\n  description=\\"Run containers for applications.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Cloud VPN\\"\\n  description=\\"Connect projects to on-premises networks.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-table\\n  slot=\\"history\\"\\n  data-inner=\\"history\\"\\n  stacked\\n  caption=\\"Uptime and incidents by service, past 90 days\\"\\n  label=\\"Past 90 days, scrollable\\"\\n></cf-table>\\n<a slot=\\"history-link\\" href=\\"#incident-history\\">\\n  View every incident from the past 90 days\\n</a>",
    "innerSettings": {
      "history": {
        "columns": [
          {
            "label": "Service"
          },
          {
            "label": "Uptime",
            "numeric": true
          },
          {
            "label": "Incidents",
            "numeric": true
          }
        ],
        "rows": [
          [
            "Project requests",
            "99.71%",
            "3"
          ],
          [
            "Approvals",
            "99.93%",
            "1"
          ],
          [
            "Containers hosting",
            "99.88%",
            "2"
          ],
          [
            "Cloud VPN",
            "99.97%",
            "1"
          ]
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-page"
    }
  }
}`,...rs.parameters?.docs?.source}}},is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
  "name": "Outage with an incident",
  "args": {
    "eyebrow": "Cloud platform",
    "heading": "Service status",
    "headingLevel": 1,
    "summary": "1 service is down and 1 service is degraded. Running workloads are not affected.",
    "innerHTML": "<cf-status-notice\\n  kind=\\"incident\\"\\n  heading=\\"Project requests are failing\\"\\n  stage=\\"Identified\\"\\n  when=\\"14:05 UTC\\"\\n  datetime=\\"2026-10-30T14:05:00Z\\"\\n  href=\\"#notice\\"\\n>\\n  You cannot create or change projects. Engineers are rolling back a database\\n  change. Next update by 15:15 UTC.\\n</cf-status-notice>\\n<cf-status-service\\n  name=\\"Project requests\\"\\n  description=\\"Create and manage projects.\\"\\n  state=\\"Outage\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Approvals\\"\\n  description=\\"Review and approve requests.\\"\\n  state=\\"Degraded\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Containers hosting\\"\\n  description=\\"Run containers for applications.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Cloud VPN\\"\\n  description=\\"Connect projects to on-premises networks.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-page"
    }
  }
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
  "name": "Maintenance in progress, level 2",
  "args": {
    "eyebrow": "",
    "heading": "Service status",
    "headingLevel": 2,
    "summary": "The work ends by 18:00 UTC. Services that are not listed as Maintenance work as usual.",
    "innerHTML": "<cf-status-notice\\n  kind=\\"maintenance\\"\\n  heading=\\"Cloud VPN gateway upgrade\\"\\n  stage=\\"In progress\\"\\n  when=\\"Today, 15:00 to 18:00 UTC\\"\\n  href=\\"#notice\\"\\n>\\n  Connections to on-premises systems may drop once. They reconnect on their own.\\n</cf-status-notice>\\n<cf-status-service\\n  name=\\"Project requests\\"\\n  description=\\"Create and manage projects.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Approvals\\"\\n  description=\\"Review and approve requests.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Containers hosting\\"\\n  description=\\"Run containers for applications.\\"\\n  state=\\"Operational\\"\\n></cf-status-service>\\n<cf-status-service\\n  name=\\"Cloud VPN\\"\\n  description=\\"Connect projects to on-premises networks.\\"\\n  state=\\"Maintenance\\"\\n></cf-status-service>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-page"
    }
  }
}`,...as.parameters?.docs?.source}}}})))()}export{ee as access_explainer_page_stories_exports,ie as activity_item_stories_exports,ce as approval_flow_stories_exports,et as chart_page_stories_exports,it as check_your_answers_stories_exports,ct as confirmation_page_stories_exports,en as create_resource_flow_stories_exports,an as detail_page_stories_exports,ln as detail_panel_stories_exports,tr as error_page_stories_exports,or as form_page_stories_exports,ur as home_page_stories_exports,re as init_access_explainer_page_stories,se as init_activity_item_stories,de as init_approval_flow_stories,rt as init_chart_page_stories,st as init_check_your_answers_stories,dt as init_confirmation_page_stories,rn as init_create_resource_flow_stories,cn as init_detail_page_stories,er as init_detail_panel_stories,ar as init_error_page_stories,lr as init_form_page_stories,ti as init_home_page_stories,ai as init_list_page_stories,li as init_multi_step_form_stories,ta as init_page_footer_block_stories,aa as init_page_header_block_stories,la as init_search_results_page_stories,io as init_section_landing_page_stories,es as init_sign_in_page_stories,ss as init_status_page_stories,ni as list_page_stories_exports,oi as multi_step_form_stories_exports,ui as page_footer_block_stories_exports,na as page_header_block_stories_exports,oa as search_results_page_stories_exports,ua as section_landing_page_stories_exports,ao as sign_in_page_stories_exports,ts as status_page_stories_exports};