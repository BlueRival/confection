import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function c(){return(c=e((()=>{n(),te={render:r,id:`components-feedback-alert-banner`,title:`Components/Feedback/Alert banner: cf-alert-banner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},dismissible:{control:`boolean`,name:`dismissible`,description:`Shows a button that dismisses the banner.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},edgeToEdge:{control:`boolean`,name:`edgeToEdge`,description:`For a banner from one edge of the window to the other, such as one above the header: square corners and no line at the end.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The title of the message.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},live:{control:`boolean`,name:`live`,description:`Announces the banner to assistive technology as an alert, in place of a status.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`,`emergency`],name:`variant`,description:`The kind of message: info, success, warning, error, or emergency.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'warning' | 'error' | 'emergency'`},defaultValue:{summary:`"info"`}}},"cf-alert-banner slot ":{name:`default`,description:`The message body.`,control:!1,table:{category:`Slots`}},"cf-alert-banner slot actions":{name:`actions`,description:`Links or buttons for the next step.`,control:!1,table:{category:`Slots`}},"cf-alert-banner event cf-close":{name:`cf-close`,description:`When the user dismisses the banner. Cancelable.`,control:!1,table:{category:`Events`,type:{summary:`{ reason: "close-button"; }`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A message for a whole page or service, full width at the top of the content.

\`<cf-alert-banner>\``},story:{inline:!1,height:`320px`}},confection:{title:`Alert banner`,guidance:`## When to use

- Announce planned maintenance, a changed deadline, or a service-wide problem, at the top of the page content.
- Report a company emergency that affects a service the user depends on.
- Show a result that applies to the whole page, such as a completed migration.

## When not to use

- The message is about one section of a page or one form: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The message is about one field: use [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs).
- The message reports an action the user just took and then goes away: use [\`toast\`](?path=/docs/components-feedback-toast--docs).
- The page has several form errors: use [\`form\`](?path=/docs/components-inputs-form--docs), which lists them.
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
- 4.1.3 Status messages: role [\`status\`](?path=/docs/components-status-status--docs) for a banner present at load, role \`alert\` for a banner that appears later.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), used only for the \`live\` setting.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): the same kinds of message, for a section of a page.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a message about an action that just happened.
- [\`form\`](?path=/docs/components-inputs-form--docs): lists the problems of a form.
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
}`,...o.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>re,default:()=>l}),l,u,d,f,re;function ie(){return(ie=e((()=>{n(),l={render:r,id:`components-feedback-empty-state`,title:`Components/Feedback/Empty state: cf-empty-state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},bordered:{control:`boolean`,name:`bordered`,description:`Draws a border around it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},filters:{control:`object`,name:`filters`,description:`No results: the filters that are set, as a list of names.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},heading:{control:`text`,name:`heading`,description:'The title. With `kind="no-results"` it writes one itself when this is not set.',table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:"The level of the heading, from 1 to 6, that fits the outline of the page. Without it, it is 2, or 1 with `page`.",table:{category:`Settings`,type:{summary:`number`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon in the circle. Each kind has its own when this is not set.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},kind:{control:`select`,options:[`empty`,`no-results`,`error`],name:`kind`,description:`Why there is nothing: empty (nothing yet), no-results (a search or a filter matched nothing), or error (it failed to load).`,table:{category:`Settings`,type:{summary:`EmptyKind`,detail:`export type EmptyKind = 'empty' | 'no-results' | 'error';`},defaultValue:{summary:`"empty"`}}},noun:{control:`text`,name:`noun`,description:'No results: the name of the things that were not found, such as orders. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},page:{control:`boolean`,name:`page`,description:`It stands for the whole page and not for a region of it: there is more room around it, the heading is of level 1, and an error is no alert.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},query:{control:`text`,name:`query`,description:`No results: the text that was searched for.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},reference:{control:`text`,name:`reference`,description:`Error: the reference code that a person can give to support.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},retrying:{control:`boolean`,name:`retrying`,description:`Error: shows that the retry is running, and blocks the Try again button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},searched:{control:`text`,name:`searched`,description:`No results: what was searched, shown when no filters are set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statusHref:{control:`text`,name:`statusHref`,description:`Error: the address of the status of the service. Without it there is no link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},suggestions:{control:`object`,name:`suggestions`,description:'What a person can try, as a list. With `kind="no-results"` it suggests something itself when this is not set.',table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},time:{control:`text`,name:`time`,description:`Error: the time of the error, shown after the reference code.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-empty-state slot ":{name:`default`,description:`The text: why there is nothing and what happens next, in 1 or 2 sentences.`,control:!1,table:{category:`Slots`}},"cf-empty-state slot actions":{name:`actions`,description:`The buttons, after the ones that a kind draws itself.`,control:!1,table:{category:`Slots`}},"cf-empty-state event clear":{name:`clear`,description:`The user pressed Clear search or Clear filters. The page resets the search and the filters.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-empty-state event retry":{name:`retry`,description:"The user pressed Try again. The page repeats the request and sets `retrying` while it runs.",control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'Says why a list, a region or a page has nothing to show, and what to do next. The title is `heading`, the text is the content between the tags, and the buttons go in the `actions` slot. With `kind="no-results"` it writes the title, the text, up to 3 suggestions and the Clear button itself, from `noun`, `query` and `filters`. With `kind="error"` it draws the Try again button, a link to the status of the service, and a line with a reference code, and a screen reader hears it at once.\n\n`<cf-empty-state>`'},story:{inline:!1,height:`320px`}},confection:{title:`Empty state`,guidance:`## When to use

- \`kind="empty"\`: nothing exists yet, such as a new account with no projects. The work is done, such as an approval queue with nothing waiting. Or nothing is shared with the person yet.
- \`kind="no-results"\`: a search, a filter or a date range matched nothing in a table, a list or a grid of cards.
- \`kind="error"\`: the content of a region or a page failed to load because of the network, the server or a time limit, while the rest of the page works.

## When not to use

- The content is still loading: use [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs).
- The person lacks permission: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`restricted\`.
- An address does not exist, or the whole service is down: use [\`error-page\`](?path=/docs/components-page-error-page--docs).
- The answers of a form are wrong: use [\`form\`](?path=/docs/components-inputs-form--docs), which shows a message at each field.
- An action failed and the content of the page stays: use [\`toast\`](?path=/docs/components-feedback-toast--docs) or [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).

## Content rules

1. The title states the fact in the words of the person: "You have no projects yet", "No approvals waiting", "We could not load the budget summary". Never "Nothing here!", "Oops", "Error" or "Something went wrong".
2. The text says why and what happens next, with real figures: "Most requests are approved within 2 business days."
3. The primary action names the thing to create: "Request a project".
4. No results: the title repeats the search text exactly as it was typed, and the text names each filter: "Environment is Production". Suggest only what can change the result, the most likely first.
5. Error: say that data is safe only when that is true. When it is unknown, say what to check: "We could not confirm that your changes were saved. Check the project list before you submit again."
6. Error: give the time with its time zone. Do not show stack traces, status codes alone, or names of servers.
7. Do not blame the person, do not say "Sorry", and use no humor and no exclamation marks.

## Accessibility

- 1.1.1 Non-text content: the icon is decoration (\`aria-hidden="true"\`). The title carries the meaning.
- 1.3.1 Info and relationships: it is a [\`section\`](?path=/docs/components-content-section--docs) with its title as the name. The title is a real heading, and \`heading-level\` sets its level. The suggestions are a real list.
- 1.4.1 Use of color: the icon and the title say that something failed, not only the color.
- 2.4.3 Focus order: after "Clear filters", move the focus to the search field. After a retry that worked, move it to the heading of the region.
- 3.3.3 Error suggestion: the suggestions say how to change the search.
- 4.1.3 Status messages: an error in a region has \`role="alert"\`. When an action empties a list, or a search finds nothing, the page says it once in its status region.

## Related items

- [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs): the content is still loading.
- [\`error-page\`](?path=/docs/components-page-error-page--docs): the whole page for an address that does not exist or a service that is down.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the search and the filters that stay above it.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): shows its own empty message, which follows these content rules.
- [\`button\`](?path=/docs/components-actions-button--docs): the actions.`,components:{"cf-empty-state":{attributes:{bordered:`bordered`,heading:`heading`,headingLevel:`heading-level`,iconName:`icon-name`,kind:`kind`,noun:`noun`,page:`page`,query:`query`,reference:`reference`,retrying:`retrying`,searched:`searched`,statusHref:`status-href`,time:`time`},defaults:{bordered:!1,filters:[],heading:``,kind:`empty`,page:!1,query:``,reference:``,retrying:!1,searched:``,statusHref:``,suggestions:[],time:``}}},events:[`clear`,`retry`]}}},u={name:`First use with an action`,args:{bordered:!1,filters:[],heading:`You have no projects yet`,kind:`empty`,page:!1,query:``,reference:``,retrying:!1,searched:``,statusHref:``,suggestions:[],time:``,iconName:`cloud`,innerHTML:`A project holds the resources for one workload in one environment. Request your
first project and the records team sets it up within 2 business
days.<cf-button slot="actions">Request a
project</cf-button><a slot="actions" href="#guide">Read the guide</a>`},parameters:{confection:{tag:`cf-empty-state`}}},d={name:`A search that found nothing`,args:{bordered:!0,filters:[`Environment is Production`],heading:``,kind:`no-results`,page:!1,query:`payroll`,reference:``,retrying:!1,searched:``,statusHref:``,suggestions:[],time:``,noun:`projects`,headingLevel:3,innerHTML:`<a slot="actions" href="#help">Ask for help</a>`},parameters:{confection:{tag:`cf-empty-state`}}},f={name:`A region that failed to load`,args:{bordered:!0,filters:[],heading:`We could not load the budget summary`,kind:`error`,page:!1,query:``,reference:`7F3K-92QD`,retrying:!1,searched:``,statusHref:`#status`,suggestions:[],time:`14:32 UTC`,innerHTML:`Your data is safe and nothing was changed. Try again in a few minutes. If the
problem continues, contact the records team.`},parameters:{confection:{tag:`cf-empty-state`}}},re=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "First use with an action",
  "args": {
    "bordered": false,
    "filters": [],
    "heading": "You have no projects yet",
    "kind": "empty",
    "page": false,
    "query": "",
    "reference": "",
    "retrying": false,
    "searched": "",
    "statusHref": "",
    "suggestions": [],
    "time": "",
    "iconName": "cloud",
    "innerHTML": "A project holds the resources for one workload in one environment. Request your\\nfirst project and the records team sets it up within 2 business\\ndays.<cf-button slot=\\"actions\\">Request a\\nproject</cf-button><a slot=\\"actions\\" href=\\"#guide\\">Read the guide</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-empty-state"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "A search that found nothing",
  "args": {
    "bordered": true,
    "filters": [
      "Environment is Production"
    ],
    "heading": "",
    "kind": "no-results",
    "page": false,
    "query": "payroll",
    "reference": "",
    "retrying": false,
    "searched": "",
    "statusHref": "",
    "suggestions": [],
    "time": "",
    "noun": "projects",
    "headingLevel": 3,
    "innerHTML": "<a slot=\\"actions\\" href=\\"#help\\">Ask for help</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-empty-state"
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "A region that failed to load",
  "args": {
    "bordered": true,
    "filters": [],
    "heading": "We could not load the budget summary",
    "kind": "error",
    "page": false,
    "query": "",
    "reference": "7F3K-92QD",
    "retrying": false,
    "searched": "",
    "statusHref": "#status",
    "suggestions": [],
    "time": "14:32 UTC",
    "innerHTML": "Your data is safe and nothing was changed. Try again in a few minutes. If the\\nproblem continues, contact the records team."
  },
  "parameters": {
    "confection": {
      "tag": "cf-empty-state"
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>oe}),oe,p,m,h,g;function _(){return(_=e((()=>{n(),oe={render:r,id:`components-feedback-feedback-widget`,title:`Components/Feedback/Feedback widget: cf-feedback-widget`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},answer:{control:`select`,options:[``,`yes`,`no`],name:`answer`,description:`The answer that was chosen: yes or no.`,table:{category:`Settings`,type:{summary:`'' | 'yes' | 'no'`},defaultValue:{summary:`""`}}},commentOn:{control:`select`,options:[`no`,`both`,`none`],name:`commentOn`,description:`Which answers lead to a comment field: no, both, or none.`,table:{category:`Settings`,type:{summary:`'no' | 'both' | 'none'`},defaultValue:{summary:`"no"`}}},maxlength:{control:`number`,name:`maxlength`,description:`The most characters the comment accepts.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`500`}}},question:{control:`text`,name:`question`,description:'The question the widget asks. Without it, the text `pageHelpful` of the language of the page: "Was this page helpful?" in English.',table:{category:`Settings`,type:{summary:`string`}}},state:{control:`select`,options:[`initial`,`comment`,`sent`],name:`state`,description:`The step of the widget: initial, comment, or sent.`,table:{category:`Settings`,type:{summary:`'initial' | 'comment' | 'sent'`},defaultValue:{summary:`"initial"`}}},"cf-feedback-widget event cf-feedback":{name:`cf-feedback`,description:"When the user sends feedback. `detail` is `{ helpful: boolean, comment: string }`.",control:!1,table:{category:`Events`,type:{summary:`{ helpful: boolean; comment: string; }`}}},"cf-feedback-widget method reset":{name:`reset`,description:`Returns the widget to its first state, for a new page.`,control:!1,table:{category:`Methods`,type:{summary:`reset() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'Asks "Was this page helpful?" with Yes and No buttons, then collects an optional comment. It fires `cf-feedback` and shows a thank-you message. It does not send anything itself.\n\n`<cf-feedback-widget>`'},story:{inline:!1,height:`320px`}},confection:{title:`Feedback widget`,guidance:`## When to use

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
- [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs), [\`toast\`](?path=/docs/components-feedback-toast--docs): other ways to confirm.`,components:{"cf-feedback-widget":{attributes:{answer:`answer`,commentOn:`comment-on`,maxlength:`maxlength`,question:`question`,state:`state`},defaults:{answer:``,commentOn:`no`,maxlength:500,state:`initial`}}},events:[`cf-feedback`]}}},p={name:`Default question`,args:{answer:``,commentOn:`no`,maxlength:500,state:`initial`,innerHTML:``},parameters:{confection:{tag:`cf-feedback-widget`}}},m={name:`Own question, comment on both answers`,args:{answer:``,commentOn:`both`,maxlength:300,state:`initial`,question:`Did this guide answer your question?`,innerHTML:``},parameters:{confection:{tag:`cf-feedback-widget`}}},h={name:`Asking for a comment after No`,args:{answer:`no`,commentOn:`no`,maxlength:200,state:`comment`,question:`Was this page helpful?`,innerHTML:``},parameters:{confection:{tag:`cf-feedback-widget`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ce,default:()=>v}),v,y,b,x,ce;function le(){return(le=e((()=>{n(),v={render:r,id:`components-feedback-inline-message`,title:`Components/Feedback/Inline message: cf-inline-message`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`The text of the action link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},actionHref:{control:`text`,name:`actionHref`,description:`The address of the action link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},live:{control:`select`,options:[``,`status`,`alert`],name:`live`,description:"The live region role: `status`, or `alert` for an error. Set it when the message appears after the page has loaded.",table:{category:`Settings`,type:{summary:`'' | 'status' | 'alert'`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`],name:`variant`,description:`The kind of message: info, success, warning, or error.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'warning' | 'error'`},defaultValue:{summary:`"info"`}}},"cf-inline-message slot ":{name:`default`,description:`The sentence.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An inline message states one short fact or result inside a card, a panel, or a table cell. The sentence is the content between the tags. The optional action is a link: its text is `action` and its target is `action-href`. Set `live` to `status`, or to `alert` for an error, when the message appears after the page has loaded.\n\n`<cf-inline-message>`"},story:{inline:!1,height:`320px`}},confection:{title:`Inline message`,guidance:`## When to use

- A card or table row needs a short note about its own content, such as "Budget updated 2 hours ago".
- A row has a problem that needs one sentence and one link, such as "Billing link failed. Retry".
- A panel confirms a small result, such as "Settings saved".

## When not to use

- The message needs a title, several sentences, or a list: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The message is about one form field: use [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs).
- The message applies to the whole page or site: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- The message reports an action that just finished and then goes away: use [\`toast\`](?path=/docs/components-feedback-toast--docs).
- The message shows the live state of a service: use [\`status\`](?path=/docs/components-status-status--docs).

## Content rules

1. Write one sentence in sentence case. A final period is optional, and the same across a page.
2. Say what happened or what is true, then what to do: "Billing link failed. Retry".
3. Name the action with a verb: "Retry", "View budget".
4. Do not repeat the variant in the text. The icon and the hidden prefix carry it.
5. Use at most 1 inline message in a card. Use [\`callout\`](?path=/docs/components-callouts-callout--docs) for more.

## Accessibility

- 1.4.1 Use of color: the icon shape and the hidden prefix give the variant. The color adds to them.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on each surface in both modes.
- 1.4.11 Non-text contrast: the icon and the border meet 3:1.
- 4.1.3 Status messages: \`role="alert"\` for an error message that appears after load, \`role="status"\` for the others. A message that is on the page at load has no role. The page sets the role with the \`live\` attribute (\`alert\` or [\`status\`](?path=/docs/components-status-status--docs)), because the tag puts the role on its own surface.
- 2.5.8 Target size (minimum): the action is at least 24 px tall.
- 1.3.1 Info and relationships: the icon is decoration (\`aria-hidden="true"\`).

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): larger messages in the flow of a page.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): a message for one field.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a message that goes away.
- [\`status\`](?path=/docs/components-status-status--docs): a live status.`,components:{"cf-inline-message":{attributes:{action:`action`,actionHref:`action-href`,live:`live`,variant:`variant`},defaults:{action:``,actionHref:`#`,live:``,variant:`info`}}},events:[]}}},y={name:`Information`,args:{action:``,actionHref:`#`,live:``,variant:`info`,innerHTML:`Costs update once a day at 02:00 UTC.`},parameters:{confection:{tag:`cf-inline-message`}}},b={name:`Success with an action`,args:{action:`View the report`,actionHref:`#report`,live:`status`,variant:`success`,innerHTML:`Budget saved for storefront-prod.`},parameters:{confection:{tag:`cf-inline-message`}}},x={name:`Error that is announced`,args:{action:`Try again`,actionHref:`#retry`,live:`alert`,variant:`error`,innerHTML:`The budget could not be saved.`},parameters:{confection:{tag:`cf-inline-message`}}},ce=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}}})))()}var ue=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>et,default:()=>de}),de,S,C,w,et;function T(){return(T=e((()=>{n(),de={render:r,id:`components-feedback-inline-validation-message`,title:`Components/Feedback/Inline validation message: cf-inline-validation-message`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},variant:{control:`select`,options:[`error`,`success`],name:`variant`,description:`The kind of message: error or success.`,table:{category:`Settings`,type:{summary:`'error' | 'success'`},defaultValue:{summary:`"error"`}}},"cf-inline-validation-message slot ":{name:`default`,description:`The message: the problem and the fix, in one sentence.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An inline validation message states what is wrong with one answer and how to fix it, next to that answer. The message is the content between the tags. Give the tag an `id` and name it in the `aria-describedby` of the control.\n\n`<cf-inline-validation-message>`"},story:{inline:!1,height:`320px`}},confection:{title:`Inline validation message`,guidance:'## When to use\n\n- An answer in a form fails a check after the user submits or leaves the step.\n- Confirm that an answer passed a check the user is waiting on, such as "This project name is available". Use the success variant.\n\n## When not to use\n\n- The problem concerns the whole form or the page: use [`form`](?path=/docs/components-inputs-form--docs) or [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The text helps before the user answers: use the `hint` part of [`form-field`](?path=/docs/components-inputs-form-field--docs).\n\n## Content rules\n\n1. State the problem and the fix in one sentence with no final period: "Enter a project name that uses only lowercase letters, numbers, and hyphens". The sentence is the content between the tags.\n2. Start with a verb when the user must act: "Enter", "Select", "Choose".\n3. Use the same words in the field message and in the list of problems at the top of the form.\n4. Do not blame the user: never "Invalid input" or "You entered".\n\n## Accessibility\n\n- 3.3.1 Error identification: the message names the field\'s problem in text.\n- 3.3.3 Error suggestion: the message states the fix.\n- 1.4.1 Use of color: an icon and the hidden "Error:" prefix carry the type.\n- 1.4.3 Contrast (minimum): the text meets 4.5:1 on the surface in both modes.\n- The control joins the message with `aria-describedby` and sets `aria-invalid="true"`. The `id` of the control\'s message is on the `cf-inline-validation-message` tag.\n- ARIA pattern: None. Do not add `role="alert"`: the list of problems of the [`form`](?path=/docs/components-inputs-form--docs) announces them after submit.\n\n## Related items\n\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): holds the message as its `error` part.\n- [`form`](?path=/docs/components-inputs-form--docs): lists every message at the top.\n- [`text-input`](?path=/docs/components-inputs-text-input--docs), [`select`](?path=/docs/components-inputs-select--docs), [`checkbox`](?path=/docs/components-inputs-checkbox--docs), [`radio-group`](?path=/docs/components-inputs-radio-group--docs): controls that show the message.',components:{"cf-inline-validation-message":{attributes:{variant:`variant`},defaults:{variant:`error`}}},events:[]}}},S={name:`Error`,args:{variant:`error`,innerHTML:`Enter a project name of 3 to 30 characters.`},parameters:{confection:{tag:`cf-inline-validation-message`}}},C={name:`Success`,args:{variant:`success`,innerHTML:`The name storefront-prod is available.`},parameters:{confection:{tag:`cf-inline-validation-message`}}},w={name:`Error about a format`,args:{variant:`error`,innerHTML:`Use lowercase letters, numbers, and hyphens only.`},parameters:{confection:{tag:`cf-inline-validation-message`}}},et=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}var tt=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-feedback-live-region-announcer`,title:`Components/Feedback/Live region announcer: cf-live-region-announcer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},"cf-live-region-announcer event cf-announce":{name:`cf-announce`,description:"When a message is written to a region. `detail.message` and `detail.politeness`.",control:!1,table:{category:`Events`,type:{summary:`{ message: string; politeness: Politeness; }`}}},"cf-live-region-announcer method announce":{name:`announce`,description:`Queues a message on the region for its politeness and returns at once, without waiting for the queue to drain. An unknown politeness is read as polite.`,control:!1,table:{category:`Methods`,type:{summary:`announce(message: string, politeness?: string) => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Announces short messages to screen readers through two visually hidden live regions. Place one on the page, near the end of the body, or call the `announce` function of `live-region-announcer.helpers` and the first call places it.\n\n`<cf-live-region-announcer>`"},story:{inline:!1,height:`320px`}},confection:{title:`Live region announcer`,guidance:`## When to use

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
- ARIA pattern: ARIA live regions (WAI-ARIA 1.2 [\`status\`](?path=/docs/components-status-status--docs) and \`alert\` roles).

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs), when it copies, [\`combo-button\`](?path=/docs/components-actions-combo-button--docs), when it is busy, [\`toast\`](?path=/docs/components-feedback-toast--docs): announce through this component.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a visible message that also reaches screen readers.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message that stays on the page.
- [\`inline-validation-message\`](?path=/docs/components-feedback-inline-validation-message--docs): a message about one field.`,components:{"cf-live-region-announcer":{attributes:{},defaults:{}}},events:[`cf-announce`]}}},D={name:`Announcer on the page`,args:{innerHTML:`<p>
  An announcer is on this page. It draws nothing: it reads messages to people
  who use a screen reader.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Announcer beside content`,args:{innerHTML:`<p>
  12 results for "firewall". The announcer below this line reads the count aloud
  and draws nothing.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`Announcer with a status line`,args:{innerHTML:`<p role="status">Saved 3 changes.</p>
<p>
  The announcer below this line reads the same words aloud and draws nothing.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}}})))()}var nt=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>I,default:()=>M}),M,N,P,F,I;function L(){return(L=e((()=>{n(),M={render:r,id:`components-feedback-loading-overlay`,title:`Components/Feedback/Loading overlay: cf-loading-overlay`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},delay:{control:`number`,name:`delay`,description:`How long the overlay waits before it shows, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`300`}}},label:{control:`text`,name:`label`,description:'What loads, such as "Loading the orders". Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},loadedLabel:{control:`text`,name:`loadedLabel`,description:'The message for a screen reader at the end. Without it, the text `loaded` of the language of the page: "Loaded" in English.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Lays the overlay over the content.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-loading-overlay slot ":{name:`default`,description:`The content that the overlay lies over.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A loading overlay lies over content that loads again or is being saved. The old content stays in sight behind a veil, and nothing in it takes a click, a key or the focus until `loading` ends. Then the focus goes back to the control that had it. It blocks the content at once. The veil comes only after a moment, so a fast answer does not flicker.\n\n`<cf-loading-overlay>`"},story:{inline:!1,height:`320px`}},confection:{title:`Loading overlay`,guidance:'## When to use\n\n- Content that is already on the page loads again, such as a table after a change of its filter.\n- A form or a panel is being saved, and a second click would send it again.\n\n## When not to use\n\n- The content is not there yet and its layout is known: use [`skeleton`](?path=/docs/components-feedback-skeleton--docs).\n- One button waits for its result: use the `loading` state of [`button`](?path=/docs/components-actions-button--docs).\n- A small part refreshes, and its old content can still be used: use [`spinner`](?path=/docs/components-feedback-spinner--docs) beside it.\n- A [`data-table`](?path=/docs/components-data-display-data-table--docs), a [`card`](?path=/docs/components-cards-card--docs) or a chart of this library loads: set its own `loading` or [`skeleton`](?path=/docs/components-feedback-skeleton--docs).\n- The length of the job is known: use [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs).\n\n## Content rules\n\n1. Put the overlay around the smallest region that must wait, never around the whole page.\n2. Name the work in `label`: "Saving the address", not "Please wait".\n3. Say what is there now in `loaded-label`: "The address is saved".\n4. Always end `loading`, also when the request failed. Then say what went wrong with an [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n\n## Accessibility\n\n- 2.1.1 Keyboard: nothing in the content takes a key or the focus while it loads.\n- 2.4.3 Focus order: the focus goes back to the control that had it. When that control is gone, it goes to the region.\n- 4.1.3 Status messages: one polite message says what loads, and one that it has loaded. A fast answer has none.\n- 1.3.1 Info and relationships: `aria-busy` marks the region while it loads.\n- 2.3.3 Animation from interactions: the ring stands still for a person who asked for less motion.\n- ARIA pattern: none. The region uses `aria-busy` and `inert`, and the message has `role="status"`.\n\n## Related items\n\n- [`skeleton`](?path=/docs/components-feedback-skeleton--docs): shapes in the place of content that is not there yet.\n- [`spinner`](?path=/docs/components-feedback-spinner--docs): a wait in a small place.\n- [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.\n- [`button`](?path=/docs/components-actions-button--docs): has a `loading` state of its own.',components:{"cf-loading-overlay":{attributes:{delay:`delay`,label:`label`,loadedLabel:`loaded-label`,loading:`loading`},defaults:{delay:300,loading:!1}}},events:[]}}},N={name:`A form that is saved`,args:{delay:300,loading:!0,label:`Saving the address`,innerHTML:`<div class="cf-stack">
  <cf-text-input label="Street" value="14 Harbor Street"></cf-text-input>
  <cf-text-input label="City" value="Portland"></cf-text-input>
  <cf-button>Save the address</cf-button>
</div>`},parameters:{confection:{tag:`cf-loading-overlay`}}},P={name:`The same form when nothing loads`,args:{delay:500,loading:!1,loadedLabel:`The address is saved`,innerHTML:`<div class="cf-stack">
  <cf-text-input label="Street" value="14 Harbor Street"></cf-text-input>
  <cf-text-input label="City" value="Portland"></cf-text-input>
  <cf-button>Save the address</cf-button>
</div>`},parameters:{confection:{tag:`cf-loading-overlay`}}},F={name:`A region that has no content yet`,args:{delay:300,loading:!0,label:`Loading the orders`,innerHTML:``},parameters:{confection:{tag:`cf-loading-overlay`}}},I=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "A form that is saved",
  "args": {
    "delay": 300,
    "loading": true,
    "label": "Saving the address",
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-text-input label=\\"Street\\" value=\\"14 Harbor Street\\"></cf-text-input>\\n  <cf-text-input label=\\"City\\" value=\\"Portland\\"></cf-text-input>\\n  <cf-button>Save the address</cf-button>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-loading-overlay"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "The same form when nothing loads",
  "args": {
    "delay": 500,
    "loading": false,
    "loadedLabel": "The address is saved",
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-text-input label=\\"Street\\" value=\\"14 Harbor Street\\"></cf-text-input>\\n  <cf-text-input label=\\"City\\" value=\\"Portland\\"></cf-text-input>\\n  <cf-button>Save the address</cf-button>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-loading-overlay"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "A region that has no content yet",
  "args": {
    "delay": 300,
    "loading": true,
    "label": "Loading the orders",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-loading-overlay"
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}var rt=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>it,default:()=>R}),R,z,B,V,it;function H(){return(H=e((()=>{n(),R={render:r,id:`components-feedback-progress-bar`,title:`Components/Feedback/Progress bar: cf-progress-bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The text that names the task.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},min:{control:`number`,name:`min`,description:`The lowest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the bar: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},value:{control:`number`,name:`value`,description:"How much is done, between `min` and `max`. Leave it out when the amount is not known.",table:{category:`Settings`,type:{summary:`number | null`}}},valueText:{control:`text`,name:`valueText`,description:`The text shown beside the label. When empty, a determinate bar shows its percentage.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`success`,`error`],name:`variant`,description:`The kind of bar: default, success, or error.`,table:{category:`Settings`,type:{summary:`'default' | 'success' | 'error'`},defaultValue:{summary:`"default"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A bar that shows how much of a task is done. Leave `value` out when the amount is not known.\n\n`<cf-progress-bar>`"},story:{inline:!1,height:`320px`}},confection:{title:`Progress bar`,guidance:`## When to use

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
- [\`status\`](?path=/docs/components-status-status--docs): the state of one item in a list.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): announces that a task finished.`,components:{"cf-progress-bar":{attributes:{label:`label`,max:`max`,min:`min`,size:`size`,value:`value`,valueText:`value-text`,variant:`variant`},defaults:{label:``,max:100,min:0,size:`md`,valueText:``,variant:`default`}}},events:[]}}},z={name:`Half done`,args:{label:`Migration progress`,max:100,min:0,size:`md`,valueText:`7 of 14 workloads`,variant:`default`,value:50,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},B={name:`Small, complete, success`,args:{label:`Upload complete`,max:100,min:0,size:`sm`,valueText:``,variant:`success`,value:100,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},V={name:`Unknown length, error look`,args:{label:`Waiting for the export`,max:100,min:0,size:`md`,valueText:``,variant:`error`,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},it=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}}})))()}var at=t({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>st,default:()=>ot}),ot,U,W,G,st;function ct(){return(ct=e((()=>{n(),ot={render:r,id:`components-feedback-skeleton`,title:`Components/Feedback/Skeleton: cf-skeleton`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`number`,name:`count`,description:`How many: lines of text, cards, items of a list, or rows. Without it there are 3 lines, 4 items, 5 rows, and 1 of the others.`,table:{category:`Settings`,type:{summary:`number`}}},height:{control:`text`,name:`height`,description:`The height of a title, a circle, a box, or a chart, as a length of CSS. A circle is as high as it is wide without it.`,table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:'What loads, for a screen reader, such as "Loading projects". Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},loaded:{control:`boolean`,name:`loaded`,description:`Shows the content in place of the shapes.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},loadedLabel:{control:`text`,name:`loadedLabel`,description:'The message for a screen reader when the content is there. Without it, the text `loaded` of the language of the page: "Loaded" in English.',table:{category:`Settings`,type:{summary:`string`}}},shape:{control:`select`,options:[`text`,`title`,`circle`,`box`,`card`,`list`,`row`,`chart`],name:`shape`,description:`What it draws. One shape: text, title, circle, or box. A ready layout: card, list, row (the rows of a table), or chart.`,table:{category:`Settings`,type:{summary:`SkeletonShape`,detail:`export type SkeletonShape = 'text' | 'title' | 'circle' | 'box' | 'card' | 'list' | 'row' | 'chart';`},defaultValue:{summary:`"text"`}}},width:{control:`text`,name:`width`,description:`The width of a text, a title, a circle, or a box, as a length of CSS, such as 12rem or 40%.`,table:{category:`Settings`,type:{summary:`string`}}},"cf-skeleton slot ":{name:`default`,description:"The content. It shows when `loaded` is set.",control:!1,table:{category:`Slots`}},"cf-skeleton slot skeleton":{name:`skeleton`,description:"An arrangement of your own, made of more skeletons, in place of `shape`.",control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Holds the place of content that is still loading with gray shapes. Alone it is one shape or a ready layout. Around content it shows the shapes until `loaded` is set, and then the content. With `label`, or with content in it, it tells a screen reader what loads and when it has loaded. Without both it is a decoration that says nothing, so a page can place several in an arrangement of its own.\n\n`<cf-skeleton>`"},story:{inline:!1,height:`320px`}},confection:{title:`Skeleton`,guidance:'## When to use\n\n- A region holds content that arrives after the page draws, such as a table, a list of cards, a detail panel or a chart, and its layout is known.\n- The wait is from 300 ms to about 10 seconds.\n\n## When not to use\n\n- The wait is shorter than 300 ms: show nothing. A flash of gray shapes is slower to read than the content.\n- A small space or a button waits for a result: use [`spinner`](?path=/docs/components-feedback-spinner--docs), or the `loading` state of [`button`](?path=/docs/components-actions-button--docs).\n- The job has a known length, such as an export: use [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs).\n- A [`data-table`](?path=/docs/components-data-display-data-table--docs), a [`card`](?path=/docs/components-cards-card--docs) or a chart of this library loads: set its own `loading` or `skeleton`, which keeps its frame.\n- The request failed or returned nothing: replace the skeleton with [`empty-state`](?path=/docs/components-feedback-empty-state--docs).\n\n## Content rules\n\n1. Match the content: the same shape, and the same number of lines, cards or rows, so the page does not move when the content arrives.\n2. Name what loads in `label`: "Loading projects", never only "Loading". Give one label to a region, not one to each shape.\n3. Use the fewest shapes that show the layout: 5 rows, not 50.\n4. Do not put text, numbers or icons in a skeleton.\n5. Do not show a skeleton over content that a person is already reading. Keep the old content, and show a [`spinner`](?path=/docs/components-feedback-spinner--docs).\n6. After 30 seconds without an answer, replace the skeleton with [`empty-state`](?path=/docs/components-feedback-empty-state--docs) with `kind="error"`.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: `aria-busy="true"` marks the region that loads. The shapes are hidden from a screen reader.\n- 2.2.2 Pause, stop, hide: the band that moves over the shapes stops for a person who asked for less motion.\n- 2.3.1 Three flashes: the band is a slow gradient and does not flash.\n- 2.4.3 Focus order: the focus does not move when the content replaces the skeleton.\n- 4.1.3 Status messages: one polite message says what loads, and one that it has loaded.\n\n## Related items\n\n- [`spinner`](?path=/docs/components-feedback-spinner--docs): a turning ring for a small region.\n- [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): what replaces the skeleton when there is no content.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs), [`card`](?path=/docs/components-cards-card--docs): components that draw a skeleton of their own.',components:{"cf-skeleton":{attributes:{count:`count`,height:`height`,label:`label`,loaded:`loaded`,loadedLabel:`loaded-label`,shape:`shape`,width:`width`},defaults:{loaded:!1,shape:`text`}}},events:[]}}},U={name:`The rows of a table that loads`,args:{loaded:!1,shape:`row`,count:4,label:`Loading projects`,innerHTML:`<p>Projects</p>`},parameters:{confection:{tag:`cf-skeleton`}}},W={name:`An arrangement of your own`,args:{loaded:!1,shape:`text`,label:`Loading the profile`,innerHTML:`<div slot="skeleton" style="display:flex;align-items:center;gap:1rem">
  <cf-skeleton shape="circle" width="4rem"></cf-skeleton>
  <div style="flex:1;display:grid;gap:0.5rem">
    <cf-skeleton shape="title"></cf-skeleton>
    <cf-skeleton count="1" width="70%"></cf-skeleton>
  </div>
</div>
<p>Jordan Rivera</p>`},parameters:{confection:{tag:`cf-skeleton`}}},G={name:`The other shapes and layouts`,args:{innerHTML:`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.5rem">
  <cf-skeleton shape="card" count="1"></cf-skeleton>
  <cf-skeleton shape="chart" height="14rem"></cf-skeleton>
  <cf-skeleton shape="list" count="3"></cf-skeleton>
  <cf-skeleton shape="text" count="5"></cf-skeleton>
  <cf-skeleton shape="box" height="8rem"></cf-skeleton>
  <cf-skeleton shape="title"></cf-skeleton>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},st=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "The rows of a table that loads",
  "args": {
    "loaded": false,
    "shape": "row",
    "count": 4,
    "label": "Loading projects",
    "innerHTML": "<p>Projects</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-skeleton"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "An arrangement of your own",
  "args": {
    "loaded": false,
    "shape": "text",
    "label": "Loading the profile",
    "innerHTML": "<div slot=\\"skeleton\\" style=\\"display:flex;align-items:center;gap:1rem\\">\\n  <cf-skeleton shape=\\"circle\\" width=\\"4rem\\"></cf-skeleton>\\n  <div style=\\"flex:1;display:grid;gap:0.5rem\\">\\n    <cf-skeleton shape=\\"title\\"></cf-skeleton>\\n    <cf-skeleton count=\\"1\\" width=\\"70%\\"></cf-skeleton>\\n  </div>\\n</div>\\n<p>Jordan Rivera</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-skeleton"
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "The other shapes and layouts",
  "args": {
    "innerHTML": "<div style=\\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.5rem\\">\\n  <cf-skeleton shape=\\"card\\" count=\\"1\\"></cf-skeleton>\\n  <cf-skeleton shape=\\"chart\\" height=\\"14rem\\"></cf-skeleton>\\n  <cf-skeleton shape=\\"list\\" count=\\"3\\"></cf-skeleton>\\n  <cf-skeleton shape=\\"text\\" count=\\"5\\"></cf-skeleton>\\n  <cf-skeleton shape=\\"box\\" height=\\"8rem\\"></cf-skeleton>\\n  <cf-skeleton shape=\\"title\\"></cf-skeleton>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}}})))()}var lt=t({Sample1:()=>K,Sample2:()=>q,Sample3:()=>J,__namedExportsOrder:()=>Y,default:()=>ut}),ut,K,q,J,Y;function dt(){return(dt=e((()=>{n(),ut={render:r,id:`components-feedback-spinner`,title:`Components/Feedback/Spinner: cf-spinner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The text that names what is loading. Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},showLabel:{control:`boolean`,name:`showLabel`,description:`Shows the label beside the ring.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the ring: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'A turning ring that shows work in progress in a button-sized or small region. The host has `role="status"`.\n\n`<cf-spinner>`'},story:{inline:!1,height:`320px`}},confection:{title:`Spinner`,guidance:`## When to use

- A small region refreshes in place, such as the figures on a card, a table cell, or a panel header.
- A control next to a field checks a value, such as "Checking name" beside a project name.
- A small space has no room for a label, a bar, or placeholder shapes.

## When not to use

- A whole region or page loads: use [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs).
- The job has a known length: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) with the percentage.
- An action started by a button is running: use the \`loading\` state of [\`button\`](?path=/docs/components-actions-button--docs). The button draws its own spinner (\`cf-button__spinner\`) and keeps its label. Do not place \`spinner\` inside a button.
- The wait is longer than about 10 seconds: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) or [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs) with text that says what is happening.
- Nothing is loading, and the item only needs a status: use [\`status\`](?path=/docs/components-status-status--docs).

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
- ARIA pattern: the [\`status\`](?path=/docs/components-status-status--docs) role (WAI-ARIA Authoring Practices).

## Related items

- [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs): placeholder shapes for a region or page.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.
- [\`button\`](?path=/docs/components-actions-button--docs): draws its own spinner in the loading state.
- [\`status\`](?path=/docs/components-status-status--docs): a status with a shape, not a wait.
- [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs): the component that decides between the loading indicators.`,components:{"cf-spinner":{attributes:{label:`label`,showLabel:`show-label`,size:`size`},defaults:{showLabel:!1,size:`md`}}},events:[]}}},K={name:`Default`,args:{showLabel:!1,size:`md`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},q={name:`Large with a label`,args:{showLabel:!0,size:`lg`,label:`Loading projects`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},J={name:`Small inline`,args:{showLabel:!1,size:`sm`,label:`Saving`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},Y=[`Sample1`,`Sample2`,`Sample3`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>X,Sample2:()=>Z,Sample3:()=>Q,__namedExportsOrder:()=>nn,default:()=>tn}),tn,X,Z,Q,nn;function $(){return($=e((()=>{n(),tn={render:r,id:`components-feedback-toast`,title:`Components/Feedback/Toast: cf-toast cf-toast-region`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},actionLabel:{control:`text`,name:`actionLabel`,description:`The text of the action button. Without it there is no action button.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},duration:{control:`number`,name:`duration`,description:`How long the toast stays, in milliseconds. 0 keeps it until the user closes it.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`6000`}}},leaving:{control:`boolean`,name:`leaving`,description:`Marks the toast as leaving, which starts its exit.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`],name:`variant`,description:`The kind of message: info, success, warning, or error. An error toast never closes by itself.`,table:{category:`Settings`,type:{summary:`ToastVariant`,detail:`export type ToastVariant = 'info' | 'success' | 'warning' | 'error';`},defaultValue:{summary:`"info"`}}},"cf-toast slot ":{name:`default`,description:`The message text.`,control:!1,table:{category:`Slots`}},"cf-toast event cf-action":{name:`cf-action`,description:`When the user presses the action button.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-toast event cf-close":{name:`cf-close`,description:"When the toast starts to leave. `detail.reason` is `timeout`, `close-button`, `action`, `limit`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-toast method dismiss":{name:`dismiss`,description:"Plays the exit motion, then removes the toast. `reason` is reported in `cf-close`.",control:!1,table:{category:`Methods`,type:{summary:`dismiss(reason?: string) => Promise<void>`}}},"cf-toast-region slot ":{name:`default`,description:`The toasts, oldest first.`,control:!1,table:{category:`Slots of cf-toast-region`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A short message about an action that just happened. Create one with the `showToast` function of `toast.helpers`, or place `cf-toast` in a `cf-toast-region`.\n\n`<cf-toast>` `<cf-toast-region>`"},story:{inline:!1,height:`320px`}},confection:{title:`Toast`,guidance:`## When to use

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

- 4.1.3 Status messages: each toast is a live region. Role [\`status\`](?path=/docs/components-status-status--docs) with \`aria-live="polite"\` for info, success, and warning. Role \`alert\` for error. The region exists before the first toast arrives.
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
<cf-toast variant="warning" duration="0">Budget is at 90 percent</cf-toast>`},parameters:{confection:{tag:`cf-toast-region`},controls:{include:[`HTML`,`Data in the HTML`]}}},nn=[`Sample1`,`Sample2`,`Sample3`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}export{ee as alert_banner_stories_exports,ne as empty_state_stories_exports,ae as feedback_widget_stories_exports,c as init_alert_banner_stories,ie as init_empty_state_stories,_ as init_feedback_widget_stories,le as init_inline_message_stories,T as init_inline_validation_message_stories,j as init_live_region_announcer_stories,L as init_loading_overlay_stories,H as init_progress_bar_stories,ct as init_skeleton_stories,dt as init_spinner_stories,$ as init_toast_stories,se as inline_message_stories_exports,ue as inline_validation_message_stories_exports,tt as live_region_announcer_stories_exports,nt as loading_overlay_stories_exports,rt as progress_bar_stories_exports,at as skeleton_stories_exports,lt as spinner_stories_exports,en as toast_stories_exports};