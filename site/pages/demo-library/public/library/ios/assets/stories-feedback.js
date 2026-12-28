import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function ne(){return(ne=e((()=>{n(),te={render:r,title:`Components/Feedback/Alert banner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},dismissible:{control:`boolean`,name:`dismissible`,description:`Shows a button that dismisses the banner.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},edgeToEdge:{control:`boolean`,name:`edgeToEdge`,description:`For a banner from one edge of the window to the other, such as one above the header: square corners and no line at the end.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The title of the message.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},live:{control:`boolean`,name:`live`,description:`Announces the banner to assistive technology as an alert, in place of a status.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`,`emergency`],name:`variant`,description:`The kind of message: info, success, warning, error, or emergency.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'warning' | 'error' | 'emergency'`},defaultValue:{summary:`"info"`}}},"cf-alert-banner slot ":{name:`default`,description:`The message body.`,control:!1,table:{category:`Slots`}},"cf-alert-banner slot actions":{name:`actions`,description:`Links or buttons for the next step.`,control:!1,table:{category:`Slots`}},"cf-alert-banner event cf-close":{name:`cf-close`,description:`When the user dismisses the banner. Cancelable.`,control:!1,table:{category:`Events`,type:{summary:`{ reason: "close-button"; }`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A message for a whole page or service, full width at the top of the content.

\`<cf-alert-banner>\``},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- Announce planned maintenance, a changed deadline, or a service-wide problem, at the top of the page content.
- Report a company emergency that affects a service the user depends on.
- Show a result that applies to the whole page, such as a completed migration.

## When not to use

- The message is about one section of a page or one form: use [\`callout\`](?path=/docs/components-callouts-callout--docs), [\`warning-callout\`](?path=/docs/components-callouts-warning-callout--docs), or [\`error-callout\`](?path=/docs/components-callouts-error-callout--docs).
- The message is about one field: use [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs).
- The message reports an action the user just took and then goes away: use [\`toast\`](?path=/docs/components-feedback-toast--docs).
- The page has several form errors: use [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs).
- The message needs a decision before the user can continue: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs).

## Content rules

1. Write the heading as a statement of fact: "Scheduled maintenance Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC".
2. Put the date, the time, and the time zone in the heading or the first sentence.
3. State what is affected and what is not affected. Use 1 or 2 sentences.
4. Name the action with a verb: "Read the maintenance notice", "Renew certificate".
5. Use sentence case and plain language. Do not use exclamation marks.
6. Use the emergency variant only for a company emergency. Use error for every other blocking problem.
7. Set \`edge-to-edge\` for a banner that runs from one edge of the window to the other, such as one above the header. Everywhere else the banner is a box with the corners of the brand.

## Accessibility

- 1.4.3 Contrast (minimum): heading, body, and links meet 4.5:1 on every variant in both modes.
- 1.4.1 Use of color: each variant has its own icon shape and a hidden text label ("Information", "Success", "Warning", "Error", "Emergency") that screen readers read first.
- 1.4.11 Non-text contrast: the icon and the close button meet 3:1 against the surface.
- 2.1.1 Keyboard: every action and the close button work with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface. Emergency uses the text color for the ring.
- 2.5.8 Target size (minimum): the close button is 32 px by 32 px.
- 4.1.3 Status messages: role \`status\` for a banner present at load, role \`alert\` for a banner that appears later.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), used only for the \`live\` setting.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs), [\`warning-callout\`](?path=/docs/components-callouts-warning-callout--docs), [\`error-callout\`](?path=/docs/components-callouts-error-callout--docs): the same family, for a section of a page.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a message about an action that just happened.
- [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs): the list of errors on a form page.
- [\`button\`](?path=/docs/components-actions-button--docs), [\`link\`](?path=/docs/components-actions-link--docs): the actions inside the banner.`,components:{"cf-alert-banner":{attributes:{dismissible:`dismissible`,edgeToEdge:`edge-to-edge`,heading:`heading`,live:`live`,variant:`variant`},defaults:{dismissible:!1,edgeToEdge:!1,heading:``,live:!1,variant:`info`}}},events:[`cf-close`]}}},i={name:`Information with a link`,args:{dismissible:!0,edgeToEdge:!1,heading:`Scheduled maintenance Saturday, 6:00 to 9:00 a.m. UTC`,live:!1,variant:`info`,innerHTML:`The request portal is unavailable during this time. Workloads that are already
running are not affected.<a slot="actions" href="#notice">Read the maintenance
notice</a>`},parameters:{confection:{tag:`cf-alert-banner`}}},a={name:`Warning that is announced`,args:{dismissible:!1,edgeToEdge:!1,heading:`Certificate expires in 14 days`,live:!0,variant:`warning`,innerHTML:`The TLS certificate for storefront-prod expires on November 13. Renew it before
then to avoid an outage.<a slot="actions" href="#renew">Renew certificate</a>`},parameters:{confection:{tag:`cf-alert-banner`}}},o={name:`Error without actions`,args:{dismissible:!1,edgeToEdge:!1,heading:`Billing is detached from 3 projects`,live:!1,variant:`error`,innerHTML:`Workloads in these projects cannot start new resources until a billing account
is linked again.`},parameters:{confection:{tag:`cf-alert-banner`}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Information with a link",
  "args": {
    "dismissible": true,
    "edgeToEdge": false,
    "heading": "Scheduled maintenance Saturday, 6:00 to 9:00 a.m. UTC",
    "live": false,
    "variant": "info",
    "innerHTML": "The request portal is unavailable during this time. Workloads that are already\\nrunning are not affected.<a slot=\\"actions\\" href=\\"#notice\\">Read the maintenance\\nnotice</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-alert-banner"
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Warning that is announced",
  "args": {
    "dismissible": false,
    "edgeToEdge": false,
    "heading": "Certificate expires in 14 days",
    "live": true,
    "variant": "warning",
    "innerHTML": "The TLS certificate for storefront-prod expires on November 13. Renew it before\\nthen to avoid an outage.<a slot=\\"actions\\" href=\\"#renew\\">Renew certificate</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-alert-banner"
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Error without actions",
  "args": {
    "dismissible": false,
    "edgeToEdge": false,
    "heading": "Billing is detached from 3 projects",
    "live": false,
    "variant": "error",
    "innerHTML": "Workloads in these projects cannot start new resources until a billing account\\nis linked again."
  },
  "parameters": {
    "confection": {
      "tag": "cf-alert-banner"
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var re=t({Sample1:()=>c,Sample2:()=>l,Sample3:()=>u,__namedExportsOrder:()=>d,default:()=>ie}),ie,c,l,u,d;function ae(){return(ae=e((()=>{n(),ie={render:r,title:`Components/Feedback/Empty state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},bordered:{control:`boolean`,name:`bordered`,description:`Draws a border around the empty state.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The title of the empty state.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon in the circle.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "language" | "calendar" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`"folder"`}}},"cf-empty-state slot ":{name:`default`,description:`The text: why the area is empty and what happens next, in 1 or 2 sentences.`,control:!1,table:{category:`Slots`}},"cf-empty-state slot actions":{name:`actions`,description:`The buttons: one primary action and one tertiary link.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An empty state tells the user why a list, table, or page has nothing to show and what to do next. The title is an attribute. The text is the content between the tags. The buttons go in the `actions` slot.\n\n`<cf-empty-state>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- First use: the user has not created anything yet, such as a new account with no projects.
- Cleared: the user has finished all the work, such as an approval queue with nothing waiting.
- Nothing shared yet: the content exists but the user cannot see any of it yet.

## When not to use

- A search or filter matched nothing: use [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs), which offers to change the search.
- The content failed to load: use [\`error-state\`](?path=/docs/components-feedback-error-state--docs).
- The content is still loading: use [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs).
- The user lacks permission for the whole page: use [\`restricted-access-notice\`](?path=/docs/components-callouts-restricted-access-notice--docs).

## Content rules

1. The title is the \`heading\` attribute. It states the fact: "You have no service projects yet", "No approvals waiting". Never "Nothing here!" or "Oops".
2. The text is the content between the tags. It says why and what happens next, with real figures: "Most requests are approved within 2 business days."
3. The primary action names the thing to create: "Request a project".
4. Do not blame the user, and do not use humor or exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: the empty state is a [\`section\`](?path=/docs/components-content-section--docs) labelled by its title, and the title is a real heading at the right level for the page. The \`heading-level\` attribute (1 to 6, default 2) sets the level.
- 1.1.1 Non-text content: the art is decoration (\`aria-hidden="true"\`); the title carries the meaning.
- 4.1.3 Status messages: when a user action empties a list (for example, approving the last request), announce the title once through the page's polite status region.
- ARIA pattern: None.

## Related items

- [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs), [\`error-state\`](?path=/docs/components-feedback-error-state--docs), [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs): other reasons for no content.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): shows its own empty message, which follows these content rules.
- [\`button\`](?path=/docs/components-actions-button--docs): the actions.`,components:{"cf-empty-state":{attributes:{bordered:`bordered`,heading:`heading`,headingLevel:`heading-level`,iconName:`icon-name`},defaults:{bordered:!1,heading:``,headingLevel:2,iconName:`folder`}}},events:[]}}},c={name:`First use with an action`,args:{bordered:!1,heading:`You have no projects yet`,headingLevel:2,iconName:`cloud`,innerHTML:`A project holds the resources for one workload in one environment. Request your
first project and the records team sets it up within 2 business
days.<cf-button slot="actions">Request a
project</cf-button><a slot="actions" href="#guide">Read the guide</a>`},parameters:{confection:{tag:`cf-empty-state`}}},l={name:`Cleared list with a border`,args:{bordered:!0,heading:`No approvals waiting`,headingLevel:2,iconName:`success`,innerHTML:`You have approved or returned every request assigned to you. New requests appear
here and arrive by email.<a slot="actions" href="#history">View approval
history</a>`},parameters:{confection:{tag:`cf-empty-state`}}},u={name:`Nothing shared yet`,args:{bordered:!0,heading:`No budgets are shared with you`,headingLevel:3,iconName:`lock`,innerHTML:`Budgets appear here when a project owner adds you as a viewer. Ask the owner of
the project.`},parameters:{confection:{tag:`cf-empty-state`}}},d=[`Sample1`,`Sample2`,`Sample3`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "First use with an action",
  "args": {
    "bordered": false,
    "heading": "You have no projects yet",
    "headingLevel": 2,
    "iconName": "cloud",
    "innerHTML": "A project holds the resources for one workload in one environment. Request your\\nfirst project and the records team sets it up within 2 business\\ndays.<cf-button slot=\\"actions\\">Request a\\nproject</cf-button><a slot=\\"actions\\" href=\\"#guide\\">Read the guide</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-empty-state"
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Cleared list with a border",
  "args": {
    "bordered": true,
    "heading": "No approvals waiting",
    "headingLevel": 2,
    "iconName": "success",
    "innerHTML": "You have approved or returned every request assigned to you. New requests appear\\nhere and arrive by email.<a slot=\\"actions\\" href=\\"#history\\">View approval\\nhistory</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-empty-state"
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Nothing shared yet",
  "args": {
    "bordered": true,
    "heading": "No budgets are shared with you",
    "headingLevel": 3,
    "iconName": "lock",
    "innerHTML": "Budgets appear here when a project owner adds you as a viewer. Ask the owner of\\nthe project."
  },
  "parameters": {
    "confection": {
      "tag": "cf-empty-state"
    }
  }
}`,...u.parameters?.docs?.source}}}})))()}var oe=t({Sample1:()=>f,Sample2:()=>p,Sample3:()=>m,__namedExportsOrder:()=>ce,default:()=>se}),se,f,p,m,ce;function h(){return(h=e((()=>{n(),se={render:r,title:`Components/Feedback/Error state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The title of the error state.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number | null`}}},reference:{control:`text`,name:`reference`,description:`The reference code that the user can give to support.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},retrying:{control:`boolean`,name:`retrying`,description:`Shows that the retry is running, and blocks the Try again button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},statusHref:{control:`text`,name:`statusHref`,description:`The address of the link to the status of the service.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#status"`}}},time:{control:`text`,name:`time`,description:`The time of the error.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`region`,`page`],name:`variant`,description:"The kind of error: `region` for one area of a page, or `page` for the whole page.",table:{category:`Settings`,type:{summary:`'region' | 'page'`},defaultValue:{summary:`"region"`}}},"cf-error-state slot ":{name:`default`,description:`The text: whether the data is safe and what the user can do.`,control:!1,table:{category:`Slots`}},"cf-error-state event retry":{name:`retry`,description:"The user selected Try again. The page repeats the request and sets `retrying` while it runs.",control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An error state tells the user that content failed to load, whether their data is safe, and how to try again or get help. The title, the reference code, and the time are attributes. The text is the content between the tags. The tag draws the Try again button and the Check service status link. A `region` error is announced as an alert. A `page` error is not, and its heading is a level 1 heading unless `heading-level` says otherwise.\n\n`<cf-error-state>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A request for the content of a page or region failed because of a network, server, or timeout problem.
- A region of a page failed while the rest of the page loaded, such as one card on a dashboard.
- A whole page failed to load after the portal frame loaded.

## When not to use

- The user entered invalid data in a form: use [\`error-summary\`](?path=/docs/components-inputs-error-summary--docs) and [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs).
- A page address does not exist, the server failed, or the service is down for the whole portal: use [\`error-page\`](?path=/docs/components-page-error-page--docs).
- The user lacks access: use [\`restricted-access-notice\`](?path=/docs/components-callouts-restricted-access-notice--docs).
- The request worked and returned nothing: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs) or [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs).
- A message about an action the user just took that failed and needs no layout change: use [\`toast\`](?path=/docs/components-feedback-toast--docs) or [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. The title is the \`heading\` attribute. It says what failed, in the user's words: "We could not load the budget summary". Never "Error", "Oops", or "Something went wrong".
2. The text is the content between the tags. It says whether the user's data is safe only when that is true: "Your data is safe. Nothing was changed." Never promise safety that the team cannot verify. When unknown, say what the user can check: "We could not confirm that your changes were saved. Check the project list before you submit again."
3. The text gives 1 next step with a real figure when one exists: "Try again in a few minutes. If the problem continues, contact the Example Company support team."
4. The button reads "Try again". The help link names its target: "Check service status" or "Contact the support team".
5. The reference code follows the text "Reference code" and a time with its time zone: "Reference code 7F3K-92QD at 14:32 UTC". The code is monospaced text the user can select and copy.
6. Do not show stack traces, status codes alone, internal host names, or request bodies.
7. Do not blame the user, and do not use humor or exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: the error state is a [\`section\`](?path=/docs/components-content-section--docs) labelled by its title. The title is a real heading at the right level for the page. The \`heading-level\` attribute (1 to 6) sets the level: 2 by default for the region variant and 1 for the page variant.
- 1.4.1 Use of color: the icon shape and the title say that this is an error. Color is not the only cue.
- 1.1.1 Non-text content: the art is decoration (\`aria-hidden="true"\`).
- 4.1.3 Status messages: a region error uses \`role="alert"\`. Recovery is announced once through the polite status region.
- 2.4.3 Focus order: after a successful retry, focus moves to the heading of the loaded region. After a failed retry, focus stays on "Try again".
- 3.3.1 Error identification: the title names the item that failed.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), used for the region variant.

## Related items

- [\`error-page\`](?path=/docs/components-page-error-page--docs): the full-page version for 404, 500, and 503.
- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs), [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs), [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs): other reasons for no content.
- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the status entry that explains a wider failure.
- [\`button\`](?path=/docs/components-actions-button--docs), [\`link\`](?path=/docs/components-actions-link--docs): the actions.`,components:{"cf-error-state":{attributes:{heading:`heading`,headingLevel:`heading-level`,reference:`reference`,retrying:`retrying`,statusHref:`status-href`,time:`time`,variant:`variant`},defaults:{heading:``,reference:``,retrying:!1,statusHref:`#status`,time:``,variant:`region`}}},events:[`retry`]}}},f={name:`Region error with a reference`,args:{heading:`We could not load the budget summary`,reference:`7F3K-92QD`,retrying:!1,statusHref:`#status`,time:`14:32 UTC`,variant:`region`,innerHTML:`Your data is safe and nothing was changed. Try again in a few minutes. If the
problem continues, contact the records team.`},parameters:{confection:{tag:`cf-error-state`}}},p={name:`Page error`,args:{heading:`We could not load your projects`,reference:``,retrying:!1,statusHref:`#status`,time:``,variant:`page`,innerHTML:`Your projects and their settings are safe. Try again in a few minutes. If the
problem continues, contact the records team and give them the reference code.`},parameters:{confection:{tag:`cf-error-state`}}},m={name:`Retrying after a failed save`,args:{heading:`We could not save your changes`,reference:`Q82M-41TB`,retrying:!0,statusHref:`#status`,time:``,variant:`region`,innerHTML:`Your changes are not saved. They stay on this page, so you can try again without
entering them a second time.`},parameters:{confection:{tag:`cf-error-state`}}},ce=[`Sample1`,`Sample2`,`Sample3`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Region error with a reference",
  "args": {
    "heading": "We could not load the budget summary",
    "reference": "7F3K-92QD",
    "retrying": false,
    "statusHref": "#status",
    "time": "14:32 UTC",
    "variant": "region",
    "innerHTML": "Your data is safe and nothing was changed. Try again in a few minutes. If the\\nproblem continues, contact the records team."
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-state"
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Page error",
  "args": {
    "heading": "We could not load your projects",
    "reference": "",
    "retrying": false,
    "statusHref": "#status",
    "time": "",
    "variant": "page",
    "innerHTML": "Your projects and their settings are safe. Try again in a few minutes. If the\\nproblem continues, contact the records team and give them the reference code."
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-state"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Retrying after a failed save",
  "args": {
    "heading": "We could not save your changes",
    "reference": "Q82M-41TB",
    "retrying": true,
    "statusHref": "#status",
    "time": "",
    "variant": "region",
    "innerHTML": "Your changes are not saved. They stay on this page, so you can try again without\\nentering them a second time."
  },
  "parameters": {
    "confection": {
      "tag": "cf-error-state"
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}var le=t({Sample1:()=>_,Sample2:()=>v,Sample3:()=>y,__namedExportsOrder:()=>ue,default:()=>g}),g,_,v,y,ue;function de(){return(de=e((()=>{n(),g={render:r,title:`Components/Feedback/Feedback widget`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},answer:{control:`select`,options:[``,`yes`,`no`],name:`answer`,description:`The answer that was chosen: yes or no.`,table:{category:`Settings`,type:{summary:`'' | 'yes' | 'no'`},defaultValue:{summary:`""`}}},commentOn:{control:`select`,options:[`no`,`both`,`none`],name:`commentOn`,description:`Which answers lead to a comment field: no, both, or none.`,table:{category:`Settings`,type:{summary:`'no' | 'both' | 'none'`},defaultValue:{summary:`"no"`}}},maxlength:{control:`number`,name:`maxlength`,description:`The most characters the comment accepts.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`500`}}},question:{control:`text`,name:`question`,description:'The question the widget asks. Without it, the text `pageHelpful` of the language of the page: "Was this page helpful?" in English.',table:{category:`Settings`,type:{summary:`string`}}},state:{control:`select`,options:[`initial`,`comment`,`sent`],name:`state`,description:`The step of the widget: initial, comment, or sent.`,table:{category:`Settings`,type:{summary:`'initial' | 'comment' | 'sent'`},defaultValue:{summary:`"initial"`}}},"cf-feedback-widget event cf-feedback":{name:`cf-feedback`,description:"When the user sends feedback. `detail` is `{ helpful: boolean, comment: string }`.",control:!1,table:{category:`Events`,type:{summary:`{ helpful: boolean; comment: string; }`}}},"cf-feedback-widget method reset":{name:`reset`,description:`Returns the widget to its first state, for a new page.`,control:!1,table:{category:`Methods`,type:{summary:`reset() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'Asks "Was this page helpful?" with Yes and No buttons, then collects an optional comment. It fires `cf-feedback` and shows a thank-you message. It does not send anything itself.\n\n`<cf-feedback-widget>`'},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- At the end of a content page, a guide, or a service page, to learn whether it helped.
- The consumer has a place to send short feedback.

## When not to use

- You need a rating scale or a survey: use a form.
- The user reports a problem that needs a reply: link to a contact form.
- The page is a transaction confirmation: ask in a follow-up email.

## Content rules

1. The question is a yes or no question about the page: "Was this page helpful?".
2. The comment label for No is "How can we improve this page?". The hint warns about personal information.
3. The thank-you message is "Thank you for your feedback." It makes no promise of a reply.
4. Use sentence case.

## Accessibility

- 1.3.1 Info and relationships: the buttons sit in a \`fieldset\` named by its \`legend\`.
- 1.4.1 Use of color: the pressed button has a check icon and a heavier border.
- 2.1.1 Keyboard: every control works from the keyboard.
- 2.4.3 Focus order: focus moves to the comment field when it opens and to the thank-you message when it replaces the controls.
- 3.3.2 Labels or instructions: the comment field has a label and a hint.
- 4.1.2 Name, role, value: the buttons set \`aria-pressed\`.
- 4.1.3 Status messages: the thank-you message is in a \`role="status"\` region.

## Related items

- [\`textarea\`](?path=/docs/components-inputs-textarea--docs): the comment field.
- [\`button\`](?path=/docs/components-actions-button--docs): the buttons.
- [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs), [\`toast\`](?path=/docs/components-feedback-toast--docs): other ways to confirm.`,components:{"cf-feedback-widget":{attributes:{answer:`answer`,commentOn:`comment-on`,maxlength:`maxlength`,question:`question`,state:`state`},defaults:{answer:``,commentOn:`no`,maxlength:500,state:`initial`}}},events:[`cf-feedback`]}}},_={name:`Default question`,args:{answer:``,commentOn:`no`,maxlength:500,state:`initial`,innerHTML:``},parameters:{confection:{tag:`cf-feedback-widget`}}},v={name:`Own question, comment on both answers`,args:{answer:``,commentOn:`both`,maxlength:300,state:`initial`,question:`Did this guide answer your question?`,innerHTML:``},parameters:{confection:{tag:`cf-feedback-widget`}}},y={name:`Asking for a comment after No`,args:{answer:`no`,commentOn:`no`,maxlength:200,state:`comment`,question:`Was this page helpful?`,innerHTML:``},parameters:{confection:{tag:`cf-feedback-widget`}}},ue=[`Sample1`,`Sample2`,`Sample3`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Default question",
  "args": {
    "answer": "",
    "commentOn": "no",
    "maxlength": 500,
    "state": "initial",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-feedback-widget"
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Own question, comment on both answers",
  "args": {
    "answer": "",
    "commentOn": "both",
    "maxlength": 300,
    "state": "initial",
    "question": "Did this guide answer your question?",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-feedback-widget"
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Asking for a comment after No",
  "args": {
    "answer": "no",
    "commentOn": "no",
    "maxlength": 200,
    "state": "comment",
    "question": "Was this page helpful?",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-feedback-widget"
    }
  }
}`,...y.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>nt,default:()=>tt}),tt,b,x,S,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,title:`Components/Feedback/Inline message`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`The text of the action link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},actionHref:{control:`text`,name:`actionHref`,description:`The address of the action link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},live:{control:`select`,options:[``,`status`,`alert`],name:`live`,description:"The live region role: `status`, or `alert` for an error. Set it when the message appears after the page has loaded.",table:{category:`Settings`,type:{summary:`'' | 'status' | 'alert'`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`],name:`variant`,description:`The kind of message: info, success, warning, or error.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'warning' | 'error'`},defaultValue:{summary:`"info"`}}},"cf-inline-message slot ":{name:`default`,description:`The sentence.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An inline message states one short fact or result inside a card, a panel, or a table cell. The sentence is the content between the tags. The optional action is a link: its text is `action` and its target is `action-href`. Set `live` to `status`, or to `alert` for an error, when the message appears after the page has loaded.\n\n`<cf-inline-message>`"},story:{inline:!1,height:`320px`}},confection:{guidance:'## When to use\n\n- A card or table row needs a short note about its own content, such as "Budget updated 2 hours ago".\n- A row has a problem that needs one sentence and one link, such as "Billing link failed. Retry".\n- A panel confirms a small result, such as "Settings saved".\n\n## When not to use\n\n- The message needs a title, several sentences, or a list: use [`callout`](?path=/docs/components-callouts-callout--docs), [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs), or [`error-callout`](?path=/docs/components-callouts-error-callout--docs).\n- The message is about one form field: use [`inline-validation-message`](?path=/docs/components-feedback-inline-validation-message--docs).\n- The message applies to the whole page or site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The message reports an action that just finished and then goes away: use [`toast`](?path=/docs/components-feedback-toast--docs).\n- The message shows the live state of a service: use [`status-indicator`](?path=/docs/components-feedback-status-indicator--docs).\n\n## Content rules\n\n1. Write one sentence in sentence case. A final period is optional, and the same across a page.\n2. Say what happened or what is true, then what to do: "Billing link failed. Retry".\n3. Name the action with a verb: "Retry", "View budget".\n4. Do not repeat the variant in the text. The icon and the hidden prefix carry it.\n5. Use at most 1 inline message in a card. Use [`callout`](?path=/docs/components-callouts-callout--docs) for more.\n\n## Accessibility\n\n- 1.4.1 Use of color: the icon shape and the hidden prefix give the variant. The color adds to them.\n- 1.4.3 Contrast (minimum): the text meets 4.5:1 on each surface in both modes.\n- 1.4.11 Non-text contrast: the icon and the border meet 3:1.\n- 4.1.3 Status messages: `role="alert"` for an error message that appears after load, `role="status"` for the others. A message that is on the page at load has no role. The page sets the role with the `live` attribute (`alert` or `status`), because the tag puts the role on its own surface.\n- 2.5.8 Target size (minimum): the action is at least 24 px tall.\n- 1.3.1 Info and relationships: the icon is decoration (`aria-hidden="true"`).\n\n## Related items\n\n- [`callout`](?path=/docs/components-callouts-callout--docs), [`warning-callout`](?path=/docs/components-callouts-warning-callout--docs), [`error-callout`](?path=/docs/components-callouts-error-callout--docs): larger messages in the flow of a page.\n- [`inline-validation-message`](?path=/docs/components-feedback-inline-validation-message--docs): a message for one field.\n- [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.\n- [`toast`](?path=/docs/components-feedback-toast--docs): a message that goes away.\n- [`status-indicator`](?path=/docs/components-feedback-status-indicator--docs): a live status.',components:{"cf-inline-message":{attributes:{action:`action`,actionHref:`action-href`,live:`live`,variant:`variant`},defaults:{action:``,actionHref:`#`,live:``,variant:`info`}}},events:[]}}},b={name:`Information`,args:{action:``,actionHref:`#`,live:``,variant:`info`,innerHTML:`Costs update once a day at 02:00 UTC.`},parameters:{confection:{tag:`cf-inline-message`}}},x={name:`Success with an action`,args:{action:`View the report`,actionHref:`#report`,live:`status`,variant:`success`,innerHTML:`Budget saved for storefront-prod.`},parameters:{confection:{tag:`cf-inline-message`}}},S={name:`Error that is announced`,args:{action:`Try again`,actionHref:`#retry`,live:`alert`,variant:`error`,innerHTML:`The budget could not be saved.`},parameters:{confection:{tag:`cf-inline-message`}}},nt=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Information",
  "args": {
    "action": "",
    "actionHref": "#",
    "live": "",
    "variant": "info",
    "innerHTML": "Costs update once a day at 02:00 UTC."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-message"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Success with an action",
  "args": {
    "action": "View the report",
    "actionHref": "#report",
    "live": "status",
    "variant": "success",
    "innerHTML": "Budget saved for storefront-prod."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-message"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Error that is announced",
  "args": {
    "action": "Try again",
    "actionHref": "#retry",
    "live": "alert",
    "variant": "error",
    "innerHTML": "The budget could not be saved."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-message"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>C,Sample2:()=>w,Sample3:()=>T,__namedExportsOrder:()=>ot,default:()=>at}),at,C,w,T,ot;function st(){return(st=e((()=>{n(),at={render:r,title:`Components/Feedback/Inline validation message`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},variant:{control:`select`,options:[`error`,`success`],name:`variant`,description:`The kind of message: error or success.`,table:{category:`Settings`,type:{summary:`'error' | 'success'`},defaultValue:{summary:`"error"`}}},"cf-inline-validation-message slot ":{name:`default`,description:`The message: the problem and the fix, in one sentence.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An inline validation message states what is wrong with one answer and how to fix it, next to that answer. The message is the content between the tags. Give the tag an `id` and name it in the `aria-describedby` of the control.\n\n`<cf-inline-validation-message>`"},story:{inline:!1,height:`320px`}},confection:{guidance:'## When to use\n\n- An answer in a form fails a check after the user submits or leaves the step.\n- Confirm that an answer passed a check the user is waiting on, such as "This project name is available". Use the success variant.\n\n## When not to use\n\n- The problem concerns the whole form or the page: use [`error-summary`](?path=/docs/components-inputs-error-summary--docs) or [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The text helps before the user answers: use the `hint` part of [`form-field`](?path=/docs/components-inputs-form-field--docs).\n\n## Content rules\n\n1. State the problem and the fix in one sentence with no final period: "Enter a project name that uses only lowercase letters, numbers, and hyphens". The sentence is the content between the tags.\n2. Start with a verb when the user must act: "Enter", "Select", "Choose".\n3. Use the same words in the field message and in the [`error-summary`](?path=/docs/components-inputs-error-summary--docs) link.\n4. Do not blame the user: never "Invalid input" or "You entered".\n\n## Accessibility\n\n- 3.3.1 Error identification: the message names the field\'s problem in text.\n- 3.3.3 Error suggestion: the message states the fix.\n- 1.4.1 Use of color: an icon and the hidden "Error:" prefix carry the type.\n- 1.4.3 Contrast (minimum): the text meets 4.5:1 on the surface in both modes.\n- The control joins the message with `aria-describedby` and sets `aria-invalid="true"`. The `id` of the control\'s message is on the `cf-inline-validation-message` tag.\n- ARIA pattern: None. Do not add `role="alert"`: the [`error-summary`](?path=/docs/components-inputs-error-summary--docs) announces errors after submit.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): holds the message as its `error` part.\n- [`error-summary`](?path=/docs/components-inputs-error-summary--docs): lists every message at the top of the form.\n- [`text-input`](?path=/docs/components-inputs-text-input--docs), [`select`](?path=/docs/components-inputs-select--docs), [`checkbox`](?path=/docs/components-inputs-checkbox--docs), [`radio-group`](?path=/docs/components-inputs-radio-group--docs): controls that show the message.',components:{"cf-inline-validation-message":{attributes:{variant:`variant`},defaults:{variant:`error`}}},events:[]}}},C={name:`Error`,args:{variant:`error`,innerHTML:`Enter a project name of 3 to 30 characters.`},parameters:{confection:{tag:`cf-inline-validation-message`}}},w={name:`Success`,args:{variant:`success`,innerHTML:`The name storefront-prod is available.`},parameters:{confection:{tag:`cf-inline-validation-message`}}},T={name:`Error about a format`,args:{variant:`error`,innerHTML:`Use lowercase letters, numbers, and hyphens only.`},parameters:{confection:{tag:`cf-inline-validation-message`}}},ot=[`Sample1`,`Sample2`,`Sample3`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Error",
  "args": {
    "variant": "error",
    "innerHTML": "Enter a project name of 3 to 30 characters."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-validation-message"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Success",
  "args": {
    "variant": "success",
    "innerHTML": "The name storefront-prod is available."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-validation-message"
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Error about a format",
  "args": {
    "variant": "error",
    "innerHTML": "Use lowercase letters, numbers, and hyphens only."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-validation-message"
    }
  }
}`,...T.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>E,Sample2:()=>D,Sample3:()=>O,__namedExportsOrder:()=>k,default:()=>lt}),lt,E,D,O,k;function A(){return(A=e((()=>{n(),lt={render:r,title:`Components/Feedback/Live region announcer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},"cf-live-region-announcer event cf-announce":{name:`cf-announce`,description:"When a message is written to a region. `detail.message` and `detail.politeness`.",control:!1,table:{category:`Events`,type:{summary:`{ message: string; politeness: Politeness; }`}}},"cf-live-region-announcer method announce":{name:`announce`,description:`Queues a message on the region for its politeness and returns at once, without waiting for the queue to drain. An unknown politeness is read as polite.`,control:!1,table:{category:`Methods`,type:{summary:`announce(message: string, politeness?: string) => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Announces short messages to screen readers through two visually hidden live regions. Place one on the page, near the end of the body, or call the `announce` function of `live-region-announcer.helpers` and the first call places it.\n\n`<cf-live-region-announcer>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A component changes something on screen and the user cannot see it with a screen reader, such as a copied value, a saved draft, or an export that started.
- Several components on one page need to announce through one shared place.

## When not to use

- The message is also shown as text on the page that the user can reach: put \`role="status"\` on that text.
- The message is about one form field: use [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs).
- The message needs a decision or an action: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) or [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs).
- The message is long, or has links: show it on the page.

## Content rules

1. Write one short sentence: "Copied", "Draft saved", "Preparing export".
2. State the result. Do not announce what the screen already says to a screen reader through focus.
3. Use sentence case and no final period for 1 to 3 words. Use a final period for a full sentence.
4. Use assertive only for failures and time limits.
5. Do not include personal information in a message.

## Accessibility

- 4.1.3 Status messages: the polite region has \`role="status"\`, and the assertive region has \`role="alert"\`. Both set \`aria-atomic="true"\`.
- 1.3.1 Info and relationships: a change that sighted users see is also available as text to assistive technology.
- 2.2.1 Timing adjustable: a message is not the only way to learn of a time limit.
- Both regions exist before any text is set, so announcements are not lost.
- ARIA pattern: ARIA live regions (WAI-ARIA 1.2 \`status\` and \`alert\` roles).

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs), when it copies, [\`combo-button\`](?path=/docs/components-actions-combo-button--docs), when it is busy, [\`toast\`](?path=/docs/components-feedback-toast--docs): announce through this component.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a visible message that also reaches screen readers.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message that stays on the page.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): a message about one field.`,components:{"cf-live-region-announcer":{attributes:{},defaults:{}}},events:[`cf-announce`]}}},E={name:`Announcer on the page`,args:{innerHTML:`<p>
  An announcer is on this page. It draws nothing: it reads messages to people
  who use a screen reader.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},D={name:`Announcer beside content`,args:{innerHTML:`<p>
  12 results for "firewall". The announcer below this line reads the count aloud
  and draws nothing.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Announcer with a status line`,args:{innerHTML:`<p role="status">Saved 3 changes.</p>
<p>
  The announcer below this line reads the same words aloud and draws nothing.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k=[`Sample1`,`Sample2`,`Sample3`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Announcer on the page",
  "args": {
    "innerHTML": "<p>\\n  An announcer is on this page. It draws nothing: it reads messages to people\\n  who use a screen reader.\\n</p>\\n<cf-live-region-announcer></cf-live-region-announcer>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Announcer beside content",
  "args": {
    "innerHTML": "<p>\\n  12 results for \\"firewall\\". The announcer below this line reads the count aloud\\n  and draws nothing.\\n</p>\\n<cf-live-region-announcer></cf-live-region-announcer>"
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
  "name": "Announcer with a status line",
  "args": {
    "innerHTML": "<p role=\\"status\\">Saved 3 changes.</p>\\n<p>\\n  The announcer below this line reads the same words aloud and draws nothing.\\n</p>\\n<cf-live-region-announcer></cf-live-region-announcer>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...O.parameters?.docs?.source}}}})))()}var ut=t({Sample1:()=>M,Sample2:()=>N,Sample3:()=>P,__namedExportsOrder:()=>dt,default:()=>j}),j,M,N,P,dt;function en(){return(en=e((()=>{n(),j={render:r,title:`Components/Feedback/Loading state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'What is loading, as a message for screen readers. Without it, the text `loadingContent` of the language of the page: "Loading content" in English.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Shows the placeholder shapes in place of the content. Set it while the request runs.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},shape:{control:`select`,options:[`cards`,`table`,`detail`],name:`shape`,description:`The layout of the placeholder shapes: cards, table, or detail.`,table:{category:`Settings`,type:{summary:`'cards' | 'table' | 'detail'`},defaultValue:{summary:`"cards"`}}},"cf-loading-state slot ":{name:`default`,description:"The loaded content. It does not show while `loading` is set.",control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A loading state shows placeholder shapes in the layout of the content while the content loads, and the content itself after that. Set `loading` while the request runs, and remove it when the content arrives. The region is marked busy while it loads, the shapes are hidden from assistive technology, and a hidden status message names what loads.\n\n`<cf-loading-state>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A region of a page waits more than 300 ms for data: a table, a list of cards, a detail panel, a chart.
- A button starts an action that takes more than 300 ms and the user waits for the result.
- A job has a known length, such as an export or a migration, and the user can watch it.

## When not to use

- The wait is shorter than 300 ms: show nothing. A flash of placeholder is slower to read than the content.
- The request failed or timed out: use [\`error-state\`](?path=/docs/components-feedback-error-state--docs).
- The request returned nothing: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs) or [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs).
- The whole portal is unavailable: use [\`error-page\`](?path=/docs/components-page-error-page--docs).
- A job runs in the background and the user can leave: use [\`toast\`](?path=/docs/components-feedback-toast--docs) to report the result.

## Content rules

1. The hidden status is the \`label\` attribute. It names what loads: "Loading projects", "Loading the budget summary". Never "Loading" alone.
2. A progress bar label names the job and its state: "Exporting 1,240 findings". The value text gives the percentage: "62%".
3. When the job finishes, say what the user can do: "Export ready. Download findings-2026-10-30.csv."
4. A button label stays the same while its spinner shows. Do not change "Request a project" to "Loading".
5. Do not use humor, tips, or quotations in a loading state.

## Accessibility

- 4.1.3 Status messages: the loading and loaded messages use a polite status region, announced once each.
- 1.3.1 Info and relationships: \`aria-busy="true"\` on the region tells assistive technology that content is updating.
- 2.2.2 Pause, stop, hide: the shimmer stops under \`prefers-reduced-motion: reduce\`, and a skeleton never shows for more than 30 seconds.
- 2.3.1 Three flashes: the shimmer is a slow gradient and does not flash.
- 1.4.11 Non-text contrast: the skeleton is decoration and is exempt. The progress bar meets 3:1.
- 2.4.3 Focus order: focus does not move when content replaces the skeleton, unless the user's action started the load.
- ARIA pattern: None. [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) follows the Progressbar role.

## Related items

- [\`skeleton-shape\`](?path=/docs/components-media-skeleton-shape--docs): draws every placeholder shape, including the shimmer.
- [\`error-state\`](?path=/docs/components-feedback-error-state--docs): replaces the skeleton when the request fails.
- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs), [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs): replace the skeleton when the request returns nothing.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): the indicator for a job with a known length.
- [\`button\`](?path=/docs/components-actions-button--docs): the loading state with a spinner.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): shows skeleton rows with its \`loading\` setting.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): reports the result of a job the user left.`,components:{"cf-loading-state":{attributes:{label:`label`,loading:`loading`,shape:`shape`},defaults:{loading:!1,shape:`cards`}}},events:[]}}},M={name:`Cards loading`,args:{loading:!0,shape:`cards`,label:`Loading projects`,innerHTML:`<p>Projects</p>`},parameters:{confection:{tag:`cf-loading-state`}}},N={name:`Table loading`,args:{loading:!0,shape:`table`,label:`Loading findings`,innerHTML:`<p>Findings</p>`},parameters:{confection:{tag:`cf-loading-state`}}},P={name:`Loaded content`,args:{loading:!1,shape:`detail`,innerHTML:`<p>Project storefront-prod has 14 workloads and 3 open findings.</p>`},parameters:{confection:{tag:`cf-loading-state`}}},dt=[`Sample1`,`Sample2`,`Sample3`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Cards loading",
  "args": {
    "loading": true,
    "shape": "cards",
    "label": "Loading projects",
    "innerHTML": "<p>Projects</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-loading-state"
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Table loading",
  "args": {
    "loading": true,
    "shape": "table",
    "label": "Loading findings",
    "innerHTML": "<p>Findings</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-loading-state"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Loaded content",
  "args": {
    "loading": false,
    "shape": "detail",
    "innerHTML": "<p>Project storefront-prod has 14 workloads and 3 open findings.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-loading-state"
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}var tn=t({Sample1:()=>F,Sample2:()=>I,Sample3:()=>L,__namedExportsOrder:()=>rn,default:()=>nn}),nn,F,I,L,rn;function an(){return(an=e((()=>{n(),nn={render:r,title:`Components/Feedback/No results state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},filters:{control:`object`,name:`filters`,description:`The filters that are set, as a list of names.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},noun:{control:`text`,name:`noun`,description:'The name of the things that were not found, such as results or orders. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},query:{control:`text`,name:`query`,description:`The text that was searched for.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},searched:{control:`text`,name:`searched`,description:`What was searched, shown when no filters are set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},suggestions:{control:`object`,name:`suggestions`,description:`Suggestions to show, as a list.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-no-results-state slot actions":{name:`actions`,description:`Extra buttons beside the Clear button.`,control:!1,table:{category:`Slots`}},"cf-no-results-state event clear":{name:`clear`,description:`The user selected Clear search or Clear filters. The page resets the search and the filters.`,control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A no results state tells the user that a search or a set of filters matched nothing, and offers to change them. The tag builds the title, the text, the list of fixes, and the Clear button from `noun`, `query`, and `filters`. A query is shown as typed and cut at 60 characters. The `actions` slot holds extra buttons beside the Clear button.\n\n`<cf-no-results-state>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A text search returned no items.
- One or more filters, alone or together, match no items in a table, list, or card grid.
- A date range or scope selection contains no items.

## When not to use

- The list has no items at all and no search or filter is set: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs).
- The request failed: use [\`error-state\`](?path=/docs/components-feedback-error-state--docs).
- The content is still loading: use [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs).
- The user may not see the items: use [\`restricted-access-notice\`](?path=/docs/components-callouts-restricted-access-notice--docs).

## Content rules

1. The title repeats the \`query\` attribute exactly as the user typed it, inside straight double quotes: \`No projects match "payroll"\`. Escape the query so it cannot add markup. Truncate a query longer than 60 characters with "..." in the title.
2. The text names each filter that is set: "Environment is Production and Account is Harbor Supply Company."
3. Suggestions state fixes the user can make, in descending order of likelihood: "Check the spelling", "Remove a filter", "Search for a shorter term". Do not suggest a fix that cannot change the result.
4. The button names what it clears: "Clear filters" or "Clear search".
5. Do not blame the user, and do not use humor or exclamation marks.
6. Do not say "Sorry". Say what happened.

## Accessibility

- 1.3.1 Info and relationships: the state is a [\`section\`](?path=/docs/components-content-section--docs) labelled by its title. The suggestions are a real list. The \`heading-level\` attribute (1 to 6, default 2) sets the level of the title.
- 4.1.3 Status messages: the changed result is announced once through the polite status region. The state itself has no live role.
- 2.4.3 Focus order: after "Clear filters", focus moves to the search field, so the user can start again.
- 3.3.3 Error suggestion: the suggestions tell the user how to change the search.
- 1.1.1 Non-text content: the art is decoration (\`aria-hidden="true"\`).
- ARIA pattern: None.

## Related items

- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs): a list that has nothing in it for any search.
- [\`error-state\`](?path=/docs/components-feedback-error-state--docs), [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs): other reasons for no content.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): shows its own empty message, which follows these content rules.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs): the search field and filters that stay above the state.
- [\`button\`](?path=/docs/components-actions-button--docs): the action.`,components:{"cf-no-results-state":{attributes:{headingLevel:`heading-level`,noun:`noun`,query:`query`,searched:`searched`},defaults:{filters:[],headingLevel:2,query:``,searched:``,suggestions:[]}}},events:[`clear`]}}},F={name:`Search and filters`,args:{filters:[`Environment is Production`],headingLevel:2,query:`payroll`,searched:``,suggestions:[],noun:`projects`,innerHTML:``},parameters:{confection:{tag:`cf-no-results-state`}}},I={name:`Search only with a note`,args:{filters:[],headingLevel:2,query:`payroll`,searched:`all projects in the records team`,suggestions:[`Check the spelling`,`Try a shorter name`,`Search by project code`],noun:`projects`,innerHTML:``},parameters:{confection:{tag:`cf-no-results-state`}}},L={name:`Filters only with an action`,args:{filters:[`Environment is Production`,`Records team is Storefront`,`Findings is 5 or more`],headingLevel:3,query:``,searched:``,suggestions:[],noun:`findings`,innerHTML:`<a slot="actions" href="#help">Ask for help</a>`},parameters:{confection:{tag:`cf-no-results-state`}}},rn=[`Sample1`,`Sample2`,`Sample3`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Search and filters",
  "args": {
    "filters": [
      "Environment is Production"
    ],
    "headingLevel": 2,
    "query": "payroll",
    "searched": "",
    "suggestions": [],
    "noun": "projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-no-results-state"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Search only with a note",
  "args": {
    "filters": [],
    "headingLevel": 2,
    "query": "payroll",
    "searched": "all projects in the records team",
    "suggestions": [
      "Check the spelling",
      "Try a shorter name",
      "Search by project code"
    ],
    "noun": "projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-no-results-state"
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Filters only with an action",
  "args": {
    "filters": [
      "Environment is Production",
      "Records team is Storefront",
      "Findings is 5 or more"
    ],
    "headingLevel": 3,
    "query": "",
    "searched": "",
    "suggestions": [],
    "noun": "findings",
    "innerHTML": "<a slot=\\"actions\\" href=\\"#help\\">Ask for help</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-no-results-state"
    }
  }
}`,...L.parameters?.docs?.source}}}})))()}var on=t({Sample1:()=>R,Sample2:()=>z,Sample3:()=>B,__namedExportsOrder:()=>cn,default:()=>sn}),sn,R,z,B,cn;function ln(){return(ln=e((()=>{n(),sn={render:r,title:`Components/Feedback/Progress bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The text that names the task.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},min:{control:`number`,name:`min`,description:`The lowest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the bar: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},value:{control:`number`,name:`value`,description:"How much is done, between `min` and `max`. Leave it out when the amount is not known.",table:{category:`Settings`,type:{summary:`number | null`}}},valueText:{control:`text`,name:`valueText`,description:`The text shown beside the label. When empty, a determinate bar shows its percentage.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`success`,`error`],name:`variant`,description:`The kind of bar: default, success, or error.`,table:{category:`Settings`,type:{summary:`'default' | 'success' | 'error'`},defaultValue:{summary:`"default"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A bar that shows how much of a task is done. Leave `value` out when the amount is not known.\n\n`<cf-progress-bar>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- Show a task with a known number of steps, such as "Creating 4 of 6 resources".
- Show a percentage for an upload, an export, or a backup.
- Show that work is running when the length is not known, such as a permissions check.

## When not to use

- The user moves through the steps of a form: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The wait is under 1 second: show nothing.
- The wait is inside one button: use the loading state of [\`button\`](?path=/docs/components-actions-button--docs).
- The indicator sits in a small space with no label: use [\`spinner\`](?path=/docs/components-feedback-spinner--docs).
- The page needs a gauge of a limit, such as budget used: use \`meter\` or [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).

## Content rules

1. Name the task with a gerund or a noun phrase: "Creating resources", "Uploading export".
2. Write the value as the unit the user cares about: "3 of 5 steps", "64%", "4 of 6 resources".
3. Do not write "Loading" or "Please wait". Name what is loading.
4. For a failed task, state the point of failure in the value text: "Failed at 62%".
5. Use sentence case and no final period.

## Accessibility

- 1.4.11 Non-text contrast: the fill meets 3:1 against the track in both modes.
- 1.4.1 Use of color: success and error add a check or cross icon with an accessible name ("Complete", "Failed"), and the value text states the result.
- 1.4.3 Contrast (minimum): the label and value text meet 4.5:1.
- 2.2.2 Pause, stop, hide: the indeterminate motion is part of an activity in progress. Under reduced motion it stops.
- 4.1.2 Name, role, value: role \`progressbar\`, an accessible name from the label, and the current value or no value.
- ARIA pattern: no APG pattern. WAI-ARIA defines the \`progressbar\` role.

## Related items

- [\`spinner\`](?path=/docs/components-feedback-spinner--docs): progress with no label, in a small space.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): progress through the steps of a form.
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): the state of one item in a list.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): announces that a task finished.`,components:{"cf-progress-bar":{attributes:{label:`label`,max:`max`,min:`min`,size:`size`,value:`value`,valueText:`value-text`,variant:`variant`},defaults:{label:``,max:100,min:0,size:`md`,valueText:``,variant:`default`}}},events:[]}}},R={name:`Half done`,args:{label:`Migration progress`,max:100,min:0,size:`md`,valueText:`7 of 14 workloads`,variant:`default`,value:50,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},z={name:`Small, complete, success`,args:{label:`Upload complete`,max:100,min:0,size:`sm`,valueText:``,variant:`success`,value:100,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},B={name:`Unknown length, error look`,args:{label:`Waiting for the export`,max:100,min:0,size:`md`,valueText:``,variant:`error`,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},cn=[`Sample1`,`Sample2`,`Sample3`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Half done",
  "args": {
    "label": "Migration progress",
    "max": 100,
    "min": 0,
    "size": "md",
    "valueText": "7 of 14 workloads",
    "variant": "default",
    "value": 50,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-progress-bar"
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Small, complete, success",
  "args": {
    "label": "Upload complete",
    "max": 100,
    "min": 0,
    "size": "sm",
    "valueText": "",
    "variant": "success",
    "value": 100,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-progress-bar"
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Unknown length, error look",
  "args": {
    "label": "Waiting for the export",
    "max": 100,
    "min": 0,
    "size": "md",
    "valueText": "",
    "variant": "error",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-progress-bar"
    }
  }
}`,...B.parameters?.docs?.source}}}})))()}var un=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>er,default:()=>dn}),dn,V,H,U,er;function tr(){return(tr=e((()=>{n(),dn={render:r,title:`Components/Feedback/Skeleton loader`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The message announced when loading starts. Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},loadedLabel:{control:`text`,name:`loadedLabel`,description:'The message announced when loading ends. Without it, the text `loaded` of the language of the page: "Loaded" in English.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Shows the placeholder shapes in place of the content.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},preset:{control:`select`,options:[`text`,`card`,`list`,`table-rows`],name:`preset`,description:`The built-in layout: text, card, list, or table-rows.`,table:{category:`Settings`,type:{summary:`'text' | 'card' | 'list' | 'table-rows'`},defaultValue:{summary:`"text"`}}},"cf-skeleton-loader slot ":{name:`default`,description:"The content. It does not render while `loading` is set.",control:!1,table:{category:`Slots`}},"cf-skeleton-loader slot skeleton":{name:`skeleton`,description:"Your own placeholder shapes. Without it, `preset` supplies the shapes.",control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Shows gray placeholder shapes while `loading` is set, then the slotted content. Put your own shapes in the `skeleton` slot, or pick a built-in layout with `preset`.\n\n`<cf-skeleton-loader>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A region or page holds content that arrives after the page draws, such as a list of projects or a card of figures.
- The layout of the content is known before the content arrives.
- The wait is from 300 ms to about 10 seconds.

## When not to use

- The wait is shorter than 300 ms: show nothing, and show the content when it arrives.
- A small space or a button waits for a result: use [\`spinner\`](?path=/docs/components-feedback-spinner--docs), or the \`loading\` state of [\`button\`](?path=/docs/components-actions-button--docs).
- The job has a known length: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).
- The load failed: replace the skeleton with [\`error-state\`](?path=/docs/components-feedback-error-state--docs).
- There is no content: use [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs).

## Content rules

1. Match the skeleton to the content: the same number of rows, and the same kind of shapes.
2. Name the content in \`label\` and \`loaded-label\`: "Loading projects" and "Projects loaded".
3. Do not put text, numbers, or icons in a skeleton.
4. Do not show a skeleton over content the reader is already reading. Keep the old content and refresh it in place with a [\`spinner\`](?path=/docs/components-feedback-spinner--docs).
5. After 30 seconds with no response, replace the skeleton with [\`error-state\`](?path=/docs/components-feedback-error-state--docs).

## Accessibility

- 4.1.3 Status messages: one polite announcement when loading starts and one when the content arrives. No other announcements.
- 1.3.1 Info and relationships: \`aria-busy="true"\` marks the region as updating. The skeleton shapes are hidden from assistive technology (\`aria-hidden="true"\`).
- 2.2.2 Pause, stop, hide: the shimmer is part of an activity in progress. It stops under reduced motion.
- 2.3.3 Animation from interactions: motion is removed under reduced motion.
- 1.4.11 Non-text contrast: a skeleton shape is decoration and is exempt. The content that replaces it meets contrast.

## Related items

- [\`skeleton-shape\`](?path=/docs/components-media-skeleton-shape--docs): draws every placeholder shape, including the shimmer.
- [\`spinner\`](?path=/docs/components-feedback-spinner--docs): a turning ring for a small region.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.
- [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs): the component that decides when to show a skeleton, and for how long.
- [\`error-state\`](?path=/docs/components-feedback-error-state--docs): replaces the skeleton when the load fails.
- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs): replaces the skeleton when there is no content.`,components:{"cf-skeleton-loader":{attributes:{label:`label`,loadedLabel:`loaded-label`,loading:`loading`,preset:`preset`},defaults:{loading:!1,preset:`text`}}},events:[]}}},V={name:`Text layout loading`,args:{loading:!0,preset:`text`,label:`Loading summary`,innerHTML:`<p>Summary text.</p>`},parameters:{confection:{tag:`cf-skeleton-loader`}}},H={name:`Table rows loading`,args:{loading:!0,preset:`table-rows`,label:`Loading rows`,innerHTML:`<p>Rows.</p>`},parameters:{confection:{tag:`cf-skeleton-loader`}}},U={name:`Own shapes loading`,args:{loading:!0,preset:`text`,label:`Loading profile`,innerHTML:`<div
  slot="skeleton"
  style="width:4rem;height:4rem;border-radius:50%;background:#d0d5dd"
></div>
<p>Profile.</p>`},parameters:{confection:{tag:`cf-skeleton-loader`}}},er=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Text layout loading",
  "args": {
    "loading": true,
    "preset": "text",
    "label": "Loading summary",
    "innerHTML": "<p>Summary text.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-skeleton-loader"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Table rows loading",
  "args": {
    "loading": true,
    "preset": "table-rows",
    "label": "Loading rows",
    "innerHTML": "<p>Rows.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-skeleton-loader"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Own shapes loading",
  "args": {
    "loading": true,
    "preset": "text",
    "label": "Loading profile",
    "innerHTML": "<div\\n  slot=\\"skeleton\\"\\n  style=\\"width:4rem;height:4rem;border-radius:50%;background:#d0d5dd\\"\\n></div>\\n<p>Profile.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-skeleton-loader"
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var nr=t({Sample1:()=>W,Sample2:()=>G,Sample3:()=>K,__namedExportsOrder:()=>ir,default:()=>rr}),rr,W,G,K,ir;function ar(){return(ar=e((()=>{n(),rr={render:r,title:`Components/Feedback/Spinner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The text that names what is loading. Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},showLabel:{control:`boolean`,name:`showLabel`,description:`Shows the label beside the ring.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the ring: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'A turning ring that shows work in progress in a button-sized or small region. The host has `role="status"`.\n\n`<cf-spinner>`'},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A small region refreshes in place, such as the figures on a card, a table cell, or a panel header.
- A control next to a field checks a value, such as "Checking name" beside a project name.
- A small space has no room for a label, a bar, or placeholder shapes.

## When not to use

- A whole region or page loads: use [\`skeleton-loader\`](?path=/docs/components-feedback-skeleton-loader--docs).
- The job has a known length: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) with the percentage.
- An action started by a button is running: use the \`loading\` state of [\`button\`](?path=/docs/components-actions-button--docs). The button draws its own spinner (\`cf-button__spinner\`) and keeps its label. Do not place \`spinner\` inside a button.
- The wait is longer than about 10 seconds: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) or [\`skeleton-loader\`](?path=/docs/components-feedback-skeleton-loader--docs) with text that says what is happening.
- Nothing is loading, and the item only needs a status: use [\`status-indicator\`](?path=/docs/components-feedback-status-indicator--docs).

## Content rules

1. Name the work in the label: "Loading budgets", "Checking name", "Refreshing figures".
2. Use the present participle and no final period.
3. When the label is only "Loading", set it on a spinner that sits next to the content it replaces, so the context is clear.
4. Do not add a percentage. A job with a percentage uses [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).

## Accessibility

- 4.1.3 Status messages: the block has \`role="status"\` and a text label.
- 1.4.1 Use of color: the label gives the meaning. The ring adds to it.
- 1.4.11 Non-text contrast: the arc meets 3:1 on the page surface in both modes.
- 2.2.2 Pause, stop, hide: the spinner is part of an activity in progress, and it stops under reduced motion.
- 2.3.3 Animation from interactions: the turning motion is removed under reduced motion. The label becomes visible.
- 1.3.1 Info and relationships: the ring is decoration and is hidden from assistive technology.
- Forced colors: the arc uses \`Highlight\` and the rest uses \`GrayText\`.
- ARIA pattern: the \`status\` role (WAI-ARIA Authoring Practices).

## Related items

- [\`skeleton-loader\`](?path=/docs/components-feedback-skeleton-loader--docs): placeholder shapes for a region or page.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.
- [\`button\`](?path=/docs/components-actions-button--docs): draws its own spinner in the loading state.
- [\`status-indicator\`](?path=/docs/components-feedback-status-indicator--docs): a status with a shape, not a wait.
- [\`loading-state\`](?path=/docs/components-feedback-loading-state--docs): the component that decides between the loading indicators.`,components:{"cf-spinner":{attributes:{label:`label`,showLabel:`show-label`,size:`size`},defaults:{showLabel:!1,size:`md`}}},events:[]}}},W={name:`Default`,args:{showLabel:!1,size:`md`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},G={name:`Large with a label`,args:{showLabel:!0,size:`lg`,label:`Loading projects`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},K={name:`Small inline`,args:{showLabel:!1,size:`sm`,label:`Saving`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},ir=[`Sample1`,`Sample2`,`Sample3`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Default",
  "args": {
    "showLabel": false,
    "size": "md",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-spinner"
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Large with a label",
  "args": {
    "showLabel": true,
    "size": "lg",
    "label": "Loading projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-spinner"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Small inline",
  "args": {
    "showLabel": false,
    "size": "sm",
    "label": "Saving",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-spinner"
    }
  }
}`,...K.parameters?.docs?.source}}}})))()}var or=t({Sample1:()=>q,Sample2:()=>J,Sample3:()=>Y,__namedExportsOrder:()=>cr,default:()=>sr}),sr,q,J,Y,cr;function lr(){return(lr=e((()=>{n(),sr={render:r,title:`Components/Feedback/Status indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`A line of detail under the word.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`Replaces the word of the status.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name of the service or item.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},status:{control:`select`,options:[`operational`,`degraded`,`outage`,`maintenance`,`unknown`],name:`status`,description:`The state: operational, degraded, outage, maintenance, or unknown.`,table:{category:`Settings`,type:{summary:`'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown'`},defaultValue:{summary:`"unknown"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The current state of one service or item as a glyph and a word. A change after the first render is announced politely and pulses the glyph once.

\`<cf-status-indicator>\``},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- A dashboard shows the live state of one service, such as Cloud Run or Cloud VPN, and the state can change while the page is open.
- A header or card shows one state next to a name, such as "Cloud SQL: Operational".
- A page needs the same status word to be announced when a refresh changes it.

## When not to use

- A label in a table or list for a finished item, such as an approval state: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs).
- A count or a measure: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs) or [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs).
- A message that explains a problem: use [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs), [\`callout\`](?path=/docs/components-callouts-callout--docs), or [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- Work in progress with no known state: use [\`spinner\`](?path=/docs/components-feedback-spinner--docs).

## Content rules

1. Use the 5 words Operational, Degraded, Outage, Maintenance, and Unknown. Do not invent others.
2. Use one word for the status, in sentence case, with no final period.
3. Put the service name in \`name\`, so the indicator reads "Cloud SQL: Operational".
4. The detail gives a time with a time zone: "Checked 10:42 AM UTC".
5. Do not use the word "Unknown" for a state you could check. Use it when the check did not return a result.

## Accessibility

- 1.4.1 Use of color: each status has its own glyph shape and its own word.
- 1.4.11 Non-text contrast: each glyph meets 3:1 on the page surface in both modes.
- 4.1.3 Status messages: a change after the first render is announced through a \`role="status"\` region. The first render is silent.
- 1.3.1 Info and relationships: the glyph is decoration and is hidden from assistive technology. The word gives the state.
- 2.3.3 Animation from interactions: the pulse is removed under reduced motion.
- 2.2.2 Pause, stop, hide: the pulse plays once and then stops.
- ARIA pattern: the \`status\` role (WAI-ARIA Authoring Practices).

## Related items

- [\`status-pill\`](?path=/docs/components-status-status-pill--docs): a rounded label for a state in a table or list.
- [\`incident-communication\`](?path=/docs/components-status-incident-communication--docs): the timeline for an incident.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): a short message with an icon.
- [\`icon\`](?path=/docs/components-media-icon--docs): sizes the glyph.`,components:{"cf-status-indicator":{attributes:{detail:`detail`,label:`label`,name:`name`,status:`status`},defaults:{detail:``,label:``,name:``,status:`unknown`}}},events:[]}}},q={name:`Operational`,args:{detail:``,label:``,name:`Request portal`,status:`operational`,innerHTML:``},parameters:{confection:{tag:`cf-status-indicator`}}},J={name:`Degraded with detail`,args:{detail:`Reports may take longer than usual.`,label:``,name:`Cost reports`,status:`degraded`,innerHTML:``},parameters:{confection:{tag:`cf-status-indicator`}}},Y={name:`Outage with own label`,args:{detail:``,label:`Down since 14:32 UTC`,name:`Billing sync`,status:`outage`,innerHTML:``},parameters:{confection:{tag:`cf-status-indicator`}}},cr=[`Sample1`,`Sample2`,`Sample3`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Operational",
  "args": {
    "detail": "",
    "label": "",
    "name": "Request portal",
    "status": "operational",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-indicator"
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Degraded with detail",
  "args": {
    "detail": "Reports may take longer than usual.",
    "label": "",
    "name": "Cost reports",
    "status": "degraded",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-indicator"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Outage with own label",
  "args": {
    "detail": "",
    "label": "Down since 14:32 UTC",
    "name": "Billing sync",
    "status": "outage",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-indicator"
    }
  }
}`,...Y.parameters?.docs?.source}}}})))()}var ur=t({Sample1:()=>X,Sample2:()=>Z,Sample3:()=>Q,__namedExportsOrder:()=>ei,default:()=>dr}),dr,X,Z,Q,ei;function $(){return($=e((()=>{n(),dr={render:r,title:`Components/Feedback/Toast`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},actionLabel:{control:`text`,name:`actionLabel`,description:`The text of the action button. Without it there is no action button.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},duration:{control:`number`,name:`duration`,description:`How long the toast stays, in milliseconds. 0 keeps it until the user closes it.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`6000`}}},leaving:{control:`boolean`,name:`leaving`,description:`Marks the toast as leaving, which starts its exit.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`],name:`variant`,description:`The kind of message: info, success, warning, or error. An error toast never closes by itself.`,table:{category:`Settings`,type:{summary:`ToastVariant`,detail:`export type ToastVariant = 'info' | 'success' | 'warning' | 'error';`},defaultValue:{summary:`"info"`}}},"cf-toast slot ":{name:`default`,description:`The message text.`,control:!1,table:{category:`Slots`}},"cf-toast event cf-action":{name:`cf-action`,description:`When the user presses the action button.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-toast event cf-close":{name:`cf-close`,description:"When the toast starts to leave. `detail.reason` is `timeout`, `close-button`, `action`, `limit`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-toast method dismiss":{name:`dismiss`,description:"Plays the exit motion, then removes the toast. `reason` is reported in `cf-close`.",control:!1,table:{category:`Methods`,type:{summary:`dismiss(reason?: string) => Promise<void>`}}},"cf-toast-region slot ":{name:`default`,description:`The toasts, oldest first.`,control:!1,table:{category:`Slots of cf-toast-region`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A short message about an action that just happened. Create one with the `showToast` function of `toast.helpers`, or place `cf-toast` in a `cf-toast-region`.\n\n`<cf-toast>` `<cf-toast-region>`"},story:{inline:!1,height:`320px`}},confection:{guidance:`## When to use

- Confirm an action the user just took, such as "Project storefront-prod created".
- Offer a single follow-up for that action, such as Undo.
- Report a background result that needs no decision, such as "Export started".

## When not to use

- The message must stay on the page until the user acts on it: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- The message needs a decision before the user can continue: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- The message is about one field: use [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs).
- The message has more than 1 sentence, a list, or several actions: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) or a callout.
- The user must not miss the message and cannot undo the action: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) with the error variant.

## Content rules

1. Write one sentence that names the thing and the result: "Project storefront-prod created".
2. Use the past tense for a finished action. Do not use "successfully".
3. Use sentence case and no final period for a short message.
4. Name the action with one word or a short verb phrase: "Undo", "View budget".
5. Do not put the only copy of important information in a toast. A toast goes away.

## Accessibility

- 4.1.3 Status messages: each toast is a live region. Role \`status\` with \`aria-live="polite"\` for info, success, and warning. Role \`alert\` for error. The region exists before the first toast arrives.
- 2.2.1 Timing adjustable: the timer pauses on hover and focus, and an error toast does not close by itself.
- 1.4.1 Use of color: each variant has its own icon shape and a hidden text label.
- 1.4.3 Contrast (minimum): the message and the buttons meet 4.5:1 on the inverse surface in both modes.
- 2.1.1 Keyboard: the action and the close button work with Tab, Enter, and Space.
- 2.3.3 Animation from interactions: motion is removed under reduced motion.
- 2.5.8 Target size (minimum): the action and the close button are at least 32 px tall.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices) for error, status role for the others.

## Related items

- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message that stays on the page.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs), [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): messages that need a decision.
- [\`button\`](?path=/docs/components-actions-button--docs): the Undo action is a text button.`,components:{"cf-toast":{attributes:{actionLabel:`action-label`,duration:`duration`,leaving:`leaving`,variant:`variant`},defaults:{actionLabel:``,duration:6e3,leaving:!1,variant:`info`}},"cf-toast-region":{attributes:{},defaults:{}}},events:[`cf-action`,`cf-close`]}}},X={name:`Success with an action`,args:{actionLabel:`Undo`,duration:0,leaving:!1,variant:`success`,innerHTML:`Project storefront-prod created`},parameters:{confection:{tag:`cf-toast`}}},Z={name:`Error message`,args:{actionLabel:``,duration:0,leaving:!1,variant:`error`,innerHTML:`The export failed. Try again.`},parameters:{confection:{tag:`cf-toast`}}},Q={name:`Toasts in a region`,args:{innerHTML:`<cf-toast variant="info" duration="0">Costs updated</cf-toast>
<cf-toast variant="warning" duration="0">Budget is at 90 percent</cf-toast>`},parameters:{confection:{tag:`cf-toast-region`},controls:{include:[`HTML`,`Data in the HTML`]}}},ei=[`Sample1`,`Sample2`,`Sample3`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Success with an action",
  "args": {
    "actionLabel": "Undo",
    "duration": 0,
    "leaving": false,
    "variant": "success",
    "innerHTML": "Project storefront-prod created"
  },
  "parameters": {
    "confection": {
      "tag": "cf-toast"
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Error message",
  "args": {
    "actionLabel": "",
    "duration": 0,
    "leaving": false,
    "variant": "error",
    "innerHTML": "The export failed. Try again."
  },
  "parameters": {
    "confection": {
      "tag": "cf-toast"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Toasts in a region",
  "args": {
    "innerHTML": "<cf-toast variant=\\"info\\" duration=\\"0\\">Costs updated</cf-toast>\\n<cf-toast variant=\\"warning\\" duration=\\"0\\">Budget is at 90 percent</cf-toast>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-toast-region"
    },
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{ee as alert_banner_stories_exports,re as empty_state_stories_exports,oe as error_state_stories_exports,le as feedback_widget_stories_exports,ne as init_alert_banner_stories,ae as init_empty_state_stories,h as init_error_state_stories,de as init_feedback_widget_stories,rt as init_inline_message_stories,st as init_inline_validation_message_stories,A as init_live_region_announcer_stories,en as init_loading_state_stories,an as init_no_results_state_stories,ln as init_progress_bar_stories,tr as init_skeleton_loader_stories,ar as init_spinner_stories,lr as init_status_indicator_stories,$ as init_toast_stories,et as inline_message_stories_exports,it as inline_validation_message_stories_exports,ct as live_region_announcer_stories_exports,ut as loading_state_stories_exports,tn as no_results_state_stories_exports,on as progress_bar_stories_exports,un as skeleton_loader_stories_exports,nr as spinner_stories_exports,or as status_indicator_stories_exports,ur as toast_stories_exports};