import{__esmMin as t,__exportAll as e}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as c,showSample as m}from"./library.js";var ee=e({Sample1:()=>r,Sample2:()=>i,Sample3:()=>a,__namedExportsOrder:()=>o,default:()=>n}),n,r,i,a,o;function s(){return(s=t((()=>{c(),n={render:m,id:`components-feedback-alert-banner`,title:`Components/Feedback/Alert banner: cf-alert-banner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},dismissible:{control:`boolean`,name:`dismissible`,description:`Shows a button that dismisses the banner.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},edgeToEdge:{control:`boolean`,name:`edgeToEdge`,description:`For a banner from one edge of the window to the other, such as one above the header: square corners and no line at the end.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The title of the message.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},live:{control:`boolean`,name:`live`,description:`Announces the banner to assistive technology as an alert, in place of a status.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`,`emergency`],name:`variant`,description:`The kind of message: info, success, warning, error, or emergency.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'warning' | 'error' | 'emergency'`},defaultValue:{summary:`"info"`}}},"cf-alert-banner slot ":{name:`default`,description:`The message body.`,control:!1,table:{category:`Slots`}},"cf-alert-banner slot actions":{name:`actions`,description:`Links or buttons for the next step.`,control:!1,table:{category:`Slots`}},"cf-alert-banner event cf-before-close":{name:`cf-before-close`,description:"When the user is about to dismiss the banner. `preventDefault()` keeps it.",control:!1,table:{category:`Events`,type:{summary:`{ reason: "close-button"; }`}}},"cf-alert-banner event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-alert-banner event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-alert-banner event cf-close":{name:`cf-close`,description:`When the user has dismissed the banner.`,control:!1,table:{category:`Events`,type:{summary:`{ reason: "close-button"; }`}}},"cf-alert-banner event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-alert-banner event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-alert-banner event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A message for a whole page or service, full width at the top of the content.

\`<cf-alert-banner>\``},story:{inline:!1,height:`320px`}},confection:{title:`Alert banner`,guidance:`## When to use

- Announce planned maintenance, a changed deadline, or a service-wide problem, at the top of the page content.
- Report a company emergency that affects a service the user depends on.
- Show a result that applies to the whole page, such as a completed migration.

## When not to use

- The message is about one section of a page or one form: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The message is about one field: use [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs).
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
- 4.1.3 Status messages: role [\`status\`](?path=/docs/components-data-display-status--docs) for a banner present at load, role \`alert\` for a banner that appears later.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), used only for the \`live\` setting.

## Events

Listen on the \`<cf-alert-banner>\` itself:

\`\`\`js
document.querySelector('cf-alert-banner').addEventListener('cf-before-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): the same kinds of message, for a section of a page.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a message about an action that just happened.
- [\`form\`](?path=/docs/components-inputs-form--docs): lists the problems of a form.
- [\`button\`](?path=/docs/components-actions-button--docs), [\`link\`](?path=/docs/components-actions-link--docs): the actions inside the banner.`,components:{"cf-alert-banner":{attributes:{dismissible:`dismissible`,edgeToEdge:`edge-to-edge`,heading:`heading`,live:`live`,variant:`variant`},defaults:{dismissible:!1,edgeToEdge:!1,heading:``,live:!1,variant:`info`}}},events:[`cf-before-close`,`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},r={name:`Information with a link`,args:{dismissible:!0,edgeToEdge:!1,heading:`Scheduled maintenance Saturday, 6:00 to 9:00 a.m. UTC`,live:!1,variant:`info`,innerHTML:`The request portal is unavailable during this time. Workloads that are already
running are not affected.<a slot="actions" href="#notice">Read the maintenance
notice</a>`},parameters:{confection:{tag:`cf-alert-banner`}}},i={name:`Warning that is announced`,args:{dismissible:!1,edgeToEdge:!1,heading:`Certificate expires in 14 days`,live:!0,variant:`warning`,innerHTML:`The TLS certificate for storefront-prod expires on November 13. Renew it before
then to avoid an outage.<a slot="actions" href="#renew">Renew certificate</a>`},parameters:{confection:{tag:`cf-alert-banner`}}},a={name:`Error without actions`,args:{dismissible:!1,edgeToEdge:!1,heading:`Billing is detached from 3 projects`,live:!1,variant:`error`,innerHTML:`Workloads in these projects cannot start new resources until a billing account
is linked again.`},parameters:{confection:{tag:`cf-alert-banner`}}},o=[`Sample1`,`Sample2`,`Sample3`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}}})))()}var te=e({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>p,default:()=>l}),l,u,d,f,p;function re(){return(re=t((()=>{c(),l={render:m,id:`components-feedback-empty-state`,title:`Components/Feedback/Empty state: cf-empty-state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},bordered:{control:`boolean`,name:`bordered`,description:`Draws a border around it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},compact:{control:`boolean`,name:`compact`,description:`For a small region such as a chart or a card: a smaller icon and heading, less room around them, and the content in the middle of the height it is given.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},filters:{control:`object`,name:`filters`,description:`No results: the filters that are set, as a list of names.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},heading:{control:`text`,name:`heading`,description:'The title. With `kind="no-results"` it writes one itself when this is not set.',table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:"The level of the heading, from 1 to 6, that fits the outline of the page. Without it, it is 2, or 1 with `page`.",table:{category:`Settings`,type:{summary:`number`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon in the circle. Each kind has its own when this is not set.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},kind:{control:`select`,options:[`empty`,`no-results`,`error`],name:`kind`,description:`Why there is nothing: empty (nothing yet), no-results (a search or a filter matched nothing), or error (it failed to load).`,table:{category:`Settings`,type:{summary:`EmptyKind`,detail:`export type EmptyKind = 'empty' | 'no-results' | 'error';`},defaultValue:{summary:`"empty"`}}},noun:{control:`text`,name:`noun`,description:'No results: the name of the things that were not found, such as orders. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},page:{control:`boolean`,name:`page`,description:`It stands for the whole page and not for a region of it: there is more room around it, the heading is of level 1, and an error is no alert.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},query:{control:`text`,name:`query`,description:`No results: the text that was searched for.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},reference:{control:`text`,name:`reference`,description:`Error: the reference code that a person can give to support.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},retrying:{control:`boolean`,name:`retrying`,description:`Error: shows that the retry is running, and blocks the Try again button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},searched:{control:`text`,name:`searched`,description:`No results: what was searched, shown when no filters are set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statusHref:{control:`text`,name:`statusHref`,description:`Error: the address of the status of the service. Without it there is no link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},suggestions:{control:`object`,name:`suggestions`,description:'What a person can try, as a list. With `kind="no-results"` it suggests something itself when this is not set.',table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},time:{control:`text`,name:`time`,description:`Error: the time of the error, shown after the reference code.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-empty-state slot ":{name:`default`,description:`The text: why there is nothing and what happens next, in 1 or 2 sentences.`,control:!1,table:{category:`Slots`}},"cf-empty-state slot actions":{name:`actions`,description:`The buttons, after the ones that a kind draws itself.`,control:!1,table:{category:`Slots`}},"cf-empty-state event cf-clear":{name:`cf-clear`,description:`The user pressed Clear search or Clear filters. The page resets the search and the filters.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-empty-state event cf-retry":{name:`cf-retry`,description:"The user pressed Try again. The page repeats the request and sets `retrying` while it runs.",control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'Says why a list, a region or a page has nothing to show, and what to do next. The title is `heading`, the text is the content between the tags, and the buttons go in the `actions` slot. With `kind="no-results"` it writes the title, the text, up to 3 suggestions and the Clear button itself, from `noun`, `query` and `filters`. With `kind="error"` it draws the Try again button, a link to the status of the service, and a line with a reference code, and a screen reader hears it at once.\n\n`<cf-empty-state>`'},story:{inline:!1,height:`320px`}},confection:{title:`Empty state`,guidance:`## When to use

- \`kind="empty"\`: nothing exists yet, such as a new account with no projects. The work is done, such as an approval queue with nothing waiting. Or nothing is shared with the person yet.
- \`kind="no-results"\`: a search, a filter or a date range matched nothing in a table, a list or a grid of cards.
- \`kind="error"\`: the content of a region or a page failed to load because of the network, the server or a time limit, while the rest of the page works.
- The region is small, such as a chart or a card: set \`compact\`, and \`bordered\` when the region has no frame of its own. The charts of the library draw it this way when they have no data.

## When not to use

- The content is still loading: use [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs).
- The person lacks permission: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`restricted\`.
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

## Events

Listen on the \`<cf-empty-state>\` itself:

\`\`\`js
document.querySelector('cf-empty-state').addEventListener('cf-clear', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs): the content is still loading.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the search and the filters that stay above it.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): shows its own empty message, which follows these content rules.
- [\`button\`](?path=/docs/components-actions-button--docs): the actions.`,components:{"cf-empty-state":{attributes:{bordered:`bordered`,compact:`compact`,heading:`heading`,headingLevel:`heading-level`,iconName:`icon-name`,kind:`kind`,noun:`noun`,page:`page`,query:`query`,reference:`reference`,retrying:`retrying`,searched:`searched`,statusHref:`status-href`,time:`time`},defaults:{bordered:!1,compact:!1,filters:[],heading:``,kind:`empty`,page:!1,query:``,reference:``,retrying:!1,searched:``,statusHref:``,suggestions:[],time:``}}},events:[`cf-clear`,`cf-retry`]}}},u={name:`First use with an action`,args:{bordered:!1,compact:!1,filters:[],heading:`You have no projects yet`,kind:`empty`,page:!1,query:``,reference:``,retrying:!1,searched:``,statusHref:``,suggestions:[],time:``,iconName:`cloud`,innerHTML:`A project holds the resources for one workload in one environment. Request your
first project and the records team sets it up within 2 business
days.<cf-button slot="actions">Request a
project</cf-button><a slot="actions" href="#guide">Read the guide</a>`},parameters:{confection:{tag:`cf-empty-state`}}},d={name:`A search that found nothing`,args:{bordered:!0,compact:!1,filters:[`Environment is Production`],heading:``,kind:`no-results`,page:!1,query:`payroll`,reference:``,retrying:!1,searched:``,statusHref:``,suggestions:[],time:``,noun:`projects`,headingLevel:3,innerHTML:`<a slot="actions" href="#help">Ask for help</a>`},parameters:{confection:{tag:`cf-empty-state`}}},f={name:`A region that failed to load`,args:{bordered:!0,compact:!1,filters:[],heading:`We could not load the budget summary`,kind:`error`,page:!1,query:``,reference:`7F3K-92QD`,retrying:!1,searched:``,statusHref:`#status`,suggestions:[],time:`14:32 UTC`,innerHTML:`Your data is safe and nothing was changed. Try again in a few minutes. If the
problem continues, contact the records team.`},parameters:{confection:{tag:`cf-empty-state`}}},p=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "First use with an action",
  "args": {
    "bordered": false,
    "compact": false,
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
    "compact": false,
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
    "compact": false,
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
}`,...f.parameters?.docs?.source}}}})))()}var ne=e({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>y,default:()=>h}),h,g,_,v,y;function b(){return(b=t((()=>{c(),h={render:m,id:`components-feedback-inline-message`,title:`Components/Feedback/Inline message: cf-inline-message`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`The text of the action link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},actionHref:{control:`text`,name:`actionHref`,description:`The address of the action link.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},live:{control:`select`,options:[``,`status`,`alert`],name:`live`,description:"The live region role: `status`, or `alert` for an error. Set it when the message appears after the page has loaded.",table:{category:`Settings`,type:{summary:`'' | 'status' | 'alert'`},defaultValue:{summary:`""`}}},plain:{control:`boolean`,name:`plain`,description:`Draws the message as a line in the color of its kind, with no surface and no frame: the form of the error under a field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`],name:`variant`,description:`The kind of message: info, success, warning, or error.`,table:{category:`Settings`,type:{summary:`'info' | 'success' | 'warning' | 'error'`},defaultValue:{summary:`"info"`}}},"cf-inline-message slot ":{name:`default`,description:`The sentence.`,control:!1,table:{category:`Slots`}},"cf-inline-message event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-inline-message event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-inline-message event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-inline-message event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-inline-message event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"An inline message states one short fact or result inside a card, a panel, or a table cell. The sentence is the content between the tags. The optional action is a link: its text is `action` and its target is `action-href`. Set `live` to `status`, or to `alert` for an error, when the message appears after the page has loaded. With `plain` it is a line with no surface, as the fields draw their errors: give the tag an `id` and name it in the `aria-describedby` of the control.\n\n`<cf-inline-message>`"},story:{inline:!1,height:`320px`}},confection:{title:`Inline message`,guidance:`## When to use

- A card or table row needs a short note about its own content, such as "Budget updated 2 hours ago".
- A row has a problem that needs one sentence and one link, such as "Billing link failed. Retry".
- A panel confirms a small result, such as "Settings saved".
- A control of your own needs an error or a confirmation under it, as the fields of the library have: set \`plain\`, give the message an \`id\`, and name it in the \`aria-describedby\` of the control. A field of the library draws its own error: set its \`error\`.

## When not to use

- The message needs a title, several sentences, or a list: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- The message applies to the whole page or site: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- The message reports an action that just finished and then goes away: use [\`toast\`](?path=/docs/components-feedback-toast--docs).
- The message shows the live state of a service: use [\`status\`](?path=/docs/components-data-display-status--docs).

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
- 4.1.3 Status messages: \`role="alert"\` for an error message that appears after load, \`role="status"\` for the others. A message that is on the page at load has no role. The page sets the role with the \`live\` attribute (\`alert\` or [\`status\`](?path=/docs/components-data-display-status--docs)), because the tag puts the role on its own surface.
- 2.5.8 Target size (minimum): the action is at least 24 px tall.
- 1.3.1 Info and relationships: the icon is decoration (\`aria-hidden="true"\`).

## Events

Listen on the \`<cf-inline-message>\` itself:

\`\`\`js
document.querySelector('cf-inline-message').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): larger messages in the flow of a page.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): draws the error of its field as a plain inline message.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a message that goes away.
- [\`status\`](?path=/docs/components-data-display-status--docs): a live status.`,components:{"cf-inline-message":{attributes:{action:`action`,actionHref:`action-href`,live:`live`,plain:`plain`,variant:`variant`},defaults:{action:``,actionHref:`#`,live:``,plain:!1,variant:`info`}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},g={name:`Information`,args:{action:``,actionHref:`#`,live:``,plain:!1,variant:`info`,innerHTML:`Costs update once a day at 02:00 UTC.`},parameters:{confection:{tag:`cf-inline-message`}}},_={name:`Success with an action, a warning, and the plain error of a field`,args:{innerHTML:`<div class="cf-stack">
  <cf-inline-message
    variant="success"
    action="View the report"
    action-href="#report"
    live="status"
  >
    Budget saved for storefront-prod.
  </cf-inline-message>
  <cf-inline-message variant="warning">The budget ends in 3 days.</cf-inline-message>
  <cf-inline-message variant="error" plain id="amount-error">
    Enter an amount in dollars, such as 1,250.
  </cf-inline-message>
  <cf-inline-message variant="success" plain>The amount is within the budget.</cf-inline-message>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},v={name:`Error that is announced`,args:{action:`Try again`,actionHref:`#retry`,live:`alert`,plain:!1,variant:`error`,innerHTML:`The budget could not be saved.`},parameters:{confection:{tag:`cf-inline-message`}}},y=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Information",
  "args": {
    "action": "",
    "actionHref": "#",
    "live": "",
    "plain": false,
    "variant": "info",
    "innerHTML": "Costs update once a day at 02:00 UTC."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-message"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Success with an action, a warning, and the plain error of a field",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-inline-message\\n    variant=\\"success\\"\\n    action=\\"View the report\\"\\n    action-href=\\"#report\\"\\n    live=\\"status\\"\\n  >\\n    Budget saved for storefront-prod.\\n  </cf-inline-message>\\n  <cf-inline-message variant=\\"warning\\">The budget ends in 3 days.</cf-inline-message>\\n  <cf-inline-message variant=\\"error\\" plain id=\\"amount-error\\">\\n    Enter an amount in dollars, such as 1,250.\\n  </cf-inline-message>\\n  <cf-inline-message variant=\\"success\\" plain>The amount is within the budget.</cf-inline-message>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Error that is announced",
  "args": {
    "action": "Try again",
    "actionHref": "#retry",
    "live": "alert",
    "plain": false,
    "variant": "error",
    "innerHTML": "The budget could not be saved."
  },
  "parameters": {
    "confection": {
      "tag": "cf-inline-message"
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ie=e({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>ae,default:()=>x}),x,S,C,w,ae;function oe(){return(oe=t((()=>{c(),x={render:m,id:`components-feedback-live-region-announcer`,title:`Components/Feedback/Live region announcer: cf-live-region-announcer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},"cf-live-region-announcer event cf-announce":{name:`cf-announce`,description:"When a message is written to a region. `detail.message` and `detail.politeness`.",control:!1,table:{category:`Events`,type:{summary:`{ message: string; politeness: Politeness; }`}}},"cf-live-region-announcer method announce":{name:`announce`,description:`Queues a message on the region for its politeness and returns at once, without waiting for the queue to drain. An unknown politeness is read as polite.`,control:!1,table:{category:`Methods`,type:{summary:`announce(message: string, politeness?: string) => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Announces short messages to screen readers through two visually hidden live regions. Place one on the page, near the end of the body, or call the `announce` function of `live-region-announcer.helpers` and the first call places it.\n\n`<cf-live-region-announcer>`"},story:{inline:!1,height:`320px`}},confection:{title:`Live region announcer`,guidance:`## When to use

- A component changes something on screen and the user cannot see it with a screen reader, such as a copied value, a saved draft, or an export that started.
- Several components on one page need to announce through one shared place.

## When not to use

- The message is also shown as text on the page that the user can reach: put \`role="status"\` on that text.
- The message is about one form field: use [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs).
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
- ARIA pattern: ARIA live regions (WAI-ARIA 1.2 [\`status\`](?path=/docs/components-data-display-status--docs) and \`alert\` roles).

## Events

Listen on the \`<cf-live-region-announcer>\` itself:

\`\`\`js
document.querySelector('cf-live-region-announcer').addEventListener('cf-announce', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs), when it copies, [\`combo-button\`](?path=/docs/components-actions-combo-button--docs), when it is busy, [\`toast\`](?path=/docs/components-feedback-toast--docs): announce through this component.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): a visible message that also reaches screen readers.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message that stays on the page.
- [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs): a message about one field.`,components:{"cf-live-region-announcer":{attributes:{},defaults:{}}},events:[`cf-announce`]}}},S={name:`Announcer on the page`,args:{innerHTML:`<p>
  An announcer is on this page. It draws nothing: it reads messages to people
  who use a screen reader.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C={name:`Announcer beside content`,args:{innerHTML:`<p>
  12 results for "firewall". The announcer below this line reads the count aloud
  and draws nothing.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},w={name:`Announcer with a status line`,args:{innerHTML:`<p role="status">Saved 3 changes.</p>
<p>
  The announcer below this line reads the same words aloud and draws nothing.
</p>
<cf-live-region-announcer></cf-live-region-announcer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ae=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}var se=e({Sample1:()=>E,Sample2:()=>D,Sample3:()=>O,__namedExportsOrder:()=>k,default:()=>T}),T,E,D,O,k;function A(){return(A=t((()=>{c(),T={render:m,id:`components-feedback-loading-overlay`,title:`Components/Feedback/Loading overlay: cf-loading-overlay`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},delay:{control:`number`,name:`delay`,description:`How long the overlay waits before it shows, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`300`}}},label:{control:`text`,name:`label`,description:'What loads, such as "Loading the orders". Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},loadedLabel:{control:`text`,name:`loadedLabel`,description:'The message for a screen reader at the end. Without it, the text `loaded` of the language of the page: "Loaded" in English.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Lays the overlay over the content.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-loading-overlay slot ":{name:`default`,description:`The content that the overlay lies over.`,control:!1,table:{category:`Slots`}},"cf-loading-overlay event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-loading-overlay event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-loading-overlay event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-loading-overlay event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-loading-overlay event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A loading overlay lies over content that loads again or is being saved. The old content stays in sight behind a veil, and nothing in it takes a click, a key or the focus until `loading` ends. Then the focus goes back to the control that had it. It blocks the content at once. The veil comes only after a moment, so a fast answer does not flicker.\n\n`<cf-loading-overlay>`"},story:{inline:!1,height:`320px`}},confection:{title:`Loading overlay`,guidance:'## When to use\n\n- Content that is already on the page loads again, such as a table after a change of its filter.\n- A form or a panel is being saved, and a second click would send it again.\n\n## When not to use\n\n- The content is not there yet and its layout is known: use [`skeleton`](?path=/docs/components-feedback-skeleton--docs).\n- One button waits for its result: use the `loading` state of [`button`](?path=/docs/components-actions-button--docs).\n- A small part refreshes, and its old content can still be used: use [`spinner`](?path=/docs/components-feedback-spinner--docs) beside it.\n- A [`data-table`](?path=/docs/components-data-display-data-table--docs), a [`card`](?path=/docs/components-cards-card--docs) or a chart of this library loads: set its own `loading` or [`skeleton`](?path=/docs/components-feedback-skeleton--docs).\n- The length of the job is known: use [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs).\n\n## Content rules\n\n1. Put the overlay around the smallest region that must wait, never around the whole page.\n2. Name the work in `label`: "Saving the address", not "Please wait".\n3. Say what is there now in `loaded-label`: "The address is saved".\n4. Always end `loading`, also when the request failed. Then say what went wrong with an [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n\n## Accessibility\n\n- 2.1.1 Keyboard: nothing in the content takes a key or the focus while it loads.\n- 2.4.3 Focus order: the focus goes back to the control that had it. When that control is gone, it goes to the region.\n- 4.1.3 Status messages: one polite message says what loads, and one that it has loaded. A fast answer has none.\n- 1.3.1 Info and relationships: `aria-busy` marks the region while it loads.\n- 2.3.3 Animation from interactions: the ring stands still for a person who asked for less motion.\n- ARIA pattern: none. The region uses `aria-busy` and `inert`, and the message has `role="status"`.\n\n## Events\n\nListen on the `<cf-loading-overlay>` itself:\n\n```js\ndocument.querySelector(\'cf-loading-overlay\').addEventListener(\'cf-blur\', (event) => console.log(event.detail));\n```\n\nA listener on it also hears the events of the components that you put inside it. `event.target` is the one that sent the event.\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`skeleton`](?path=/docs/components-feedback-skeleton--docs): shapes in the place of content that is not there yet.\n- [`spinner`](?path=/docs/components-feedback-spinner--docs): a wait in a small place.\n- [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.\n- [`button`](?path=/docs/components-actions-button--docs): has a `loading` state of its own.',components:{"cf-loading-overlay":{attributes:{delay:`delay`,label:`label`,loadedLabel:`loaded-label`,loading:`loading`},defaults:{delay:300,loading:!1}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},E={name:`A form that is saved`,args:{delay:300,loading:!0,label:`Saving the address`,innerHTML:`<div class="cf-stack">
  <cf-text-input label="Street" value="14 Harbor Street"></cf-text-input>
  <cf-text-input label="City" value="Portland"></cf-text-input>
  <cf-button>Save the address</cf-button>
</div>`},parameters:{confection:{tag:`cf-loading-overlay`}}},D={name:`The same form when nothing loads`,args:{delay:500,loading:!1,loadedLabel:`The address is saved`,innerHTML:`<div class="cf-stack">
  <cf-text-input label="Street" value="14 Harbor Street"></cf-text-input>
  <cf-text-input label="City" value="Portland"></cf-text-input>
  <cf-button>Save the address</cf-button>
</div>`},parameters:{confection:{tag:`cf-loading-overlay`}}},O={name:`A region that has no content yet`,args:{delay:300,loading:!0,label:`Loading the orders`,innerHTML:``},parameters:{confection:{tag:`cf-loading-overlay`}}},k=[`Sample1`,`Sample2`,`Sample3`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}}})))()}var ce=e({Sample1:()=>M,Sample2:()=>N,Sample3:()=>P,__namedExportsOrder:()=>F,default:()=>j}),j,M,N,P,F;function I(){return(I=t((()=>{c(),j={render:m,id:`components-feedback-progress-bar`,title:`Components/Feedback/Progress bar: cf-progress-bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The text that names the task.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},measure:{control:`boolean`,name:`measure`,description:`The bar measures an amount against a limit, such as storage used. It is no task that advances, so a screen reader hears a meter.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},min:{control:`number`,name:`min`,description:`The lowest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},size:{control:`select`,options:[`sm`,`md`],name:`size`,description:`The height of the bar: sm or md.`,table:{category:`Settings`,type:{summary:`'sm' | 'md'`},defaultValue:{summary:`"md"`}}},status:{control:`text`,name:`status`,description:`A line under the bar that names the state, such as "Close to the limit".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`number`,name:`value`,description:"How much is done, between `min` and `max`. Leave it out when the amount is not known.",table:{category:`Settings`,type:{summary:`number | null`}}},valueText:{control:`text`,name:`valueText`,description:`The text shown beside the label, such as "7 of 14 workloads" or "42 GB of 100 GB". When empty, a determinate bar shows its percentage.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`success`,`warning`,`error`],name:`variant`,description:`The kind of bar: default, success, warning, or error.`,table:{category:`Settings`,type:{summary:`'default' | 'success' | 'warning' | 'error'`},defaultValue:{summary:`"default"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A bar that shows how much of a task is done, or, with `measure`, how much of a limit is used. Leave `value` out when the amount of a task is not known. The page sets the look from its own thresholds, and `status` names the state in words under the bar.\n\n`<cf-progress-bar>`"},story:{inline:!1,height:`320px`}},confection:{title:`Progress bar`,guidance:`## When to use

- Show a task with a known number of steps, such as "Creating 4 of 6 resources".
- Show a percentage for an upload, an export, or a backup.
- Show that work is running when the length is not known, such as a permissions check.
- Show an amount used against its limit, such as budget, quota, storage, or capacity: set \`measure\`.

## When not to use

- The user moves through the steps of a form: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The wait is under 1 second: show nothing.
- The wait is inside one button: use the loading state of [\`button\`](?path=/docs/components-actions-button--docs).
- The indicator sits in a small space with no label: use [\`spinner\`](?path=/docs/components-feedback-spinner--docs).
- A share of a whole across several parts: use [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs).
- Items compared with each other: use [\`ranked-bar-list\`](?path=/docs/components-data-display-ranked-bar-list--docs).
- Several measures in rows, each with a target: use [\`progress-chart\`](?path=/docs/components-data-visualization-progress-chart--docs).
- A value with no limit: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).

## Content rules

1. Name the task with a gerund or a noun phrase: "Creating resources", "Uploading export".
2. Write the value as the unit the user cares about: "3 of 5 steps", "64%", "4 of 6 resources".
3. Do not write "Loading" or "Please wait". Name what is loading.
4. For a failed task, state the point of failure in the value text: "Failed at 62%".
5. Use sentence case and no final period.
6. For a measure, the label names what is measured: "Monthly budget", "Storage used". The value text states the used amount and the limit: "$412K of $500K".
7. The status names the state and the threshold: "Over 80 percent of budget". It does not say "Warning" alone.
8. Use the same thresholds for the same measure in every product. The page sets \`variant\` from them.

## Accessibility

- 1.4.11 Non-text contrast: the fill meets 3:1 against the track in both modes.
- 1.4.1 Use of color: for a task, success and error add a check or cross icon with an accessible name ("Complete", "Failed"), and the value text states the result. For a measure, a warning and an error have a shape and words in [\`status\`](?path=/docs/components-data-display-status--docs).
- 1.4.3 Contrast (minimum): the label and value text meet 4.5:1.
- 2.2.2 Pause, stop, hide: the indeterminate motion is part of an activity in progress. Under reduced motion it stops.
- 4.1.2 Name, role, value: role \`progressbar\`, an accessible name from the label, and the current value or no value. With \`measure\` the role is \`meter\`, because the amount does not advance toward an end.
- In forced colors mode the track has an outline and the fill uses the highlight color.
- ARIA pattern: no APG pattern for progress; the APG meter pattern for a measure.

## Related items

- [\`spinner\`](?path=/docs/components-feedback-spinner--docs): progress with no label, in a small space.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): progress through the steps of a form.
- [\`status\`](?path=/docs/components-data-display-status--docs): the state of one item in a list.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): announces that a task finished.
- [\`progress-chart\`](?path=/docs/components-data-visualization-progress-chart--docs): several measures in rows, each with a target.
- [\`ranked-bar-list\`](?path=/docs/components-data-display-ranked-bar-list--docs): bars that compare items.`,components:{"cf-progress-bar":{attributes:{label:`label`,max:`max`,measure:`measure`,min:`min`,size:`size`,status:`status`,value:`value`,valueText:`value-text`,variant:`variant`},defaults:{label:``,max:100,measure:!1,min:0,size:`md`,status:``,valueText:``,variant:`default`}}},events:[]}}},M={name:`A task that is complete, small`,args:{label:`Migration`,max:100,measure:!1,min:0,size:`sm`,status:``,valueText:`14 of 14 workloads`,variant:`success`,value:100,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},N={name:`Unknown length, error look`,args:{label:`Waiting for the export`,max:100,measure:!1,min:0,size:`md`,status:``,valueText:``,variant:`error`,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},P={name:`A measure of a limit, close to it`,args:{label:`Monthly budget`,max:100,measure:!0,min:0,size:`md`,status:`Close to the limit`,valueText:`$8,400 of $10,000`,variant:`warning`,value:84,innerHTML:``},parameters:{confection:{tag:`cf-progress-bar`}}},F=[`Sample1`,`Sample2`,`Sample3`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "A task that is complete, small",
  "args": {
    "label": "Migration",
    "max": 100,
    "measure": false,
    "min": 0,
    "size": "sm",
    "status": "",
    "valueText": "14 of 14 workloads",
    "variant": "success",
    "value": 100,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-progress-bar"
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Unknown length, error look",
  "args": {
    "label": "Waiting for the export",
    "max": 100,
    "measure": false,
    "min": 0,
    "size": "md",
    "status": "",
    "valueText": "",
    "variant": "error",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-progress-bar"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "A measure of a limit, close to it",
  "args": {
    "label": "Monthly budget",
    "max": 100,
    "measure": true,
    "min": 0,
    "size": "md",
    "status": "Close to the limit",
    "valueText": "$8,400 of $10,000",
    "variant": "warning",
    "value": 84,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-progress-bar"
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}var le=e({Sample1:()=>R,Sample2:()=>z,Sample3:()=>B,__namedExportsOrder:()=>V,default:()=>L}),L,R,z,B,V;function H(){return(H=t((()=>{c(),L={render:m,id:`components-feedback-skeleton`,title:`Components/Feedback/Skeleton: cf-skeleton`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`number`,name:`count`,description:`How many: lines of text, cards, items of a list, or rows. Without it there are 3 lines, 4 items, 5 rows, and 1 of the others.`,table:{category:`Settings`,type:{summary:`number`}}},height:{control:`text`,name:`height`,description:`The height of a title, a circle, a box, or a chart, as a length of CSS. A circle is as high as it is wide without it.`,table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:'What loads, for a screen reader, such as "Loading projects". Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},loaded:{control:`boolean`,name:`loaded`,description:`Shows the content in place of the shapes.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},loadedLabel:{control:`text`,name:`loadedLabel`,description:'The message for a screen reader when the content is there. Without it, the text `loaded` of the language of the page: "Loaded" in English.',table:{category:`Settings`,type:{summary:`string`}}},shape:{control:`select`,options:[`text`,`title`,`circle`,`box`,`card`,`list`,`row`,`chart`],name:`shape`,description:`What it draws. One shape: text, title, circle, or box. A ready layout: card, list, row (the rows of a table), or chart.`,table:{category:`Settings`,type:{summary:`SkeletonShape`,detail:`export type SkeletonShape = 'text' | 'title' | 'circle' | 'box' | 'card' | 'list' | 'row' | 'chart';`},defaultValue:{summary:`"text"`}}},width:{control:`text`,name:`width`,description:`The width of a text, a title, a circle, or a box, as a length of CSS, such as 12rem or 40%.`,table:{category:`Settings`,type:{summary:`string`}}},"cf-skeleton slot ":{name:`default`,description:"The content. It shows when `loaded` is set.",control:!1,table:{category:`Slots`}},"cf-skeleton slot skeleton":{name:`skeleton`,description:"An arrangement of your own, made of more skeletons, in place of `shape`.",control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"Holds the place of content that is still loading with gray shapes. Alone it is one shape or a ready layout. Around content it shows the shapes until `loaded` is set, and then the content. With `label`, or with content in it, it tells a screen reader what loads and when it has loaded. Without both it is a decoration that says nothing, so a page can place several in an arrangement of its own.\n\n`<cf-skeleton>`"},story:{inline:!1,height:`320px`}},confection:{title:`Skeleton`,guidance:'## When to use\n\n- A region holds content that arrives after the page draws, such as a table, a list of cards, a detail panel or a chart, and its layout is known.\n- The wait is from 300 ms to about 10 seconds.\n\n## When not to use\n\n- The wait is shorter than 300 ms: show nothing. A flash of gray shapes is slower to read than the content.\n- A small space or a button waits for a result: use [`spinner`](?path=/docs/components-feedback-spinner--docs), or the `loading` state of [`button`](?path=/docs/components-actions-button--docs).\n- The job has a known length, such as an export: use [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs).\n- A [`data-table`](?path=/docs/components-data-display-data-table--docs), a [`card`](?path=/docs/components-cards-card--docs) or a chart of this library loads: set its own `loading` or `skeleton`, which keeps its frame.\n- The request failed or returned nothing: replace the skeleton with [`empty-state`](?path=/docs/components-feedback-empty-state--docs).\n\n## Content rules\n\n1. Match the content: the same shape, and the same number of lines, cards or rows, so the page does not move when the content arrives.\n2. Name what loads in `label`: "Loading projects", never only "Loading". Give one label to a region, not one to each shape.\n3. Use the fewest shapes that show the layout: 5 rows, not 50.\n4. Do not put text, numbers or icons in a skeleton.\n5. Do not show a skeleton over content that a person is already reading. Keep the old content, and show a [`spinner`](?path=/docs/components-feedback-spinner--docs).\n6. After 30 seconds without an answer, replace the skeleton with [`empty-state`](?path=/docs/components-feedback-empty-state--docs) with `kind="error"`.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: `aria-busy="true"` marks the region that loads. The shapes are hidden from a screen reader.\n- 2.2.2 Pause, stop, hide: the band that moves over the shapes stops for a person who asked for less motion.\n- 2.3.1 Three flashes: the band is a slow gradient and does not flash.\n- 2.4.3 Focus order: the focus does not move when the content replaces the skeleton.\n- 4.1.3 Status messages: one polite message says what loads, and one that it has loaded.\n\n## Related items\n\n- [`spinner`](?path=/docs/components-feedback-spinner--docs): a turning ring for a small region.\n- [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): what replaces the skeleton when there is no content.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs), [`card`](?path=/docs/components-cards-card--docs): components that draw a skeleton of their own.',components:{"cf-skeleton":{attributes:{count:`count`,height:`height`,label:`label`,loaded:`loaded`,loadedLabel:`loaded-label`,shape:`shape`,width:`width`},defaults:{loaded:!1,shape:`text`}}},events:[]}}},R={name:`The rows of a table that loads`,args:{loaded:!1,shape:`row`,count:4,label:`Loading projects`,innerHTML:`<p>Projects</p>`},parameters:{confection:{tag:`cf-skeleton`}}},z={name:`An arrangement of your own`,args:{loaded:!1,shape:`text`,label:`Loading the profile`,innerHTML:`<div slot="skeleton" style="display:flex;align-items:center;gap:1rem">
  <cf-skeleton shape="circle" width="4rem"></cf-skeleton>
  <div style="flex:1;display:grid;gap:0.5rem">
    <cf-skeleton shape="title"></cf-skeleton>
    <cf-skeleton count="1" width="70%"></cf-skeleton>
  </div>
</div>
<p>Jordan Rivera</p>`},parameters:{confection:{tag:`cf-skeleton`}}},B={name:`The other shapes and layouts`,args:{innerHTML:`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.5rem">
  <cf-skeleton shape="card" count="1"></cf-skeleton>
  <cf-skeleton shape="chart" height="14rem"></cf-skeleton>
  <cf-skeleton shape="list" count="3"></cf-skeleton>
  <cf-skeleton shape="text" count="5"></cf-skeleton>
  <cf-skeleton shape="box" height="8rem"></cf-skeleton>
  <cf-skeleton shape="title"></cf-skeleton>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},V=[`Sample1`,`Sample2`,`Sample3`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}}})))()}var ue=e({Sample1:()=>W,Sample2:()=>G,Sample3:()=>K,__namedExportsOrder:()=>q,default:()=>U}),U,W,G,K,q;function J(){return(J=t((()=>{c(),U={render:m,id:`components-feedback-spinner`,title:`Components/Feedback/Spinner: cf-spinner`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The text that names what is loading. Without it, the text `loading` of the language of the page: "Loading" in English.',table:{category:`Settings`,type:{summary:`string`}}},showLabel:{control:`boolean`,name:`showLabel`,description:`Shows the label beside the ring.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the ring: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:'A turning ring that shows work in progress in a button-sized or small region. The host has `role="status"`.\n\n`<cf-spinner>`'},story:{inline:!1,height:`320px`}},confection:{title:`Spinner`,guidance:`## When to use

- A small region refreshes in place, such as the figures on a card, a table cell, or a panel header.
- A control next to a field checks a value, such as "Checking name" beside a project name.
- A small space has no room for a label, a bar, or placeholder shapes.

## When not to use

- A whole region or page loads: use [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs).
- The job has a known length: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) with the percentage.
- An action started by a button is running: use the \`loading\` state of [\`button\`](?path=/docs/components-actions-button--docs). The button draws its own spinner (\`cf-button__spinner\`) and keeps its label. Do not place \`spinner\` inside a button.
- The wait is longer than about 10 seconds: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs) or [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs) with text that says what is happening.
- Nothing is loading, and the item only needs a status: use [\`status\`](?path=/docs/components-data-display-status--docs).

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
- ARIA pattern: the [\`status\`](?path=/docs/components-data-display-status--docs) role (WAI-ARIA Authoring Practices).

## Related items

- [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs): placeholder shapes for a region or page.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a job of known length.
- [\`button\`](?path=/docs/components-actions-button--docs): draws its own spinner in the loading state.
- [\`status\`](?path=/docs/components-data-display-status--docs): a status with a shape, not a wait.
- [\`skeleton\`](?path=/docs/components-feedback-skeleton--docs): the component that decides between the loading indicators.`,components:{"cf-spinner":{attributes:{label:`label`,showLabel:`show-label`,size:`size`},defaults:{showLabel:!1,size:`md`}}},events:[]}}},W={name:`Default`,args:{showLabel:!1,size:`md`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},G={name:`Large with a label`,args:{showLabel:!0,size:`lg`,label:`Loading projects`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},K={name:`Small inline`,args:{showLabel:!1,size:`sm`,label:`Saving`,innerHTML:``},parameters:{confection:{tag:`cf-spinner`}}},q=[`Sample1`,`Sample2`,`Sample3`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}}})))()}var de=e({Sample1:()=>X,Sample2:()=>Z,Sample3:()=>Q,__namedExportsOrder:()=>et,default:()=>Y}),Y,X,Z,Q,et;function $(){return($=t((()=>{c(),Y={render:m,id:`components-feedback-toast`,title:`Components/Feedback/Toast: cf-toast cf-toast-region`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},actionLabel:{control:`text`,name:`actionLabel`,description:`The text of the action button. Without it there is no action button.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},duration:{control:`number`,name:`duration`,description:`How long the toast stays, in milliseconds. 0 keeps it until the user closes it.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`6000`}}},leaving:{control:`boolean`,name:`leaving`,description:`Marks the toast as leaving, which starts its exit.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`],name:`variant`,description:`The kind of message: info, success, warning, or error. An error toast never closes by itself.`,table:{category:`Settings`,type:{summary:`ToastVariant`,detail:`export type ToastVariant = 'info' | 'success' | 'warning' | 'error';`},defaultValue:{summary:`"info"`}}},"cf-toast slot ":{name:`default`,description:`The message text.`,control:!1,table:{category:`Slots`}},"cf-toast event cf-action":{name:`cf-action`,description:`When the user presses the action button.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-toast event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-toast event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-toast event cf-close":{name:`cf-close`,description:"When the toast starts to leave. `detail.reason` is `timeout`, `close-button`, `action`, `limit`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-toast event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-toast event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-toast event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-toast method dismiss":{name:`dismiss`,description:"Plays the exit motion, then removes the toast. `reason` is reported in `cf-close`.",control:!1,table:{category:`Methods`,type:{summary:`dismiss(reason?: string) => Promise<void>`}}},"cf-toast-region slot ":{name:`default`,description:`The toasts, oldest first.`,control:!1,table:{category:`Slots of cf-toast-region`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A short message about an action that just happened. Create one with the `showToast` function of `toast.helpers`, or place `cf-toast` in a `cf-toast-region`.\n\n`<cf-toast>` `<cf-toast-region>`"},story:{inline:!1,height:`320px`}},confection:{title:`Toast`,guidance:`## When to use

- Confirm an action the user just took, such as "Project storefront-prod created".
- Offer a single follow-up for that action, such as Undo.
- Report a background result that needs no decision, such as "Export started".

## When not to use

- The message must stay on the page until the user acts on it: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- The message needs a decision before the user can continue: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
- The message is about one field: use [\`inline-message\`](?path=/docs/components-feedback-inline-message--docs).
- The message has more than 1 sentence, a list, or several actions: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) or a callout.
- The user must not miss the message and cannot undo the action: use [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs) with the error variant.

## Content rules

1. Write one sentence that names the thing and the result: "Project storefront-prod created".
2. Use the past tense for a finished action. Do not use "successfully".
3. Use sentence case and no final period for a short message.
4. Name the action with one word or a short verb phrase: "Undo", "View budget".
5. Do not put the only copy of important information in a toast. A toast goes away.

## Accessibility

- 4.1.3 Status messages: each toast is a live region. Role [\`status\`](?path=/docs/components-data-display-status--docs) with \`aria-live="polite"\` for info, success, and warning. Role \`alert\` for error. The region exists before the first toast arrives.
- 2.2.1 Timing adjustable: the timer pauses on hover and focus, and an error toast does not close by itself.
- 1.4.1 Use of color: each variant has its own icon shape and a hidden text label.
- 1.4.3 Contrast (minimum): the message and the buttons meet 4.5:1 on the inverse surface in both modes.
- 2.1.1 Keyboard: the action and the close button work with Tab, Enter, and Space.
- 2.3.3 Animation from interactions: motion is removed under reduced motion.
- 2.5.8 Target size (minimum): the action and the close button are at least 32 px tall.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices) for error, status role for the others.

## Events

Listen on the \`<cf-toast>\` itself:

\`\`\`js
document.querySelector('cf-toast').addEventListener('cf-action', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message that stays on the page.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs), [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): messages that need a decision.
- [\`button\`](?path=/docs/components-actions-button--docs): the Undo action is a text button.`,components:{"cf-toast":{attributes:{actionLabel:`action-label`,duration:`duration`,leaving:`leaving`,variant:`variant`},defaults:{actionLabel:``,duration:6e3,leaving:!1,variant:`info`}},"cf-toast-region":{attributes:{},defaults:{}}},events:[`cf-action`,`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},X={name:`Success with an action`,args:{actionLabel:`Undo`,duration:0,leaving:!1,variant:`success`,innerHTML:`Project storefront-prod created`},parameters:{confection:{tag:`cf-toast`}}},Z={name:`Error message`,args:{actionLabel:``,duration:0,leaving:!1,variant:`error`,innerHTML:`The export failed. Try again.`},parameters:{confection:{tag:`cf-toast`}}},Q={name:`Toasts in a region`,args:{innerHTML:`<cf-toast variant="info" duration="0">Costs updated</cf-toast>
<cf-toast variant="warning" duration="0">Budget is at 90 percent</cf-toast>`},parameters:{confection:{tag:`cf-toast-region`},controls:{include:[`HTML`,`Data in the HTML`]}}},et=[`Sample1`,`Sample2`,`Sample3`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}export{ee as alert_banner_stories_exports,te as empty_state_stories_exports,s as init_alert_banner_stories,re as init_empty_state_stories,b as init_inline_message_stories,oe as init_live_region_announcer_stories,A as init_loading_overlay_stories,I as init_progress_bar_stories,H as init_skeleton_stories,J as init_spinner_stories,$ as init_toast_stories,ne as inline_message_stories_exports,ie as live_region_announcer_stories_exports,se as loading_overlay_stories_exports,ce as progress_bar_stories_exports,le as skeleton_stories_exports,ue as spinner_stories_exports,de as toast_stories_exports};