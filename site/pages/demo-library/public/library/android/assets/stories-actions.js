import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-actions-button-group`,title:`Components/Actions/Button group: cf-button-group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the whole choice.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Fills the width of its container. The buttons share it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name the choice is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`}}},orientation:{control:`select`,options:[`horizontal`,`vertical`],name:`orientation`,description:`The direction of the buttons: horizontal or vertical.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"horizontal"`}}},selection:{control:`select`,options:[`single`,`multiple`],name:`selection`,description:`Keeps a choice: single for one chosen button, multiple for any number of them.`,table:{category:`Settings`,type:{summary:`'single' | 'multiple'`}}},value:{control:`text`,name:`value`,description:'The value of the chosen button, with `selection="single"`.',table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},values:{control:`object`,name:`values`,description:'The values of the chosen buttons, with `selection="multiple"`.',table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},variant:{control:`select`,options:[`attached`,`spaced`],name:`variant`,description:"How the buttons sit: attached or spaced. A group with a `selection` has a look of its own.",table:{category:`Settings`,type:{summary:`'attached' | 'spaced'`},defaultValue:{summary:`"attached"`}}},"cf-button-group slot ":{name:`default`,description:`The buttons.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:'A set of related buttons shown as one unit. Put [`cf-button`](?path=/docs/components-actions-button--docs) or native buttons inside it. It is a labeled group, and every button is a Tab stop. For a bar of controls with 1 Tab stop, put it in a [`cf-toolbar`](?path=/docs/components-actions-toolbar--docs). With `selection="single"` the group keeps one button chosen, such as List, Board or Calendar for a view. The choice is in `value`. It follows the Radio Group pattern: the arrow keys move the focus and choose. With `selection="multiple"` the user turns any number of buttons on and off, and the choice is in `values`. Put [`cf-button`](?path=/docs/components-actions-button--docs) elements inside it, each with a `value`. Without one, the label is the value.\n\n`<cf-button-group>`'}},confection:{title:`Button group`,guidance:'## When to use\n\n- 2 to 5 actions belong together and stay visible, such as "Download", "Copy link", and "Email report".\n- Previous and next controls that act on the same content.\n- The user chooses 1 of 2 to 5 short options and the choice stays visible, such as List, Board, and Calendar for a view, or Day, Week, and Month for a period: set `selection="single"`.\n- The user turns several related things on and off, such as Open and Closed items in a list: set `selection="multiple"`.\n\n## When not to use\n\n- There are more than 5 actions, or fields beside them: use [`toolbar`](?path=/docs/components-actions-toolbar--docs). It moves what does not fit into a menu.\n- There are more than 5 choices, or their labels are long: use [`select`](?path=/docs/components-inputs-select--docs).\n- The choice is a question in a form, with a label that a person reads first: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs).\n- Each choice shows different content in its own panel: use [`tabs`](?path=/docs/components-navigation-tabs--docs).\n- The buttons are the actions of a form: place them in a cluster or a stack, with the primary action first.\n- The items go to other pages: use [`tabs`](?path=/docs/components-navigation-tabs--docs), [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs), or [`pagination`](?path=/docs/components-navigation-pagination--docs).\n- There is 1 action: use [`button`](?path=/docs/components-actions-button--docs). There is 1 setting that is on or off: use [`switch`](?path=/docs/components-inputs-switch--docs).\n\n## Content rules\n\n1. Group buttons that act on the same thing. Name the group: "Share the October cost report", "Finding actions". A group with a choice is named for what the choice changes: "View", "Period".\n2. The label of an action starts with a verb and names the result. See [`button`](?path=/docs/components-actions-button--docs). The label of a choice is 1 or 2 words that name the choice: "List", "Board".\n3. Use the same button variant and size inside an attached group. Use secondary or tertiary buttons. A choice has a look of its own and needs no variant.\n4. Put the most used button first, or keep a natural order such as Day, Week, Month.\n5. Use at most 5 buttons. Use an icon on every button or on none.\n6. A group holds actions or choices, never both. With `selection="multiple"`, every combination makes sense, and so does no choice at all.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the group has `role="group"` or `role="radiogroup"`, and an accessible label.\n- 1.4.1 Use of color: the chosen button has a raised surface and a 2 px border, not a color change alone.\n- 1.4.3 Contrast (minimum): the text of a choice meets 4.5:1 on the track and on the chosen surface in both modes.\n- 1.4.11 Non-text contrast: shared borders keep the 3:1 contrast of the button border, or the buttons are separated by their own surfaces. The border of the chosen button meets 3:1 against the track.\n- 2.1.1 Keyboard: every button is reachable and works from the keyboard.\n- 2.4.3 Focus order: a single choice keeps 1 Tab stop and follows the visual order with the arrow keys.\n- 2.4.7 Focus visible: the focused button draws above its neighbors.\n- 2.5.8 Target size (minimum): the group does not shrink its buttons below 24 px.\n- 4.1.2 Name, role, value: with `selection="single"` each button has `role="radio"`, `aria-checked`, and its place in the group, so a screen reader says "2 of 3". With `selection="multiple"` each button has `aria-pressed`.\n- ARIA pattern (WAI-ARIA Authoring Practices): Radio Group for a single choice, and Button, as toggle buttons, for several choices. A plain group has no pattern.\n\n## Related items\n\n- [`button`](?path=/docs/components-actions-button--docs): the items in a group.\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs): a choice in a form, shown as radio buttons.\n- [`tabs`](?path=/docs/components-navigation-tabs--docs): choices that each show their own panel.\n- [`toolbar`](?path=/docs/components-actions-toolbar--docs): a bar of buttons, groups of buttons and fields, with 1 Tab stop.\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): actions that do not fit.\n- [`pagination`](?path=/docs/components-navigation-pagination--docs): previous and next controls for pages of results.',components:{"cf-button-group":{attributes:{disabled:`disabled`,fullWidth:`full-width`,label:`label`,name:`name`,orientation:`orientation`,selection:`selection`,value:`value`,variant:`variant`},defaults:{disabled:!1,fullWidth:!1,label:``,orientation:`horizontal`,value:``,values:[],variant:`attached`}}},events:[]}}},o={name:`Attached actions on one report`,args:{disabled:!1,fullWidth:!1,label:`Share the October cost report`,orientation:`horizontal`,value:``,values:[],variant:`attached`,innerHTML:`<cf-button variant="secondary" icon-start="download">Download</cf-button>
<cf-button variant="secondary" icon-start="copy">Copy link</cf-button>
<cf-button variant="secondary" icon-start="mail">Email report</cf-button>`},parameters:{confection:{tag:`cf-button-group`}}},s={name:`One choice: the view of a list`,args:{disabled:!1,fullWidth:!1,label:`View`,orientation:`horizontal`,value:`list`,values:[],variant:`attached`,selection:`single`,innerHTML:`<cf-button value="list" icon-start="document">List</cf-button>
<cf-button value="board" icon-start="chart">Board</cf-button>
<cf-button value="calendar" icon-start="calendar">Calendar</cf-button>`},parameters:{confection:{tag:`cf-button-group`}}},c={name:`Any number of choices, one of them not available`,args:{disabled:!1,fullWidth:!0,label:`Show`,orientation:`horizontal`,value:``,values:[`open`,`closed`],variant:`attached`,selection:`multiple`,innerHTML:`<cf-button value="open">Open</cf-button>
<cf-button value="closed">Closed</cf-button>
<cf-button value="archived" disabled>Archived</cf-button>`},parameters:{confection:{tag:`cf-button-group`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Attached actions on one report",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "label": "Share the October cost report",
    "orientation": "horizontal",
    "value": "",
    "values": [],
    "variant": "attached",
    "innerHTML": "<cf-button variant=\\"secondary\\" icon-start=\\"download\\">Download</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"copy\\">Copy link</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"mail\\">Email report</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button-group"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "One choice: the view of a list",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "label": "View",
    "orientation": "horizontal",
    "value": "list",
    "values": [],
    "variant": "attached",
    "selection": "single",
    "innerHTML": "<cf-button value=\\"list\\" icon-start=\\"document\\">List</cf-button>\\n<cf-button value=\\"board\\" icon-start=\\"chart\\">Board</cf-button>\\n<cf-button value=\\"calendar\\" icon-start=\\"calendar\\">Calendar</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button-group"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Any number of choices, one of them not available",
  "args": {
    "disabled": false,
    "fullWidth": true,
    "label": "Show",
    "orientation": "horizontal",
    "value": "",
    "values": [
      "open",
      "closed"
    ],
    "variant": "attached",
    "selection": "multiple",
    "innerHTML": "<cf-button value=\\"open\\">Open</cf-button>\\n<cf-button value=\\"closed\\">Closed</cf-button>\\n<cf-button value=\\"archived\\" disabled>Archived</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button-group"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-actions-button`,title:`Components/Actions/Button: cf-button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},badge:{control:`text`,name:`badge`,description:`A count on the corner of the button, such as 3 or 99+.`,table:{category:`Settings`,type:{summary:`string`}}},badgeLabel:{control:`text`,name:`badgeLabel`,description:`What the count or the dot means, such as "3 unread". It follows the label in the accessible name and the tooltip.`,table:{category:`Settings`,type:{summary:`string`}}},copyFrom:{control:`text`,name:`copyFrom`,description:"A CSS selector of the element whose text a click copies, when there is no `copyValue`.",table:{category:`Settings`,type:{summary:`string`}}},copyState:{control:`select`,options:[`idle`,`copied`,`failed`],name:`copyState`,description:`The result of the last copy, for two seconds: idle, copied, or failed.`,table:{category:`Settings`,type:{summary:`CopyState`,detail:`export type CopyState = 'idle' | 'copied' | 'failed';`},defaultValue:{summary:`"idle"`}}},copyValue:{control:`text`,name:`copyValue`,description:`The text that a click copies to the clipboard. Without a label the button says "Copy" in the language of the page.`,table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:'Blocks the button. With `show="icon"` it stays focusable, so a keyboard user can still read its label.',table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},dot:{control:`boolean`,name:`dot`,description:"Shows a dot on the corner of the button: there is something new. A `badge` takes its place.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Fills the width of its container.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`Makes the button a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconEnd:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconEnd`,description:`The icon after the label.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:'The icon before the label. With `show="icon"` it is the icon of the button.',table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},label:{control:`text`,name:`label`,description:'The text of the button when there is none between the tags, and its accessible name. With `show="icon"` it is also the text of the tooltip.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Shows a spinner and blocks the button while an action runs.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`}}},noTooltip:{control:`boolean`,name:`noTooltip`,description:'Hides the tooltip that `show="icon"` gives the button.',table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},pressed:{control:`boolean`,name:`pressed`,description:`Whether a toggle button is on.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},show:{control:`select`,options:[`both`,`icon`,`label`],name:`show`,description:`What the button shows: both, icon, or label.`,table:{category:`Settings`,type:{summary:`ButtonShow`,detail:`export type ButtonShow = 'both' | 'icon' | 'label';`},defaultValue:{summary:`"both"`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},target:{control:`text`,name:`target`,description:`Where the link opens, as the target of a link.`,table:{category:`Settings`,type:{summary:`string`}}},toggle:{control:`boolean`,name:`toggle`,description:"Makes the button keep an on and off state in `pressed`.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},tooltipPlacement:{control:`select`,options:[`top`,`bottom`],name:`tooltipPlacement`,description:`Where the tooltip opens: top or bottom.`,table:{category:`Settings`,type:{summary:`'top' | 'bottom'`},defaultValue:{summary:`"bottom"`}}},type:{control:`select`,options:[`button`,`submit`,`reset`],name:`type`,description:`What the button does in a form: button, submit, or reset.`,table:{category:`Settings`,type:{summary:`ButtonType`,detail:`export type ButtonType = 'button' | 'submit' | 'reset';`},defaultValue:{summary:`"button"`}}},value:{control:`text`,name:`value`,description:"The value sent with the form under the name. In a [`cf-button-group`](?path=/docs/components-actions-button-group--docs) with a `selection` it is the value of the choice.",table:{category:`Settings`,type:{summary:`string`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`warning`,`destructive`,`accent`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`ButtonVariant`,detail:`export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'destructive' | 'accent';`},defaultValue:{summary:`"primary"`}}},"cf-button slot ":{name:`default`,description:"The text of the button. It takes the place of `label` on the button.",control:!1,table:{category:`Slots`}},"cf-button event cf-copy":{name:`cf-copy`,description:"After the text reaches the clipboard. `detail.value` is the copied text.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-button event cf-copy-error":{name:`cf-copy-error`,description:"When the copy fails. `detail.value` is the text that was not copied.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-button event cf-toggle":{name:`cf-toggle`,description:"When the user changes a toggle button. `detail.pressed` is the new state.",control:!1,table:{category:`Events`,type:{summary:`{ pressed: boolean; }`}}},"cf-button method copy":{name:`copy`,description:`Copies the text now, as a click does, and shows the result. Does nothing while the button is disabled or loading, or has nothing to copy.`,control:!1,table:{category:`Methods`,type:{summary:`copy() => Promise<void>`}}}},parameters:{docs:{description:{component:'A button starts an action. With `href` it renders a link that looks like a button. With `show="icon"` only its icon shows, and its label is the accessible name and the text of a tooltip. With `toggle` it keeps an on and off state in `pressed`. With `copyValue` or `copyFrom` it copies text to the clipboard and shows whether that worked.\n\n`<cf-button>`'}},confection:{title:`Button`,guidance:'## When to use\n\n- Submit a form or a step of a form.\n- Start an action on the current page, such as saving, exporting, or opening a dialog.\n- Give the main next step of a page a clear target. A page has at most 1 primary button per task.\n- With `show="icon"`: a toolbar, a card header, or a table row has an action and no room for a label, and the icon is a symbol that users know, such as close, download, edit, or filter.\n- With `toggle`: turn one thing on and off, such as "Watch storefront-prod".\n- With `copy-value` or `copy-from`: a user needs a value somewhere else, such as a project ID, a command, or an API endpoint, and it is long or easy to mistype.\n\n## When not to use\n\n- The action goes to another page and does nothing else: use [`link`](?path=/docs/components-actions-link--docs). A button with `href` is allowed only for a call to action that starts a task, such as "Request a project".\n- The user chooses 1 of several modes or choices: use [`button-group`](?path=/docs/components-actions-button-group--docs) with `selection`, or [`radio-group`](?path=/docs/components-inputs-radio-group--docs).\n- The action opens a list of actions: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n- The action is one of several related actions in a toolbar: use [`toolbar`](?path=/docs/components-actions-toolbar--docs).\n- The icon is not a symbol that users know, or there is room for a label: show the label.\n- The value to copy is a secret that does not belong on a clipboard, or a whole table: use [`combo-button`](?path=/docs/components-actions-combo-button--docs) with a list of file formats for the table.\n\n## Content rules\n\n1. Start the label with a verb and name the result: "Submit request", "Export CSV", "Delete project".\n2. Use sentence case and no final period. Keep the label to 1 to 4 words, or to 6 when only the icon shows.\n3. Do not use "Click here", "OK", or "Yes". Name the action. Do not use "Icon", "Button", or the name of the icon.\n4. A destructive button names what it deletes: "Delete project", not only "Delete". Use a warning button for other actions with effects to think about, such as a charge.\n5. A button that shows only an icon has a `label` that names the action and the object: "Edit budget", "Copy link to the finding".\n6. The label of a toggle does not change when the state changes.\n7. A count on the button is the number of items that wait, such as unread messages. Show 99+ for larger counts, and no count for 0. Use the dot when the number does not matter.\n8. The badge label says what the count or the dot means in 1 to 3 words: "3 unread", "new version".\n9. A button that copies names the object: "Copy project ID", "Copy endpoint". Show the value beside it exactly as it is copied, never shortened. The results read "Copied" and "Could not copy".\n\n## Accessibility\n\n- 1.1.1 Non-text content: an icon has no meaning of its own. The label is the text alternative.\n- 1.4.1 Use of color: a toggle that is on has a heavier border and a filled surface.\n- 1.4.1 Use of color: the result of a copy changes the icon and the label as well as the color.\n- 1.4.3 Contrast (minimum): the label meets 4.5:1 on each surface and state in both modes.\n- 1.4.11 Non-text contrast: an icon meets 3:1 against its surface. The secondary border is decoration; the label or the icon, and the surface, identify the control.\n- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.\n- 2.4.7 Focus visible: the focus ring meets 3:1 against the canvas in both modes.\n- 2.5.8 Target size (minimum): every size is 32 px or taller and at least as wide as it is tall.\n- 4.1.2 Name, role, value: the native `button` or `a` gives the role. `aria-label` gives the name when `label` is set, with the meaning of the count or the dot after it. A toggle sets `aria-pressed`. A disabled button that shows only an icon stays focusable and sets `aria-disabled`.\n- 4.1.3 Status messages: the result of a copy is announced through [`live-region-announcer`](?path=/docs/components-feedback-live-region-announcer--docs).\n- ARIA pattern: Button (WAI-ARIA Authoring Practices), including the toggle button. Loading sets `aria-busy="true"` and `aria-disabled="true"`.\n\n## Related items\n\n- [`link`](?path=/docs/components-actions-link--docs): goes to another page.\n- [`tooltip`](?path=/docs/components-overlays-tooltip--docs): shows the label of a button with only an icon.\n- [`button-group`](?path=/docs/components-actions-button-group--docs), [`combo-button`](?path=/docs/components-actions-combo-button--docs): related actions together.\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): a button that opens a list of actions.\n- [`code-block`](?path=/docs/components-content-code-block--docs): shows code with a button that copies it.\n- [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms an action that deletes, or has other effects to think about.\n- [`form-field`](?path=/docs/components-inputs-form-field--docs): the fields a submit button sends.',components:{"cf-button":{attributes:{badge:`badge`,badgeLabel:`badge-label`,copyFrom:`copy-from`,copyState:`copy-state`,copyValue:`copy-value`,disabled:`disabled`,dot:`dot`,fullWidth:`full-width`,href:`href`,iconEnd:`icon-end`,iconStart:`icon-start`,label:`label`,loading:`loading`,name:`name`,noTooltip:`no-tooltip`,pressed:`pressed`,show:`show`,size:`size`,target:`target`,toggle:`toggle`,tooltipPlacement:`tooltip-placement`,type:`type`,value:`value`,variant:`variant`},defaults:{copyState:`idle`,disabled:!1,dot:!1,fullWidth:!1,loading:!1,noTooltip:!1,pressed:!1,show:`both`,size:`md`,toggle:!1,tooltipPlacement:`bottom`,type:`button`,variant:`primary`}}},events:[`cf-copy`,`cf-copy-error`,`cf-toggle`]}}},p={name:`Primary action`,args:{copyState:`idle`,disabled:!1,dot:!1,fullWidth:!1,loading:!1,noTooltip:!1,pressed:!1,show:`both`,size:`md`,toggle:!1,tooltipPlacement:`bottom`,type:`button`,variant:`primary`,innerHTML:`Submit request`},parameters:{confection:{tag:`cf-button`}}},m={name:`Secondary action with an icon`,args:{copyState:`idle`,disabled:!1,dot:!1,fullWidth:!1,loading:!1,noTooltip:!1,pressed:!1,show:`both`,size:`lg`,toggle:!1,tooltipPlacement:`bottom`,type:`button`,variant:`secondary`,iconStart:`download`,innerHTML:`Export CSV`},parameters:{confection:{tag:`cf-button`}}},h={name:`Only an icon, on, with a count`,args:{copyState:`idle`,disabled:!1,dot:!1,fullWidth:!1,loading:!1,noTooltip:!1,pressed:!0,show:`icon`,size:`sm`,toggle:!0,tooltipPlacement:`bottom`,type:`button`,variant:`tertiary`,iconStart:`bell`,label:`Watch the project`,badge:`3`,badgeLabel:`3 changes`,innerHTML:``},parameters:{confection:{tag:`cf-button`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Primary action",
  "args": {
    "copyState": "idle",
    "disabled": false,
    "dot": false,
    "fullWidth": false,
    "loading": false,
    "noTooltip": false,
    "pressed": false,
    "show": "both",
    "size": "md",
    "toggle": false,
    "tooltipPlacement": "bottom",
    "type": "button",
    "variant": "primary",
    "innerHTML": "Submit request"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Secondary action with an icon",
  "args": {
    "copyState": "idle",
    "disabled": false,
    "dot": false,
    "fullWidth": false,
    "loading": false,
    "noTooltip": false,
    "pressed": false,
    "show": "both",
    "size": "lg",
    "toggle": false,
    "tooltipPlacement": "bottom",
    "type": "button",
    "variant": "secondary",
    "iconStart": "download",
    "innerHTML": "Export CSV"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Only an icon, on, with a count",
  "args": {
    "copyState": "idle",
    "disabled": false,
    "dot": false,
    "fullWidth": false,
    "loading": false,
    "noTooltip": false,
    "pressed": true,
    "show": "icon",
    "size": "sm",
    "toggle": true,
    "tooltipPlacement": "bottom",
    "type": "button",
    "variant": "tertiary",
    "iconStart": "bell",
    "label": "Watch the project",
    "badge": "3",
    "badgeLabel": "3 changes",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-button"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-actions-combo-button`,title:`Components/Actions/Combo button: cf-combo-button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the button that the menu lines up with.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the button and the menu.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`The icon before the text of the main part.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`DropdownMenuItem[]`,detail:`export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The text of the main part when there is none between the tags.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loading:{control:`boolean`,name:`loading`,description:`Shows a spinner and blocks the button while an action runs.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},loadingLabel:{control:`text`,name:`loadingLabel`,description:'What a screen reader says while an action runs, such as "Preparing the file". Without it, the text `loading` of the language of the page.',table:{category:`Settings`,type:{summary:`string`}}},menuLabel:{control:`text`,name:`menuLabel`,description:'The accessible name of the arrow. Without it, the text `moreActions` of the language of the page: "More actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},menuOnly:{control:`boolean`,name:`menuOnly`,description:`Opens the menu from the whole button: the main part has no action of its own.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`MenuButtonVariant`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"primary"`}}},"cf-combo-button slot ":{name:`default`,description:"The text of the main part. It takes the place of `label`.",control:!1,table:{category:`Slots`}},"cf-combo-button event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice`}}}},parameters:{docs:{description:{component:"A button with other ways to do the same action in a menu, such as Save with Save as draft, or Export with a list of file formats. The main part acts at once and the arrow beside it opens the menu. With `menuOnly` the whole button opens the menu. Each entry of `items` is an entry of the dropdown menu: `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`.\n\n`<cf-combo-button>`"}},confection:{title:`Combo button`,guidance:'## When to use\n\n- One action is used most of the time and 2 to 6 related actions are used sometimes, such as "Save request" with "Save as draft". The main part acts at once.\n- One action always needs a choice first, such as "Export" with a list of file formats. Set `menu-only`: the whole button opens the menu.\n\n## When not to use\n\n- The actions are not ways to do one thing: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n- There are 2 actions that fit on the screen: use [`button-group`](?path=/docs/components-actions-button-group--docs).\n- The user chooses a value for a field: use [`select`](?path=/docs/components-inputs-select--docs).\n- There is only one way to do it, such as one file format: use [`button`](?path=/docs/components-actions-button--docs).\n\n## Content rules\n\n1. The label starts with a verb: "Save request", "Export".\n2. Each item names a variation of the main action: "Save as draft", "CSV (.csv)".\n3. Use sentence case, no final period, and 1 to 4 words.\n4. Use at most 7 items. Put destructive items last, below a divider.\n5. A destructive item opens a [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs).\n6. When the work takes time, set `loading`, and say what happens in `loading-label`: "Preparing the file". Say when it is done in a [`toast`](?path=/docs/components-feedback-toast--docs) or on the page.\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): button and item text meet 4.5:1 in every state, in both modes.\n- 2.1.1 Keyboard: every action works from the keyboard. Arrow down and arrow up open the menu.\n- 2.4.3 Focus order: focus moves into the menu on open and returns to the button that opened it.\n- 2.4.7 Focus visible: each button shows its own ring. The focused button is raised above its neighbor.\n- 2.5.8 Target size (minimum): both buttons and every item are at least 32 px tall; the default is 40 px.\n- 4.1.2 Name, role, value: the button that opens the menu sets `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. The arrow has the name "More actions". A disabled item sets `aria-disabled`. While loading the main part sets `aria-busy="true"`.\n- 4.1.3 Status messages: the start of the work goes through [`live-region-announcer`](?path=/docs/components-feedback-live-region-announcer--docs).\n- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).\n\n## Related items\n\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): a menu with no main action. The combo button has the same menu.\n- [`button`](?path=/docs/components-actions-button--docs), [`button-group`](?path=/docs/components-actions-button-group--docs): the buttons it joins.\n- [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs): the usual place for a button that exports.',components:{"cf-combo-button":{attributes:{align:`align`,disabled:`disabled`,iconStart:`icon-start`,label:`label`,loading:`loading`,loadingLabel:`loading-label`,menuLabel:`menu-label`,menuOnly:`menu-only`,open:`open`,size:`size`,variant:`variant`},defaults:{align:`start`,disabled:!1,items:[],label:``,loading:!1,menuOnly:!1,open:!1,size:`md`,variant:`primary`}}},events:[`cf-select`]}}},b={name:`Save, with other ways to save`,args:{align:`start`,disabled:!1,items:[{label:`Save as draft`,value:`draft`,icon:`document`},{label:`Save and request review`,value:`review`,icon:`person`},{label:`Schedule for later`,value:`schedule`,icon:`calendar`,disabled:!0},{label:`Discard changes`,value:`discard`,icon:`trash`,warning:!0,divider:!0}],label:`Save request`,loading:!1,menuOnly:!1,open:!1,size:`md`,variant:`primary`,innerHTML:``},parameters:{confection:{tag:`cf-combo-button`}}},x={name:`Export: the whole button opens the list of file formats`,args:{align:`start`,disabled:!1,items:[{label:`CSV (.csv)`,value:`csv`},{label:`Spreadsheet (.xlsx)`,value:`xlsx`},{label:`PDF (.pdf)`,value:`pdf`}],label:`Export`,loading:!1,menuOnly:!0,open:!1,size:`lg`,variant:`secondary`,iconStart:`download`,innerHTML:``},parameters:{confection:{tag:`cf-combo-button`}}},S={name:`Open, small`,args:{align:`start`,disabled:!1,items:[{label:`Save as draft`,value:`draft`,icon:`document`},{label:`Save and request review`,value:`review`,icon:`person`},{label:`Schedule for later`,value:`schedule`,icon:`calendar`,disabled:!0},{label:`Discard changes`,value:`discard`,icon:`trash`,warning:!0,divider:!0}],label:`Save request`,loading:!1,menuOnly:!1,open:!0,size:`sm`,variant:`primary`,innerHTML:``},parameters:{confection:{tag:`cf-combo-button`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Save, with other ways to save",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [
      {
        "label": "Save as draft",
        "value": "draft",
        "icon": "document"
      },
      {
        "label": "Save and request review",
        "value": "review",
        "icon": "person"
      },
      {
        "label": "Schedule for later",
        "value": "schedule",
        "icon": "calendar",
        "disabled": true
      },
      {
        "label": "Discard changes",
        "value": "discard",
        "icon": "trash",
        "warning": true,
        "divider": true
      }
    ],
    "label": "Save request",
    "loading": false,
    "menuOnly": false,
    "open": false,
    "size": "md",
    "variant": "primary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combo-button"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Export: the whole button opens the list of file formats",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [
      {
        "label": "CSV (.csv)",
        "value": "csv"
      },
      {
        "label": "Spreadsheet (.xlsx)",
        "value": "xlsx"
      },
      {
        "label": "PDF (.pdf)",
        "value": "pdf"
      }
    ],
    "label": "Export",
    "loading": false,
    "menuOnly": true,
    "open": false,
    "size": "lg",
    "variant": "secondary",
    "iconStart": "download",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combo-button"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Open, small",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [
      {
        "label": "Save as draft",
        "value": "draft",
        "icon": "document"
      },
      {
        "label": "Save and request review",
        "value": "review",
        "icon": "person"
      },
      {
        "label": "Schedule for later",
        "value": "schedule",
        "icon": "calendar",
        "disabled": true
      },
      {
        "label": "Discard changes",
        "value": "discard",
        "icon": "trash",
        "warning": true,
        "divider": true
      }
    ],
    "label": "Save request",
    "loading": false,
    "menuOnly": false,
    "open": true,
    "size": "sm",
    "variant": "primary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combo-button"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-actions-floating-button-group`,title:`Components/Actions/Floating button group: cf-floating-button-group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},anchor:{control:`select`,options:[`window`,`parent`],name:`anchor`,description:`What the corner belongs to: the window, or the parent of the group.`,table:{category:`Settings`,type:{summary:`'window' | 'parent'`},defaultValue:{summary:`"window"`}}},collapsible:{control:`boolean`,name:`collapsible`,description:`Shows the buttons only after a press on a button that the group adds.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon of the button that shows the others.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`},defaultValue:{summary:`"plus"`}}},label:{control:`text`,name:`label`,description:"What the buttons are for: the accessible name of the group. With `collapsible` it is the name and the tooltip of the button that shows the others.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the buttons of a collapsible group are shown.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},orientation:{control:`select`,options:[`horizontal`,`vertical`],name:`orientation`,description:`The direction of the buttons: horizontal or vertical.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"vertical"`}}},placement:{control:`select`,options:[`top-start`,`top-end`,`bottom-start`,`bottom-end`],name:`placement`,description:`The corner that the group is in.`,table:{category:`Settings`,type:{summary:`'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'`},defaultValue:{summary:`"bottom-end"`}}},"cf-floating-button-group slot ":{name:`default`,description:`The buttons.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:'One button or a few that float above the page in a corner. Put [`cf-button`](?path=/docs/components-actions-button--docs) inside it, or one [`cf-button-group`](?path=/docs/components-actions-button-group--docs) for buttons that are joined. The group stays in a corner of the window while the page scrolls. Place it last in the page for a bottom corner, where it takes its own room at the end, so it never hides the last lines. Place it first for a top corner. In a part of the page that scrolls on its own, it stays in a corner of that part. With `anchor="parent"` it is in a corner of the element that it is in, such as a map or a picture. With `collapsible` one button shows the others and hides them again, so several actions take the room of one.\n\n`<cf-floating-button-group>`'}},confection:{title:`Floating button group`,guidance:'## When to use\n\n- A page has one action, or up to 5 of one kind, that people take far more often than any other, and the page is long enough to scroll its buttons out of view.\n- A map, a picture or a drawing has controls that lie over it, such as "Zoom in" and "Zoom out". Set `anchor="parent"`.\n\n## When not to use\n\n- The page has room for the action in its heading, and people see it there: use [`button`](?path=/docs/components-actions-button--docs).\n- There are more than 5 actions, or they are of different kinds: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) in the heading of the page.\n- The action applies to one row or one card: place a [`button`](?path=/docs/components-actions-button--docs) with only an icon there.\n- The entries are the sections of the application: use [`bottom-navigation`](?path=/docs/components-navigation-bottom-navigation--docs).\n- An action deletes or cannot be undone. A button that is always under the thumb is pressed by mistake.\n\n## Content rules\n\n1. Use one group on a page. A map or a picture may have more, each in its own corner.\n2. Name each action with a verb and a thing: "Add a project". Set `show="icon"` only for an icon that everyone knows, such as a plus sign.\n3. Set `size="lg"` on a button that stands alone.\n4. Set `collapsible` for 3 or more actions. The `label` says what they have in common: "Add to the project". Put the action that people take most often next to the button that shows them.\n5. For a bottom corner, place the group last in the page. On a page that can be shorter than the window, make the container a column that fills the window: `display: flex; flex-direction: column; min-block-size: 100dvh`. For a top corner, place it first.\n6. On a page with a [`bottom-navigation`](?path=/docs/components-navigation-bottom-navigation--docs), place the group just before that bar and add two rules to the CSS of the page: `cf-floating-button-group { inset-block-end: 5.5rem }` and `cf-floating-button-group + cf-bottom-navigation { margin-block-start: 0 }`.\n\n## Accessibility\n\n- 2.1.1 Keyboard: each button is a stop of the Tab key. Enter and Space show the buttons of a collapsible group, and Escape hides them.\n- 2.4.3 Focus order: the buttons follow the button that shows them, and the focus goes back to it when one is chosen or Escape is pressed.\n- 2.4.11 Focus not obscured: give the page `scroll-padding-block-end: 6rem`, so a focused control scrolls to a place above the group.\n- 2.5.8 Target size: a large button is at least 56 px in both directions here, and every other one keeps its size.\n- 4.1.2 Name, role, value: the group has the `label` as its name. The button of a collapsible group says whether the others are shown.\n- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices) for a collapsible group.\n\n## Related items\n\n- [`button`](?path=/docs/components-actions-button--docs): the buttons inside, and an action in the flow of the page.\n- [`button-group`](?path=/docs/components-actions-button-group--docs): buttons that belong together in the flow of the page, or joined inside this group.\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): a list of actions in the flow of the page.\n- [`bottom-navigation`](?path=/docs/components-navigation-bottom-navigation--docs): the main sections at the same edge.',components:{"cf-floating-button-group":{attributes:{anchor:`anchor`,collapsible:`collapsible`,icon:`icon`,label:`label`,open:`open`,orientation:`orientation`,placement:`placement`},defaults:{anchor:`window`,collapsible:!1,icon:`plus`,label:``,open:!1,orientation:`vertical`,placement:`bottom-end`}}},events:[]}}},D={name:`One button that shows three more, open`,args:{anchor:`window`,collapsible:!0,icon:`plus`,label:`Add to the project`,open:!0,orientation:`vertical`,placement:`bottom-end`,innerHTML:`<cf-button variant="secondary" icon-start="folder" label="Add a folder"></cf-button>
<cf-button variant="secondary" icon-start="upload" label="Upload a document"></cf-button>
<cf-button variant="secondary" icon-start="edit" label="Write a note"></cf-button>`},parameters:{confection:{tag:`cf-floating-button-group`}}},O={name:`One button in the bottom corner of the window`,args:{anchor:`window`,collapsible:!1,icon:`plus`,label:`Messages`,open:!1,orientation:`vertical`,placement:`bottom-end`,innerHTML:`<cf-button size="lg" icon-start="edit" label="Write a message"></cf-button>`},parameters:{confection:{tag:`cf-floating-button-group`}}},k={name:`Joined buttons in the top corner of a map`,args:{innerHTML:`<div style="block-size: 14rem; background: var(--cf-color-background-surface-sunken)">
  <cf-floating-button-group
    anchor="parent"
    placement="top-end"
    label="Size of the map"
  >
    <cf-button-group label="Size of the map" orientation="vertical">
      <cf-button
        variant="secondary"
        show="icon"
        icon-start="plus"
        label="Zoom in"
      ></cf-button>
      <cf-button
        variant="secondary"
        show="icon"
        icon-start="minus"
        label="Zoom out"
      ></cf-button>
    </cf-button-group>
  </cf-floating-button-group>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "One button that shows three more, open",
  "args": {
    "anchor": "window",
    "collapsible": true,
    "icon": "plus",
    "label": "Add to the project",
    "open": true,
    "orientation": "vertical",
    "placement": "bottom-end",
    "innerHTML": "<cf-button variant=\\"secondary\\" icon-start=\\"folder\\" label=\\"Add a folder\\"></cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"upload\\" label=\\"Upload a document\\"></cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"edit\\" label=\\"Write a note\\"></cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-floating-button-group"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "One button in the bottom corner of the window",
  "args": {
    "anchor": "window",
    "collapsible": false,
    "icon": "plus",
    "label": "Messages",
    "open": false,
    "orientation": "vertical",
    "placement": "bottom-end",
    "innerHTML": "<cf-button size=\\"lg\\" icon-start=\\"edit\\" label=\\"Write a message\\"></cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-floating-button-group"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Joined buttons in the top corner of a map",
  "args": {
    "innerHTML": "<div style=\\"block-size: 14rem; background: var(--cf-color-background-surface-sunken)\\">\\n  <cf-floating-button-group\\n    anchor=\\"parent\\"\\n    placement=\\"top-end\\"\\n    label=\\"Size of the map\\"\\n  >\\n    <cf-button-group label=\\"Size of the map\\" orientation=\\"vertical\\">\\n      <cf-button\\n        variant=\\"secondary\\"\\n        show=\\"icon\\"\\n        icon-start=\\"plus\\"\\n        label=\\"Zoom in\\"\\n      ></cf-button>\\n      <cf-button\\n        variant=\\"secondary\\"\\n        show=\\"icon\\"\\n        icon-start=\\"minus\\"\\n        label=\\"Zoom out\\"\\n      ></cf-button>\\n    </cf-button-group>\\n  </cf-floating-button-group>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,id:`components-actions-link`,title:`Components/Actions/Link: cf-link`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},arrow:{control:`boolean`,name:`arrow`,description:`Adds a trailing arrow.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},external:{control:`boolean`,name:`external`,description:`Opens the address in a new tab, shows the external-site icon, and names that in hidden text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`The address the link goes to.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sectionText:{control:`select`,options:[`number`,`heading`,`both`],name:`sectionText`,description:"What a link to a section of the page says about it, after its own text: the number, the heading, or both. `href` holds the id of the section.",table:{category:`Settings`,type:{summary:`'number' | 'heading' | 'both'`}}},variant:{control:`select`,options:[`default`,`standalone`,`subtle`,`on-brand`,`skip`],name:`variant`,description:`How the link looks: default, standalone, subtle, on-brand, or skip.`,table:{category:`Settings`,type:{summary:`'default' | 'standalone' | 'subtle' | 'on-brand' | 'skip'`},defaultValue:{summary:`"default"`}}},"cf-link slot ":{name:`default`,description:`The link text. It names the destination.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:'A link goes to another place. The link text is the content between the tags. The tag sits inside a sentence like a native link. An `external` link opens a new tab, shows the external-site icon, and names that in hidden text. An `arrow` adds a trailing arrow. Without `href`, the native `a` is not a link, so set `href` on every link. A link to a [`cf-section`](?path=/docs/components-content-section--docs) of the page can say its number: `section-text="number"` writes "4.2" after the text of the link, and the number follows when sections move. With `variant="skip"` it is the link that takes a keyboard user past the header and the menu. It is hidden until the Tab key reaches it. Place it first in the page. Without `href` it goes to the `main` element, and without text it says "Skip to main content" in the language of the page. [`cf-app-shell`](?path=/docs/components-screen-app-shell--docs) and the page layouts with a header bring this link themselves.\n\n`<cf-link>`'}},confection:{title:`Link`,guidance:'## When to use\n\n- Send the user to another page, a section of the current page, a file, or an external site.\n- Refer to a related page inside a sentence or paragraph.\n- Let a keyboard user go past the header and the menu: set `variant="skip"` on the first link of a page that has a header or a menu before its content. [`app-shell`](?path=/docs/components-screen-app-shell--docs) and the page layouts with a header bring this link themselves.\n- Cite a [`section`](?path=/docs/components-content-section--docs) of the page by its number: set `section-text="number"`. The number follows when sections move. With `both` and no text of its own, the link says the number and the heading.\n- Offer a low-emphasis way forward at the end of a card or section, such as "View all findings".\n\n## When not to use\n\n- The action changes data or starts a task on the current page: use [`button`](?path=/docs/components-actions-button--docs).\n- The action is a call to action that starts a task, such as "Request a project": use [`button`](?path=/docs/components-actions-button--docs) with `href`.\n- The link is one of a set of page-level destinations: use [`breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs), [`tabs`](?path=/docs/components-navigation-tabs--docs), or a navigation component.\n- The link sits in a list of pages of results: use [`pagination`](?path=/docs/components-navigation-pagination--docs).\n\n## Content rules\n\n1. The link text names the destination or the result: "Security findings", "Download the audit report".\n2. Do not use "Click here", "Read more", or "Link". The text makes sense out of context.\n3. Do not use a full URL as link text unless the URL is the content.\n4. Use sentence case and no final period inside the link text.\n5. Name the file type and size for a download: "Audit report (PDF, 2.4 MB)".\n6. A link to another domain always opens in a new tab: give it the `external` attribute. A link to another domain never opens in the same tab.\n7. A link within the company opens in the same tab. It opens a new tab only for a specific reason, such as a file or a full-size picture the user keeps beside the page, and then it carries the hidden text "(opens in a new tab)".\n\n8. The text of a skip link is "Skip to main content", which it has by itself. Add a second skip link only for a long block of controls that users reach often, and name that block: "Skip to search".\n\n## Accessibility\n\n- 1.4.1 Use of color: the default, on brand, and subtle variants are underlined. The standalone variant is semibold and gains its underline on hover and focus; it stands alone on its own line, so color is not its only cue.\n- 1.4.3 Contrast (minimum): every variant meets 4.5:1 against the surface it is used on, in both modes.\n- 2.4.1 Bypass blocks: a skip link takes the keyboard user past the blocks that every page repeats. It is hidden until it has the focus.\n- 2.4.4 Link purpose (in context): the link text names the destination.\n- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.\n- 2.5.8 Target size (minimum): an inline link is exempt as part of a sentence. A standalone link is at least 24 px tall, the height of one line of body text.\n- 4.1.2 Name, role, value: the native `a` inside the tag gives the role. The hidden text becomes part of the name. The tag passes focus to the `a`, so `focus()` on the tag focuses the link.\n- ARIA pattern: none. The native `a` is used.\n\n## Related items\n\n- [`button`](?path=/docs/components-actions-button--docs): starts an action.\n- [`section`](?path=/docs/components-content-section--docs): the numbered part of a page that a link can cite.\n- [`breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs), [`tabs`](?path=/docs/components-navigation-tabs--docs), [`pagination`](?path=/docs/components-navigation-pagination--docs): navigation between pages and views.\n- [`icon`](?path=/docs/components-media-icon--docs): the icons used for the trailing arrow and the external-site mark.\n- [`visually-hidden-text`](?path=/docs/components-content-visually-hidden-text--docs): the hidden "(opens in a new tab)" text.',components:{"cf-link":{attributes:{arrow:`arrow`,external:`external`,href:`href`,sectionText:`section-text`,variant:`variant`},defaults:{arrow:!1,external:!1,href:``,variant:`default`}}},events:[]}}},P={name:`Link in a line of text`,args:{arrow:!1,external:!1,href:`#cost-report`,variant:`default`,innerHTML:`Read the October cost report`},parameters:{confection:{tag:`cf-link`}}},F={name:`Link to another site, on a line of its own`,args:{arrow:!1,external:!0,href:`#guide`,variant:`standalone`,innerHTML:`Open the security guide`},parameters:{confection:{tag:`cf-link`}}},I={name:`Link past the menu, hidden until the Tab key reaches it`,args:{innerHTML:`<cf-link variant="skip" href="#content"></cf-link>
<nav aria-label="Reports">
  <a href="#costs">Costs</a>
  <a href="#findings">Findings</a>
  <a href="#audits">Audits</a>
</nav>
<div id="content">
  <p>
    Click here, then press Shift and Tab until the link shows above the menu.
    Press Enter, and the focus comes back to this text.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Link in a line of text",
  "args": {
    "arrow": false,
    "external": false,
    "href": "#cost-report",
    "variant": "default",
    "innerHTML": "Read the October cost report"
  },
  "parameters": {
    "confection": {
      "tag": "cf-link"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Link to another site, on a line of its own",
  "args": {
    "arrow": false,
    "external": true,
    "href": "#guide",
    "variant": "standalone",
    "innerHTML": "Open the security guide"
  },
  "parameters": {
    "confection": {
      "tag": "cf-link"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Link past the menu, hidden until the Tab key reaches it",
  "args": {
    "innerHTML": "<cf-link variant=\\"skip\\" href=\\"#content\\"></cf-link>\\n<nav aria-label=\\"Reports\\">\\n  <a href=\\"#costs\\">Costs</a>\\n  <a href=\\"#findings\\">Findings</a>\\n  <a href=\\"#audits\\">Audits</a>\\n</nav>\\n<div id=\\"content\\">\\n  <p>\\n    Click here, then press Shift and Tab until the link shows above the menu.\\n    Press Enter, and the focus comes back to this text.\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,id:`components-actions-print-this-page`,title:`Components/Actions/Print this page: cf-print-this-page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`The icon of the button.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`},defaultValue:{summary:`"printer"`}}},label:{control:`text`,name:`label`,description:'The text of the button. Without it, the text `printPage` of the language of the page: "Print this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},show:{control:`select`,options:[`both`,`icon`,`label`],name:`show`,description:'What the button shows: both, icon, or label. With `show="icon"` the text is the accessible name and the text of a tooltip.',table:{category:`Settings`,type:{summary:`ButtonShow`,detail:`export type ButtonShow = 'both' | 'icon' | 'label';`},defaultValue:{summary:`"both"`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`warning`,`destructive`,`accent`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`ButtonVariant`,detail:`export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'destructive' | 'accent';`},defaultValue:{summary:`"secondary"`}}},"cf-print-this-page event cf-print":{name:`cf-print`,description:`When the button is pressed, before the print dialog opens. Cancelable.`,control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{docs:{description:{component:`A button that opens the browser print dialog. It does not print itself. The page needs a print stylesheet.

\`<cf-print-this-page>\``}},confection:{title:`Print this page`,guidance:`## When to use

- A content page that people print to keep or to bring to a meeting, such as a policy, a guide, a notice, or an availability summary.
- A receipt or confirmation page, such as a plan renewal confirmation with a reference number.
- A page with a form result that a visitor must show to someone else.

## When not to use

- Every page. Most pages do not need it, and the browser already prints with Ctrl+P or Cmd+P.
- Dashboards, tables that need scrolling, or interactive tools. They print poorly. Offer a PDF or a CSV download.
- A page with no print theme. The button makes a bad printout. Build the print theme first.
- A page that is sensitive and could be left in a shared printer queue, unless the service owner has decided it is allowed.

## Content rules

1. The label is "Print this page". Another label names what prints: "Print your confirmation".
2. Place it near the end of the content it prints, or in the page header actions of a receipt.
3. Do not add a second print button on the same page.
4. Show only the icon in a row of actions with no room for the text. Everywhere else show the text.
5. A receipt page states what prints: the reference number, the date, and the account name.

## Accessibility

- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 4.1.2 Name, role, value: it is a native button with the label as its name, also when only the icon shows.
- 2.5.8 Target size (minimum): every size is 32 px or taller.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 in both modes.
- 1.1.1 Non-text content: the icon is decoration and is hidden from assistive technology.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): the base button. This one has its settings \`show\`, \`icon-start\`, \`label\`, \`variant\` and \`size\`.
- [\`link\`](?path=/docs/components-actions-link--docs): a plain link.`,components:{"cf-print-this-page":{attributes:{iconStart:`icon-start`,label:`label`,show:`show`,size:`size`,variant:`variant`},defaults:{iconStart:`printer`,show:`both`,size:`md`,variant:`secondary`}}},events:[`cf-print`]}}},V={name:`Default label`,args:{iconStart:`printer`,show:`both`,size:`md`,variant:`secondary`,innerHTML:``},parameters:{confection:{tag:`cf-print-this-page`}}},H={name:`Only the icon, small, with another text`,args:{iconStart:`printer`,show:`icon`,size:`sm`,variant:`tertiary`,label:`Print your confirmation`,innerHTML:``},parameters:{confection:{tag:`cf-print-this-page`}}},U={name:`Inside a confirmation card`,args:{innerHTML:`<cf-card>
  <div class="cf-stack">
    <p class="cf-eyebrow-label">Records team</p>
    <h2 class="cf-section-heading">Your renewal is confirmed</h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Reference number">REC-2026-048213</cf-key-value-list-row>
      <cf-key-value-list-row label="Renewed on">October 31, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Valid through">October 31, 2027</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph cf-body-text">
      Print this page and keep it with your records.
    </p>
    <div class="cf-cluster">
      <cf-print-this-page></cf-print-this-page>
    </div>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Default label",
  "args": {
    "iconStart": "printer",
    "show": "both",
    "size": "md",
    "variant": "secondary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-print-this-page"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Only the icon, small, with another text",
  "args": {
    "iconStart": "printer",
    "show": "icon",
    "size": "sm",
    "variant": "tertiary",
    "label": "Print your confirmation",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-print-this-page"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Inside a confirmation card",
  "args": {
    "innerHTML": "<cf-card>\\n  <div class=\\"cf-stack\\">\\n    <p class=\\"cf-eyebrow-label\\">Records team</p>\\n    <h2 class=\\"cf-section-heading\\">Your renewal is confirmed</h2>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Reference number\\">REC-2026-048213</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Renewed on\\">October 31, 2026</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Valid through\\">October 31, 2027</cf-key-value-list-row>\\n    </cf-key-value-list>\\n    <p class=\\"cf-paragraph cf-body-text\\">\\n      Print this page and keep it with your records.\\n    </p>\\n    <div class=\\"cf-cluster\\">\\n      <cf-print-this-page></cf-print-this-page>\\n    </div>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,id:`components-actions-toolbar`,title:`Components/Actions/Toolbar: cf-toolbar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The accessible name of the bar: what its controls work on.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},orientation:{control:`select`,options:[`horizontal`,`vertical`],name:`orientation`,description:`The direction of the bar: horizontal or vertical. A vertical bar shows all its controls, and has no menu.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"horizontal"`}}},"cf-toolbar slot ":{name:`default`,description:"The controls, and an `<hr>` for each line between them.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A bar of controls for one thing, such as a text, a picture or a list: buttons, groups of buttons, and fields. Follows the Toolbar pattern of the WAI-ARIA Authoring Practices: the bar is 1 Tab stop, and the arrow keys along the bar, Home and End move between its controls. The arrow keys across the bar belong to the control, and so do the ones along it while there is text for the cursor to pass. Put [`cf-button`](?path=/docs/components-actions-button--docs), [`cf-button-group`](?path=/docs/components-actions-button-group--docs), [`cf-select`](?path=/docs/components-inputs-select--docs), [`cf-search-input`](?path=/docs/components-inputs-search-input--docs) and native controls inside it, with an `<hr>` where a line parts two groups. Buttons that have no room move into a menu at the end, from the last one on, and come back when there is room. A group of buttons moves whole. To choose an item of the menu is to click its button, so the page listens to the buttons alone. A field never moves: when the fields alone have no room, the bar takes a second row.\n\n`<cf-toolbar>`"}},confection:{title:`Toolbar`,guidance:`## When to use

- Several controls work on one thing on the page, such as a text, a picture, a list or a report, and the user goes back to them often.
- Buttons stand beside a field or a choice, such as a search field, a choice of view and "Download" above a list.
- The place for the buttons gets narrow. What has no room moves into a menu at the end, and comes back when there is room.

## When not to use

- There are 2 to 5 buttons that belong together and always fit: use [\`button-group\`](?path=/docs/components-actions-button-group--docs).
- The actions are for one row or one card and the place is small: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- The bar has the commands of a whole application under words such as File and Edit: use [\`menubar\`](?path=/docs/components-navigation-menubar--docs).
- The controls only filter a list: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- The items go to other pages: use [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs) or [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- The buttons end a form: place them in a cluster, with the primary action first.

## Content rules

1. Name in \`label\` what the controls work on: "Report", "Orders", "Picture".
2. Put the controls that are used most first. The last buttons move into the menu first.
3. Put controls that belong together side by side, and an \`<hr>\` between two groups. Two or three groups are enough.
4. Give each button that shows only an icon a \`label\`. It is its name, its tooltip, and its text in the menu.
5. Use at most one field that a person types in. The arrow keys leave it only at the end of its text.
6. Put fields only in a bar that goes across. In a bar that goes down, use buttons.
7. Use one size for all controls in the bar.

## Accessibility

- 1.3.1 Info and relationships: the bar has \`role="toolbar"\`, a name, and its direction.
- 1.4.10 Reflow: at any width every control is in the bar or in its menu. Fields that do not fit beside each other take a second row.
- 2.1.1 Keyboard: the bar is 1 Tab stop. The arrow keys along the bar, Home and End move between the controls, and skip one that is disabled.
- 2.1.2 No keyboard trap: in a text field the arrow keys move the cursor first, and leave the field at the end of the text.
- 2.4.3 Focus order: when the button with the focus moves into the menu, the focus goes to the button of the menu.
- 4.1.2 Name, role, value: a toggle button and a choice keep their state as items of the menu.
- ARIA pattern: Toolbar (WAI-ARIA Authoring Practices), with the Menu Button pattern for the menu.

## Related items

- [\`button-group\`](?path=/docs/components-actions-button-group--docs): related buttons as one unit, on its own or in a toolbar.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a button that opens a list of actions.
- [\`menubar\`](?path=/docs/components-navigation-menubar--docs): menus side by side, for the commands of an application.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): controls that filter a list, with the filters that are on.`,components:{"cf-toolbar":{attributes:{label:`label`,orientation:`orientation`},defaults:{label:``,orientation:`horizontal`}}},events:[]}}},J={name:`Groups of buttons with lines between them`,args:{label:`Report`,orientation:`horizontal`,innerHTML:`<cf-button variant="secondary" icon-start="edit">Edit</cf-button>
<cf-button variant="secondary" icon-start="copy">Copy</cf-button>
<hr>
<cf-button variant="secondary" icon-start="download">Download</cf-button>
<cf-button variant="secondary" icon-start="mail">Email</cf-button>
<hr>
<cf-button variant="destructive" icon-start="trash">Delete</cf-button>`},parameters:{confection:{tag:`cf-toolbar`}}},Y={name:`A search field, a choice of view, and buttons`,args:{label:`Orders`,orientation:`horizontal`,innerHTML:`<cf-search-input label="Search orders" hide-label></cf-search-input>
<cf-button-group label="View" selection="single" value="list">
  <cf-button value="list">List</cf-button>
  <cf-button value="board">Board</cf-button>
</cf-button-group>
<hr>
<cf-button variant="secondary" icon-start="download">Download</cf-button>
<cf-button variant="secondary" icon-start="plus">New order</cf-button>`},parameters:{confection:{tag:`cf-toolbar`}}},X={name:`Down the side of a picture`,args:{label:`Picture`,orientation:`vertical`,innerHTML:`<cf-button
  variant="tertiary"
  show="icon"
  icon-start="edit"
  label="Draw"
  toggle
  pressed
></cf-button>
<cf-button
  variant="tertiary"
  show="icon"
  icon-start="zoom-in"
  label="Zoom"
  toggle
></cf-button>
<hr>
<cf-button variant="tertiary" show="icon" icon-start="copy" label="Copy"></cf-button>
<cf-button
  variant="tertiary"
  show="icon"
  icon-start="download"
  label="Download"
></cf-button>`},parameters:{confection:{tag:`cf-toolbar`}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Groups of buttons with lines between them",
  "args": {
    "label": "Report",
    "orientation": "horizontal",
    "innerHTML": "<cf-button variant=\\"secondary\\" icon-start=\\"edit\\">Edit</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"copy\\">Copy</cf-button>\\n<hr>\\n<cf-button variant=\\"secondary\\" icon-start=\\"download\\">Download</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"mail\\">Email</cf-button>\\n<hr>\\n<cf-button variant=\\"destructive\\" icon-start=\\"trash\\">Delete</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-toolbar"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "A search field, a choice of view, and buttons",
  "args": {
    "label": "Orders",
    "orientation": "horizontal",
    "innerHTML": "<cf-search-input label=\\"Search orders\\" hide-label></cf-search-input>\\n<cf-button-group label=\\"View\\" selection=\\"single\\" value=\\"list\\">\\n  <cf-button value=\\"list\\">List</cf-button>\\n  <cf-button value=\\"board\\">Board</cf-button>\\n</cf-button-group>\\n<hr>\\n<cf-button variant=\\"secondary\\" icon-start=\\"download\\">Download</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"plus\\">New order</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-toolbar"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Down the side of a picture",
  "args": {
    "label": "Picture",
    "orientation": "vertical",
    "innerHTML": "<cf-button\\n  variant=\\"tertiary\\"\\n  show=\\"icon\\"\\n  icon-start=\\"edit\\"\\n  label=\\"Draw\\"\\n  toggle\\n  pressed\\n></cf-button>\\n<cf-button\\n  variant=\\"tertiary\\"\\n  show=\\"icon\\"\\n  icon-start=\\"zoom-in\\"\\n  label=\\"Zoom\\"\\n  toggle\\n></cf-button>\\n<hr>\\n<cf-button variant=\\"tertiary\\" show=\\"icon\\" icon-start=\\"copy\\" label=\\"Copy\\"></cf-button>\\n<cf-button\\n  variant=\\"tertiary\\"\\n  show=\\"icon\\"\\n  icon-start=\\"download\\"\\n  label=\\"Download\\"\\n></cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-toolbar"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as button_group_stories_exports,d as button_stories_exports,v as combo_button_stories_exports,T as floating_button_group_stories_exports,u as init_button_group_stories,_ as init_button_stories,w as init_combo_button_stories,j as init_floating_button_group_stories,R as init_link_stories,G as init_print_this_page_stories,Q as init_toolbar_stories,M as link_stories_exports,z as print_this_page_stories_exports,K as toolbar_stories_exports};