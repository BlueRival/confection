import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_FRFFSHHU as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>a,Sample2:()=>o,Sample3:()=>s,__namedExportsOrder:()=>c,default:()=>i}),i,a,o,s,c;function l(){return(l=e((()=>{n(),i={render:r,title:`Components/Actions/Button group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The accessible name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},orientation:{control:`select`,options:[`horizontal`,`vertical`],name:`orientation`,description:`The direction of the buttons: horizontal or vertical.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"horizontal"`}}},toolbar:{control:`boolean`,name:`toolbar`,description:`Makes the group a toolbar: 1 Tab stop for the whole group, and the arrow keys move between the buttons.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`attached`,`spaced`],name:`variant`,description:`How the buttons sit: attached or spaced.`,table:{category:`Settings`,type:{summary:`'attached' | 'spaced'`},defaultValue:{summary:`"attached"`}}},"cf-button-group slot ":{name:`default`,description:`The buttons.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A set of related buttons shown as one unit. Put [`cf-button`](?path=/docs/components-actions-button--docs), [`cf-icon-button`](?path=/docs/components-actions-icon-button--docs), or native buttons inside it. With `toolbar` the group is a toolbar: 1 Tab stop for the whole group, and the arrow keys move between the buttons. Follows the Toolbar pattern of the WAI-ARIA Authoring Practices. Without `toolbar` it is a labeled group and every button is a Tab stop.\n\n`<cf-button-group>`"}},confection:{guidance:`## When to use

- 2 to 5 actions belong together and stay visible, such as "Download", "Copy link", and "Email report".
- Previous and next controls that act on the same content.
- A toolbar of icon buttons above a list or an editor, where 1 Tab stop for the whole set helps keyboard users.

## When not to use

- There are more than 5 actions, or they do not fit: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- The user chooses 1 of several modes and the choice stays selected: use [\`segmented-control\`](?path=/docs/components-actions-segmented-control--docs).
- The buttons are the actions of a form: place them in a cluster or a stack, with the primary action first.
- The items go to other pages: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs), [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs), or [\`pagination\`](?path=/docs/components-navigation-pagination--docs).
- There is 1 action: use [\`button\`](?path=/docs/components-actions-button--docs).

## Content rules

1. Group buttons that act on the same thing. Name the group: "Share the October cost report", "Finding actions".
2. Each button label starts with a verb and names the result. See [\`button\`](?path=/docs/components-actions-button--docs).
3. Use the same button variant and size inside an attached group. Use secondary or tertiary buttons.
4. Put the most used button first.
5. Use at most 5 buttons. Use an icon on every button or on none.

## Accessibility

- 1.3.1 Info and relationships: the group has \`role="group"\` or \`role="toolbar"\` and an accessible label, and a vertical toolbar sets \`aria-orientation="vertical"\`.
- 1.4.11 Non-text contrast: shared borders keep the 3:1 contrast of the button border, or the buttons are separated by their own surfaces.
- 2.1.1 Keyboard: every button is reachable and works from the keyboard.
- 2.4.3 Focus order: a toolbar keeps 1 Tab stop and follows the visual order with the arrow keys.
- 2.4.7 Focus visible: the focused button draws above its neighbors.
- 2.5.8 Target size (minimum): the group does not shrink its buttons.
- ARIA pattern: Toolbar (WAI-ARIA Authoring Practices) for a toolbar. A plain group has no pattern.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs), [\`icon-button\`](?path=/docs/components-actions-icon-button--docs): the items in a group.
- [\`segmented-control\`](?path=/docs/components-actions-segmented-control--docs): a group of options where 1 stays selected.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): actions that do not fit.
- [\`pagination\`](?path=/docs/components-navigation-pagination--docs): previous and next controls for pages of results.`,components:{"cf-button-group":{attributes:{label:`label`,orientation:`orientation`,toolbar:`toolbar`,variant:`variant`},defaults:{label:``,orientation:`horizontal`,toolbar:!1,variant:`attached`}}},events:[]}}},a={name:`Attached actions on one report`,args:{label:`Share the October cost report`,orientation:`horizontal`,toolbar:!1,variant:`attached`,innerHTML:`<cf-button variant="secondary" icon-start="download">Download</cf-button>
<cf-button variant="secondary" icon-start="copy">Copy link</cf-button>
<cf-button variant="secondary" icon-start="mail">Email report</cf-button>`},parameters:{confection:{tag:`cf-button-group`}}},o={name:`Spaced actions of a form`,args:{label:`Submit the request`,orientation:`horizontal`,toolbar:!1,variant:`spaced`,innerHTML:`<cf-button>Submit request</cf-button>
<cf-button variant="secondary">Save draft</cf-button>`},parameters:{confection:{tag:`cf-button-group`}}},s={name:`Vertical toolbar`,args:{label:`Pages of results`,orientation:`vertical`,toolbar:!0,variant:`attached`,innerHTML:`<cf-button variant="secondary" icon-start="arrow-left">Previous</cf-button>
<cf-button variant="secondary" icon-end="arrow-right">Next</cf-button>`},parameters:{confection:{tag:`cf-button-group`}}},c=[`Sample1`,`Sample2`,`Sample3`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Attached actions on one report",
  "args": {
    "label": "Share the October cost report",
    "orientation": "horizontal",
    "toolbar": false,
    "variant": "attached",
    "innerHTML": "<cf-button variant=\\"secondary\\" icon-start=\\"download\\">Download</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"copy\\">Copy link</cf-button>\\n<cf-button variant=\\"secondary\\" icon-start=\\"mail\\">Email report</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button-group"
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Spaced actions of a form",
  "args": {
    "label": "Submit the request",
    "orientation": "horizontal",
    "toolbar": false,
    "variant": "spaced",
    "innerHTML": "<cf-button>Submit request</cf-button>\\n<cf-button variant=\\"secondary\\">Save draft</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button-group"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Vertical toolbar",
  "args": {
    "label": "Pages of results",
    "orientation": "vertical",
    "toolbar": true,
    "variant": "attached",
    "innerHTML": "<cf-button variant=\\"secondary\\" icon-start=\\"arrow-left\\">Previous</cf-button>\\n<cf-button variant=\\"secondary\\" icon-end=\\"arrow-right\\">Next</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button-group"
    }
  }
}`,...s.parameters?.docs?.source}}}})))()}var te=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>re,default:()=>ne}),ne,u,d,f,re;function ie(){return(ie=e((()=>{n(),ne={render:r,title:`Components/Actions/Button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Fills the width of its container.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`Makes the button a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconEnd:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconEnd`,description:`The icon after the label.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`The icon before the label.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},label:{control:`text`,name:`label`,description:`The accessible name of the button, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Shows a spinner and blocks the button while an action runs.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},target:{control:`text`,name:`target`,description:`Where the link opens, as the target of a link.`,table:{category:`Settings`,type:{summary:`string`}}},type:{control:`select`,options:[`button`,`submit`,`reset`],name:`type`,description:`What the button does in a form: button, submit, or reset.`,table:{category:`Settings`,type:{summary:`ButtonType`,detail:`export type ButtonType = 'button' | 'submit' | 'reset';`},defaultValue:{summary:`"button"`}}},value:{control:`text`,name:`value`,description:`The value sent with the form under the name.`,table:{category:`Settings`,type:{summary:`string`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`warning`,`accent`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`ButtonVariant`,detail:`export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'accent';`},defaultValue:{summary:`"primary"`}}},"cf-button slot ":{name:`default`,description:`The button label.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A button starts an action. With `href` it renders a link that looks like a button.\n\n`<cf-button>`"}},confection:{guidance:`## When to use

- Submit a form or a step of a form.
- Start an action on the current page, such as saving, exporting, or opening a dialog.
- Give the main next step of a page a clear target. A page has at most 1 primary button per task.

## When not to use

- The action goes to another page and does nothing else: use [\`link\`](?path=/docs/components-actions-link--docs). A button with \`href\` is allowed only for a call to action that starts a task, such as "Request a project".
- The action is one of a set of choices that stay selected: use [\`segmented-control\`](?path=/docs/components-actions-segmented-control--docs) or [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The action has no visible text and the meaning is a common symbol: use [\`icon-button\`](?path=/docs/components-actions-icon-button--docs).
- The action is one of several related actions in a toolbar: use [\`button-group\`](?path=/docs/components-actions-button-group--docs).

## Content rules

1. Start the label with a verb and name the result: "Submit request", "Export CSV", "Delete project".
2. Use sentence case and no final period. Keep the label to 1 to 4 words.
3. Do not use "Click here", "OK", or "Yes". Name the action.
4. A warning button names what it deletes: "Delete project", not only "Delete".
5. An icon-only button has an accessible name that states the action: "Project settings".

## Accessibility

- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the canvas in both modes.
- 2.5.8 Target size (minimum): every size is 32 px or taller and at least as wide as it is tall.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 on each surface and state in both modes.
- 1.4.11 Non-text contrast: the secondary border is decoration; the label and surface identify the control.
- 4.1.2 Name, role, value: the native \`button\` or \`a\` gives the role. An icon-only button sets \`aria-label\`.
- ARIA pattern: Button (WAI-ARIA Authoring Practices). Loading sets \`aria-busy="true"\` and \`aria-disabled="true"\`.

## Related items

- [\`link\`](?path=/docs/components-actions-link--docs): goes to another page.
- [\`icon-button\`](?path=/docs/components-actions-icon-button--docs): a button with only an icon.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs), [\`split-button\`](?path=/docs/components-actions-split-button--docs): related actions together.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a warning action.
- [\`form-field\`](?path=/docs/components-inputs-form-field--docs): the fields a submit button sends.`,components:{"cf-button":{attributes:{disabled:`disabled`,fullWidth:`full-width`,href:`href`,iconEnd:`icon-end`,iconStart:`icon-start`,label:`label`,loading:`loading`,name:`name`,size:`size`,target:`target`,type:`type`,value:`value`,variant:`variant`},defaults:{disabled:!1,fullWidth:!1,loading:!1,size:`md`,type:`button`,variant:`primary`}}},events:[]}}},u={name:`Primary action`,args:{disabled:!1,fullWidth:!1,loading:!1,size:`md`,type:`button`,variant:`primary`,innerHTML:`Submit request`},parameters:{confection:{tag:`cf-button`}}},d={name:`Secondary action with an icon`,args:{disabled:!1,fullWidth:!1,loading:!1,size:`lg`,type:`button`,variant:`secondary`,iconStart:`download`,innerHTML:`Export CSV`},parameters:{confection:{tag:`cf-button`}}},f={name:`Warning action that is running`,args:{disabled:!1,fullWidth:!1,loading:!0,size:`sm`,type:`button`,variant:`warning`,innerHTML:`Delete project`},parameters:{confection:{tag:`cf-button`}}},re=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Primary action",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "loading": false,
    "size": "md",
    "type": "button",
    "variant": "primary",
    "innerHTML": "Submit request"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "Secondary action with an icon",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "loading": false,
    "size": "lg",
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Warning action that is running",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "loading": true,
    "size": "sm",
    "type": "button",
    "variant": "warning",
    "innerHTML": "Delete project"
  },
  "parameters": {
    "confection": {
      "tag": "cf-button"
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>oe}),oe,p,m,h,g;function _(){return(_=e((()=>{n(),oe={render:r,title:`Components/Actions/Copy to clipboard`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},duration:{control:`number`,name:`duration`,description:`How long the result shows before the button returns to rest, in milliseconds.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2000`}}},iconOnly:{control:`boolean`,name:`iconOnly`,description:`Shows the icon alone. The label becomes the accessible name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},inline:{control:`boolean`,name:`inline`,description:`Shows the value next to the button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:'The text of the button while it is at rest. Without it, the text `copy` of the language of the page: "Copy" in English.',table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},state:{control:`select`,options:[`idle`,`copied`,`failed`],name:`state`,description:`The state of the button: idle, copied, or failed.`,table:{category:`Settings`,type:{summary:`'idle' | 'copied' | 'failed'`},defaultValue:{summary:`"idle"`}}},target:{control:`text`,name:`target`,description:`A CSS selector of the element whose text is copied, when no value is set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:"The text to copy. When empty, the text comes from `target`, then from the text of the element.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`secondary`,`tertiary`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`'secondary' | 'tertiary'`},defaultValue:{summary:`"secondary"`}}},"cf-copy-to-clipboard slot ":{name:`default`,description:"The text to copy when `value` and `target` are not set. In the `inline` form, the text shown beside the button, which can differ from `value`.",control:!1,table:{category:`Slots`}},"cf-copy-to-clipboard event cf-copy":{name:`cf-copy`,description:"After the text reaches the clipboard. `detail.value` is the copied text.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-copy-to-clipboard event cf-copy-error":{name:`cf-copy-error`,description:"When the copy fails. `detail.value` is the text that was not copied.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-copy-to-clipboard method copy":{name:`copy`,description:`Copies the text now, as a click on the button does, and shows the result. Does nothing while disabled.`,control:!1,table:{category:`Methods`,type:{summary:`copy() => Promise<void>`}}}},parameters:{docs:{description:{component:"A button that copies a value to the clipboard and confirms it. The value comes from `value`, from the element that `target` selects, or from the element's own text, in that order. The `inline` form shows the value next to the button.\n\n`<cf-copy-to-clipboard>`"}},confection:{guidance:`## When to use

- A user needs to paste a value somewhere else, such as a project ID, a billing account ID, a command, or an API endpoint.
- A value is long or easy to mistype.

## When not to use

- The user should read and edit the value: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs).
- The user copies a whole document or table: use [\`export-button\`](?path=/docs/components-actions-export-button--docs).
- The value is a secret that the user should not place on a clipboard.

## Content rules

1. The label starts with a verb and names the object: "Copy project ID", "Copy endpoint". An icon-only button has the same text as its accessible name.
2. The states read "Copied" and "Could not copy". They are not changed.
3. Show the value exactly as it is copied. Do not shorten it with an ellipsis.
4. Use sentence case and no final period.

## Accessibility

- 1.4.1 Use of color: the copied and failed states change the icon and the label.
- 1.4.3 Contrast (minimum): label and value text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: the button works with Enter and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the button is at least 32 px; the default is 40 px.
- 4.1.2 Name, role, value: a native \`button\` with a name that names the object.
- 4.1.3 Status messages: "Copied" and "Could not copy" go through [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs).

## Related items

- [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs): announces the result.
- [\`button\`](?path=/docs/components-actions-button--docs): the button is a [\`button\`](?path=/docs/components-actions-button--docs).
- [\`export-button\`](?path=/docs/components-actions-export-button--docs): copies a whole view as a file.
- [\`code-block\`](?path=/docs/components-content-code-block--docs): shows a longer command.`,components:{"cf-copy-to-clipboard":{attributes:{disabled:`disabled`,duration:`duration`,iconOnly:`icon-only`,inline:`inline`,label:`label`,size:`size`,state:`state`,target:`target`,value:`value`,variant:`variant`},defaults:{disabled:!1,duration:2e3,iconOnly:!1,inline:!1,size:`md`,state:`idle`,target:``,value:``,variant:`secondary`}}},events:[`cf-copy`,`cf-copy-error`]}}},p={name:`Button that copies a value`,args:{disabled:!1,duration:2e3,iconOnly:!1,inline:!1,size:`md`,state:`idle`,target:``,value:`records-storefront-prod`,variant:`secondary`,label:`Copy project ID`,innerHTML:``},parameters:{confection:{tag:`cf-copy-to-clipboard`}}},m={name:`Icon only, inline, small`,args:{disabled:!1,duration:2e3,iconOnly:!0,inline:!0,size:`sm`,state:`idle`,target:``,value:`01F867-99257B-001217`,variant:`secondary`,label:`Copy billing account ID`,innerHTML:``},parameters:{confection:{tag:`cf-copy-to-clipboard`}}},h={name:`After a copy, with the command as content`,args:{disabled:!1,duration:864e5,iconOnly:!1,inline:!1,size:`md`,state:`copied`,target:``,value:``,variant:`tertiary`,label:`Copy command`,innerHTML:`cloud config set project records-prod`},parameters:{confection:{tag:`cf-copy-to-clipboard`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Button that copies a value",
  "args": {
    "disabled": false,
    "duration": 2000,
    "iconOnly": false,
    "inline": false,
    "size": "md",
    "state": "idle",
    "target": "",
    "value": "records-storefront-prod",
    "variant": "secondary",
    "label": "Copy project ID",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-copy-to-clipboard"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Icon only, inline, small",
  "args": {
    "disabled": false,
    "duration": 2000,
    "iconOnly": true,
    "inline": true,
    "size": "sm",
    "state": "idle",
    "target": "",
    "value": "01F867-99257B-001217",
    "variant": "secondary",
    "label": "Copy billing account ID",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-copy-to-clipboard"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "After a copy, with the command as content",
  "args": {
    "disabled": false,
    "duration": 86400000,
    "iconOnly": false,
    "inline": false,
    "size": "md",
    "state": "copied",
    "target": "",
    "value": "",
    "variant": "tertiary",
    "label": "Copy command",
    "innerHTML": "cloud config set project records-prod"
  },
  "parameters": {
    "confection": {
      "tag": "cf-copy-to-clipboard"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ce,default:()=>v}),v,y,b,x,ce;function le(){return(le=e((()=>{n(),v={render:r,title:`Components/Actions/Export button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the trigger that the menu lines up with.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the button and the menu.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},formats:{control:`object`,name:`formats`,description:`The file formats offered, such as csv, xlsx, or pdf. With one format the button has no menu.`,table:{category:`Settings`,type:{summary:`ExportFormat[]`,detail:`export type ExportFormat = string | { value: string; label?: string };`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`MenuItem[]`,detail:`export interface MenuItem {
  label: string;
  value?: string;
  icon?: IconName;
  href?: string;
  warning?: boolean;
  disabled?: boolean;
  divider?: boolean;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The text of the button. Without it, the text `export` of the language of the page: "Export" in English.',table:{category:`Settings`,type:{summary:`string`}}},loading:{control:`boolean`,name:`loading`,description:`Shows a spinner and blocks the button while an action runs.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`MenuButtonVariant`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"secondary"`}}},"cf-export-button event cf-export":{name:`cf-export`,description:"When the user chooses a format. `detail.format` is the format, such as `csv`.",control:!1,table:{category:`Events`,type:{summary:`{ format: string | undefined; }`}}},"cf-export-button event cf-select":{name:`cf-select`,description:"When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}}},parameters:{docs:{description:{component:"A button that asks for the current view as a file. With several `formats` it opens a menu of formats; with one it is a plain button. The component does not create the file: the consumer listens for `cf-export`, produces the file, and sets `loading` while it works.\n\n`<cf-export-button>`"}},confection:{guidance:`## When to use

- A table, a report, or a list can be saved as CSV, Excel, or PDF.
- The file takes time to prepare and the user needs to know that work started.

## When not to use

- The user downloads a fixed file such as a form: use a [\`link\`](?path=/docs/components-actions-link--docs) with the download icon.
- The user copies one value: use [\`copy-to-clipboard\`](?path=/docs/components-actions-copy-to-clipboard--docs).
- The page has other actions in the same menu: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) or [\`split-button\`](?path=/docs/components-actions-split-button--docs).

## Content rules

1. The label is "Export". With 1 format it names the format: "Export CSV".
2. Format names are the file type and the extension: "CSV (.csv)".
3. Tell the user when the file is ready, in a [\`toast\`](?path=/docs/components-feedback-toast--docs) or on the page.

## Accessibility

- 1.4.3 Contrast (minimum): button and item text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the button.
- 2.4.7 Focus visible: the ring meets 3:1.
- 2.5.8 Target size (minimum): the button and every item are at least 32 px tall; the default is 40 px.
- 4.1.2 Name, role, value: with 2 or more formats the button sets \`aria-haspopup="menu"\`, \`aria-expanded\`, and \`aria-controls\`. While loading it sets \`aria-busy="true"\` and a hidden text "Preparing export".
- 4.1.3 Status messages: "Preparing export" goes through [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs).

## Related items

- [\`split-button\`](?path=/docs/components-actions-split-button--docs): the menu pattern it shares.
- [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs): announces the loading state.
- [\`toast\`](?path=/docs/components-feedback-toast--docs): tells the user the file is ready.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the usual place for an export button.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a menu of other actions.`,components:{"cf-export-button":{attributes:{align:`align`,disabled:`disabled`,label:`label`,loading:`loading`,open:`open`,size:`size`,variant:`variant`},defaults:{align:`start`,disabled:!1,items:[],loading:!1,open:!1,size:`md`,variant:`secondary`}}},events:[`cf-export`,`cf-select`]}}},y={name:`Every format`,args:{align:`start`,disabled:!1,items:[],loading:!1,open:!1,size:`md`,variant:`secondary`,formats:[`csv`,`xlsx`,`pdf`],innerHTML:``},parameters:{confection:{tag:`cf-export-button`}}},b={name:`One format, primary`,args:{align:`start`,disabled:!1,items:[],loading:!1,open:!1,size:`md`,variant:`primary`,formats:[`csv`],label:`Export findings`,innerHTML:``},parameters:{confection:{tag:`cf-export-button`}}},x={name:`Open, small, two formats`,args:{align:`start`,disabled:!1,items:[],loading:!1,open:!0,size:`sm`,variant:`secondary`,formats:[`xlsx`,`pdf`],innerHTML:``},parameters:{confection:{tag:`cf-export-button`}}},ce=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Every format",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [],
    "loading": false,
    "open": false,
    "size": "md",
    "variant": "secondary",
    "formats": [
      "csv",
      "xlsx",
      "pdf"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-export-button"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "One format, primary",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [],
    "loading": false,
    "open": false,
    "size": "md",
    "variant": "primary",
    "formats": [
      "csv"
    ],
    "label": "Export findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-export-button"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Open, small, two formats",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [],
    "loading": false,
    "open": true,
    "size": "sm",
    "variant": "secondary",
    "formats": [
      "xlsx",
      "pdf"
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-export-button"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var ue=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>et,default:()=>de}),de,S,C,w,et;function tt(){return(tt=e((()=>{n(),de={render:r,title:`Components/Actions/Floating action button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},extended:{control:`boolean`,name:`extended`,description:`Shows the label next to the icon.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`Makes the button a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The name of the icon to show.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`"plus"`}}},label:{control:`text`,name:`label`,description:"The accessible name of the button. It is also the text of the tooltip, or the text next to the icon when `extended` is set.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"A raised button for the one main action of a page. It stays in the bottom corner of the window while the page scrolls, and it takes its own room at the end of the page, so it never hides the last lines. Place it last in the page. It needs a `label`: the accessible name, and the text of the tooltip. With `href` it is a link that looks the same.\n\n`<cf-floating-action-button>`"}},confection:{guidance:`## When to use

- A page has one action that people take far more often than any other, and the page is long enough to scroll its buttons out of view.

## When not to use

- The page has room for the action in its heading, and people see it there: use [\`button\`](?path=/docs/components-actions-button--docs).
- The button would open 2 to 5 related actions: use [\`speed-dial\`](?path=/docs/components-actions-speed-dial--docs).
- The action applies to one row or one card: place an [\`icon-button\`](?path=/docs/components-actions-icon-button--docs) there.
- The action deletes or cannot be undone. A button that is always under the thumb is pressed by mistake.

## Content rules

1. Use one on a page.
2. Name the action with a verb and a thing: "Add a project".
3. Set \`extended\` when the icon alone does not say what the button does. Only a few icons do, such as a plus sign.
4. Place it last in the page. On a page that can be shorter than the window, make the container a column that fills the window: \`display: flex; flex-direction: column; min-block-size: 100dvh\`.
5. On a page with a [\`bottom-navigation\`](?path=/docs/components-navigation-bottom-navigation--docs), place it just before that bar and add two rules to the CSS of the page: \`cf-floating-action-button { inset-block-end: 5.5rem }\` and \`cf-floating-action-button + cf-bottom-navigation { margin-block-start: 0 }\`.
6. Leave it out when the action is not available. It has no disabled state.

## Accessibility

- 1.1.1 Non-text content: the icon is hidden from a screen reader, and the label is the name of the button.
- 2.1.1 Keyboard: it is a native button or link, the last stop of the page. Offer the same action near the top too when the page has many controls.
- 2.4.11 Focus not obscured: give the page \`scroll-padding-block-end: 6rem\`, so a focused control scrolls to a place above the button.
- 2.5.8 Target size: the button is at least 56 px in both directions.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): an action in the flow of the page.
- [\`icon-button\`](?path=/docs/components-actions-icon-button--docs): a small action with only an icon.
- [\`speed-dial\`](?path=/docs/components-actions-speed-dial--docs): a floating button that opens a few actions.
- [\`bottom-navigation\`](?path=/docs/components-navigation-bottom-navigation--docs): the main sections at the same edge.`,components:{"cf-floating-action-button":{attributes:{extended:`extended`,href:`href`,icon:`icon`,label:`label`},defaults:{extended:!1,icon:`plus`,label:``}}},events:[]}}},S={name:`Icon only`,args:{extended:!1,icon:`plus`,label:`Add a project`,innerHTML:``},parameters:{confection:{tag:`cf-floating-action-button`}}},C={name:`With its label shown`,args:{extended:!0,icon:`edit`,label:`Write a message`,innerHTML:``},parameters:{confection:{tag:`cf-floating-action-button`}}},w={name:`Link`,args:{extended:!0,icon:`upload`,label:`Upload a document`,href:`#upload`,innerHTML:``},parameters:{confection:{tag:`cf-floating-action-button`}}},et=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Icon only",
  "args": {
    "extended": false,
    "icon": "plus",
    "label": "Add a project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-floating-action-button"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "With its label shown",
  "args": {
    "extended": true,
    "icon": "edit",
    "label": "Write a message",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-floating-action-button"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Link",
  "args": {
    "extended": true,
    "icon": "upload",
    "label": "Upload a document",
    "href": "#upload",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-floating-action-button"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var nt=t({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>O,default:()=>rt}),rt,T,E,D,O;function k(){return(k=e((()=>{n(),rt={render:r,title:`Components/Actions/Icon button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},badge:{control:`text`,name:`badge`,description:`A count on the corner of the button, such as 3 or 99+.`,table:{category:`Settings`,type:{summary:`string`}}},badgeLabel:{control:`text`,name:`badgeLabel`,description:`What the count or the dot means, such as "3 unread". It follows the label in the accessible name and the tooltip.`,table:{category:`Settings`,type:{summary:`string`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the button. It stays focusable, so a keyboard user can still read its label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},dot:{control:`boolean`,name:`dot`,description:"Shows a dot on the corner of the button: there is something new. A `badge` takes its place.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`Makes the button a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The name of the icon to show.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`"info"`}}},label:{control:`text`,name:`label`,description:`The accessible name of the button. It is also the text of the tooltip.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},noTooltip:{control:`boolean`,name:`noTooltip`,description:`Hides the tooltip.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},pressed:{control:`boolean`,name:`pressed`,description:`Whether a toggle button is on.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},target:{control:`text`,name:`target`,description:`Where the link opens, as the target of a link.`,table:{category:`Settings`,type:{summary:`string`}}},toggle:{control:`boolean`,name:`toggle`,description:"Makes the button keep an on and off state in `pressed`.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},tooltipPlacement:{control:`select`,options:[`top`,`bottom`],name:`tooltipPlacement`,description:`Where the tooltip opens: top or bottom.`,table:{category:`Settings`,type:{summary:`'top' | 'bottom'`},defaultValue:{summary:`"bottom"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`warning`,`accent`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`ButtonVariant`,detail:`export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'accent';`},defaultValue:{summary:`"secondary"`}}},"cf-icon-button event cf-toggle":{name:`cf-toggle`,description:"When the user changes a toggle button. `detail.pressed` is the new state.",control:!1,table:{category:`Events`,type:{summary:`{ pressed: boolean; }`}}}},parameters:{docs:{description:{component:"A button that shows only an icon. It needs a `label`: the label is the accessible name and the text of the tooltip that shows on hover and keyboard focus. With `toggle` it keeps an on and off state in `pressed`. With `href` it renders a link that looks like a button.\n\n`<cf-icon-button>`"}},confection:{guidance:`## When to use

- A toolbar, a card header, or a table row has an action and no room for a label, such as "Edit budget" or "Copy link".
- The icon is a common symbol that users know, such as close, download, edit, or filter.
- A control turns a setting on and off and the icon shows the state, such as "Watch storefront-prod".

## When not to use

- The icon is not a common symbol, or there is room for a label: use [\`button\`](?path=/docs/components-actions-button--docs) with a label and an icon.
- The action opens a list of actions: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) with \`icon-only\`.
- The action goes to another page and does nothing else: use [\`link\`](?path=/docs/components-actions-link--docs).
- The user chooses 1 of several modes: use [\`segmented-control\`](?path=/docs/components-actions-segmented-control--docs).
- The action is the main action of a task: use [\`button\`](?path=/docs/components-actions-button--docs) with a label.

## Content rules

1. The label states the action and names the object: "Edit budget", "Copy link to the finding", "Watch storefront-prod".
2. Do not use "Icon", "Button", or the icon's name as the label. Do not write "Click to".
3. Use sentence case and no final period. Keep the label to 2 to 6 words.
4. Use an icon that users know for the action. Use the same icon for the same action across the product.
5. A toggle label does not change when the state changes.
6. A count on the button is the number of items that wait, such as unread messages. Show 99+ for larger counts, and no count for 0. Use the dot when the number does not matter.
7. The badge label says what the count or the dot means in 1 to 3 words: "3 unread", "new version".

## Accessibility

- 1.1.1 Non-text content: the icon has no meaning of its own. The label is the text alternative.
- 1.4.1 Use of color: the toggle on state adds a heavier border and a filled surface.
- 1.4.11 Non-text contrast: the icon meets 3:1 against its surface, and the secondary border is decoration.
- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the canvas in both modes.
- 2.5.8 Target size (minimum): every size is 32 px or taller and as wide as it is tall.
- 4.1.2 Name, role, value: the native \`button\` or \`a\` gives the role. \`aria-label\` gives the name, with the meaning of the count or the dot after the label. A toggle sets \`aria-pressed\`. A disabled button sets \`aria-disabled\`.
- ARIA pattern: Button (WAI-ARIA Authoring Practices), including the toggle button.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): a button with a visible label. Icon button reuses its classes.
- [\`tooltip\`](?path=/docs/components-overlays-tooltip--docs): shows the label.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs): related icon buttons shown as one unit.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): an icon-only trigger that opens a list of actions.
- [\`segmented-control\`](?path=/docs/components-actions-segmented-control--docs): 1 choice from a set of modes.`,components:{"cf-icon-button":{attributes:{badge:`badge`,badgeLabel:`badge-label`,disabled:`disabled`,dot:`dot`,href:`href`,icon:`icon`,label:`label`,noTooltip:`no-tooltip`,pressed:`pressed`,size:`size`,target:`target`,toggle:`toggle`,tooltipPlacement:`tooltip-placement`,variant:`variant`},defaults:{disabled:!1,dot:!1,icon:`info`,label:``,noTooltip:!1,pressed:!1,size:`md`,toggle:!1,tooltipPlacement:`bottom`,variant:`secondary`}}},events:[`cf-toggle`]}}},T={name:`Primary action`,args:{disabled:!1,dot:!1,icon:`plus`,label:`Add project`,noTooltip:!1,pressed:!1,size:`md`,toggle:!1,tooltipPlacement:`bottom`,variant:`primary`,innerHTML:``},parameters:{confection:{tag:`cf-icon-button`}}},E={name:`Toggle that is on, with a count`,args:{disabled:!1,dot:!1,icon:`bell`,label:`Watch the project`,noTooltip:!1,pressed:!0,size:`lg`,toggle:!0,tooltipPlacement:`bottom`,variant:`secondary`,badge:`3`,badgeLabel:`3 changes`,innerHTML:``},parameters:{confection:{tag:`cf-icon-button`}}},D={name:`Small, not available, with a dot`,args:{disabled:!0,dot:!0,icon:`download`,label:`Download the January export`,noTooltip:!1,pressed:!1,size:`sm`,toggle:!1,tooltipPlacement:`bottom`,variant:`tertiary`,badgeLabel:`new`,innerHTML:``},parameters:{confection:{tag:`cf-icon-button`}}},O=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Primary action",
  "args": {
    "disabled": false,
    "dot": false,
    "icon": "plus",
    "label": "Add project",
    "noTooltip": false,
    "pressed": false,
    "size": "md",
    "toggle": false,
    "tooltipPlacement": "bottom",
    "variant": "primary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-icon-button"
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Toggle that is on, with a count",
  "args": {
    "disabled": false,
    "dot": false,
    "icon": "bell",
    "label": "Watch the project",
    "noTooltip": false,
    "pressed": true,
    "size": "lg",
    "toggle": true,
    "tooltipPlacement": "bottom",
    "variant": "secondary",
    "badge": "3",
    "badgeLabel": "3 changes",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-icon-button"
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Small, not available, with a dot",
  "args": {
    "disabled": true,
    "dot": true,
    "icon": "download",
    "label": "Download the January export",
    "noTooltip": false,
    "pressed": false,
    "size": "sm",
    "toggle": false,
    "tooltipPlacement": "bottom",
    "variant": "tertiary",
    "badgeLabel": "new",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-icon-button"
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>P,default:()=>A}),A,j,M,N,P;function F(){return(F=e((()=>{n(),A={render:r,title:`Components/Actions/Link`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},arrow:{control:`boolean`,name:`arrow`,description:`Adds a trailing arrow.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},external:{control:`boolean`,name:`external`,description:`Opens the address in a new tab, shows the external-site icon, and names that in hidden text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`The address the link goes to.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`standalone`,`subtle`,`on-brand`],name:`variant`,description:`How the link looks: default, standalone, subtle, or on-brand.`,table:{category:`Settings`,type:{summary:`'default' | 'standalone' | 'subtle' | 'on-brand'`},defaultValue:{summary:`"default"`}}},"cf-link slot ":{name:`default`,description:`The link text. It names the destination.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A link goes to another place. The link text is the content between the tags. The tag sits inside a sentence like a native link. An `external` link opens a new tab, shows the external-site icon, and names that in hidden text. An `arrow` adds a trailing arrow. Without `href`, the native `a` is not a link, so set `href` on every link.\n\n`<cf-link>`"}},confection:{guidance:`## When to use

- Send the user to another page, a section of the current page, a file, or an external site.
- Refer to a related page inside a sentence or paragraph.
- Offer a low-emphasis way forward at the end of a card or section, such as "View all findings".

## When not to use

- The action changes data or starts a task on the current page: use [\`button\`](?path=/docs/components-actions-button--docs).
- The action is a call to action that starts a task, such as "Request a project": use [\`button\`](?path=/docs/components-actions-button--docs) with \`href\`.
- The link is one of a set of page-level destinations: use [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`tabs\`](?path=/docs/components-navigation-tabs--docs), or a navigation component.
- The link sits in a list of pages of results: use [\`pagination\`](?path=/docs/components-navigation-pagination--docs).

## Content rules

1. The link text names the destination or the result: "Security findings", "Download the audit report".
2. Do not use "Click here", "Read more", or "Link". The text makes sense out of context.
3. Do not use a full URL as link text unless the URL is the content.
4. Use sentence case and no final period inside the link text.
5. Name the file type and size for a download: "Audit report (PDF, 2.4 MB)".
6. A link to another domain always opens in a new tab: give it the \`external\` attribute. A link to another domain never opens in the same tab.
7. A link within the company opens in the same tab. It opens a new tab only for a specific reason, such as a file or a full-size picture the user keeps beside the page, and then it carries the hidden text "(opens in a new tab)".

## Accessibility

- 1.4.1 Use of color: the default, on brand, and subtle variants are underlined. The standalone variant is semibold and gains its underline on hover and focus; it stands alone on its own line, so color is not its only cue.
- 1.4.3 Contrast (minimum): every variant meets 4.5:1 against the surface it is used on, in both modes.
- 2.4.4 Link purpose (in context): the link text names the destination.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.
- 2.5.8 Target size (minimum): an inline link is exempt as part of a sentence. A standalone link is at least 24 px tall, the height of one line of body text.
- 4.1.2 Name, role, value: the native \`a\` inside the tag gives the role. The hidden text becomes part of the name. The tag passes focus to the \`a\`, so \`focus()\` on the tag focuses the link.
- ARIA pattern: none. The native \`a\` is used.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): starts an action.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`tabs\`](?path=/docs/components-navigation-tabs--docs), [\`pagination\`](?path=/docs/components-navigation-pagination--docs): navigation between pages and views.
- [\`icon\`](?path=/docs/components-media-icon--docs): the icons used for the trailing arrow and the external-site mark.
- [\`visually-hidden-text\`](?path=/docs/components-content-visually-hidden-text--docs): the hidden "(opens in a new tab)" text.`,components:{"cf-link":{attributes:{arrow:`arrow`,external:`external`,href:`href`,variant:`variant`},defaults:{arrow:!1,external:!1,href:``,variant:`default`}}},events:[]}}},j={name:`Link in a line of text`,args:{arrow:!1,external:!1,href:`#cost-report`,variant:`default`,innerHTML:`Read the October cost report`},parameters:{confection:{tag:`cf-link`}}},M={name:`Link with an arrow`,args:{arrow:!0,external:!1,href:`#findings`,variant:`standalone`,innerHTML:`View all findings`},parameters:{confection:{tag:`cf-link`}}},N={name:`Link to another site`,args:{arrow:!1,external:!0,href:`#guide`,variant:`default`,innerHTML:`Open the security guide`},parameters:{confection:{tag:`cf-link`}}},P=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Link with an arrow",
  "args": {
    "arrow": true,
    "external": false,
    "href": "#findings",
    "variant": "standalone",
    "innerHTML": "View all findings"
  },
  "parameters": {
    "confection": {
      "tag": "cf-link"
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Link to another site",
  "args": {
    "arrow": false,
    "external": true,
    "href": "#guide",
    "variant": "default",
    "innerHTML": "Open the security guide"
  },
  "parameters": {
    "confection": {
      "tag": "cf-link"
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var at=t({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>B,default:()=>I}),I,L,R,z,B;function V(){return(V=e((()=>{n(),I={render:r,title:`Components/Actions/Print this page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The text of the button. Without it, the text `printPage` of the language of the page: "Print this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-print-this-page event cf-print":{name:`cf-print`,description:`When the button is pressed, before the print dialog opens. Cancelable.`,control:!1,table:{category:`Events`,type:{summary:`void`}}}},parameters:{docs:{description:{component:`A button that opens the browser print dialog. It does not print itself. The page needs a print stylesheet.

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
- [\`exit-this-page\`](?path=/docs/components-navigation-exit-this-page--docs): another page-level control for content pages.
- [\`link\`](?path=/docs/components-actions-link--docs): a plain link.`,components:{"cf-print-this-page":{attributes:{label:`label`},defaults:{}}},events:[`cf-print`]}}},L={name:`Default label`,args:{innerHTML:``},parameters:{confection:{tag:`cf-print-this-page`}}},R={name:`Custom label`,args:{label:`Print your confirmation`,innerHTML:``},parameters:{confection:{tag:`cf-print-this-page`}}},z={name:`Inside a confirmation card`,args:{innerHTML:`<cf-card>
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
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Default label",
  "args": {
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-print-this-page"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}}})))()}var ot=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ct,default:()=>st}),st,H,U,W,ct;function lt(){return(lt=e((()=>{n(),st={render:r,title:`Components/Actions/Segmented control`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the whole control.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fullWidth:{control:`boolean`,name:`fullWidth`,description:`Fills the width of its container.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},multiple:{control:`boolean`,name:`multiple`,description:"Lets the user choose any number of options. The choice is in `values`.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`}}},options:{control:`object`,name:`options`,description:`The choices, as a list.`,table:{category:`Settings`,type:{summary:`SegmentOption[]`,detail:`export interface SegmentOption {
  value?: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the control: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},value:{control:`text`,name:`value`,description:`The value of the chosen option.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},values:{control:`object`,name:`values`,description:"The values of the chosen options, when `multiple` is on.",table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},"cf-segmented-control slot ":{name:`default`,description:"The `cf-segmented-control-option` elements.",control:!1,table:{category:`Slots`}},"cf-segmented-control-option disabled":{control:!1,name:`disabled`,description:`Turns the item off: it cannot be used and the keyboard skips it.`,table:{category:`Settings of cf-segmented-control-option`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-segmented-control-option icon":{control:!1,name:`icon`,description:`The icon to show.`,table:{category:`Settings of cf-segmented-control-option`,type:{summary:`string`}}},"cf-segmented-control-option value":{control:!1,name:`value`,description:`The value of the option, which becomes the value of the control when chosen.`,table:{category:`Settings of cf-segmented-control-option`,type:{summary:`string`}}},"cf-segmented-control-option slot ":{name:`default`,description:`The label text.`,control:!1,table:{category:`Slots of cf-segmented-control-option`}}},parameters:{docs:{description:{component:"A set of mutually exclusive options shown as joined segments, for switching a view or a mode, such as List, Board, and Calendar. Put one `cf-segmented-control-option` inside it for each option, or set `options`. Follows the Radio Group pattern of the WAI-ARIA Authoring Practices: the arrow keys move focus and choose the option. With `multiple` the user chooses any number of options, such as Bold and Italic. Each segment is then a button that is on or off, and the choice is in `values` in place of `value`. Each entry of `options` is `{ value, label, icon, disabled }`. `value` defaults to `label`.\n\n`<cf-segmented-control>` `<cf-segmented-control-option>`"}},confection:{guidance:'## When to use\n\n- The user switches the view of the same content, such as List, Board, and Calendar.\n- The user switches a period or a scale, such as Day, Week, and Month.\n- The user turns several related things on and off at once, such as Open and Closed items in a list: set `multiple`.\n- There are 2 to 5 short options and the user benefits from seeing all of them at once.\n\n## When not to use\n\n- The choice is a value in a form that is submitted later: use [`radio-group`](?path=/docs/components-inputs-radio-group--docs).\n- Each option shows different content in its own panel: use [`tabs`](?path=/docs/components-navigation-tabs--docs).\n- The options go to other pages: use [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs) or [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs).\n- The options are actions rather than a choice: use [`button-group`](?path=/docs/components-actions-button-group--docs).\n- There are more than 5 options, or the labels are long: use [`select`](?path=/docs/components-inputs-select--docs).\n- The control turns 1 setting on or off: use [`switch`](?path=/docs/components-inputs-switch--docs).\n\n## Content rules\n\n1. Use 2 to 5 options. Each label is 1 or 2 words in sentence case with no final period: "List", "Board", "Calendar".\n2. Order options from the most used to the least used, or in a natural order such as Day, Week, Month.\n3. Use an icon on every option or on none. Do not use an icon without a label.\n4. The group label names what the options change: "View", "Period". Do not repeat the word "options".\n5. All options show the same content in different ways. The options do not start actions.\n6. With `multiple`, every combination makes sense, and so does no choice at all.\n\n## Accessibility\n\n- 1.4.1 Use of color: the selected segment has a raised surface, a 2 px border, and a heavier label, not a color change alone.\n- 1.4.3 Contrast (minimum): segment text meets 4.5:1 on the track and on the selected surface in both modes.\n- 1.4.11 Non-text contrast: the selected border meets 3:1 against the track.\n- 2.1.1 Keyboard: the arrow keys, Home, End, Tab, Space, and Enter all work.\n- 2.4.7 Focus visible: the focus ring meets 3:1 against the track in both modes.\n- 2.5.8 Target size (minimum): every segment is 26 px or taller and at least as wide as it is tall, which meets the 24 px minimum.\n- 4.1.2 Name, role, value: the container has `role="radiogroup"` and an accessible label. Each segment has `role="radio"` and `aria-checked`. A segment with an icon and a hidden label keeps its name in `aria-label`. With `multiple` the container has `role="group"` and each segment is a button with `aria-pressed`, reached with Tab. A disabled segment sets `aria-disabled`.\n- ARIA pattern: Radio Group (WAI-ARIA Authoring Practices), with roving `tabindex`. With `multiple`: Button, as toggle buttons.\n\n## Related items\n\n- [`radio-group`](?path=/docs/components-inputs-radio-group--docs): a choice in a form, shown as radio buttons.\n- [`tabs`](?path=/docs/components-navigation-tabs--docs): options that each show their own panel.\n- [`button-group`](?path=/docs/components-actions-button-group--docs): related actions.\n- [`select`](?path=/docs/components-inputs-select--docs): a choice from a long list.\n- [`switch`](?path=/docs/components-inputs-switch--docs): 1 setting on or off.',components:{"cf-segmented-control":{attributes:{disabled:`disabled`,fullWidth:`full-width`,label:`label`,multiple:`multiple`,name:`name`,size:`size`,value:`value`},defaults:{disabled:!1,fullWidth:!1,label:``,multiple:!1,options:[],size:`md`,value:``,values:[]}},"cf-segmented-control-option":{attributes:{disabled:`disabled`,icon:`icon`,value:`value`},defaults:{disabled:!1}}},events:[]}}},H={name:`Options as content, with icons`,args:{disabled:!1,fullWidth:!1,label:`View`,multiple:!1,options:[],size:`md`,value:`list`,values:[],innerHTML:`<cf-segmented-control-option value="list" icon="document">List</cf-segmented-control-option>
<cf-segmented-control-option value="board" icon="chart">Board</cf-segmented-control-option>
<cf-segmented-control-option value="calendar" icon="calendar">Calendar</cf-segmented-control-option>`},parameters:{confection:{tag:`cf-segmented-control`}}},U={name:`Options as a setting, full width`,args:{disabled:!1,fullWidth:!0,label:`Environment`,multiple:!1,options:[{value:`test`,label:`Test`},{value:`staging`,label:`Staging`},{value:`production`,label:`Production`}],size:`md`,value:`production`,values:[],innerHTML:``},parameters:{confection:{tag:`cf-segmented-control`}}},W={name:`Small, more than one choice, with an option that is not available`,args:{disabled:!1,fullWidth:!1,label:`Show`,multiple:!0,options:[],size:`sm`,value:``,values:[`open`,`closed`],innerHTML:`<cf-segmented-control-option value="open">Open</cf-segmented-control-option>
<cf-segmented-control-option value="closed">Closed</cf-segmented-control-option>
<cf-segmented-control-option value="archived" disabled>Archived</cf-segmented-control-option>`},parameters:{confection:{tag:`cf-segmented-control`}}},ct=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Options as content, with icons",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "label": "View",
    "multiple": false,
    "options": [],
    "size": "md",
    "value": "list",
    "values": [],
    "innerHTML": "<cf-segmented-control-option value=\\"list\\" icon=\\"document\\">List</cf-segmented-control-option>\\n<cf-segmented-control-option value=\\"board\\" icon=\\"chart\\">Board</cf-segmented-control-option>\\n<cf-segmented-control-option value=\\"calendar\\" icon=\\"calendar\\">Calendar</cf-segmented-control-option>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-segmented-control"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Options as a setting, full width",
  "args": {
    "disabled": false,
    "fullWidth": true,
    "label": "Environment",
    "multiple": false,
    "options": [
      {
        "value": "test",
        "label": "Test"
      },
      {
        "value": "staging",
        "label": "Staging"
      },
      {
        "value": "production",
        "label": "Production"
      }
    ],
    "size": "md",
    "value": "production",
    "values": [],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-segmented-control"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Small, more than one choice, with an option that is not available",
  "args": {
    "disabled": false,
    "fullWidth": false,
    "label": "Show",
    "multiple": true,
    "options": [],
    "size": "sm",
    "value": "",
    "values": [
      "open",
      "closed"
    ],
    "innerHTML": "<cf-segmented-control-option value=\\"open\\">Open</cf-segmented-control-option>\\n<cf-segmented-control-option value=\\"closed\\">Closed</cf-segmented-control-option>\\n<cf-segmented-control-option value=\\"archived\\" disabled>Archived</cf-segmented-control-option>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-segmented-control"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ut=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>en,default:()=>dt}),dt,G,K,q,en;function tn(){return(tn=e((()=>{n(),dt={render:r,title:`Components/Actions/Skip link`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A skip link lets a keyboard user jump past the repeated header and navigation to the main content of the page.

\`.cf-skip-link\``}},confection:{guidance:`## When to use

- Place 1 skip link as the first focusable element of every page that has a header or navigation before the main content.
- Point it at the \`main\` element of the page.

## When not to use

- Moving between sections inside the page content: use [\`link\`](?path=/docs/components-actions-link--docs) with an in-page anchor.
- Opening a menu or a panel: use [\`button\`](?path=/docs/components-actions-button--docs).
- A page with no repeated blocks before the content, such as a single-purpose sign-in page: omit the skip link.

## Content rules

1. The text is exactly "Skip to main content".
2. Use sentence case and no final period.
3. Do not add a second skip link for each block. Add one only when a page has a long block of controls before the content that users reach often, and name that block in the link text.

## Accessibility

- 2.4.1 Bypass blocks: the link is the mechanism that lets keyboard users skip the repeated blocks.
- 2.4.7 Focus visible: the link is visible when focused, with a ring that meets 3:1 against the navy surface.
- 1.4.3 Contrast (minimum): [\`color.text.on-brand\`](?path=/story/tokens-colors--all) on [\`color.background.brand\`](?path=/story/tokens-colors--all) meets 4.5:1 in both modes.
- 2.5.8 Target size (minimum): the link is 48 px tall.
- 4.1.2 Name, role, value: the native \`a\` element gives the role and the visible text gives the name.
- ARIA pattern: none.

## Related items

- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): the skip link comes before it.
- [\`link\`](?path=/docs/components-actions-link--docs): an in-page anchor inside the content.
- [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs): the repeated block that the skip link bypasses.`,components:{},events:[]}}},G={name:`Link to the main content, shown`,args:{innerHTML:`<a class="cf-skip-link cf-skip-link--visible" href="#main">
  Skip to main content
</a>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},K={name:`Link to the navigation, shown`,args:{innerHTML:`<a class="cf-skip-link cf-skip-link--visible" href="#navigation">
  Skip to navigation
</a>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Link to the search, hidden until it has the focus`,args:{innerHTML:`<a class="cf-skip-link" href="#search">Skip to search</a>
<p>
  A link to the search is hidden above this line. It shows when the Tab key
  moves the focus to it.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},en=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Link to the main content, shown",
  "args": {
    "innerHTML": "<a class=\\"cf-skip-link cf-skip-link--visible\\" href=\\"#main\\">\\n  Skip to main content\\n</a>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Link to the navigation, shown",
  "args": {
    "innerHTML": "<a class=\\"cf-skip-link cf-skip-link--visible\\" href=\\"#navigation\\">\\n  Skip to navigation\\n</a>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Link to the search, hidden until it has the focus",
  "args": {
    "innerHTML": "<a class=\\"cf-skip-link\\" href=\\"#search\\">Skip to search</a>\\n<p>\\n  A link to the search is hidden above this line. It shows when the Tab key\\n  moves the focus to it.\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var nn=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>an,default:()=>rn}),rn,J,Y,X,an;function on(){return(on=e((()=>{n(),rn={render:r,title:`Components/Actions/Speed dial`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon of the button while the actions are hidden.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`"plus"`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`DropdownMenuItem[]`,detail:`export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The accessible name of the button. It is also the text of the tooltip.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-speed-dial event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice`}}}},parameters:{docs:{description:{component:"A floating button that opens 2 to 5 related actions above it, each with an icon and a name. It stays in the bottom corner of the window like [`cf-floating-action-button`](?path=/docs/components-actions-floating-action-button--docs), and follows the Menu Button pattern of the WAI-ARIA Authoring Practices. Place it last in the page. It needs a `label`: the accessible name, and the text of the tooltip. Each entry of `items` is `{ label, value, icon, href, disabled }`.\n\n`<cf-speed-dial>`"}},confection:{guidance:`## When to use

- A page has 2 to 5 actions of one kind that people take often, such as the things they can add, and the page is long enough to scroll its buttons out of view.

## When not to use

- There is one action: use [\`floating-action-button\`](?path=/docs/components-actions-floating-action-button--docs).
- There are more than 5 actions, or they are of different kinds: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) in the heading of the page.
- The actions apply to one row or one card: place a [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) there.
- The entries are the sections of the application: use [\`bottom-navigation\`](?path=/docs/components-navigation-bottom-navigation--docs).

## Content rules

1. Use one on a page, and no [\`floating-action-button\`](?path=/docs/components-actions-floating-action-button--docs) next to it.
2. The \`label\` says what the actions have in common: "Add to the project".
3. Name each action with a verb and a thing, and give each one its own icon.
4. Put the action that people take most often last, nearest to the button.
5. Leave out actions that delete. Place those next to the thing they delete.
6. Place it in the page as the guidance of [\`floating-action-button\`](?path=/docs/components-actions-floating-action-button--docs) says, also on a page with a [\`bottom-navigation\`](?path=/docs/components-navigation-bottom-navigation--docs).

## Accessibility

- 2.1.1 Keyboard: Enter, Space and the down arrow open the list at the first action, and the up arrow opens it at the last. The arrows move between the actions, Escape closes the list, and Tab closes it and moves on.
- 2.4.3 Focus order: the focus goes into the list when it opens, and back to the button when an action is chosen or Escape is pressed.
- 2.5.8 Target size: the button is 56 px and each action at least 44 px high.
- 4.1.2 Name, role, value: the button says that it opens a menu and whether the menu is open, and each action is a menu item with its name shown.

## Related items

- [\`floating-action-button\`](?path=/docs/components-actions-floating-action-button--docs): a floating button for one action.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a list of actions in the flow of the page.
- [\`bottom-navigation\`](?path=/docs/components-navigation-bottom-navigation--docs): the main sections at the same edge.`,components:{"cf-speed-dial":{attributes:{icon:`icon`,label:`label`,open:`open`},defaults:{icon:`plus`,items:[],label:``,open:!1}}},events:[`cf-select`]}}},J={name:`Closed`,args:{icon:`plus`,items:[{label:`Add a folder`,value:`folder`,icon:`folder`},{label:`Upload a document`,value:`upload`,icon:`upload`},{label:`Write a note`,value:`note`,icon:`edit`}],label:`Add to the project`,open:!1,innerHTML:``},parameters:{confection:{tag:`cf-speed-dial`}}},Y={name:`Open`,args:{icon:`plus`,items:[{label:`Add a folder`,value:`folder`,icon:`folder`},{label:`Upload a document`,value:`upload`,icon:`upload`},{label:`Write a note`,value:`note`,icon:`edit`}],label:`Add to the project`,open:!0,innerHTML:``},parameters:{confection:{tag:`cf-speed-dial`}}},X={name:`Another icon, with a link and an action that is not available`,args:{icon:`share`,items:[{label:`Copy the link`,value:`copy`,icon:`link`},{label:`Print`,value:`print`,icon:`printer`,disabled:!0},{label:`Download`,href:`#download`,icon:`download`}],label:`Share the report`,open:!1,innerHTML:``},parameters:{confection:{tag:`cf-speed-dial`}}},an=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Closed",
  "args": {
    "icon": "plus",
    "items": [
      {
        "label": "Add a folder",
        "value": "folder",
        "icon": "folder"
      },
      {
        "label": "Upload a document",
        "value": "upload",
        "icon": "upload"
      },
      {
        "label": "Write a note",
        "value": "note",
        "icon": "edit"
      }
    ],
    "label": "Add to the project",
    "open": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-speed-dial"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Open",
  "args": {
    "icon": "plus",
    "items": [
      {
        "label": "Add a folder",
        "value": "folder",
        "icon": "folder"
      },
      {
        "label": "Upload a document",
        "value": "upload",
        "icon": "upload"
      },
      {
        "label": "Write a note",
        "value": "note",
        "icon": "edit"
      }
    ],
    "label": "Add to the project",
    "open": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-speed-dial"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Another icon, with a link and an action that is not available",
  "args": {
    "icon": "share",
    "items": [
      {
        "label": "Copy the link",
        "value": "copy",
        "icon": "link"
      },
      {
        "label": "Print",
        "value": "print",
        "icon": "printer",
        "disabled": true
      },
      {
        "label": "Download",
        "href": "#download",
        "icon": "download"
      }
    ],
    "label": "Share the report",
    "open": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-speed-dial"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var sn=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ln,default:()=>cn}),cn,Z,Q,$,ln;function un(){return(un=e((()=>{n(),cn={render:r,title:`Components/Actions/Split button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the trigger that the menu lines up with.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Blocks the button and the menu.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`The icon before the label of the main button.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`MenuItem[]`,detail:`export interface MenuItem {
  label: string;
  value?: string;
  icon?: IconName;
  href?: string;
  warning?: boolean;
  disabled?: boolean;
  divider?: boolean;
}`},defaultValue:{summary:`[]`}}},loading:{control:`boolean`,name:`loading`,description:`Shows a spinner and blocks the button while an action runs.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},menuLabel:{control:`text`,name:`menuLabel`,description:'The accessible name of the menu. Without it, the text `moreActions` of the language of the page: "More actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the button.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],name:`variant`,description:`How much the button stands out.`,table:{category:`Settings`,type:{summary:`MenuButtonVariant`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"primary"`}}},"cf-split-button slot ":{name:`default`,description:`The label of the main button.`,control:!1,table:{category:`Slots`}},"cf-split-button event cf-select":{name:`cf-select`,description:"When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}}},parameters:{docs:{description:{component:"A primary action joined to a menu of related actions. The main button fires the native `click` event on the host. Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider }`.\n\n`<cf-split-button>`"}},confection:{guidance:`## When to use

- One action is used most of the time and 2 to 6 related actions are used sometimes, such as "Save request" with "Save as draft".
- The main action runs without opening the menu.

## When not to use

- All actions have the same weight: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- There are 2 actions that fit on the screen: use [\`button-group\`](?path=/docs/components-actions-button-group--docs).
- The user chooses a value for a field: use [\`select\`](?path=/docs/components-inputs-select--docs).
- The related actions are destructive and unrelated to the main action: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).

## Content rules

1. The main label starts with a verb: "Save request".
2. Each item starts with a verb and names a variation of the main action or a related action: "Save as draft".
3. Use sentence case, no final period, and 1 to 4 words.
4. Use at most 7 items. Put destructive items last, below a divider.
5. A destructive item opens a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).

## Accessibility

- 1.4.3 Contrast (minimum): button and item text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the menu button.
- 2.4.7 Focus visible: each button shows its own ring. The focused button is raised above its neighbor.
- 2.5.8 Target size (minimum): both buttons and every item are at least 32 px tall; the default is 40 px.
- 4.1.2 Name, role, value: the menu button sets \`aria-haspopup="menu"\`, \`aria-expanded\`, \`aria-controls\`, and \`aria-label\` ("More actions"). A disabled item sets \`aria-disabled\`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a menu with no main action. Its menu pattern is copied here.
- [\`export-button\`](?path=/docs/components-actions-export-button--docs): a menu of file formats.
- [\`button\`](?path=/docs/components-actions-button--docs), [\`button-group\`](?path=/docs/components-actions-button-group--docs): the buttons it joins.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.`,components:{"cf-split-button":{attributes:{align:`align`,disabled:`disabled`,iconStart:`icon-start`,loading:`loading`,menuLabel:`menu-label`,open:`open`,size:`size`,variant:`variant`},defaults:{align:`start`,disabled:!1,items:[],loading:!1,open:!1,size:`md`,variant:`primary`}}},events:[`cf-select`]}}},Z={name:`Primary action with more actions`,args:{align:`start`,disabled:!1,items:[{label:`Save as draft`,value:`draft`,icon:`document`},{label:`Save and request review`,value:`review`,icon:`person`},{label:`Schedule for later`,value:`schedule`,icon:`calendar`,disabled:!0},{label:`Discard changes`,value:`discard`,icon:`trash`,warning:!0,divider:!0}],loading:!1,open:!1,size:`md`,variant:`primary`,innerHTML:`Save request`},parameters:{confection:{tag:`cf-split-button`}}},Q={name:`Secondary, large, with an icon`,args:{align:`start`,disabled:!1,items:[{label:`Save as draft`,value:`draft`,icon:`document`},{label:`Save and request review`,value:`review`,icon:`person`},{label:`Schedule for later`,value:`schedule`,icon:`calendar`,disabled:!0},{label:`Discard changes`,value:`discard`,icon:`trash`,warning:!0,divider:!0}],loading:!1,open:!1,size:`lg`,variant:`secondary`,iconStart:`download`,menuLabel:`More ways to save`,innerHTML:`Save`},parameters:{confection:{tag:`cf-split-button`}}},$={name:`Open`,args:{align:`start`,disabled:!1,items:[{label:`Save as draft`,value:`draft`,icon:`document`},{label:`Save and request review`,value:`review`,icon:`person`},{label:`Schedule for later`,value:`schedule`,icon:`calendar`,disabled:!0},{label:`Discard changes`,value:`discard`,icon:`trash`,warning:!0,divider:!0}],loading:!1,open:!0,size:`sm`,variant:`primary`,innerHTML:`Save request`},parameters:{confection:{tag:`cf-split-button`}}},ln=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Primary action with more actions",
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
    "loading": false,
    "open": false,
    "size": "md",
    "variant": "primary",
    "innerHTML": "Save request"
  },
  "parameters": {
    "confection": {
      "tag": "cf-split-button"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Secondary, large, with an icon",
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
    "loading": false,
    "open": false,
    "size": "lg",
    "variant": "secondary",
    "iconStart": "download",
    "menuLabel": "More ways to save",
    "innerHTML": "Save"
  },
  "parameters": {
    "confection": {
      "tag": "cf-split-button"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Open",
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
    "loading": false,
    "open": true,
    "size": "sm",
    "variant": "primary",
    "innerHTML": "Save request"
  },
  "parameters": {
    "confection": {
      "tag": "cf-split-button"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}export{ee as button_group_stories_exports,te as button_stories_exports,ae as copy_to_clipboard_stories_exports,se as export_button_stories_exports,ue as floating_action_button_stories_exports,nt as icon_button_stories_exports,l as init_button_group_stories,ie as init_button_stories,_ as init_copy_to_clipboard_stories,le as init_export_button_stories,tt as init_floating_action_button_stories,k as init_icon_button_stories,F as init_link_stories,V as init_print_this_page_stories,lt as init_segmented_control_stories,tn as init_skip_link_stories,on as init_speed_dial_stories,un as init_split_button_stories,it as link_stories_exports,at as print_this_page_stories_exports,ot as segmented_control_stories_exports,ut as skip_link_stories_exports,nn as speed_dial_stories_exports,sn as split_button_stories_exports};