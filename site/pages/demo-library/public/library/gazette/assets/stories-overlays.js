import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-overlays-confirmation-dialog`,title:`Components/Overlays/Confirmation dialog: cf-confirmation-dialog`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cancelLabel:{control:`text`,name:`cancelLabel`,description:'The text of the cancel button. Without it, the text `cancel` of the language of the page: "Cancel" in English.',table:{category:`Settings`,type:{summary:`string`}}},confirmLabel:{control:`text`,name:`confirmLabel`,description:'The text of the confirm button. Without it, the text `confirm` of the language of the page: "Confirm" in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The heading of the dialog.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},message:{control:`text`,name:`message`,description:`The question or the warning the user confirms.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the dialog is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},requireText:{control:`text`,name:`requireText`,description:`Text the user must type before the confirm button turns on. Empty for no typing.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`warning`,`destructive`],name:`variant`,description:`The look of the dialog: default, warning for an action with effects to think about, or destructive for one that deletes or removes. The last two add an icon and color the confirm button.`,table:{category:`Settings`,type:{summary:`ConfirmationVariant`,detail:`export type ConfirmationVariant = 'default' | 'warning' | 'destructive';`},defaultValue:{summary:`"default"`}}},"cf-confirmation-dialog event cf-cancel":{name:`cf-cancel`,description:`When the user cancels with the cancel button, Escape, the close button, or the backdrop.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-confirmation-dialog event cf-confirm":{name:`cf-confirm`,description:`When the user presses the confirm button.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-confirmation-dialog method close":{name:`close`,description:`Closes the dialog. It counts as a cancel.`,control:!1,table:{category:`Methods`,type:{summary:`close() => Promise<void>`}}},"cf-confirmation-dialog method show":{name:`show`,description:`Opens the dialog.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A dialog that asks the user to confirm an action. `confirmDialog(options)` opens one and returns a Promise of true or false.\n\n`<cf-confirmation-dialog>`"},story:{inline:!1,height:`480px`}},confection:{title:`Confirmation dialog`,guidance:`## When to use

- Confirm an action that deletes data or cannot be undone, such as "Delete project storefront-prod".
- Confirm an action that affects other people, such as removing a person's access.
- Confirm an action that costs money, such as turning on a paid service.
- Require typed confirmation for an action that destroys a large amount of work.

## When not to use

- The user can undo the action: do the action and show a [\`toast\`](?path=/docs/components-feedback-toast--docs) with an Undo action, for at least 10 seconds.
- The dialog needs fields other than a confirmation text: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs).
- The action is routine and low risk, such as saving: do the action with no confirmation.
- The message only informs the user: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) or [\`toast\`](?path=/docs/components-feedback-toast--docs).

## Content rules

1. Write the heading as a question that names the action and the object: "Delete project storefront-prod?".
2. State the consequence in the message, with real counts: what is deleted, who is affected, and whether it can be undone and for how long.
3. Name the confirm button after the action: "Delete project". Never use "OK", "Yes", or "Confirm". Use \`variant="destructive"\` for an action that deletes or removes, and \`variant="warning"\` for one with other effects to think about, such as a charge or an email to many people.
4. Use "Cancel" for the cancel button.
5. Use \`require-text\` for the most severe actions, such as deleting a production project. Ask for a value that the user can read on the page, such as the project ID.
6. After the action, move the focus to the next item of the list, so it is not lost.
7. Use sentence case, plain language, and no exclamation marks.

## Accessibility

- 2.1.2 No keyboard trap: Escape and the cancel button leave the dialog.
- 2.4.3 Focus order: focus starts on the least harmful control and returns to the opener on close.
- 1.4.1 Use of color: the warning and the destructive variant use an icon and a button label that names the action, in addition to the color.
- 3.3.4 Error prevention (legal, financial, data): the dialog gives the user a chance to review and reverse a deletion.
- 3.3.2 Labels or instructions: the text field has a label and a hint that state what to type and when the button turns on.
- 4.1.2 Name, role, value: role \`alertdialog\`, named by the heading and described by the body.
- 2.5.8 Target size (minimum): buttons are 40 px tall.
- ARIA pattern: Alert and Message Dialog (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-confirmation-dialog>\` itself:

\`\`\`js
document.querySelector('cf-confirmation-dialog').addEventListener('cf-cancel', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): the window this item is built on.
- [\`button\`](?path=/docs/components-actions-button--docs): the cancel and confirm buttons. The trigger is a secondary button, and the colored one is in the dialog.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the field for \`require-text\`.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): offers Undo for actions that do not need a confirmation.`,components:{"cf-confirmation-dialog":{attributes:{cancelLabel:`cancel-label`,confirmLabel:`confirm-label`,heading:`heading`,message:`message`,open:`open`,requireText:`require-text`,variant:`variant`},defaults:{heading:``,message:``,open:!1,requireText:``,variant:`default`}}},events:[`cf-cancel`,`cf-confirm`]}}},o={name:`Open, warning`,args:{heading:`Send the notice to 1,240 customers?`,message:`Every customer with an open order gets the email right away. An email that was sent cannot be called back.`,open:!0,requireText:``,variant:`warning`,confirmLabel:`Send the notice`,cancelLabel:`Keep as a draft`,innerHTML:``},parameters:{confection:{tag:`cf-confirmation-dialog`}}},s={name:`Open, removes access`,args:{heading:`Remove access for Jordan Reyes?`,message:`Jordan loses access to storefront-prod right away. You can grant access again later.`,open:!0,requireText:``,variant:`destructive`,confirmLabel:`Remove access`,innerHTML:``},parameters:{confection:{tag:`cf-confirmation-dialog`}}},c={name:`Open, deletes, with a name to type`,args:{heading:`Delete project storefront-prod?`,message:`The project and its 14 services and 3 databases are deleted. The project is kept for 30 days, then removed for good.`,open:!0,requireText:`storefront-prod`,variant:`destructive`,confirmLabel:`Delete project`,innerHTML:``},parameters:{confection:{tag:`cf-confirmation-dialog`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Open, warning",
  "args": {
    "heading": "Send the notice to 1,240 customers?",
    "message": "Every customer with an open order gets the email right away. An email that was sent cannot be called back.",
    "open": true,
    "requireText": "",
    "variant": "warning",
    "confirmLabel": "Send the notice",
    "cancelLabel": "Keep as a draft",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confirmation-dialog"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Open, removes access",
  "args": {
    "heading": "Remove access for Jordan Reyes?",
    "message": "Jordan loses access to storefront-prod right away. You can grant access again later.",
    "open": true,
    "requireText": "",
    "variant": "destructive",
    "confirmLabel": "Remove access",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confirmation-dialog"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Open, deletes, with a name to type",
  "args": {
    "heading": "Delete project storefront-prod?",
    "message": "The project and its 14 services and 3 databases are deleted. The project is kept for 30 days, then removed for good.",
    "open": true,
    "requireText": "storefront-prod",
    "variant": "destructive",
    "confirmLabel": "Delete project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confirmation-dialog"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-overlays-drawer`,title:`Components/Overlays/Drawer: cf-drawer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The heading of the drawer.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the drawer is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},persistent:{control:`boolean`,name:`persistent`,description:`Keeps the drawer open when the user clicks the backdrop.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placement:{control:`select`,options:[`start`,`end`],name:`placement`,description:`The edge the drawer slides in from: start or end.`,table:{category:`Settings`,type:{summary:`'start' | 'end'`},defaultValue:{summary:`"end"`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The width of the panel: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},"cf-drawer slot ":{name:`default`,description:`The drawer body.`,control:!1,table:{category:`Slots`}},"cf-drawer slot footer":{name:`footer`,description:`The drawer actions.`,control:!1,table:{category:`Slots`}},"cf-drawer event cf-before-close":{name:`cf-before-close`,description:"When the user is about to close it. `detail.reason` is the reason of `cf-close`. `preventDefault()` keeps it open, for example while there is unsaved work. The method `close` does not ask.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-drawer event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-drawer event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-drawer event cf-close":{name:`cf-close`,description:"When the drawer has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-drawer event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-drawer event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-drawer event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-drawer event cf-open":{name:`cf-open`,description:`When the drawer has opened and focus has moved inside.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-drawer method close":{name:`close`,description:"Closes the drawer. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `cf-close`.",control:!1,table:{category:`Methods`,type:{summary:`close(reason?: string) => Promise<void>`}}},"cf-drawer method show":{name:`show`,description:`Opens the drawer.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A side panel that slides in from the start or end edge and blocks the page until it closes. It uses the native dialog element and `showModal()`.\n\n`<cf-drawer>`"},story:{inline:!1,height:`480px`}},confection:{title:`Drawer`,guidance:`## When to use

- Show the details of a table row without leaving the table, such as one finding for "storefront-prod".
- Hold a set of filters for a list, with Apply and Clear actions in the footer.
- Show content that is too long for a [\`popover\`](?path=/docs/components-overlays-popover--docs) and does not need a separate page.

## When not to use

- The task is short and needs the user's full attention: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs).
- The user must confirm one action: use [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- The content is a few controls next to one control: use [\`popover\`](?path=/docs/components-overlays-popover--docs).
- The content is the main navigation of the site: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs).
- The content is a task of several steps: use a page.

## Content rules

1. Write the heading as the subject: "Finding 2026-0412", "Filter findings". Do not write "Drawer" or "Details".
2. Start footer button labels with a verb and name the result: "Apply filters", "Save changes".
3. Put the main action last in reading order, at the inline end. Put Clear or Cancel before it.
4. Use sentence case and no final period in the heading and the buttons.
5. Keep the content to one subject. If it needs more than 3 screens at 390 px wide, use a page.

## Accessibility

- 2.1.2 No keyboard trap: Escape and the close button leave the drawer.
- 2.4.3 Focus order: focus moves into the drawer on open and returns to the opener on close.
- 2.4.7 Focus visible: every control, the heading, and a scrolling body show the focus ring.
- 1.4.10 Reflow: the panel fills the screen in the narrow range and the body scrolls, with no horizontal scrolling at 320 px.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface and the footer in both modes.
- 2.3.3 Animation from interactions: with reduced motion the slide and the fade do not play.
- 2.5.8 Target size (minimum): the close button is 40 px by 40 px.
- 4.1.2 Name, role, value: the dialog role with \`aria-modal\`, named by the heading.
- ARIA pattern: Dialog (Modal) (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-drawer>\` itself:

\`\`\`js
document.querySelector('cf-drawer').addEventListener('cf-before-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): a centered window for a short task.
- [\`popover\`](?path=/docs/components-overlays-popover--docs): a small panel next to one control.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): asks the user to confirm one action.
- [\`button\`](?path=/docs/components-actions-button--docs): opens the drawer and holds its actions.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): rows whose details open in a drawer.`,components:{"cf-drawer":{attributes:{heading:`heading`,open:`open`,persistent:`persistent`,placement:`placement`,size:`size`},defaults:{heading:``,open:!1,persistent:!1,placement:`end`,size:`md`}}},events:[`cf-before-close`,`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`]}}},p={name:`Open, with actions`,args:{heading:`Finding 2026-0412`,open:!0,persistent:!1,placement:`end`,size:`md`,innerHTML:`<p class="cf-paragraph cf-body-text">
  Storage bucket storefront-exports allows public access. Remove public access
  or record an exception with the Records team security officer.
</p>
<cf-button slot="footer" variant="tertiary">Cancel</cf-button>
<cf-button slot="footer" icon-start="document">Record exception</cf-button>`},parameters:{confection:{tag:`cf-drawer`}}},m={name:`Open at the start, small`,args:{heading:`Filter findings`,open:!0,persistent:!1,placement:`start`,size:`sm`,innerHTML:`<div class="cf-stack">
  <p class="cf-paragraph cf-body-text">
    Choose the severity of the findings to show.
  </p>
</div>
<cf-button slot="footer" variant="tertiary">Cancel</cf-button>
<cf-button slot="footer">Apply filters</cf-button>`},parameters:{confection:{tag:`cf-drawer`}}},h={name:`Open, large, persistent, no actions`,args:{heading:`About this project`,open:!0,persistent:!0,placement:`end`,size:`lg`,innerHTML:`<p class="cf-paragraph cf-body-text">
  storefront-prod belongs to the Records team. The platform team manages its
  network and policies. A click outside this drawer does not close it.
</p>`},parameters:{confection:{tag:`cf-drawer`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Open, with actions",
  "args": {
    "heading": "Finding 2026-0412",
    "open": true,
    "persistent": false,
    "placement": "end",
    "size": "md",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Storage bucket storefront-exports allows public access. Remove public access\\n  or record an exception with the Records team security officer.\\n</p>\\n<cf-button slot=\\"footer\\" variant=\\"tertiary\\">Cancel</cf-button>\\n<cf-button slot=\\"footer\\" icon-start=\\"document\\">Record exception</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drawer"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Open at the start, small",
  "args": {
    "heading": "Filter findings",
    "open": true,
    "persistent": false,
    "placement": "start",
    "size": "sm",
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    Choose the severity of the findings to show.\\n  </p>\\n</div>\\n<cf-button slot=\\"footer\\" variant=\\"tertiary\\">Cancel</cf-button>\\n<cf-button slot=\\"footer\\">Apply filters</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drawer"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Open, large, persistent, no actions",
  "args": {
    "heading": "About this project",
    "open": true,
    "persistent": true,
    "placement": "end",
    "size": "lg",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  storefront-prod belongs to the Records team. The platform team manages its\\n  network and policies. A click outside this drawer does not close it.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-drawer"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-overlays-hover-card`,title:`Components/Overlays/Hover card: cf-hover-card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},delay:{control:`number`,name:`delay`,description:`How long the pointer or the focus must stay on the link, in milliseconds, before the card opens.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`500`}}},label:{control:`text`,name:`label`,description:`The accessible name of the card, such as "About Dana Ortiz".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the card is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-hover-card slot ":{name:`default`,description:`The preview: a few lines, and at most 2 links or buttons.`,control:!1,table:{category:`Slots`}},"cf-hover-card slot trigger":{name:`trigger`,description:`The link that the card is about.`,control:!1,table:{category:`Slots`}},"cf-hover-card event cf-close":{name:`cf-close`,description:`When the card has closed.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-hover-card event cf-open":{name:`cf-open`,description:`When the card has opened. A page can load the preview then.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-hover-card method hide":{name:`hide`,description:`Closes the card.`,control:!1,table:{category:`Methods`,type:{summary:`hide() => Promise<void>`}}},"cf-hover-card method show":{name:`show`,description:`Opens the card now, without the delay.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A card with a preview of what a link leads to. It opens when a mouse rests on the link or the keyboard focus reaches it, and stays open while the pointer or the focus is on the link or the card. Escape closes it. A touch does not open it: the touch follows the link. Everything in the card is therefore also on the page that the link leads to.

\`<cf-hover-card>\``},story:{inline:!1,height:`480px`}},confection:{title:`Hover card`,guidance:`## When to use

- Show a short preview of what a link leads to, such as a person, a project, or an order, so the reader can decide whether to follow it.
- Use it in lists and text with many links of the same kind, where following each one would cost time.

## When not to use

- The reader needs the content to do the task. Show it on the page.
- The content opens with a click: use [\`popover\`](?path=/docs/components-overlays-popover--docs).
- The text is a short name or hint for a control: use [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs).
- The trigger is not a link. A person on a touch screen never sees the card, and only a link takes them to the content.

## Content rules

1. Put nothing in the card that is not also on the page the link leads to.
2. Start with the name of the thing, then give 2 to 4 facts that help the reader decide.
3. Use at most 2 links or buttons, and no fields.
4. Set \`label\` to say what the card is about: "About Dana Ortiz".
5. Keep the delay. A card that opens at once gets in the way of a pointer that only passes over. A delay of 0 fits a page with a single card.
6. When the preview is loaded on \`cf-open\`, show a [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs) of the final size until it arrives.

## Accessibility

- 1.4.13 Content on hover or focus: Escape closes the card, the pointer can move onto it, and it stays open until the pointer and the focus have left.
- 2.1.1 Keyboard: keyboard focus on the link opens the card, and Tab moves into its links. Focus from a mouse click does not open it.
- 2.4.3 Focus order: the card follows the link. When Escape closes a card that holds the focus, the focus goes back to the link.
- 2.4.11 Focus not obscured: the card opens beside the link and never over it.
- 4.1.2 Name, role, value: the card is a \`group\` named by \`label\`.
- ARIA pattern: none. The card adds nothing to the name of the link, so a screen reader user who follows the link misses nothing.

## Events

Listen on the \`<cf-hover-card>\` itself:

\`\`\`js
document.querySelector('cf-hover-card').addEventListener('cf-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`popover\`](?path=/docs/components-overlays-popover--docs): content that opens with a click.
- [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs): a short name or hint.
- [\`link\`](?path=/docs/components-actions-link--docs): the trigger.
- [\`card\`](?path=/docs/components-cards-card--docs): the same details on the page. The example "Contact card" shows the ways to reach a team.`,components:{"cf-hover-card":{attributes:{delay:`delay`,label:`label`,open:`open`},defaults:{delay:500,label:``,open:!1}}},events:[`cf-close`,`cf-open`]}}},b={name:`Person, open`,args:{delay:500,label:`About Dana Ortiz`,open:!0,innerHTML:`<cf-link slot="trigger" href="#dana">Dana Ortiz</cf-link>
<div class="cf-stack cf-stack--tight">
  <div class="cf-cluster cf-cluster--nowrap">
    <cf-avatar name="Dana Ortiz" decorative></cf-avatar>
    <div><strong>Dana Ortiz</strong><br>Records manager, Denver</div>
  </div>
  <p>Usually replies within 1 business day.</p>
  <cf-link href="mailto:dana@example.com">Send an email</cf-link>
</div>`},parameters:{confection:{tag:`cf-hover-card`}}},x={name:`Project in a sentence, closed`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  The report covers
  <cf-hover-card label="About Storefront">
    <cf-link slot="trigger" href="#storefront">Storefront</cf-link>
    <strong>Storefront</strong><br>In production since March 2024. Owned by the
    Records team.
  </cf-hover-card>
  and two smaller projects.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Definition of a term, opens at once`,args:{delay:0,label:`What uptime means`,open:!1,innerHTML:`<cf-link slot="trigger" href="#uptime">Uptime</cf-link>The share of the month in
which the service answered every check.`},parameters:{confection:{tag:`cf-hover-card`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Person, open",
  "args": {
    "delay": 500,
    "label": "About Dana Ortiz",
    "open": true,
    "innerHTML": "<cf-link slot=\\"trigger\\" href=\\"#dana\\">Dana Ortiz</cf-link>\\n<div class=\\"cf-stack cf-stack--tight\\">\\n  <div class=\\"cf-cluster cf-cluster--nowrap\\">\\n    <cf-avatar name=\\"Dana Ortiz\\" decorative></cf-avatar>\\n    <div><strong>Dana Ortiz</strong><br>Records manager, Denver</div>\\n  </div>\\n  <p>Usually replies within 1 business day.</p>\\n  <cf-link href=\\"mailto:dana@example.com\\">Send an email</cf-link>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-hover-card"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Project in a sentence, closed",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  The report covers\\n  <cf-hover-card label=\\"About Storefront\\">\\n    <cf-link slot=\\"trigger\\" href=\\"#storefront\\">Storefront</cf-link>\\n    <strong>Storefront</strong><br>In production since March 2024. Owned by the\\n    Records team.\\n  </cf-hover-card>\\n  and two smaller projects.\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Definition of a term, opens at once",
  "args": {
    "delay": 0,
    "label": "What uptime means",
    "open": false,
    "innerHTML": "<cf-link slot=\\"trigger\\" href=\\"#uptime\\">Uptime</cf-link>The share of the month in\\nwhich the service answered every check."
  },
  "parameters": {
    "confection": {
      "tag": "cf-hover-card"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-overlays-modal-dialog`,title:`Components/Overlays/Modal dialog: cf-modal-dialog`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},alert:{control:`boolean`,name:`alert`,description:`Makes the dialog an alert that asks for a decision.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The heading of the dialog.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the dialog is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},persistent:{control:`boolean`,name:`persistent`,description:`Keeps the dialog open when the user clicks the backdrop.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`full`,`sm`,`md`,`lg`],name:`size`,description:`The size of the window: sm, md, lg, or full, which leaves only a narrow edge of the page.`,table:{category:`Settings`,type:{summary:`Size | 'full'`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},"cf-modal-dialog slot ":{name:`default`,description:`The dialog body.`,control:!1,table:{category:`Slots`}},"cf-modal-dialog slot footer":{name:`footer`,description:`The dialog actions.`,control:!1,table:{category:`Slots`}},"cf-modal-dialog event cf-before-close":{name:`cf-before-close`,description:"When the user is about to close it. `detail.reason` is the reason of `cf-close`. `preventDefault()` keeps it open, for example while there is unsaved work. The method `close` does not ask.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-modal-dialog event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-modal-dialog event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-modal-dialog event cf-close":{name:`cf-close`,description:"When the dialog has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-modal-dialog event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-modal-dialog event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-modal-dialog event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-modal-dialog event cf-open":{name:`cf-open`,description:`When the dialog has opened and focus has moved inside.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-modal-dialog method close":{name:`close`,description:"Closes the dialog. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `cf-close`.",control:!1,table:{category:`Methods`,type:{summary:`close(reason?: string) => Promise<void>`}}},"cf-modal-dialog method show":{name:`show`,description:`Opens the dialog.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A window that blocks the page until the user responds. It uses the native dialog element and `showModal()`.\n\n`<cf-modal-dialog>`"},story:{inline:!1,height:`480px`}},confection:{title:`Modal dialog`,guidance:`## When to use

- Collect a few fields for one task without leaving the page, such as "Request access to storefront-prod".
- Show details that the user must read before continuing.
- Hold the actions for a task that is started from a button.

## When not to use

- The user must confirm one action: use [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- The content is a task of several steps or more than about 6 fields: use a page.
- The message is for information only and needs no decision: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) or [\`toast\`](?path=/docs/components-feedback-toast--docs).
- The content explains one control: use [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs) or [\`popover\`](?path=/docs/components-overlays-popover--docs).
- The content is a list of actions for one item: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).

## Content rules

1. Write the heading as the task: "Request access to storefront-prod". Do not write "Dialog" or "Are you sure?".
2. Start footer button labels with a verb and name the result: "Request access", "Save changes".
3. Put the main action last in reading order, at the inline end. Put Cancel before it.
4. Use sentence case and no final period in the heading and the buttons.
5. Keep the body short. If the body needs more than 2 screens at 390 px wide, use a page.

## Accessibility

- 2.1.2 No keyboard trap: Escape and the close button leave the dialog.
- 2.4.3 Focus order: focus moves into the dialog on open and returns to the opener on close.
- 2.4.7 Focus visible: every control, the heading, and a scrolling body show the focus ring.
- 1.4.10 Reflow: the window fills the screen in the narrow range and the body scrolls, with no horizontal scrolling at 320 px.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface and the footer in both modes.
- 2.5.8 Target size (minimum): the close button is 40 px by 40 px.
- 4.1.2 Name, role, value: the dialog role with \`aria-modal\`, named by the heading.
- ARIA pattern: Dialog (Modal) and Alert and Message Dialog (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-modal-dialog>\` itself:

\`\`\`js
document.querySelector('cf-modal-dialog').addEventListener('cf-before-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): a dialog that asks the user to confirm one action.
- [\`button\`](?path=/docs/components-actions-button--docs): opens the dialog and holds its actions.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs): the fields inside a dialog form.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): reports the result after the dialog closes.`,components:{"cf-modal-dialog":{attributes:{alert:`alert`,heading:`heading`,open:`open`,persistent:`persistent`,size:`size`},defaults:{alert:!1,heading:``,open:!1,persistent:!1,size:`md`}}},events:[`cf-before-close`,`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`]}}},D={name:`Open, with actions`,args:{alert:!1,heading:`Edit budget alert`,open:!0,persistent:!1,size:`md`,innerHTML:`<p class="cf-paragraph cf-body-text">
  The alert emails the project owners when spending reaches the amount you
  choose. Changes apply to the next billing day.
</p>
<cf-button slot="footer" variant="tertiary">Cancel</cf-button>
<cf-button slot="footer">Save alert</cf-button>`},parameters:{confection:{tag:`cf-modal-dialog`}}},O={name:`Open, small, persistent`,args:{alert:!1,heading:`Unsaved changes`,open:!0,persistent:!0,size:`sm`,innerHTML:`<p class="cf-paragraph cf-body-text">
  A click outside this dialog does not close it. Press Escape or choose Cancel
  to leave.
</p>
<cf-button slot="footer" variant="tertiary">Cancel</cf-button>
<cf-button slot="footer">Save changes</cf-button>`},parameters:{confection:{tag:`cf-modal-dialog`}}},k={name:`Open, large alert, no actions`,args:{alert:!0,heading:`Review firewall rules`,open:!0,persistent:!1,size:`lg`,innerHTML:`<p class="cf-paragraph cf-body-text">
  This dialog is wide enough for a table of rules. Use the large size for
  content that needs 2 columns.
</p>`},parameters:{confection:{tag:`cf-modal-dialog`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Open, with actions",
  "args": {
    "alert": false,
    "heading": "Edit budget alert",
    "open": true,
    "persistent": false,
    "size": "md",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  The alert emails the project owners when spending reaches the amount you\\n  choose. Changes apply to the next billing day.\\n</p>\\n<cf-button slot=\\"footer\\" variant=\\"tertiary\\">Cancel</cf-button>\\n<cf-button slot=\\"footer\\">Save alert</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-modal-dialog"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Open, small, persistent",
  "args": {
    "alert": false,
    "heading": "Unsaved changes",
    "open": true,
    "persistent": true,
    "size": "sm",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  A click outside this dialog does not close it. Press Escape or choose Cancel\\n  to leave.\\n</p>\\n<cf-button slot=\\"footer\\" variant=\\"tertiary\\">Cancel</cf-button>\\n<cf-button slot=\\"footer\\">Save changes</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-modal-dialog"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Open, large alert, no actions",
  "args": {
    "alert": true,
    "heading": "Review firewall rules",
    "open": true,
    "persistent": false,
    "size": "lg",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  This dialog is wide enough for a table of rules. Use the large size for\\n  content that needs 2 columns.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-modal-dialog"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,id:`components-overlays-onboarding-tour`,title:`Components/Overlays/Onboarding tour: cf-onboarding-tour`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},index:{control:`number`,name:`index`,description:`The position of the step shown, counted from 0.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},open:{control:`boolean`,name:`open`,description:`Whether the tour is showing.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},steps:{control:`object`,name:`steps`,description:`The steps to show, as a list.`,table:{category:`Settings`,type:{summary:`TourStep[]`,detail:`export interface TourStep {
  /** A CSS selector or an element the step points at. A step without a target is centered. */
  readonly target?: string | Element;
  readonly heading?: string;
  readonly body?: string;
  /** Where the panel sits against the target: bottom (default), top, start, or end. */
  readonly placement?: 'bottom' | 'top' | 'start' | 'end';
}`},defaultValue:{summary:`[]`}}},"cf-onboarding-tour event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-onboarding-tour event cf-change":{name:`cf-change`,description:"When a step is shown. `detail` has `index`, `previousIndex` (-1 for the first step), `count`, and `step`.",control:!1,table:{category:`Events`,type:{summary:`{ index: number; previousIndex: number; count: number; step: TourStep | undefined; }`}}},"cf-onboarding-tour event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-onboarding-tour event cf-complete":{name:`cf-complete`,description:`When the user chooses Done on the last step.`,control:!1,table:{category:`Events`,type:{summary:`{ count: number; }`}}},"cf-onboarding-tour event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-onboarding-tour event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-onboarding-tour event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-onboarding-tour event cf-skip":{name:`cf-skip`,description:"When the user ends the tour early. `detail.reason` is `button` or `escape`, and `detail.index` is the step shown.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; index: number; }`}}},"cf-onboarding-tour method back":{name:`back`,description:`Shows the previous step.`,control:!1,table:{category:`Methods`,type:{summary:`back() => Promise<void>`}}},"cf-onboarding-tour method end":{name:`end`,description:`Ends the tour without sending an event.`,control:!1,table:{category:`Methods`,type:{summary:`end() => Promise<void>`}}},"cf-onboarding-tour method finish":{name:`finish`,description:"Ends the tour as completed and sends `cf-complete`.",control:!1,table:{category:`Methods`,type:{summary:`finish() => Promise<void>`}}},"cf-onboarding-tour method goTo":{name:`goTo`,description:`Shows the step at a position, counted from 0.`,control:!1,table:{category:`Methods`,type:{summary:`goTo(index: number) => Promise<void>`}}},"cf-onboarding-tour method next":{name:`next`,description:`Shows the next step, or finishes the tour on the last step.`,control:!1,table:{category:`Methods`,type:{summary:`next() => Promise<void>`}}},"cf-onboarding-tour method skip":{name:`skip`,description:"Ends the tour early and sends `cf-skip`. `reason` is `button` or `escape`.",control:!1,table:{category:`Methods`,type:{summary:`skip(reason?: string) => Promise<void>`}}},"cf-onboarding-tour method start":{name:`start`,description:`Starts the tour at a step. The previously focused element gets focus back when the tour ends.`,control:!1,table:{category:`Methods`,type:{summary:`start(index?: number) => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'A sequence of tips anchored to elements on the page. Use it rarely: it must be started by the user ("Take a tour"), or on a first visit with a dismissal that the consumer stores. Each step is `{ target, heading, body, placement }`. `target` is a CSS selector or an element and is optional: a step without a target is centered. `placement` is `bottom` (default), `top`, `start`, or `end`.\n\n`<cf-onboarding-tour>`'},story:{inline:!1,height:`480px`}},confection:{title:`Onboarding tour`,guidance:`## When to use

Use a tour rarely. A tour is correct only when all of these are true:

- The screen has a new feature that users cannot discover from its labels, such as a new "Budget alerts" panel on the project page.
- The tour has 3 to 6 steps, and each step points to one element that is on the screen.
- The user starts the tour, or the screen is visited for the first time and the consumer stores that the tour was dismissed.

Rules for starting a tour:

1. A tour is started by the user, with a control labelled "Take a tour", or on the first visit to the screen only.
2. The consumer owns the stored dismissal. The component does not store anything. After a tour completes or is skipped, the consumer stores that fact and never starts the tour again on its own.
3. Never start a tour automatically for a returning user.
4. Show at most 1 tour for each feature release.

## When not to use

- The user is doing a required task, such as renewing a plan or placing an order: never interrupt it with a tour.
- The tour would explain a form: use hint text, [\`form-field\`](?path=/docs/components-inputs-form-field--docs), and plain labels.
- The content is one tip for one control: use [\`popover\`](?path=/docs/components-overlays-popover--docs) or [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs).
- The content is help the user may need at any time: use a help page and a link to it.
- The content is a notice about the service: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- The screen can be understood from its labels. Fix the labels instead.

## Content rules

1. Write each heading as the thing the tip points to: "Budget alerts", "Search projects". Do not write "Welcome!" or "Did you know?".
2. Write the tip in 1 to 3 sentences. Say what the element does and when to use it.
3. Use at most 6 steps. If the feature needs more, it needs a help page.
4. Use sentence case. Buttons read "Skip tour", "Back", "Next", and "Done".
5. Do not repeat the label of the element. Do not write marketing language.

## Accessibility

- 2.1.1 Keyboard: every function works with the keyboard. Escape ends the tour.
- 2.1.2 No keyboard trap: focus is not trapped.
- 2.2.1 Timing adjustable: the tour never advances on a timer.
- 2.4.3 Focus order: focus moves to the panel on each step and returns to the previous element at the end.
- 2.4.7 Focus visible: the buttons and the panel show the focus ring.
- 1.4.1 Use of color: the ring is a thick outline with a separating gap, and the count states the position in words.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface in both modes. The ring meets 3:1 against its surroundings.
- 1.4.10 Reflow: the panel fits a 320 px window with no horizontal scrolling.
- 2.5.8 Target size (minimum): the buttons are at least 32 px by 32 px.
- 4.1.2 Name, role, value: role \`dialog\` named by the heading and described by the tip. The count is announced politely.
- 4.1.3 Status messages: the count announces each step change.
- ARIA pattern: Dialog (Non-Modal) (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-onboarding-tour>\` itself:

\`\`\`js
document.querySelector('cf-onboarding-tour').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`popover\`](?path=/docs/components-overlays-popover--docs): one anchored panel with interactive content.
- [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs): one short label for one control.
- [\`button\`](?path=/docs/components-actions-button--docs): the "Take a tour" control and the panel buttons.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): a window that blocks the page, which a tour does not.`,components:{"cf-onboarding-tour":{attributes:{index:`index`,open:`open`},defaults:{index:0,open:!1,steps:[]}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-complete`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-skip`]}}},P={name:`First step, beside the search field`,args:{innerHTML:`<div style="display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem">
  <div id="tour-first-search">
    <cf-search-input label="Search projects"></cf-search-input>
  </div>
  <div id="tour-first-budget">
    <cf-number-input
      label="Budget alert, in dollars"
      prefix-text="$"
      width="10"
      value="50,000"
    ></cf-number-input>
  </div>
  <div id="tour-first-findings">
    <cf-stat-block label="Open findings" value="24"></cf-stat-block>
  </div>
  <div id="tour-first-export">
    <cf-button variant="secondary">Export the findings</cf-button>
  </div>
</div>
<cf-onboarding-tour data-inner="tour"></cf-onboarding-tour>`,innerSettings:{tour:{open:!0,steps:[{target:`#tour-first-search`,placement:`end`,heading:`Search projects`,body:`Type a project name or ID to find a project in your team. Results update as you type.`},{target:`#tour-first-budget`,placement:`end`,heading:`Budget alerts`,body:`Set the amount that emails the project owners. Alerts apply from the next billing day.`},{target:`#tour-first-findings`,placement:`end`,heading:`Open findings`,body:`This figure counts the security findings that need action.`},{target:`#tour-first-export`,placement:`end`,heading:`Export a report`,body:`Download the October findings as a CSV file for your records.`}],index:0}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`Second step, beside the budget field`,args:{innerHTML:`<div style="display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem">
  <div id="tour-second-search">
    <cf-search-input label="Search projects"></cf-search-input>
  </div>
  <div id="tour-second-budget">
    <cf-number-input
      label="Budget alert, in dollars"
      prefix-text="$"
      width="10"
      value="50,000"
    ></cf-number-input>
  </div>
  <div id="tour-second-findings">
    <cf-stat-block label="Open findings" value="24"></cf-stat-block>
  </div>
  <div id="tour-second-export">
    <cf-button variant="secondary">Export the findings</cf-button>
  </div>
</div>
<cf-onboarding-tour data-inner="tour"></cf-onboarding-tour>`,innerSettings:{tour:{open:!0,steps:[{target:`#tour-second-search`,placement:`end`,heading:`Search projects`,body:`Type a project name or ID to find a project in your team. Results update as you type.`},{target:`#tour-second-budget`,placement:`end`,heading:`Budget alerts`,body:`Set the amount that emails the project owners. Alerts apply from the next billing day.`},{target:`#tour-second-findings`,placement:`end`,heading:`Open findings`,body:`This figure counts the security findings that need action.`},{target:`#tour-second-export`,placement:`end`,heading:`Export a report`,body:`Download the October findings as a CSV file for your records.`}],index:1}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`Last step, beside the export button`,args:{innerHTML:`<div style="display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem">
  <div id="tour-last-search">
    <cf-search-input label="Search projects"></cf-search-input>
  </div>
  <div id="tour-last-budget">
    <cf-number-input
      label="Budget alert, in dollars"
      prefix-text="$"
      width="10"
      value="50,000"
    ></cf-number-input>
  </div>
  <div id="tour-last-findings">
    <cf-stat-block label="Open findings" value="24"></cf-stat-block>
  </div>
  <div id="tour-last-export">
    <cf-button variant="secondary">Export the findings</cf-button>
  </div>
</div>
<cf-onboarding-tour data-inner="tour"></cf-onboarding-tour>`,innerSettings:{tour:{open:!0,steps:[{target:`#tour-last-search`,placement:`end`,heading:`Search projects`,body:`Type a project name or ID to find a project in your team. Results update as you type.`},{target:`#tour-last-budget`,placement:`end`,heading:`Budget alerts`,body:`Set the amount that emails the project owners. Alerts apply from the next billing day.`},{target:`#tour-last-findings`,placement:`end`,heading:`Open findings`,body:`This figure counts the security findings that need action.`},{target:`#tour-last-export`,placement:`end`,heading:`Export a report`,body:`Download the October findings as a CSV file for your records.`}],index:3}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "First step, beside the search field",
  "args": {
    "innerHTML": "<div style=\\"display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem\\">\\n  <div id=\\"tour-first-search\\">\\n    <cf-search-input label=\\"Search projects\\"></cf-search-input>\\n  </div>\\n  <div id=\\"tour-first-budget\\">\\n    <cf-number-input\\n      label=\\"Budget alert, in dollars\\"\\n      prefix-text=\\"$\\"\\n      width=\\"10\\"\\n      value=\\"50,000\\"\\n    ></cf-number-input>\\n  </div>\\n  <div id=\\"tour-first-findings\\">\\n    <cf-stat-block label=\\"Open findings\\" value=\\"24\\"></cf-stat-block>\\n  </div>\\n  <div id=\\"tour-first-export\\">\\n    <cf-button variant=\\"secondary\\">Export the findings</cf-button>\\n  </div>\\n</div>\\n<cf-onboarding-tour data-inner=\\"tour\\"></cf-onboarding-tour>",
    "innerSettings": {
      "tour": {
        "open": true,
        "steps": [
          {
            "target": "#tour-first-search",
            "placement": "end",
            "heading": "Search projects",
            "body": "Type a project name or ID to find a project in your team. Results update as you type."
          },
          {
            "target": "#tour-first-budget",
            "placement": "end",
            "heading": "Budget alerts",
            "body": "Set the amount that emails the project owners. Alerts apply from the next billing day."
          },
          {
            "target": "#tour-first-findings",
            "placement": "end",
            "heading": "Open findings",
            "body": "This figure counts the security findings that need action."
          },
          {
            "target": "#tour-first-export",
            "placement": "end",
            "heading": "Export a report",
            "body": "Download the October findings as a CSV file for your records."
          }
        ],
        "index": 0
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Second step, beside the budget field",
  "args": {
    "innerHTML": "<div style=\\"display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem\\">\\n  <div id=\\"tour-second-search\\">\\n    <cf-search-input label=\\"Search projects\\"></cf-search-input>\\n  </div>\\n  <div id=\\"tour-second-budget\\">\\n    <cf-number-input\\n      label=\\"Budget alert, in dollars\\"\\n      prefix-text=\\"$\\"\\n      width=\\"10\\"\\n      value=\\"50,000\\"\\n    ></cf-number-input>\\n  </div>\\n  <div id=\\"tour-second-findings\\">\\n    <cf-stat-block label=\\"Open findings\\" value=\\"24\\"></cf-stat-block>\\n  </div>\\n  <div id=\\"tour-second-export\\">\\n    <cf-button variant=\\"secondary\\">Export the findings</cf-button>\\n  </div>\\n</div>\\n<cf-onboarding-tour data-inner=\\"tour\\"></cf-onboarding-tour>",
    "innerSettings": {
      "tour": {
        "open": true,
        "steps": [
          {
            "target": "#tour-second-search",
            "placement": "end",
            "heading": "Search projects",
            "body": "Type a project name or ID to find a project in your team. Results update as you type."
          },
          {
            "target": "#tour-second-budget",
            "placement": "end",
            "heading": "Budget alerts",
            "body": "Set the amount that emails the project owners. Alerts apply from the next billing day."
          },
          {
            "target": "#tour-second-findings",
            "placement": "end",
            "heading": "Open findings",
            "body": "This figure counts the security findings that need action."
          },
          {
            "target": "#tour-second-export",
            "placement": "end",
            "heading": "Export a report",
            "body": "Download the October findings as a CSV file for your records."
          }
        ],
        "index": 1
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Last step, beside the export button",
  "args": {
    "innerHTML": "<div style=\\"display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem\\">\\n  <div id=\\"tour-last-search\\">\\n    <cf-search-input label=\\"Search projects\\"></cf-search-input>\\n  </div>\\n  <div id=\\"tour-last-budget\\">\\n    <cf-number-input\\n      label=\\"Budget alert, in dollars\\"\\n      prefix-text=\\"$\\"\\n      width=\\"10\\"\\n      value=\\"50,000\\"\\n    ></cf-number-input>\\n  </div>\\n  <div id=\\"tour-last-findings\\">\\n    <cf-stat-block label=\\"Open findings\\" value=\\"24\\"></cf-stat-block>\\n  </div>\\n  <div id=\\"tour-last-export\\">\\n    <cf-button variant=\\"secondary\\">Export the findings</cf-button>\\n  </div>\\n</div>\\n<cf-onboarding-tour data-inner=\\"tour\\"></cf-onboarding-tour>",
    "innerSettings": {
      "tour": {
        "open": true,
        "steps": [
          {
            "target": "#tour-last-search",
            "placement": "end",
            "heading": "Search projects",
            "body": "Type a project name or ID to find a project in your team. Results update as you type."
          },
          {
            "target": "#tour-last-budget",
            "placement": "end",
            "heading": "Budget alerts",
            "body": "Set the amount that emails the project owners. Alerts apply from the next billing day."
          },
          {
            "target": "#tour-last-findings",
            "placement": "end",
            "heading": "Open findings",
            "body": "This figure counts the security findings that need action."
          },
          {
            "target": "#tour-last-export",
            "placement": "end",
            "heading": "Export a report",
            "body": "Download the October findings as a CSV file for your records."
          }
        ],
        "index": 3
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,id:`components-overlays-popover`,title:`Components/Overlays/Popover: cf-popover`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},closable:{control:`boolean`,name:`closable`,description:`Shows a close button in the header.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The heading of the panel.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The accessible name of the panel when it has no heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the popover is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placement:{control:`select`,options:[`start`,`center`,`end`],name:`placement`,description:`Where the panel lines up with the trigger: start, center, or end.`,table:{category:`Settings`,type:{summary:`'start' | 'center' | 'end'`},defaultValue:{summary:`"start"`}}},triggerLabel:{control:`text`,name:`triggerLabel`,description:'The text of the default trigger button. Without it, the text `open` of the language of the page: "Open" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-popover slot ":{name:`default`,description:`The popover content.`,control:!1,table:{category:`Slots`}},"cf-popover slot footer":{name:`footer`,description:`Actions aligned to the inline end.`,control:!1,table:{category:`Slots`}},"cf-popover slot trigger":{name:`trigger`,description:"The button that opens the popover. When empty, a secondary button labelled `trigger-label` is used.",control:!1,table:{category:`Slots`}},"cf-popover event cf-before-close":{name:`cf-before-close`,description:"When the user is about to close it. `detail.reason` is the reason of `cf-close`. `preventDefault()` keeps it open, for example while there is unsaved work. The method `close` does not ask.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-popover event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-popover event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-popover event cf-close":{name:`cf-close`,description:"When the popover has closed. `detail.reason` is `escape`, `close-button`, `outside`, `focus-out`, `trigger`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-popover event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-popover event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-popover event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-popover event cf-open":{name:`cf-open`,description:`When the popover has opened and focus has moved inside.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-popover method close":{name:`close`,description:"Closes the popover. `reason` is sent with `cf-close`.",control:!1,table:{category:`Methods`,type:{summary:`close(reason?: string) => Promise<void>`}}},"cf-popover method show":{name:`show`,description:`Opens the popover.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A floating panel anchored to a trigger. It holds interactive content, does not trap focus, and closes on Escape, on a click outside, and when focus leaves. Follows the Dialog (Non-Modal) pattern of the WAI-ARIA Authoring Practices.

\`<cf-popover>\``},story:{inline:!1,height:`480px`}},confection:{title:`Popover`,guidance:`## When to use

- Show a small form or a few controls next to the control that opens them, such as the filter for one table column.
- Show supporting details with a link or a button, such as who owns "storefront-prod" and how to contact them.
- Hold a short set of related actions that need explanation, which a menu cannot show.

## When not to use

- The content is a list of actions: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- The content is a single short label with no controls: use [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs).
- The user must respond before continuing: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- The content is long or has more than about 5 controls: use [\`drawer\`](?path=/docs/components-overlays-drawer--docs) or a page.
- The message reports a result: use [\`toast\`](?path=/docs/components-feedback-toast--docs) or [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. Write the heading as the subject: "Filter by account", "Project owner". Do not write "Popover" or "Details".
2. Keep the content to what fits without scrolling at 390 px wide. A popover that scrolls should be a [\`drawer\`](?path=/docs/components-overlays-drawer--docs).
3. Start action labels with a verb: "Apply filter", "Copy project ID".
4. Use sentence case and no final period in the heading and the buttons.
5. Do not put the only way to complete a task inside a popover that closes on its own.

## Accessibility

- 1.4.13 Content on hover or focus: the popover opens on activation only, stays until dismissed, and Escape dismisses it.
- 2.1.1 Keyboard: every function works with the keyboard.
- 2.1.2 No keyboard trap: focus is not trapped. Escape and Tab leave the panel.
- 2.4.3 Focus order: focus moves into the panel on open. The panel follows the trigger in reading order.
- 2.4.7 Focus visible: every control and the panel show the focus ring.
- 1.4.10 Reflow: the panel fits a 320 px window with no horizontal scrolling.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface and the footer in both modes.
- 2.5.8 Target size (minimum): the trigger and the close button are at least 40 px by 40 px.
- 4.1.2 Name, role, value: role \`dialog\` named by the heading or the \`label\`, and \`aria-expanded\` on the trigger.
- ARIA pattern: Dialog (Non-Modal) (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-popover>\` itself:

\`\`\`js
document.querySelector('cf-popover').addEventListener('cf-before-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a floating list of actions.
- [\`onboarding-tour\`](?path=/docs/components-overlays-onboarding-tour--docs): a sequence of popover-like tips.
- [\`drawer\`](?path=/docs/components-overlays-drawer--docs): a side panel for longer content.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): a window that blocks the page.
- [\`button\`](?path=/docs/components-actions-button--docs): the usual trigger and the footer actions.`,components:{"cf-popover":{attributes:{closable:`closable`,heading:`heading`,label:`label`,open:`open`,placement:`placement`,triggerLabel:`trigger-label`},defaults:{closable:!1,heading:``,label:``,open:!1,placement:`start`}}},events:[`cf-before-close`,`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`]}}},V={name:`Open, with close button and actions`,args:{closable:!0,heading:`Project owner`,label:``,open:!0,placement:`start`,triggerLabel:`Project details`,innerHTML:`<p class="cf-paragraph cf-body-text">
  The Records team owns storefront-prod. Ask the project owner for access to its
  budget and findings.
</p>
<cf-button slot="footer" variant="tertiary" size="sm">Copy project ID</cf-button>
<cf-button slot="footer" size="sm">Email owner</cf-button>`},parameters:{confection:{tag:`cf-popover`}}},H={name:`Open at the end, named by a label`,args:{closable:!1,heading:``,label:`Project details`,open:!0,placement:`end`,triggerLabel:`Details`,innerHTML:`<p class="cf-paragraph cf-body-text">
  The Records team owns storefront-prod. Ask the project owner for access to its
  budget and findings.
</p>`},parameters:{confection:{tag:`cf-popover`}}},U={name:`Closed, with its own trigger`,args:{closable:!1,heading:`Project owner`,label:``,open:!1,placement:`center`,triggerLabel:`Who owns this?`,innerHTML:`<cf-button slot="trigger" variant="tertiary" icon-start="info">Who owns this?</cf-button>
<p class="cf-paragraph cf-body-text">
  The Records team owns storefront-prod. Ask the project owner for access to its
  budget and findings.
</p>`},parameters:{confection:{tag:`cf-popover`}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Open, with close button and actions",
  "args": {
    "closable": true,
    "heading": "Project owner",
    "label": "",
    "open": true,
    "placement": "start",
    "triggerLabel": "Project details",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  The Records team owns storefront-prod. Ask the project owner for access to its\\n  budget and findings.\\n</p>\\n<cf-button slot=\\"footer\\" variant=\\"tertiary\\" size=\\"sm\\">Copy project ID</cf-button>\\n<cf-button slot=\\"footer\\" size=\\"sm\\">Email owner</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-popover"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Open at the end, named by a label",
  "args": {
    "closable": false,
    "heading": "",
    "label": "Project details",
    "open": true,
    "placement": "end",
    "triggerLabel": "Details",
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  The Records team owns storefront-prod. Ask the project owner for access to its\\n  budget and findings.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-popover"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Closed, with its own trigger",
  "args": {
    "closable": false,
    "heading": "Project owner",
    "label": "",
    "open": false,
    "placement": "center",
    "triggerLabel": "Who owns this?",
    "innerHTML": "<cf-button slot=\\"trigger\\" variant=\\"tertiary\\" icon-start=\\"info\\">Who owns this?</cf-button>\\n<p class=\\"cf-paragraph cf-body-text\\">\\n  The Records team owns storefront-prod. Ask the project owner for access to its\\n  budget and findings.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-popover"
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,id:`components-overlays-tooltip`,title:`Components/Overlays/Tooltip: cf-tooltip`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},decorative:{control:`boolean`,name:`decorative`,description:`Leaves out the description link, for a trigger that has its own name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},delay:{control:`number`,name:`delay`,description:`How long the pointer or focus must stay, in milliseconds, before the bubble opens.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`500`}}},disabled:{control:`boolean`,name:`disabled`,description:`Stops the bubble from opening.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},open:{control:`boolean`,name:`open`,description:`Whether the bubble is shown.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placement:{control:`select`,options:[`top`,`bottom`],name:`placement`,description:`Where the bubble opens: bottom, or top. The bubble flips when there is no room.`,table:{category:`Settings`,type:{summary:`'top' | 'bottom'`},defaultValue:{summary:`"bottom"`}}},text:{control:`text`,name:`text`,description:`The text in the bubble.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-tooltip slot ":{name:`default`,description:`The trigger: a button, a link, or any focusable element.`,control:!1,table:{category:`Slots`}},"cf-tooltip method hide":{name:`hide`,description:`Closes the bubble.`,control:!1,table:{category:`Methods`,type:{summary:`hide() => Promise<void>`}}},"cf-tooltip method show":{name:`show`,description:`Opens the bubble now, without the delay.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A short text that appears when a trigger is hovered or focused. Put the trigger in the default slot. The text is plain text and never holds a link or a button. Follows the Tooltip pattern of the WAI-ARIA Authoring Practices. The text is added to the trigger as `aria-description`, so a screen reader announces it after the trigger's name. Set `decorative` when the text repeats the trigger's accessible name.\n\n`<cf-tooltip>`"},story:{inline:!1,height:`480px`}},confection:{title:`Tooltip`,guidance:`## When to use

- An icon-only control needs its name shown to sighted users, such as "Project settings" on a gear icon.
- A control or term needs one extra short fact that is not needed to complete the task, such as what a figure includes.
- An abbreviation needs its full form, such as "Fiscal year 2026 runs from January 1, 2026 to December 31, 2026".

## When not to use

- The text is needed to complete the task, such as a format rule or a requirement: use the \`hint\` of [\`form-field\`](?path=/docs/components-inputs-form-field--docs).
- The text holds a link, a button, or any other interactive content: use [\`popover\`](?path=/docs/components-overlays-popover--docs) or [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs).
- The text is longer than 1 or 2 short sentences: show it on the page.
- The text is an error or a status: use [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs), [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs), or [\`toast\`](?path=/docs/components-feedback-toast--docs).
- The trigger is not focusable and has no keyboard action. Make the trigger a button or a link first.
- The user opens the text by activating a control: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) for actions or [\`popover\`](?path=/docs/components-overlays-popover--docs) for content.

## Content rules

1. Write 1 short sentence or a phrase, at most 80 characters. Use sentence case.
2. Do not end a phrase with a period. End a full sentence with a period.
3. Do not repeat the visible label of the trigger. An icon-only trigger is the exception: the tooltip shows its name.
4. Do not put required information in a tooltip. A user on a touch screen or a screen magnifier may never see it.
5. Do not start with "Click to" or "Press to". Name the result or the fact.

## Accessibility

- 1.4.13 Content on hover or focus: the tooltip is dismissible with Escape, hoverable because it stays shown while the pointer is on it, and persistent until the user dismisses it or moves away.
- On a touch screen the tooltip opens after a tap on its trigger, while the trigger also does its action, and closes with the next tap anywhere.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on [\`color.background.inverse\`](?path=/story/tokens-colors--all) in both modes.
- 2.1.1 Keyboard: the tooltip shows on keyboard focus.
- 2.4.7 Focus visible: the tooltip does not cover or replace the trigger's focus ring.
- 3.2.1 On focus: showing the tooltip does not change focus or context.
- 4.1.2 Name, role, value: the trigger keeps its own role and name. The tooltip text is its \`aria-description\`. The bubble has \`role="tooltip"\` and is hidden from the accessibility tree because the trigger already carries the text.
- ARIA pattern: Tooltip (WAI-ARIA Authoring Practices).

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): with only an icon, it shows its label in a tooltip.
- [\`button\`](?path=/docs/components-actions-button--docs): a common trigger.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): its hint is for text that is needed to complete the task.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a floating surface that opens on activation and holds actions.`,components:{"cf-tooltip":{attributes:{decorative:`decorative`,delay:`delay`,disabled:`disabled`,open:`open`,placement:`placement`,text:`text`},defaults:{decorative:!1,delay:500,disabled:!1,open:!1,placement:`bottom`,text:``}}},events:[]}}},J={name:`Open below the button`,args:{decorative:!1,delay:500,disabled:!1,open:!0,placement:`bottom`,text:`Exports the 214 findings that match the current filters`,innerHTML:`<cf-button variant="secondary" icon-start="download">Export CSV</cf-button>`},parameters:{confection:{tag:`cf-tooltip`}}},Y={name:`Open above, on a button with only an icon`,args:{decorative:!1,delay:500,disabled:!1,open:!0,placement:`top`,text:`Watch this project`,innerHTML:`<cf-button
  show="icon"
  variant="secondary"
  icon-start="bell"
  label="Watch the project"
  no-tooltip
></cf-button>`},parameters:{confection:{tag:`cf-tooltip`}}},X={name:`Closed, shown on hover`,args:{decorative:!1,delay:200,disabled:!1,open:!1,placement:`bottom`,text:`Opens the billing report`,innerHTML:`<cf-button variant="tertiary">Billing</cf-button>`},parameters:{confection:{tag:`cf-tooltip`}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Open below the button",
  "args": {
    "decorative": false,
    "delay": 500,
    "disabled": false,
    "open": true,
    "placement": "bottom",
    "text": "Exports the 214 findings that match the current filters",
    "innerHTML": "<cf-button variant=\\"secondary\\" icon-start=\\"download\\">Export CSV</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tooltip"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Open above, on a button with only an icon",
  "args": {
    "decorative": false,
    "delay": 500,
    "disabled": false,
    "open": true,
    "placement": "top",
    "text": "Watch this project",
    "innerHTML": "<cf-button\\n  show=\\"icon\\"\\n  variant=\\"secondary\\"\\n  icon-start=\\"bell\\"\\n  label=\\"Watch the project\\"\\n  no-tooltip\\n></cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tooltip"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Closed, shown on hover",
  "args": {
    "decorative": false,
    "delay": 200,
    "disabled": false,
    "open": false,
    "placement": "bottom",
    "text": "Opens the billing report",
    "innerHTML": "<cf-button variant=\\"tertiary\\">Billing</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tooltip"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as confirmation_dialog_stories_exports,d as drawer_stories_exports,v as hover_card_stories_exports,u as init_confirmation_dialog_stories,_ as init_drawer_stories,w as init_hover_card_stories,j as init_modal_dialog_stories,R as init_onboarding_tour_stories,G as init_popover_stories,Q as init_tooltip_stories,T as modal_dialog_stories_exports,M as onboarding_tour_stories_exports,z as popover_stories_exports,K as tooltip_stories_exports};